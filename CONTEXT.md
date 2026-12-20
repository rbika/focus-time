# Focus Time

A macOS menu bar timer. Running time is recorded as focused time the user can review on Dashboard and in the Entries window, except Breaks.

**Entry**:
One contiguous stretch of focused time, bounded by a start and an end. A new or corrected Entry belongs to exactly one Calendar day. It is either **recorded** from a Start or Resume until Pause, Save of a running Interval, or natural completion, or **created** from the Entries window as a Manual entry. Persisted Entries are oldest-first by start, then by end. A new or corrected Entry is placed by start, not by when it was saved.

A recorded Interval produces an Entry when end is after start. A Manual entry is a draft until Save. After an Entry exists, start and end can be corrected (any duration is allowed as long as end is after start); a correction that would cross local midnight is a Midnight split — the existing Entry becomes the earliest piece, later pieces are new, Type is copied onto every piece. Type cannot be changed otherwise. An Entry can be deleted. All Entries can be deleted at once from Statistics. Resuming always begins a new Entry.

_Avoid: calling an Entry a Session. Log. Do not treat a same-second tap as an Entry. Do not reintroduce a duration skip. Do not treat last-saved as newest._

**Interval**:
The engine's in-flight stretch of running time, from the most recent Start or Resume until the next Pause, Save, Discard, Skip, or natural completion. An Interval is not persisted; when it ends it may produce an Entry. A Break Interval never produces an Entry. An Interval that ends in the same second it started does not produce an Entry. Only one Interval can exist at a time, and only while the engine status is `running`.

_Avoid: using "interval" and "entry" interchangeably. An Interval is ephemeral; an Entry is persisted._

**Active interval**:
The currently running Interval, if any (`status === running`). Its elapsed time is `intervalElapsedSecs` from the snapshot. Dashboard and the Entries list can incorporate the active interval into totals and the list as a temporary, non-persisted "running" entry, except when the Interval is a Break. In the Entries list it is pinned to the top of its Calendar day. When the Interval ends (pause, save, completion, discard, or Skip) the active interval vanishes and may be replaced by a recorded Entry. A Midnight split records the earlier piece and the active interval continues from that midnight, except during a Break, which is not recorded.

_Avoid: treating a paused engine as having an active interval — pause finalizes the Interval. Do not insert the running row by start among persisted Entries. Do not prepend it to the whole list._

**Ends at**:
The local clock time the current countdown Interval will complete. Shown on the running view while the engine status is `running`. While paused or Waiting, the same readout is `--:--` — there is no Ends at until Resume or Start. Stopwatch has no Ends at.

_Avoid: end time (that is an Entry's end). Deadline. Do not treat a paused or Waiting countdown as having an Ends at. Do not show it on Stopwatch._

**Started at**:
The local clock time the active Stopwatch Interval began. Shown on the running view while the engine status is `running`. Because Resume always begins a new Interval, Started at moves to the Resume time. While paused the readout is `--:--`. Only Stopwatch has Started at.

_Avoid: treating Started at as the first Start of the run. Do not show it on a countdown (that has Ends at)._

**Discard**:
Ending a running Interval without recording an Entry. The engine returns to Idle.

_Avoid: Delete (that removes a persisted Entry). Discard never touches existing Entries._

**Type**:
Timer, Stopwatch, Pomodoro, or Manual. Timer, Stopwatch, and Pomodoro are copied from the engine when an Interval is recorded. Pomodoro is only recorded from a Session, never a Break, and is shown with the tomato icon. Manual is only for entries created from the Entries window, shown with the square-pen icon.

_Avoid: treating Manual as an engine mode. The menu bar is Timer, Stopwatch, or Pomodoro._

**Pomodoro**:
The third engine mode, alongside Timer and Stopwatch. In this mode the engine runs Sessions and Breaks inside a Cycle.

_Avoid: treating Pomodoro as a Timer preset. Do not call a Break's Type Pomodoro — a Break has no Type._

**Session**:
The work phase of a Cycle: a countdown Interval in Pomodoro mode. The running title labels it Focus ("Focus · 25m"); everywhere else it is Session. Completing or saving one may produce an Entry of Type Pomodoro.

_Avoid: using Session for an Entry, a Timer Interval, or a Break._

**Break**:
A rest phase of a Cycle — Short break or Long break. A countdown Interval in Pomodoro mode that never produces an Entry and is not focused time. After every completed Session the next Break is a Short break, unless the Cycle has reached the configured number of Sessions, in which case it is a Long break.

_Avoid: treating a Break as focused time. Do not record a Break as an Entry._

**Cycle**:
The sequence of Sessions toward the next Long break. It returns to Session 1 when the Long break completes or is Skipped, and that Session is Waiting. Cancel also returns to Session 1, but leaves Waiting. Skip of a Short break does not reset the Cycle. The same Cycle is still the Cycle after Quit, and after switching away from Pomodoro mode while idle.

_Avoid: treating a Cycle as an Entry or as focused time._

**Waiting**:
The next phase of a Cycle is selected and has not started. Entered after a Session or Break completes, after Skip, and after a Long break returns to Session 1. Cancel leaves it; first picking Pomodoro is not Waiting. Survives Quit. A Session does not complete while the process is gone.

_Avoid: Idle for this. Do not treat Cancel's Session 1 as Waiting. Do not treat a relaunch as Cancel._

**Quit**:
The process ending. Always Pauses: an in-flight Interval becomes an Entry if end is after start (a Break still does not), remaining freezes, Cycle and Waiting stay as they are. Includes tray Quit Focus Time, ⌘Q, Install and restart, and relaunch after the process died while Running — that last case Pauses as of the last moment the Interval was known to be Running.

_Avoid: close, stop. Do not treat hiding the Timer window as Quit. Do not complete an Interval, fire a Notification, or play a Completion sound for time after the process is gone._

**Cancel**:
The running-view action that resets the Cycle to Session 1 and leaves Waiting. If a non-Break Interval is in flight and end is after start, Save or Discard first. A same-second Interval just resets. If a Break Interval is in flight, Discard immediately — no dialog. If already Waiting, only the Cycle is reset.

_Avoid: Skip (keeps the Cycle). Timer Reset._

**Skip**:
Ends a Break without recording an Entry and without resetting the Cycle. Available while a Break Interval is in flight and while Waiting on a Break. The next phase is Waiting — a Short break's following Session, or Session 1 after a Long break. Not available on a Session. Does not auto-start the next Session.

_Avoid: Cancel. Discard as the name of this action. Do not treat Skip as natural completion._

**Auto-start**:
Settings that start the next Break or the next Session when the current phase completes naturally. Does not apply to Skip. When the matching setting is off, that next phase is Waiting.

_Avoid: treating Skip as a finish that should auto-start._

**Entry editor**:
The Entries window surface where an Entry's start and end are written. Add entry and opening an existing Entry are the same surface. Escape and hiding the Entries window discard unsaved edits and return to the list.
_Avoid: add-entry screen, edit screen. Do not persist a draft on hide.__

**Manual entry**:
An Entry created from the Entries window rather than from a finished interval. Not persisted until Save. The entry editor has no Delete action while creating one.

**Focused time**:
The sum of Entry durations, regardless of type (Timer, Stopwatch, Pomodoro, or Manual). Breaks are not Entries and are not included.

**Timer window**:
The window opened and hidden by a tray left-click. It always shows a title row (mode switch while idle, running title otherwise), the timer below it, and Dashboard as a full-width footer strip. Settings, the Entries window, and the Update progress window are separate windows. A Notification click always shows and focuses this window — it never toggles hide, never closes siblings, and never moves focus into them. A leftover banner after quit relaunches the app and opens this window the same way. The relaunch after Install and restart also opens this window; an ordinary launch, including at login, does not. ⌘1 cycles Timer / Stopwatch / Pomodoro while idle or completed and not Waiting; it does not show or hide this window. Save or Discard overlays the timer and Dashboard; the title bar stays clickable.

_Avoid: main window. Do not treat Dashboard or the Entries list as views swapped inside this window. Do not treat a Notification click as ⌘1 or as a tray toggle. Do not cycle mode while running, paused, or Waiting._

**Dashboard**:
The footer strip of the Timer window: Today, This Week, and This Month focused-time totals (labelled Today, Week, Month), including the active interval except during a Break. While a non-break Interval is running, Today shows a live indicator. It is not a Period and has no year.

_Avoid: Stats. Do not treat Dashboard as its own window, as a tab, or as a list of Entries. Do not put an All entries control here._

**Entries window**:
The separate window that lists Entries, newest-first by start, grouped by Calendar day. Opened from the title-bar icon to the left of Settings — no keyboard shortcut, no tray item. ⌘, from this window opens Settings. Closing it hides the window; it stays mounted until quit. Add entry and the Entry editor live here. Hiding it while the editor is open discards unsaved edits and returns to the list. The selected Period is kept until Quit. While it is visible, Today and the Entries grouping are for the current Calendar day — never a previous one, even while a newer load is in flight.

_Avoid: Notes. Stats. Do not treat this as a view inside the Timer window. Do not spawn a second Entries window. Do not add a Show Entries shortcut._

**Stats**:
Retired as a UI surface. Focused time is reviewed on Dashboard and in the Entries window.
_Avoid: using Stats as the name of a view or window. Statistics is a group on General._

**Period**:
This week (the default), This month, or This year. The Entries list shows only Entries whose Calendar day falls in the selected Period; This week is the seven Calendar days from the current Week start. This year is first the last three calendar months (clipped to 1 Jan), then extended backward three calendar months at a time, and earlier years are not listed. The selected Period is kept until Quit.
_Avoid: all, all time, range. Dashboard totals are not a Period — they include Today and have no year. Do not treat This week as a Monday–Sunday ISO week._

**Settings**:
The separate preferences window, with tabs General, Timer, Pomodoro, Notifications, Shortcuts, and About. Opened from the Timer window gear, tray Settings…, or ⌘, from the Timer window or the Entries window. Closing it hides the window; it stays mounted until quit.

_Avoid: Settings view. Do not treat Settings as a view inside the Timer window. Statistics is a group on General, not this window._

**Available sheet**:
The window shown when a newer version exists. It names the latest version, the installed version, and the Release notes. Longer notes scroll; the window does not grow.

_Avoid: update available view, update dialog. Do not treat this as the Update progress window or the up-to-date sheet. Do not grow the window._

**Release notes**:
The changelog sections shown in the Available sheet, one per published version newer than the installed version, newest first. A version with no notes is omitted. If none remain, a single fallback line is shown.

_Avoid: changelog as the UI name. Do not show the installed version or older. Do not treat the latest version's notes as the full set. Do not insert empty version headings._

**Update progress window**:
The window shown after Install update from the Available sheet. It has four screens: Downloading (progress and Cancel; Cancel stays visible but disabled while the bar finishes filling), Ready to install (Later / Install and restart), Install failed, and Error (OK). The icon is shared; each screen swaps title, body, and a caption | actions row in one column beside it. Downloading puts bytes and Cancel on that row. Ready to install, Install failed, and Error leave the caption empty so actions sit alone — Error's message is the body, like Install failed. All four screens are the same size. Other update statuses do not show this window.

_Avoid: treating the bar-fill hold as its own screen. Do not treat this as the available sheet or the up-to-date sheet. Do not grow the window. Do not put Error's OK on the same row as the message._

**Install failed**:
The Update progress window screen after Install and restart fails. The downloaded update is still ready; Later and Install and restart stay available. The title stays Ready to install.

_Avoid: Error (that is a failed check or download). Ready to restart as a user-facing name._

**Notification**:
The native macOS banner shown when a Timer Interval, Session, or Break completes naturally, if Allow notifications is on. Clicking one — including a leftover banner after quit — opens the Timer window. The banner has no action buttons. Clicks only work when the app runs from a `.app` bundle; under `tauri dev` the banner still shows but a click does nothing.

_Avoid: Completion sound. Do not treat a click as ⌘1 or as a tray toggle._

**Completion sound**:
The sound played when a Timer Interval, Session, or Break completes naturally. Chosen in Settings → Notifications. None plays nothing.

_Avoid: alert, notification sound, chime. Not the notification banner._

**Statistics**:
The General Settings group for Week start and Reset statistics.
_Avoid: using Statistics as the name of a view. Stats is retired._

**Week start**:
The weekday a week begins on: Sunday or Monday. Chosen in Statistics. Default Monday. Dashboard This Week and Period This week are the seven local Calendar days from that weekday's midnight; changing Week start redefines This week immediately and does not rewrite Entries.
_Avoid: ISO week, locale first weekday, week starts on as a second concept._

**Reset statistics**:
Deleting every persisted Entry after confirmation. An active Interval is left running. Settings, presets, shortcuts, and the engine are left alone. The action stays available even when there are no Entries.
_Avoid: timer Reset (engine back to Idle). Do not treat this as Discard._

**Calendar day**:
The local-timezone midnight-to-midnight date an Entry belongs to, taken from its start time. A new or corrected Entry starts on that day; its end falls on that day or on the next local midnight. Dashboard totals and the Entries list both use this. Dashboard and a visible Entries window always follow the current Calendar day, not the Calendar day of an earlier load.

_Avoid: grouping by end time. Do not assume every persisted Entry already obeys the same-day bound. Do not require the end to fall on the start's date._

**Today**:
The current Calendar day: the Dashboard total and the Entries list group of that name. This Week and This Month are the current week and calendar month that contain Today.

_Avoid: treating a previous Calendar day's total as Today._

**Midnight split**:
Cutting a stretch of focused time at each local midnight so every resulting Entry belongs to one Calendar day. The earlier piece ends at the next local 00:00:00; the next piece starts at that same instant. For a running Interval, the engine records the earlier Entry and continues the Interval from that midnight; countdown remaining and stopwatch elapsed are unchanged. A Break that crosses midnight is not recorded; the Break Interval continues. For Save in the Entry editor, one start/end range becomes one Entry per Calendar day, silently: the existing Entry becomes the earliest piece, later pieces are new. Pieces are independent Entries. Entries persisted before this rule may still straddle until a later start/end correction; opening one without changing times does not split it. An Entry already ended at 23:59:59 stays that way until a later start/end correction; opening it without changing times does not move the end to the next midnight.

_Avoid: treating a midnight-crossing range as one Entry. Do not end the earlier piece at 23:59:59._
