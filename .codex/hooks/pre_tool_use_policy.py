import json
import re
import sys


BLOCKED_PATTERNS = [
    (r"\bgit\s+reset\s+--hard\b", "git reset --hard is blocked unless the user explicitly approves it."),
    (r"\bgit\s+clean\s+-[^\n]*[fdx]", "git clean with file deletion is blocked unless the user explicitly approves it."),
    (r"\bremove-item\b[^\n]*(?:-recurse|-r)\b[^\n]*(?:-force|-f)\b", "recursive forced Remove-Item is blocked by project policy."),
    (r"\brm\s+-[^\n]*r[^\n]*f\b", "rm -rf is blocked by project policy."),
    (r"\brmdir\b[^\n]*(?:/s|-r)\b", "recursive directory removal is blocked by project policy."),
    (r"\bdel\b[^\n]*(?:/s|/q)\b", "bulk del is blocked by project policy."),
    (r"\bformat\b\s+[a-z]:", "disk format commands are blocked."),
    (r"\breg\s+delete\b", "registry deletion is blocked unless the user explicitly approves it."),
    (r"\bsc\s+delete\b", "service deletion is blocked unless the user explicitly approves it."),
    (r"\bshutdown\b|\brestart-computer\b", "shutdown/restart commands are blocked during agent work."),
]


def deny(reason: str) -> None:
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }
    }))


def main() -> int:
    try:
        payload = json.load(sys.stdin)
    except json.JSONDecodeError:
        return 0

    tool_input = payload.get("tool_input") or {}
    command = ""
    if isinstance(tool_input, dict):
        command = str(tool_input.get("command") or "")

    if not command:
        return 0

    for pattern, reason in BLOCKED_PATTERNS:
        if re.search(pattern, command, flags=re.IGNORECASE):
            deny(reason)
            return 0

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
