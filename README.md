# Switch and Focus (KWin Script)

This is a simple KWin script for allowing you to move a window to a
numbered virtual desktop, and keep focus on that window.

It introduces the shortcuts `Meta+Shift+1` through to `Meta+Shift+5`
for performing this action.

## Installation

Before it can be installed, the JavaScript code needs to be generated from the TypeScript.

1. Clone the repo.
2. Run `tsc` on the repo. This should add files to `content/code`.
3. There are two choices:

   - Either copy-paste the repo, with the generated files to `~/.local/share/kwin/scripts`, or
   - Use `kpackagetool6`, with the command

   ```sh
   kpackagetool6 --type=KWin/Script -i <path-to-repo>
   ```

---
