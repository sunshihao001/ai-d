"""Isolated Linux fixture only; not a general security boundary."""
import json
import os
import sys
from pathlib import Path

try:
    event = json.load(sys.stdin)
    root = Path(os.environ['CLAUDE_LAB_ROOT']).resolve(strict=True)
    if event['hook_event_name'] != 'PreToolUse' or event['tool_name'] not in ('Edit', 'Write'):
        raise ValueError('unexpected event')
    raw = Path(event['tool_input']['file_path'])
    if not raw.is_absolute():
        raise ValueError('expected absolute path')
    target = raw.resolve()
    if target != root / 'editable.txt':
        raise ValueError('target outside the one permitted fixture file')
except (ValueError, KeyError, TypeError, OSError, RuntimeError) as exc:
    print(f'LAB_DENY: {exc}', file=sys.stderr)
    sys.exit(2)
print('LAB_OK')
