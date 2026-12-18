#!/usr/bin/env bash
# Crochet « Stop » de Claude Code (.claude/settings.json) : garde-fou contre les
# modifications oubliées. Si des fichiers sont modifiés sans être validés, ou si des
# commits ne sont pas encore dans origin/main, la fin du tour est bloquée une fois
# pour rappeler de publier (/publier) ou de noter la demande « prête » dans
# messagerie/demandes.md. Ignore exports/ et tests/captures/ (fichiers de travail).
input=$(cat)
# Deuxième passage (le rappel a déjà été fait) : on laisse finir.
case "$input" in *'"stop_hook_active":true'*|*'"stop_hook_active": true'*) exit 0;; esac

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/..}" 2>/dev/null || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

sales=$(git status --porcelain 2>/dev/null | grep -vE ' (exports|tests/captures)/' | head -n 8)
commits=""
if git rev-parse --verify -q origin/main >/dev/null; then
  commits=$(git log --oneline origin/main..HEAD 2>/dev/null | head -n 8)
fi
[ -z "$sales$commits" ] && exit 0

msg="Modifications non publiées."
[ -n "$sales" ] && msg="$msg Fichiers non validés : $(echo "$sales" | awk '{print $2}' | tr '\n' ' ')."
[ -n "$commits" ] && msg="$msg Commits absents de main : $(echo "$commits" | wc -l)."
msg="$msg Si la série demandée par le propriétaire est finie : publier avec /publier. Sinon : noter la demande « prête, pas en ligne » dans messagerie/demandes.md et le dire au propriétaire."
python3 -c 'import json,sys; print(json.dumps({"decision":"block","reason":sys.argv[1]}, ensure_ascii=False))' "$msg"
