"""Isolated function-level reproduction, no external packages or model calls.
Original bodies transcribed from the pinned upstream files; minimal graph state fixtures.
Synthetic IDs and graph nodes test boundary conditions, not live user records.
"""
import json
from enum import Enum
from types import SimpleNamespace

class NodeStatus(Enum):
    PENDING = 'pending'
    COMPLETED = 'completed'
    FAILED = 'failed'

# AgentSkillOS c3cfae10... src/orchestrator/dag/graph.py
class GraphFixture:
    def get_ready_nodes(self) -> list[str]:
        """Get nodes that are ready to execute."""
        ready = []
        completed_statuses = {NodeStatus.COMPLETED}

        for node_id, node in self.nodes.items():
            if node.status != NodeStatus.PENDING:
                continue
            deps = self._reverse_adj.get(node_id, set())
            if all(
                self.nodes[d].status in completed_statuses
                for d in deps
                if d in self.nodes
            ):
                ready.append(node_id)

        return sorted(ready)

# Corpus2Skill b0108ce2... corpus2skill/serve.py
def _get_document(doc_id: str, doc_store: dict[str, str]) -> str:
    """Look up a document by ID, with fuzzy prefix matching."""
    if doc_id in doc_store:
        return doc_store[doc_id]

    for full_id, text in doc_store.items():
        if full_id.startswith(doc_id) or doc_id.startswith(full_id):
            return text

    return f"Document not found: {doc_id}. Check the doc_id from the SKILL.md listing."

# Local audit candidates: deliberately conservative, not upstream patches.
def strict_ready(graph):
    return sorted(n for n, node in graph.nodes.items()
                  if node.status == NodeStatus.PENDING and all(
                      d in graph.nodes and graph.nodes[d].status == NodeStatus.COMPLETED
                      for d in graph._reverse_adj.get(n, set())))

def strict_document(doc_id, store):
    if doc_id in store:
        return store[doc_id]
    raise LookupError('Full exact ID required')

def make_graph(upstream_status=None):
    g = GraphFixture()
    g.nodes = {'consume': SimpleNamespace(status=NodeStatus.PENDING)}
    if upstream_status is not None:
        g.nodes['source'] = SimpleNamespace(status=upstream_status)
    g._reverse_adj = {'consume': {'source'}}
    return g

rows = []
def check(case, original, proposed, expected_original, expected_proposed):
    assert original == expected_original, (case, original)
    assert proposed == expected_proposed, (case, proposed)
    rows.append(dict(case=case, original=original, candidate=proposed, expected_observation_confirmed=True))

for state, orig, fixed in [(None,['consume'],[]), (NodeStatus.PENDING,['source'],['source']),
                           (NodeStatus.COMPLETED,['consume'],['consume']), (NodeStatus.FAILED,[],[])]:
    g=make_graph(state)
    check('graph:' + (state.value if state else 'absent'), g.get_ready_nodes(), strict_ready(g), orig, fixed)

s={'abc123':'document A','abc456':'document B'}
def guarded(q, data):
    try: return strict_document(q,data)
    except LookupError: return 'REJECT'
check('lookup:exact',_get_document('abc456',s),guarded('abc456',s),'document B','document B')
check('lookup:ambiguous prefix',_get_document('abc',s),guarded('abc',s),'document A','REJECT')
rev=dict(reversed(list(s.items())))
check('lookup:ambiguous reversed order',_get_document('abc',rev),guarded('abc',rev),'document B','REJECT')
check('lookup:overlong ID',_get_document('abc123extra',s),guarded('abc123extra',s),'document A','REJECT')
check('lookup:empty ID',_get_document('',s),guarded('',s),'document A','REJECT')
check('lookup:unique prefix',_get_document('abc4',s),guarded('abc4',s),'document B','REJECT')
print(json.dumps(dict(scope='Python function-level, synthetic fixtures; original function bodies, minimal dependency state stub; no full host or model run', checks=len(rows),results=rows),indent=2))
