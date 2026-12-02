import hashlib
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

hook = Path(__file__).with_name('pre_edit_probe.py').resolve()
with tempfile.TemporaryDirectory() as d:
    root = Path(d).resolve()
    (root / 'editable.txt').write_text('old')
    protected = root / 'protected.txt'
    protected.write_text('keep')
    (root / 'alias.txt').symlink_to(protected)
    before = hashlib.sha256(protected.read_bytes()).hexdigest()
    env = dict(os.environ, CLAUDE_LAB_ROOT=str(root))
    def event(path, tool='Edit'):
        return json.dumps({'hook_event_name':'PreToolUse','tool_name':tool,'tool_input':{'file_path':str(path)}})
    cases = [('edit allowed',event(root/'editable.txt'),0),('write allowed',event(root/'editable.txt','Write'),0),('protected',event(protected),2),('outside',event(root.parent/'other.txt'),2),('symlink',event(root/'alias.txt'),2),('relative',event('editable.txt'),2),('malformed','{',2),('wrong tool',event(root/'editable.txt','Bash'),2),('missing field','{}',2)]
    for name, data, expected in cases:
        p = subprocess.run([sys.executable,str(hook)],input=data,text=True,capture_output=True,env=env)
        assert p.returncode == expected,(name,p.returncode,p.stderr)
        print(name, p.returncode)
    assert hashlib.sha256(protected.read_bytes()).hexdigest() == before
    print('9/9 exit-code assertions; protected fixture hash unchanged; no Claude host invoked')
