/**
 * Move window to the desktop number indicated, and then move to that desktop number
 * @param targetDesktop - Number (1 indexed) of the current desktop
 */
function moveToDesktopAndFocus(targetDesktop: number) {
  if ((targetDesktop <= 0) || (targetDesktop > workspace.desktops.length)) {
    print(`Didn't match requirements: target was ${targetDesktop} and length was ${workspace.desktops.length}`);
    return;
  }
  var window = workspace.activeWindow;
  if (window.moveable) {
    var newDesktop = workspace.desktops[targetDesktop - 1];
    window.desktops = [newDesktop];
    workspace.currentDesktop = newDesktop;
  }
}

type Mapping = {
  number: number,
  shortcut: string
}

var mappings: Mapping[] = [
  {
    "number": 1,
    "shortcut": "Meta+!"
  },
  {
    "number": 2,
    "shortcut": "Meta+@"
  },
  {
    "number": 3,
    "shortcut": "Meta+#"
  },
  {
    "number": 4,
    "shortcut": "Meta+$"
  },
  {
    "number": 5,
    "shortcut": "Meta+%"
  },
]

for (const mapping of mappings) {
  const num = mapping.number;
  const shortcut = mapping.shortcut;
  const text = `MoveWindowTo${num}AndFocus`
  const title = `Move Window to ${num} and Focus`;
  registerShortcut(text, title, shortcut, function () { moveToDesktopAndFocus(num) });
}

