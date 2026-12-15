#!/usr/bin/env bash
set -euo pipefail

# Official standalone installers for Codex CLI and Antigravity CLI (agy).
# Runs as remoteUser (vscode) and installs into ~/.local/bin.
cli_bin_dir="$HOME/.local/bin"
cli_staging_dir="$(mktemp -d)"
trap 'rm -rf "$cli_staging_dir"' EXIT
mkdir -p "$cli_bin_dir"

curl --fail --silent --show-error --location --retry 3 \
  https://chatgpt.com/codex/install.sh \
  --output "$cli_staging_dir/codex-install.sh"
CODEX_INSTALL_DIR="$cli_bin_dir" sh "$cli_staging_dir/codex-install.sh" </dev/null

curl --fail --silent --show-error --location --retry 3 \
  https://antigravity.google/cli/install.sh \
  --output "$cli_staging_dir/agy-install.sh"
bash "$cli_staging_dir/agy-install.sh" --dir "$cli_bin_dir" </dev/null

# Ensure ~/.local/bin is always in PATH for `docker exec -it --user vscode <container> /bin/bash --login`
for rc in "$HOME/.profile" "$HOME/.bashrc"; do
  if [ -f "$rc" ] && ! grep -q '\.local/bin' "$rc"; then
    printf '\nexport PATH="$HOME/.local/bin:$PATH"\n' >> "$rc"
  fi
done

"$cli_bin_dir/codex" --version
"$cli_bin_dir/agy" --version
