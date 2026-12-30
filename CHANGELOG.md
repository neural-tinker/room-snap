# Changelog

All notable changes to **RoomSnap** (`room-snap`) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.5] - 2026-12-30

### Added
- Top-of-drawer **Admin Lock** (`admin_lock: true` by default, visible exclusively to Home Assistant Admins) to restrict card configuration and hide the live Settings Gear from non-admin household/kiosk accounts.
- **Home Assistant Companion App Haptics** (`haptics: true` by default) dispatching tactile feedback via `window` `CustomEvent("haptic")` across all 7 official intents (`light`, `medium`, `heavy`, `selection`, `success`, `warning`, `failure`) with zero audio output.
- Tailored 2-story interactive **GitHub Pages Live Demo** (`docs/`) featuring 1-click view presets (`Full Home`, `2-Story Exploded`, `Single Room`, `Build Mode`) and live Home Controls for lights, motorized window shades, front door/deadbolt sensors, and room climate.

### Changed
- Upgraded card toolbars, utility controls, Parts Box, Placement Banner, and Build Detail Inspector to **MDI-first `<ha-icon>`** iconography with hover tooltips and ARIA labels while keeping descriptive text labels in the Settings Drawer.
- Migrated Room Summary and 2-step sensitive-action confirmation dialogs to native-themed Top-Layer `<dialog class="ha-modal">` sheets compliant with Home Assistant Modal & Icon-First UI standards (`MODAL-*`).
- Hardened Home Assistant Well-Behaved Card (`WB-*`) compliance including logical `inset-inline-end` drawer positioning, focus-stable `hass` signature diffing, and symmetrical lifecycle cleanup.

## [1.0.4] - 2026-12-07

### Added
- Static **GitHub Pages Interactive Sandbox** (`docs/index.html`, `docs/sandbox-harness.js`, `docs/sandbox-config.json`, and `.github/workflows/pages.yml`) simulating 5 interactive Home Assistant entity domains so users can try **RoomSnap** live in the browser without installing Home Assistant.

### Changed
- Replaced read-only `lovelace/config` dashboard scanning in `<room-snap-editor>` **Copy Layout Into This Card** with a card-owned `frontend/*_system_data` blueprint index (`room_snap_blueprint_index`), ensuring `0` `lovelace/config` or `lovelace/config/save` calls across the entire bundle.
- Encapsulated temporary config-export `<a download>` and clipboard-fallback `<textarea>` nodes strictly inside Shadow DOM (`this.shadowRoot`) for 100% Home Assistant Well-Behaved Card (`WB-CONTAINER`) compliance.

## [1.0.3] - 2026-11-28

### Changed
- Migrated Live View Mode **Settings Gear** drawer and **Spatial Build Mode** persistence to safe card-owned Home Assistant frontend storage (`frontend/set_system_data` / `frontend/subscribe_system_data` under `room_snap_card_<card_id>`, with `frontend/set_user_data` non-admin override support and `localStorage` fallback), eliminating direct `lovelace/config/save` dashboard rewrites while keeping native Edit Mode on `config-changed`.
- Updated cross-dashboard blueprint import in `<room-snap-editor>` to read-only peer discovery (**Copy Layout Into This Card** via `config-changed`) so peer dashboards are never overwritten from another card.
- Upgraded public HACS / Home Assistant Marketplace documentation and CI workflows (`actions/checkout@v6`, `actions/setup-node@v6`, `softprops/action-gh-release@v3`, and absolute `raw.githubusercontent.com` 5-part feature story media embeds).

## [1.0.2] - 2026-11-27

### Added
- Initial public HACS & Home Assistant Marketplace release of **RoomSnap** (`room-snap`, `type: custom:room-snap`).
- Pure-SVG 2.5D isometric wireframe floorplan and isolated single-room (`target_room`) spatial dashboard scaling up to multi-story homes (`target_floor`, `default_view_mode: "exploded"`, double-height `spans_two_floors` `Open to Below` rooms, and rectilinear `UP`/`DN` staircases).
- In-card **Spatial Build Mode** with left-side **Parts Box** (`Room (Rect)`, `Room ("L")`, `Room ("T")`, `Stairs`, `Door`, `Window`, `Control Panel`, and unplaced Home Assistant Areas), live Red/Green grid & wall snap validation, `Lock Zoom` framing, open-passage hidden walls, and Undo/Redo/Cancel safety.
- Dual-sensor architectural doorways (`door_entity` + `lock_entity`), dual-sensor windows (`window_entity` + motorized `shade_entity` `%` louver drop), independent Temp & Humidity floorplate climate pills, live Home Assistant MDI vector icon extraction, and 6-surface entity attachment (`ceiling`, `wall_n`, `wall_e`, `wall_s`, `wall_w`, `floor`) with per-surface alignment and `↑`/`↓` ordering.
- Singleton 4-corner **Control Panel** quick-access HUD (`top-left`, `top-right`, `bottom-left`, `bottom-right`) with room selector, minimize-to-icon toggle, and panel-only entity ordering/visibility.
- Role-based non-admin read-only display protection (`hass.user.is_admin`), `Save & Lock` kiosk mode, 2-step deadbolt/garage confirmation, 1-click cross-dashboard blueprint sync, and portable YAML/JSON config export in `<room-snap-editor>`.
- 100% self-contained single-file ES module with zero `input_*` helper dependencies, dual-mode persistence (`lovelace/config/save` + `localStorage` fallback), zero-lag `<hui-card-picker>` static preview, Sections grid sizing (`getGridOptions()`), and full-screen Panel & Google Cast support.
