# MIT-licensed excerpt from marcodsn/reasoning-compression, pinned fadec21b87e90ea92de9ae2d8e058737e62ff30d.
# See LICENSE-Flint.txt. Selected functions only; no loop detector or lint_row.
import re
import json

_NUM = re.compile(r"\d[\d,]*\.?\d*")
_NEG = re.compile(r"\b(not|no|never|none|cannot|can't|won't|doesn't|isn't|aren't|didn't|n't|≠)\b", re.I)


def _numbers(text: str) -> set[str]:
    return {m.group(0).replace(",", "").rstrip(".") for m in _NUM.finditer(text)}


def check_numbers(raw_region: str, caveman: str, *, max_loss: float = 0.0) -> str | None:
    raw_nums = _numbers(raw_region)
    if not raw_nums:
        return None
    cav = caveman.replace(",", "")
    missing = {n for n in raw_nums if n not in cav}
    if len(missing) > max(0, int(max_loss * len(raw_nums))):
        return "lost_numbers"
    return None


def check_negations(raw_region: str, caveman: str, *, min_keep: float = 0.9) -> str | None:
    raw_negs = len(_NEG.findall(raw_region))
    if raw_negs == 0:
        return None
    kept = len(_NEG.findall(caveman))
    if kept < int(min_keep * raw_negs):
        return "dropped_negation"
    return None



cases = json.loads("[[\"number_preserved\",\"Use 30 days.\",\"Use 30 days.\",null,null],[\"number_missing\",\"Use 30 days.\",\"Use weeks.\",\"lost_numbers\",null],[\"substring\",\"Use 30 days.\",\"Use 130 days.\",null,null],[\"sign_flip\",\"Change -5 degrees.\",\"Change +5 degrees.\",null,null],[\"unit_change\",\"Wait 30 minutes.\",\"Wait 30 seconds.\",null,null],[\"binding_swap\",\"A weighs 5 kg; B weighs 10 kg.\",\"A weighs 10 kg; B weighs 5 kg.\",null,null],[\"single_negation\",\"The result is not verified.\",\"The result is verified.\",null,null],[\"negation_control\",\"It is not ready. It is not checked.\",\"It is ready and checked.\",null,\"dropped_negation\"],[\"negation_scope\",\"A is not ready; B is ready.\",\"A is ready; B is not ready.\",null,null]]")
results = []
for name, raw, converted, en, eg in cases:
    observed = (check_numbers(raw, converted), check_negations(raw, converted))
    assert observed == (en, eg), (name, observed)
    results.append(dict(name=name, raw=raw, converted=converted, number_check=observed[0], negation_check=observed[1], pass_expected=True))
print(json.dumps(results, indent=2))
