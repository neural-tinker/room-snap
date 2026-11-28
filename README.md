# RoomSnap

[![HACS Custom](https://img.shields.io/badge/HACS-Pending%20Approval%20(Custom%20Repo)-f59e0b.svg?style=flat-square)](https://www.hacs.xyz/)
[![Zero Helpers](https://img.shields.io/badge/Home%20Assistant-Zero%20Helpers-18BCF2.svg?style=flat-square)](https://www.home-assistant.io/)
[![Version](https://img.shields.io/badge/version-v1.0.3-10b981.svg?style=flat-square)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Casual-first 2.5D isometric wireframe floorplan and single-room spatial dashboard.

![RoomSnap Feature Story](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/room-snap-story.gif)

> **Full Live-Action Walkthrough Video:** Watch simulated clicks, live control adjustments, and interactive transitions in [`room-snap-story.mp4`](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/room-snap-story.mp4).

---

## Highlights

- **Scales from Single-Room Tablet (`target_room`) to Multi-Story Home (`target_floor` / `"all"`):** Bootstraps automatically from Home Assistant **Floors**, **Areas**, **Devices**, and **Entities**—supporting isolated single-room views with projected shared doorways, interactive floor tabs, and **2-Story Exploded Isometric Stack** views (`spans_two_floors` `Open to Below` volumes + rectilinear `UP`/`DN` staircases).
- **In-Card Spatial Build Mode (Zero CAD or External Tools):** Snap **Rectangular**, **`"L"`-Shaped**, and **`"T"`-Shaped** rooms, **Stairs**, **Doors** (dual contact + deadbolt lock sensors), **Windows** (dual contact + motorized shade `%` louver drop), open-passage hidden walls, and 6-surface entity pins (`Ceiling`, `N/E/S/W Walls`, `Floor`) with live **Red / Green** snap validation, `Lock Zoom` framing, Scene/Script/Entity lookup, and Undo/Redo safety.
- **Stationary Corner `"Control Panel"` HUD & Kiosk Safety:** Optional singleton 4-corner quick-access HUD (`control_panel`) with room switcher or single-room short-name medallions, automatic non-admin read-only protection (`hass.user.is_admin`), 2-step deadbolt/garage confirmation, 1-click read-only cross-dashboard blueprint copy (`Copy Layout Into This Card`), and YAML/JSON config export.
- **100% Self-Contained (Zero Helpers), Safe Card-Owned Persistence & Cast Ready:** Single-file ES module (`room-snap.js`) with zero `input_*` helper dependencies, `<room-snap-editor>` in HA Edit Mode (`config-changed`) and the **Live Settings Gear** drawer (`room_snap_card_<card_id>` frontend storage + `localStorage` fallback with `0` `lovelace/config/save` dashboard rewrites), zero-lag `<hui-card-picker>` static preview, 12-column Sections sizing, and full-screen Panel & Google Cast scaling.

---

## 5-Part Feature Story

### 1. 2.5D Isometric Floorplan & Corner Control Panel

Zero-helper 2.5D isometric home floorplan featuring L-shaped rooms, open-passage archways, dual contact/deadbolt doors, motorized window shades, Temp & Humidity climate pills, warm ambient room glow, and the stationary corner Control Panel.

![2.5D Isometric Floorplan & Corner Control Panel](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/01-hero-overview.png)

### 2. Spatial Build Mode, Parts Box & Room Entity Inspector

In-card Spatial Build Mode unveiling the Left Parts Box (`Room (Rect)`, `Room ("L")`, `Room ("T")`, `Stairs`, `Door`, `Window`, `Control Panel`, and unplaced HA Areas), isometric reference grid + `N/S/E/W` compass, `Lock Zoom` framing, and the Right Room Detail Inspector with live Scene/Entity lookup and per-surface pin ordering.

![Spatial Build Mode, Parts Box & Room Entity Inspector](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/02-spatial-build-inspector.png)

### 3. Single-Room Tablet View & 2-Step Deadbolt Guard

Lock any card instance to a single Home Assistant Area (`target_room: "living_room"`) for bedside or room-subview tablets with projected shared doorways & open passages, motorized shade louver drop, single-room Control Panel medallions, and 2-step confirmation before unlocking deadbolts.

![Single-Room Tablet View & 2-Step Deadbolt Guard](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/03-single-room-kiosk-guard.png)

### 4. Live 60fps Settings Gear Drawer & Safe Persistence

High-contrast in-card visual editor (`<room-snap-editor>`) with Spatial Build Mode launcher, real Floor/Area selectors, live 60fps wall height & cutaway opacity sliders, 1-click read-only blueprint copy, YAML/JSON config export, and safe card-owned persistence (`0` dashboard rewrites).

![Live 60fps Settings Gear Drawer & Safe Persistence](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/04-live-settings-drawer.png)

### 5. Full-Screen 2-Story Exploded Panel & Google Cast Display

Automatic edge-to-edge full-viewport layout in Home Assistant Panel views and Google Cast receivers (`default_view_mode: "exploded"`), framing both Main Floor and Upper Level (`Open to Below` vaulted Living Room, `UP`/`DN` staircases, Reading Loft, and Primary Suite) alongside the docked corner Control Panel.

![Full-Screen 2-Story Exploded Panel & Google Cast Display](https://raw.githubusercontent.com/neural-tinker/room-snap/main/dist/05-fullscreen-panel-cast.png)

---

## Installation

### Option 1: Manual Installation

1. Download `room-snap.js` from the [latest release](https://github.com/neural-tinker/room-snap/releases/latest) and copy it to `<config>/www/community/room-snap/room-snap.js`.
2. In Home Assistant, go to **Settings → Dashboards → ⋮ (top right) → Resources** and add:
   - **URL:** `/local/community/room-snap/room-snap.js?v=1.0.3`
   - **Resource type:** `JavaScript Module`

### Option 2: HACS / Home Assistant Marketplace — Custom Repository *(Pending Default Catalog Approval)*

> **Note:** Built-in catalog search in HACS / Home Assistant Marketplace is currently **pending [`hacs/default`](https://github.com/hacs/default) review**. Until merged into the default catalog, add this repository as a Custom Repository:

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=neural-tinker&repository=room-snap&category=plugin)

1. Open **HACS** (or **Settings → Marketplace** on Home Assistant `2026.11+`).
2. Open **⋮ (top right) → Custom repositories**, paste `https://github.com/neural-tinker/room-snap`, select type **Dashboard** (*Plugin*), and click **Add**.
3. Select **RoomSnap**, click **Download**, and reload your browser. HACS registers `/local/community/room-snap/room-snap.js` automatically.

---

## Quick Start

Add **RoomSnap** directly from the Home Assistant **Add Card** picker, or use minimal YAML:

```yaml
type: custom:room-snap
```

---

## Configuration Options

Every setting can be adjusted visually in **Edit Mode**, live via the corner **Settings Gear** drawer, or in YAML:

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `card_id` | `string` | Auto-generated | Unique card instance ID used for card-owned Home Assistant frontend storage (`room_snap_card_<card_id>`) & `localStorage` fallback. |
| `title` | `string` | `"Home Floorplan"` | Title displayed in the top-left header pill (auto-displays the Room Name when `target_room` is set and `title` is default). |
| `show_header` | `boolean` | `true` | Show or hide the floating title pill. |
| `height_mode` | `string` | `"auto"` | `"auto"` (full-screen in Panel & Cast views), `"fullscreen"`, or `"fixed"`. |
| `card_height` | `number` | `520` | Fixed viewport height in pixels (`260..900`) when not in full-screen mode. |
| `target_room` | `string` | `"all"` | `"all"` (floorplan view) or a specific Home Assistant `area_id` / custom `roomId` for single-room view. |
| `target_floor` | `string` | `"all"` | `"all"` (interactive floor switcher & stack) or a specific Home Assistant `floor_id`. |
| `default_view_mode` | `string` | `"single"` | Initial multi-floor presentation (`"single"` or `"exploded"`). |
| `grid_snap` | `number` | `0.5` | Build Mode snap increment in world units (`0.25`, `0.5`, or `1`). |
| `wall_height` | `number` | `1.4` | Default extruded wall height in world units (`0.6..2.8`). |
| `front_wall_opacity` | `number` | `0.28` | Opacity of front-facing South/East cutaway walls (`0.08..0.64`). |
| `room_tap_action` | `string` | `"summary"` | View Mode room tap behavior (`"summary"`, `"toggle_lights"`, or `"none"`). |
| `entity_tap_action` | `string` | `"more-info"` | Default View Mode tap action on room entity pins & Control Panel buttons (`"more-info"`, `"toggle"`, or `"none"`). |
| `entity_hold_action` | `string` | `"toggle"` | Default View Mode long-press hold action on room entity pins & Control Panel buttons (`"toggle"`, `"more-info"`, or `"none"`). |
| `gear_visibility` | `string` | `"admin"` | Who sees the live Settings Gear (`"admin"`, `"hidden"` for Edit-Mode-only kiosk lock, or `"everyone"`). |
| `kiosk_reset_seconds` | `number` | `0` | Seconds of View Mode idle inactivity before auto-resetting floor, Control Panel state, & locked zoom / `fitToScreen()` (`0`, `30`, `60`, `120`, or `300`). |
| `lock_zoom` | `boolean` | `false` | Lock initial/reopen zoom to `locked_zoom` (captured via **Lock Zoom** in Build Mode); when `false`, defaults to `fitToScreen()`. |
| `locked_zoom` | `number` | `1` | Saved zoom level (`0.3..3.5`) applied on Build exit and card open when `lock_zoom` is `true`. |
| `locked_center` | `object \| null` | `null` | Optional `{ sx, sy }` isometric stage focal center captured alongside `locked_zoom` in Build Mode. |
| `show_grid` | `boolean` | `true` | Render the isometric blueprint reference grid in **Build Mode** (always hidden in View Mode and excluded from View Mode `Fit`). |
| `show_compass` | `boolean` | `true` | Render zoomable `N`, `S`, `E`, `W` cardinal markers in **Build Mode** (always hidden in View Mode and excluded from View Mode `Fit`). |
| `show_room_labels` | `boolean` | `true` | Show Area names on room floorplates. |
| `show_climate_pills` | `boolean` | `true` | Master toggle for room Temperature & Humidity pills and active heating/cooling border accents. |
| `ambient_lighting` | `boolean` | `true` | Tint room floorplates and render radial halos when room lights are on. |
| `enable_build_button` | `boolean` | `true` | Show the on-canvas **Build** button to Admins (use **Save & Lock** or set `false` once finished). |
| `confirm_sensitive_actions` | `boolean` | `true` | Require 2-step confirmation before unlocking deadbolts (`lock.*`) or toggling garage/gate doors (`cover.*`). |
| `allow_more_info` | `boolean` | `true` | Kiosk guard allowing `hass-more-info` dialogs (`false` suppresses More-Info dialogs on locked kiosk tablets). |
| `control_panel` | `object \| null` | `null` | Optional singleton corner quick-access HUD (`{ corner?: "top-left" \| "top-right" \| "bottom-left" \| "bottom-right", start_minimized?: boolean, default_room?: string, entity_overrides?: { [entityId]: { visible?: boolean, order?: number } } }`; also accepts `true` or a corner string). |
| `rooms` | `object` | `{}` | Portable map of per-Area/custom/stair geometry, `show_label`, `show_temp_pill`, `show_humidity_pill`, `surface_layouts`, `ceiling_layout`, `hidden_walls`, `spans_two_floors`, `doorways`, `windows`, and `upper_windows`. |
| `entity_overrides` | `object` | `{}` | Portable map of entity visibility (`visible`), manually pinned entities (`manual: true`), hidden-list exclusions (`excluded: true`), surface attachment (`ceiling`, `wall_n`, `wall_e`, `wall_s`, `wall_w`, `floor`), `order`, per-entity `tap_action` / `hold_action` overrides, and normalized `(rx, ry)` offsets. |
| `shared_doorways` | `object` | `{}` | Portable map of interior partition doorways or open passages (`hidden: true`) keyed by adjacent Area pair. |

---

## License

Released under the [MIT License](./LICENSE).
