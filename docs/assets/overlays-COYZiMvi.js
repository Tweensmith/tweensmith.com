const e=`# Overlays

Overlays sit above the page for a moment: a dialog, a sheet, a menu, a hint. Each one opens from the thing that asked for it. A Modal grows out of the button that opened it and shrinks back when it closes. A Drawer can be thrown closed, and the release decides by distance and speed. A Popover flips or slides before it would leave the screen, and its arrow keeps pointing at its anchor. The two dialogs trap focus, make the page behind inert, lock its scroll, and hand focus back when they close.

## Dialogs

- [Modal](/components/modal): Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.
- [Drawer](/components/drawer): Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.

## Menus

- [Dropdown Menu](/components/dropdown-menu): Action menu with nested submenus, checkbox items and typeahead.

## Popovers

- [Popover](/components/popover): Small non-modal panel anchored to your own trigger.
- [Tooltip](/components/tooltip): A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.
`;export{e as default};
