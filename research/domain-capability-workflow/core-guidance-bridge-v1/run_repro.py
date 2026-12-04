"""Reproduce the isolated upstream-method check and published-table analysis.
No network, provider credentials, or full project execution. Upstream method: MIT.
"""
import json, re, tempfile, types, textwrap, hashlib, csv
from pathlib import Path
from scipy.stats import spearmanr
import scipy
base=Path(__file__).parent
src=(base/'resource2skill_metadata_method.py').read_text()
namespace={'re':re,'json':json}
exec(compile(textwrap.dedent(src), 'upstream-method-excerpt', 'exec'), namespace)
f=namespace['_metadata_retrieve']
actual=json.loads((base/'results.json').read_text())['actual_index_row']
with tempfile.TemporaryDirectory() as d:
    self=types.SimpleNamespace(_index_data={'skills':[actual]}, _dir=Path(d))
    try:
        f(self,'header band')
        failure='NO_ERROR'
    except Exception as e:
        failure=f'{type(e).__name__}: {e}'
    assert failure.startswith('TypeError:')
    self._index_data={'skills':[{**actual,'detail_path':'nonexistent.json'}]}
    assert f(self,'header band')[0]['score']==1.0
    assert f(self,'xyzzy')[0]['score']==0.0
with (base/'skill-use-table1.csv').open(newline='') as g:
    rows=list(csv.DictReader(g))
print(json.dumps({'exception':failure,'source_sha256':hashlib.sha256(src.encode()).hexdigest(),'scipy':scipy.__version__,'spearman_model_means':float(spearmanr([float(r['cc_SU']) for r in rows],[float(r['codex_SU']) for r in rows]).statistic),'differences':[{ 'model':r['model'],'delta_trigger':round(float(r['codex_trigger'])-float(r['cc_trigger']),3),'delta_conditional_compliance':round(float(r['codex_compliance_given_trigger'])-float(r['cc_compliance_given_trigger']),3),'delta_SU':round(float(r['codex_SU'])-float(r['cc_SU']),3)} for r in rows]},ensure_ascii=False,indent=2))
