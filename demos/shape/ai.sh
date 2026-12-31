#!/bin/sh
# Stands in for Claude Code: a question gets answer.txt, anything else the changes in ops.json.
here=$(cd "$(dirname "$0")" && pwd)
case "$(cat)" in *"Answer in the chat"*) cat "$here/answer.txt";; *) cat "$here/ops.json";; esac
