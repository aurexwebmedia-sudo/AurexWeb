#!/usr/bin/env bash
set -euo pipefail

node_major() {
  node -p "Number(process.versions.node.split('.')[0])"
}

if [ "$(node_major)" -ge 22 ]; then
  exec "$@"
fi

use_node_22() {
  if [ -s "${NVM_DIR:-$HOME/.nvm}/nvm.sh" ]; then
    # shellcheck source=/dev/null
    source "${NVM_DIR:-$HOME/.nvm}/nvm.sh"
    nvm use 22 >/dev/null 2>&1 || nvm use >/dev/null 2>&1 || return 1
    return 0
  fi

  for dir in "$HOME/.nvm/versions/node"/v22.*; do
    if [ -x "$dir/bin/node" ]; then
      export PATH="$dir/bin:$PATH"
      return 0
    fi
  done

  return 1
}

if use_node_22 && [ "$(node_major)" -ge 22 ]; then
  exec "$@"
fi

echo "Node.js 22+ is required. Current: $(node -v)" >&2
exit 1
