import argparse
import json
import os
import re
import subprocess
import sys
import tomllib
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SECRET_NAME_RE = re.compile(r"(api[_-]?key|secret|token|password|private[_-]?key|cookie)", re.I)


def run_git(args: list[str]) -> str:
    result = subprocess.run(["git", *args], cwd=ROOT, text=True, capture_output=True)
    if result.returncode != 0:
        return ""
    return result.stdout


def check(condition: bool, message: str, errors: list[str]) -> None:
    if not condition:
        errors.append(message)


def parse_files(errors: list[str]) -> None:
    hooks_path = ROOT / ".codex" / "hooks.json"
    config_path = ROOT / ".codex" / "config.toml"

    check(hooks_path.exists(), "missing .codex/hooks.json", errors)
    check(config_path.exists(), "missing .codex/config.toml", errors)

    if hooks_path.exists():
        json.loads(hooks_path.read_text(encoding="utf-8"))

    if config_path.exists():
        tomllib.loads(config_path.read_text(encoding="utf-8"))

    hosting_path = ROOT / ".openai" / "hosting.json"
    if hosting_path.exists():
        hosting = json.loads(hosting_path.read_text(encoding="utf-8"))
        check("project_id" in hosting, ".openai/hosting.json must include project_id", errors)
        for key in hosting:
            check(not SECRET_NAME_RE.search(key), ".openai/hosting.json must not contain secret-like keys", errors)


def check_staged_files(errors: list[str]) -> None:
    staged = run_git(["diff", "--cached", "--name-only"]).splitlines()
    forbidden_exact = {".env", ".env.local", ".env.production", ".env.development"}
    for name in staged:
        normalized = name.replace("\\", "/")
        base = os.path.basename(normalized)
        check(normalized not in forbidden_exact and base not in forbidden_exact,
              f"refusing to commit local secret file: {name}", errors)

        if normalized.endswith(".pem") or normalized.endswith(".key") or normalized.endswith(".p12"):
            errors.append(f"refusing to commit likely private key/certificate: {name}")


def check_git_config(errors: list[str]) -> None:
    branch = run_git(["branch", "--show-current"]).strip()
    check(
        branch in {"main", "master", ""} or branch.startswith("codex/"),
        f"unexpected branch name: {branch}",
        errors,
    )

    hooks_path = run_git(["config", "--get", "core.hooksPath"]).strip()
    check(hooks_path == ".githooks", "git core.hooksPath should be .githooks", errors)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--pre-commit", action="store_true")
    parser.add_argument("--ci", action="store_true")
    args = parser.parse_args()

    errors: list[str] = []
    parse_files(errors)
    check_git_config(errors)
    if args.pre_commit or args.ci:
        check_staged_files(errors)

    if errors:
        print("Environment validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Environment validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
