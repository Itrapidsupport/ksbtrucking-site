# usage: bash scripts/deploy.sh "message"   (preview repo only; never touches ksbtrucking.com)
set -e
cd "$(dirname "$0")/.."
TOKEN=$(grep -iE "GITHUB_TOKEN|GH_TOKEN" /Users/jessica/openclaw-import/workspace/.env | head -1 | cut -d= -f2- | tr -d '"'\')
[ ${#TOKEN} -eq 40 ] || { echo "bad token"; exit 1; }
D=/Users/jessica/.hermes/cache/scratch/ksb-preview-deploy-$(date +%s)
git clone -q "https://x-access-token:${TOKEN}@github.com/NaukhanGreenwin/ksb-trucking-preview.git" "$D" 2>/dev/null || { mkdir -p "$D"; cd "$D"; git init -q -b main; git remote add origin "https://x-access-token:${TOKEN}@github.com/NaukhanGreenwin/ksb-trucking-preview.git"; cd - >/dev/null; }
rsync -a --delete --exclude .git dist/ "$D"/
cd "$D"
git config user.email "nauman.khan@itrapidsupport.com"; git config user.name "NaukhanGreenwin"
git add -A
git commit -q -m "${1:-update}" || echo "nothing to commit"
git push -q origin main 2>&1 | grep -v -- '-25308' || true
echo "local $(git rev-parse HEAD)"; echo "remote $(git ls-remote origin main | cut -f1)"
