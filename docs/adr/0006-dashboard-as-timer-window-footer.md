# Dashboard is a footer strip under the timer

Supersedes the layout half of ADR-0005: the Timer window is no longer "timer on the left, Dashboard on the right". The window is 448×172 pt and stacks a title row (traffic lights, mode switch or running title, Entries and Settings icons), the timer body, and a full-width Dashboard footer reading "Today · Week · Month". Entries remains a sibling window, as ADR-0005 decided.

A wide, short window gives the clock digits and the Start/Pause action room on one row, and keeps the totals visible without a column competing with the timer. The traffic lights keep their regular macOS position; the 38 pt title row is only tall enough to center the mode switch, and the Entries and Settings icons align with the traffic lights rather than the row.

**Considered Options**: keep the right-hand column and only restyle it.

**Consequences**: idle and running share one fixed body layout (digits and actions on one row, a fixed-height meta row under it), so switching state crossfades content without moving the digits or buttons.
