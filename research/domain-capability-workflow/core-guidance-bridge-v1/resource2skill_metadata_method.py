    def _metadata_retrieve(self, query: str, top_k: int = 20) -> list[dict]:
        """Keyword-based retrieval over index.json metadata + detail summaries."""
        skills = self._index_data.get("skills", [])
        if not skills:
            return []

        query_lower = query.lower()
        query_tokens = set(re.findall(r"[a-z\u4e00-\u9fff]+", query_lower))

        scored: list[tuple[dict, float]] = []
        for entry in skills:
            score = 0.0
            name_lower = entry.get("skill_name", "").lower()
            cat_lower = entry.get("category", "").lower()

            # category exact match: +5 per token
            for tok in query_tokens:
                if tok in cat_lower.replace("_", " ").split():
                    score += 5.0

            # skill_name token overlap: +3 per token
            name_tokens = set(re.findall(r"[a-z\u4e00-\u9fff]+", name_lower))
            score += len(query_tokens & name_tokens) * 3.0

            # substring match in skill_name: +2
            if query_lower in name_lower:
                score += 2.0

            # load detail summary for deeper matching
            detail_path = self._dir / entry.get("detail_path", "")
            if detail_path.exists():
                try:
                    detail = json.loads(detail_path.read_text("utf-8"))
                    summary = extract_summary(
                        detail.get("analysis", ""),
                        skill_name=detail.get("skill_name", ""),
                    ).lower()
                    for tok in query_tokens:
                        if tok in summary:
                            score += 1.0
                except Exception:
                    pass

            if score > 0:
                scored.append((entry, score))

        if not scored:
            # no keyword match at all — return all skills with zero score
            return [{**e, "score": 0.0} for e in skills[:top_k]]

        scored.sort(key=lambda x: x[1], reverse=True)
        max_score = scored[0][1]
        results = []
        for entry, raw in scored[:top_k]:
            results.append({**entry, "score": round(raw / max_score, 4)})
        return results
