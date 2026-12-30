# RoomSnap

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=flat-square)](https://www.hacs.xyz/)
[![Live Sandbox](https://img.shields.io/badge/Live%20Sandbox-GitHub%20Pages-0ea5e9.svg?style=flat-square)](https://neural-tinker.github.io/room-snap/)
[![Zero Helpers](https://img.shields.io/badge/Home%20Assistant-Zero%20Helpers-18BCF2.svg?style=flat-square)](https://www.home-assistant.io/)
[![Version](https://img.shields.io/badge/version-v1.0.5-10b981.svg?style=flat-square)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Self-contained, zero-helper Home Assistant custom Lovelace card. Assemble and interact with a live 2.5D pure-SVG isometric wireframe of **a single room**, **a specific floor**, or **your entire multi-story home** directly from your existing Home Assistant **Floors**, **Areas**, and **Entities**—with zero external CAD tools, 3D WebGL libraries, or manual coordinate typing.

![RoomSnap Preview](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/room-snap-story.gif)

> **Try It Live in Your Browser (No Install Required):** Open the [**Interactive GitHub Pages Sandbox**](https://neural-tinker.github.io/room-snap/) to test **RoomSnap**, its Visual Editor, Sections 12-column grid sizing, and Light/Dark themes right in your browser.

---

## Installation

### Option 1: HACS / Home Assistant Marketplace (Recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=neural-tinker&repository=room-snap&category=plugin)

1. Open **HACS** (or **Settings → Marketplace** on Home Assistant `2026.11+`).
2. Search for **RoomSnap**, click **Download**, and reload your browser. HACS registers `/local/community/room-snap/room-snap.js` automatically.

### Option 2: Manual Installation

1. Download `room-snap.js` from the [latest release](https://github.com/neural-tinker/room-snap/releases/latest) and copy it to `<config>/www/community/room-snap/room-snap.js`.
2. In Home Assistant, go to **Settings → Dashboards → ⋮ (top right) → Resources** and add:
   - **URL:** `/local/community/room-snap/room-snap.js?v=1.0.5`
   - **Resource type:** `JavaScript Module`

---

## Features

- **Scales from Single Room (`target_room`) to Multi-Story Home (`target_floor` / `"all"`):**
  - **Single-Room View (`target_room`):** Lock a card instance to any Home Assistant Area (or custom room) for room subviews and bedside/wall-mounted tablets—complete with automatic viewport framing, complete 4/6-wall geometry, and projected shared interior doorways & locks.
  - **Per-Floor or Whole-Home View (`target_floor`):** Switch between floors sorted strictly by numeric `level`, inspect all stories simultaneously in **Exploded Isometric Stack** mode, or lock a dashboard tab to one floor.
- **Zero-Config First Render, Clean Simple-Only Defaults, Per-Room Climate Pills & Live Custom MDI Icons:** Bootstraps automatically from Home Assistant's Floor, Area, Device, and Entity registries onto a neat, non-overlapping isometric starter grid—auto-populating **only** simple everyday room controls (`light`, `switch`, non-config/non-restart `button`, `fan`, `climate`, `cover`, `lock`, `media_player`, and key `binary_sensor` classes, keeping `select.*`, `sensor.*`, `number.*`, diagnostics, and unadded scenes/scripts/helpers out of both Visible and Hidden by default)—with independent **Temperature & Humidity Floorplate Pills** and live Home Assistant MDI vector icons (`hass.entities[id].icon`, `attributes.icon`, and `<ha-icon>` / `<ha-state-icon>` vector paths).
- **Power-User `"Add Entity to Room"` Lookup Box, Hide/Unhide & Safe Hidden-List Deletion:** Search across all enabled Home Assistant entities, **Scenes**, **Scripts**, and **Helpers** (`+ Add entity, scene, script, or helper…`, showing both Friendly Name and exact `entity_id` with `In Area`, `Scene`, `Script`, and `Helper` badges) inside any room's Detail Inspector (including custom unlinked rooms) to mount custom wall-switch pins (e.g. turning on 2 of 4 room lamps at 40% brightness). Manually added pins can be hidden (`👁`) and unhidden seamlessly between **Visible** and **Hidden**, while a **Trash (`🗑`)** icon (with a 2-step **Confirmation Popup**) appears on **Hidden** list items only to prevent accidental deletion on active pins.
- **100% Standalone (Zero Helpers Required by Card):** Requires zero external `input_number`, `input_boolean`, `input_select`, or YAML helper packages for card configuration.
- **In-Card Spatial Build Mode (Parts Box + Red/Green Snap + Locked-Until-Move + Undo/Redo/Cancel):**
  - **Left-Side Parts Box & Independent `"L"` / `"T"` Arm & Stem Resizing:** Spawn or drag **`Room (Rect)`**, **`Room ("L")`** (`l-ne`, `l-nw`, `l-se`, `l-sw`), **`Room ("T")`** (`t-s`, `t-n`, `t-e`, `t-w`), **`Stairs`**, **`Door`**, **`Window`**, **`Control Panel`**, or unplaced **Home Assistant Areas** via the **`+`** button on each part. Both `"L"` and `"T"` rooms feature **polygon-anchored handles** (including diamond inner-notch corner handles) and Room Inspector sub-dimension inputs (`Stem Length`, `Stem Width`, `West/North Arm`, `East/South Arm`, `Notch Width/Depth`) so you can extend any single arm, leg, or stem independently without distorting the rest of the room.
  - **Quick Access `"Control Panel"` Corner HUD (`0` or `1` per Card):** Add a singleton floating **Control Panel** from the Parts Box (`top-left` default) or snap it to any of the **4 screen corners** (`top-left`, `top-right`, `bottom-left`, `bottom-right`—never placed on the isometric grid). Hovers stationary over the floorplan while zooming/panning, scales responsively across mobile portrait, mobile landscape, and desktop web browsers, shrinks down to a compact corner icon via its **Hide** button (clicking the corner icon reopens it), shows a room selector dropdown when multiple rooms exist (or direct clickable entity icons + short names on single-room views), and provides **panel-only** `↑` / `↓` reordering and `👁` hide/unhide in its Build Mode Detail Inspector without altering 2.5D room pins.
  - **Per-Room Climate (Temp & Humidity) Toggles at Top of Room Inspector:** Toggle **`Show Temp Pill`** (`show_temp_pill`) and **`Show Humidity Pill`** (`show_humidity_pill`) independently right at the top of each room's Detail Inspector—automatically hiding either option whenever that climate sensor does not exist in the room.
  - **Red / Green Placement Validation:** Active parts glow **Green** on valid grid spots or walls (with live neighbor alignment guides and door swing-side preview) and **Red** when overlapping rooms, off-wall, or on disallowed walls.
  - **Locked-in-Place Pan Safety + `"✥ Move"`:** Placed rooms, stairs, doors, and windows stay locked against accidental pan-drags; click any item to open its **Right Detail Inspector**, then click **`✥ Move`** whenever you want to slide or reposition it (`Esc` cancels back to its prior spot).
  - **2.5D Interior & Exterior Wall Selection + Open-Passage Hidden Walls:** Click any interior shared wall or exterior wall directly to open the **Wall Detail Inspector**, inspect openings on that wall, add doors/windows with 1 click, or toggle **Hidden (Open Passage)** for open-concept archways and entryways that open directly into an adjacent room without a doorway—honored symmetrically on both rooms in View Mode while keeping a clickable dashed border in Build Mode.
  - **Compact Closet Selection & Live Room Switcher:** Select `1x1` closets and small utility rooms effortlessly via the **Room Inspector Header Switcher** dropdown, the Build Toolbar **Select Room…** jumper, **`Inspect <Room> →`** chips on adjacent walls, or the centered room-select target on compact rooms.
  - **Cardinal Wall Attachment, Per-Surface Alignment, Per-Entity Tap Override & Scroll-Stable Ordering:** Attach entity pins to **Ceiling**, **North Wall**, **East Wall**, **South Wall**, **West Wall**, or **Floor** (`wall_n`, `wall_e`, `wall_s`, `wall_w` mount flush along that wall and slide along the wall when dragged), reorder multiple ceiling lights, wall switches, or floor sensors within each surface section using **`↑` / `↓`** (with locked sidebar scroll position across repeated clicks), choose alignment/layout per surface (`Even Spread`, `Align Left`, `Align Center`, `Align Right`, or `Both Ends` on Walls; `Auto Grid`, `Align Left`, `Align Center`, `Align Right`, `Align Top`, `Align Bottom`, `4 Corners`, `Left → Right`, `Top → Bottom`, `Along N/S`, or `Along W/E` on Floor & Ceiling), and click the rotating action icon next to any entity's **Hide (`👁`)** button to cycle per-entity tap overrides (`Toggle`, `More Info`, `Do Nothing`, or `Global Default`).
  - **Build-Mode-Only Grid & `"N"`, `"S"`, `"E"`, `"W"` Compass + Quick Parts Toolbox Checkboxes:** Displays the isometric blueprint reference grid and zoomable `N / S / E / W` cardinal badges exclusively while in **Build Mode** (with quick **`Grid lines`** and **`Compass`** checkboxes pinned right beneath the **Parts** toolbox), automatically hiding both in View Mode and excluding them from View Mode **`Fit`** framing so your rooms fill the card cleanly.
  - **Build Mode `"Lock Zoom"` & Automatic Reopen Framing (`lock_zoom`, `locked_zoom`, `locked_center`):** Click **`Lock Zoom`** next to **`Fit`** in Build Mode to lock your exact zoom level and focal framing when exiting Build Mode; family members can still zoom/pan freely while viewing the card, and the next time the card is opened (or after an idle kiosk timeout) it automatically returns to that locked zoom (or defaults to **`Fit`** when unlocked).
- **Architectural Doorways with Dual Contact + Lock Sensors & Exterior Swings:**
  - Drag a **Door** from the Parts Box onto any interior shared wall or exterior wall (including L-shaped room notch walls and multi-door shared walls).
  - Choose **Left Hinge**, **Right Hinge**, or **Sliding** style, and pick which room it swings into—including **Exterior (Outside)** for front/back/patio doors.
  - Bind **both** an Open/Closed sensor (`door_entity`: `binary_sensor` or `cover`) and a Deadbolt/Lock entity (`lock_entity`: `lock.*` or `binary_sensor[device_class=lock]`), with a configurable `default_state` (`"open"` by default) when no contact sensor is attached.
- **Windows with Dual Contact + Motorized Shade/Blind Sensors (`windows[]`):**
  - Drag a **Window** from the Parts Box onto any exterior wall (or switch any exterior wall opening between **Doorway** and **Window**) spanning cleanly between sill and lintel height.
  - Bind **both** an Open/Closed window sensor (`window_entity`: `binary_sensor`, defaulting to `"closed"` when unset) and a Shades/Blinds entity (`shade_entity`: `cover.*`, rendering proportional louver drop from `current_position` `%` and toggling shades on tap).
- **Double-Height (2x Floor) Rooms & Enforced 2nd-Floor Upper Windows (`spans_two_floors`):**
  - Toggle **Double-Height Ceiling (2x Floors)** on vaulted rooms (like a 2-story Living Room or Foyer) to project a synced **Open to Below** upper perimeter onto the 2nd floor.
  - High clerestory windows snap cleanly onto the 2nd-floor upper wall (`upper_windows[]`—including a 1-click **Move to 2nd-Floor Upper Wall** promoter from Floor 1) while automatically surfacing the 1st-floor room's window & shade entities in the 2nd-floor Window Inspector and suppressing duplicate 1st-floor pins.
- **Schematic Staircases (`Stairs` Part & `room_type: "stairs"`):**
  - Drop a **`Stairs`** part from the Parts Box (no HA Area or sensors required) or convert an existing hallway/stairwell Area to `Stairs` (`N`/`E`/`S`/`W`, `UP`/`DN`, enclosed behind a basement/hallway door or open railing, 1-click **Mirror Landing** onto the connected floor, and View Mode tap-to-switch-floor). *(Note: Spiral staircases are intentionally out of scope.)*
- **Role-Based Admin Access, Configurable Tap/Hold Actions, Tamper-Proof Kiosk Lock, Blueprint Copy & Config Export:**
  - **Automatic Non-Admin Protection & Top-of-Drawer Admin Lock (`admin_lock: true`):** Family, guest, and dedicated non-admin tablet accounts (`hass.user.is_admin !== true`) automatically receive a pure, read-only **Display View**—hiding both the **Build** button and the **Settings Gear**, locking out card configuration via the top-of-drawer **Admin Lock** toggle (visible exclusively to Home Assistant Admins), blocking spatial edits, and purging stale `localStorage` overrides so non-admin devices always track the server layout.
  - **MDI-First `<ha-icon>` Chrome, Top-Layer Home Assistant Modals & Companion App Haptics (`haptics: true`):** Every card toolbar, HUD control, Parts Box action, Placement Banner, and Detail Inspector button renders crisp Material Design Icons (`<ha-icon icon="mdi:...">`) with hover tooltips and ARIA labels (while keeping descriptive labels in the Settings Drawer). Room summaries and 2-step sensitive-action confirmations open inside native-themed Top-Layer `<dialog class="ha-modal">` sheets, paired with optional iOS/Android Home Assistant Companion App haptic feedback (`haptics: true`).
  - **`Save & Lock` + Drawer Build Launcher:** Click **Save & Lock** in Build Mode to hide the on-canvas **Build** button once setup is complete (preventing accidental taps on your own phone), while Admins can still launch **Spatial Build Mode** in 1 click from inside the **Settings Gear** drawer.
  - **Admin-Logged-In Wall-Tablet Lock (`gear_visibility: "hidden"`):** Hide even the corner Settings Gear on wall-mounted tablets running under an Admin account; reconfigure anytime via Home Assistant's native Dashboard **Edit** mode.
  - **1-Click Floorplan Blueprint Copy:** Copy `rooms`, `shared_doorways`, and `entity_overrides` from any existing `room-snap` card into the wall-tablet or single-room subview card you are editing via `config-changed`—without overwriting per-card display/kiosk settings or rewriting other dashboards.
  - **1-Click Config Export (`Download Config` & `Copy Config`):** Export your live sanitized card configuration as **YAML** or **JSON** from either the Settings Gear drawer or the visual card editor via direct-gesture `Blob` download (`room-snap-<card_id>.yaml`/`.json`) or Companion-App-safe clipboard copy.
  - **Configurable Entity Tap & Hold Actions + Wall-Tablet Safety Polish:** Entity pins default to opening Home Assistant's **More Info** GUI on tap (`entity_tap_action: "more-info"`) and **Toggle** on hold (`entity_hold_action: "toggle"`), with global Tap & Hold dropdowns (`More Info`, `Toggle`, `Do Nothing`) in the Settings Drawer plus per-entity overrides, 2-step confirmation for deadbolt locks and garage/gate doors (`confirm_sensitive_actions`), optional `hass-more-info` suppression (`allow_more_info: false`), and automatic idle camera/floor reset (`kiosk_reset_seconds`).
- **High-Contrast Native Edit Mode + Live Settings Gear + Safe Card-Owned Persistence:** Configure card parameters from Home Assistant's card editor (`config-changed`) or live via the Admin **Settings Gear** drawer and **Spatial Build Mode** with automatic dark/light surface contrast adaptation (`>= 9:1` WCAG AAA), keeping live View Mode state in card-owned Home Assistant frontend storage (`frontend/set_system_data` / `frontend/subscribe_system_data` under `room_snap_card_<card_id>`) with a `localStorage` fallback—never rewriting host or peer dashboards.

---

## Usage

To display **only a single room** on a room-specific subview or bedside tablet:

```yaml
type: custom:room-snap
target_room: kitchen
height_mode: fixed
card_height: 420
```

To lock a **wall-mounted kiosk tablet** (even if logged into an Admin account) with idle view auto-reset and 2-step lock/garage confirmation:

```yaml
type: custom:room-snap
enable_build_button: false
gear_visibility: hidden
confirm_sensitive_actions: true
allow_more_info: false
kiosk_reset_seconds: 60
```

To lock an instance to a single floor on a floor-specific dashboard:

```yaml
type: custom:room-snap
title: Upstairs Floorplan
target_floor: second_floor
height_mode: auto
```

---

## Configuration

Add **RoomSnap** from the Home Assistant **Add Card** picker, tune settings visually in **Edit Mode** or the in-card **Settings Gear** drawer, or configure it in YAML.

### Minimal YAML

```yaml
type: custom:room-snap
```

### Full YAML Configuration

```yaml
type: custom:room-snap
# card_id: roomsnap_abc1234  # Optional; auto-generated per card instance when omitted
admin_lock: true
title: Home Floorplan
show_header: true
haptics: true
height_mode: auto
card_height: 520
target_floor: all
target_room: all
default_view_mode: single
grid_snap: 0.5
wall_height: 1.4
front_wall_opacity: 0.28
lock_zoom: false
locked_zoom: 1
locked_center: null
show_grid: true
show_compass: true
show_room_labels: true
show_climate_pills: true
ambient_lighting: true
gear_visibility: admin
enable_build_button: true
confirm_sensitive_actions: true
allow_more_info: true
kiosk_reset_seconds: 0
room_tap_action: summary
entity_tap_action: more-info
entity_hold_action: toggle
control_panel: null
rooms: {}
entity_overrides: {}
shared_doorways: {}
```

### YAML Options

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `card_id` | `string` | Auto-generated | Unique card instance ID used for card-owned Home Assistant frontend storage (`room_snap_card_<card_id>`) & `localStorage` fallback. |
| `admin_lock` | `boolean` | `true` | Top-of-drawer Home Assistant Admin Lock (`true` restricts card settings & Settings Gear access strictly to `hass.user.is_admin === true`). |
| `title` | `string` | `"Home Floorplan"` | Title displayed in the top-left header pill (auto-displays the Room Name when `target_room` is set and `title` is default). |
| `show_header` | `boolean` | `true` | Show or hide the floating title pill. |
| `haptics` | `boolean` | `true` | Enable or mute tactile feedback (`window` `CustomEvent("haptic")`) in the Home Assistant iOS/Android Companion App. |
| `height_mode` | `string` | `"auto"` | `"auto"` (full-screen in Panel & Cast views), `"fullscreen"`, or `"fixed"`. |
| `card_height` | `number` | `520` | Fixed viewport height in pixels (`260..900`) when not in full-screen mode. |
| `target_floor` | `string` | `"all"` | `"all"` (interactive floor switcher & stack) or a specific Home Assistant `floor_id`. |
| `target_room` | `string` | `"all"` | `"all"` (floorplan view) or a specific Home Assistant `area_id` / custom `roomId` for single-room view. |
| `default_view_mode` | `string` | `"single"` | Initial multi-floor presentation (`"single"` or `"exploded"`). |
| `grid_snap` | `number` | `0.5` | Build Mode snap increment in world units (`0.25`, `0.5`, or `1`). |
| `wall_height` | `number` | `1.4` | Default extruded wall height in world units (`0.6..2.8`). |
| `front_wall_opacity` | `number` | `0.28` | Opacity of front-facing South/East cutaway walls (`0.08..0.64`). |
| `lock_zoom` | `boolean` | `false` | Lock initial/reopen zoom to `locked_zoom` (captured via **Lock Zoom** in Build Mode); when `false`, defaults to `fitToScreen()`. |
| `locked_zoom` | `number` | `1` | Saved zoom level (`0.3..3.5`) applied on Build exit and card open when `lock_zoom` is `true`. |
| `locked_center` | `object \| null` | `null` | Optional `{ sx, sy }` isometric stage focal center captured alongside `locked_zoom` in Build Mode. |
| `show_grid` | `boolean` | `true` | Render the isometric blueprint reference grid in **Build Mode** (always hidden in View Mode and excluded from View Mode `Fit`). |
| `show_compass` | `boolean` | `true` | Render zoomable `N`, `S`, `E`, `W` cardinal markers in **Build Mode** (always hidden in View Mode and excluded from View Mode `Fit`). |
| `show_room_labels` | `boolean` | `true` | Show Area names on room floorplates. |
| `show_climate_pills` | `boolean` | `true` | Master toggle for room Temperature & Humidity pills and active heating/cooling border accents. |
| `ambient_lighting` | `boolean` | `true` | Tint room floorplates and render radial halos when room lights are on. |
| `gear_visibility` | `string` | `"admin"` | Who sees the live Settings Gear (`"admin"`, `"hidden"` for Edit-Mode-only kiosk lock, or `"everyone"` when `admin_lock: false`). |
| `enable_build_button` | `boolean` | `true` | Show the on-canvas **Build** button to Admins (use **Save & Lock** or set `false` once finished). |
| `confirm_sensitive_actions` | `boolean` | `true` | Require 2-step confirmation before unlocking deadbolts (`lock.*`) or toggling garage/gate doors (`cover.*`). |
| `allow_more_info` | `boolean` | `true` | Kiosk guard allowing `hass-more-info` dialogs (`false` suppresses More-Info dialogs on locked kiosk tablets). |
| `kiosk_reset_seconds` | `number` | `0` | Seconds of View Mode idle inactivity before auto-resetting floor, Control Panel state, & locked zoom / `fitToScreen()` (`0`, `30`, `60`, `120`, or `300`). |
| `room_tap_action` | `string` | `"summary"` | View Mode room tap behavior (`"summary"`, `"toggle_lights"`, or `"none"`). |
| `entity_tap_action` | `string` | `"more-info"` | Default View Mode tap action on room entity pins & Control Panel buttons (`"more-info"`, `"toggle"`, or `"none"`). |
| `entity_hold_action` | `string` | `"toggle"` | Default View Mode long-press hold action on room entity pins & Control Panel buttons (`"toggle"`, `"more-info"`, or `"none"`). |
| `control_panel` | `object \| null` | `null` | Optional singleton corner quick-access HUD (`{ corner?: "top-left" \| "top-right" \| "bottom-left" \| "bottom-right", start_minimized?: boolean, default_room?: string, entity_overrides?: { [entityId]: { visible?: boolean, order?: number } } }`; also accepts `true` or a corner string). |
| `rooms` | `object` | `{}` | Portable map of per-Area/custom/stair geometry, `show_label`, `show_temp_pill`, `show_humidity_pill`, `surface_layouts`, `ceiling_layout`, `hidden_walls`, `spans_two_floors`, `doorways`, `windows`, and `upper_windows`. |
| `entity_overrides` | `object` | `{}` | Portable map of entity visibility (`visible`), manually pinned entities (`manual: true`), hidden-list exclusions (`excluded: true`), surface attachment (`ceiling`, `wall_n`, `wall_e`, `wall_s`, `wall_w`, `floor`), `order`, per-entity `tap_action` / `hold_action` overrides, and normalized `(rx, ry)` offsets. |
| `shared_doorways` | `object` | `{}` | Portable map of interior partition doorways or open passages (`hidden: true`) keyed by adjacent Area pair. |

---

## License

Released under the [MIT License](./LICENSE).
