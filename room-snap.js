/*!
 * RoomSnap (room-snap)
 * @version 1.0.5
 * @author neural-tinker
 * @license MIT
 * Copyright (c) 2026 neural-tinker
 * Zero-helper standalone Home Assistant custom card packaged for HACS & HA Marketplace.
 */

export const CARD_TAG = "room-snap";
export const EDITOR_TAG = `${CARD_TAG}-editor`;
export const CARD_TITLE = "RoomSnap";
export const CARD_VERSION = "1.0.5";
export const CARD_DESCRIPTION =
  "Casual-first 2.5D isometric wireframe floorplan and single-room spatial dashboard.";
export const CARD_PREFIX = "roomsnap";
export const STORAGE_PREFIX = "room_snap";
export const SYSTEM_DATA_KEY_PREFIX = "room_snap_card_";
export const ASSET_BASE_URL = `/local/cards/${CARD_TAG}/assets`;
const SAVE_DEBOUNCE_MS = 400;

export const ISO_COS = Math.sqrt(3) / 2; // ~0.8660254037844386
export const ISO_SIN = 0.5;
export const TILE_UNIT = 46;
export const ISO_UX = TILE_UNIT * ISO_COS;
export const ISO_UY = TILE_UNIT * ISO_SIN;
export const ISO_UZ = 38;
export const MIN_ROOM_SIZE = 1;
export const WALL_PADDING_UNITS = 0.26;
export const WALL_MOUNT_INSET = 0.18;
export const MIN_ZOOM = 0.3;
export const MAX_ZOOM = 3.5;
export const TAP_JITTER_PX = 7;
export const HOLD_DURATION_MS = 500;

export const ENTITY_SURFACES = Object.freeze([
  "ceiling",
  "wall_n",
  "wall_e",
  "wall_s",
  "wall_w",
  "floor",
]);

export const ENTITY_SURFACE_META = Object.freeze({
  ceiling: { label: "Ceiling", shortLabel: "Ceiling" },
  wall_n: { label: "North Wall", shortLabel: "North Wall" },
  wall_e: { label: "East Wall", shortLabel: "East Wall" },
  wall_s: { label: "South Wall", shortLabel: "South Wall" },
  wall_w: { label: "West Wall", shortLabel: "West Wall" },
  floor: { label: "Floor", shortLabel: "Floor" },
});

export const WALL_LAYOUT_MODES = Object.freeze([
  { value: "spread", label: "Even Spread" },
  { value: "left", label: "Align Left" },
  { value: "center", label: "Align Center" },
  { value: "right", label: "Align Right" },
  { value: "ends", label: "Both Ends" },
]);

export const PLANAR_LAYOUT_MODES = Object.freeze([
  { value: "auto", label: "Auto Grid" },
  { value: "left", label: "Align Left" },
  { value: "center", label: "Align Center" },
  { value: "right", label: "Align Right" },
  { value: "top", label: "Align Top" },
  { value: "bottom", label: "Align Bottom" },
  { value: "corners", label: "4 Corners" },
  { value: "screen_lr", label: "Left → Right (Angled)" },
  { value: "screen_tb", label: "Top → Bottom (Angled)" },
  { value: "along_x", label: "Parallel N/S Walls (↘)" },
  { value: "along_y", label: "Parallel W/E Walls (↙)" },
]);

export const CEILING_LAYOUT_MODES = PLANAR_LAYOUT_MODES;

export const ROOM_SHAPES = Object.freeze([
  "rect",
  "l-ne",
  "l-nw",
  "l-se",
  "l-sw",
  "t-s",
  "t-n",
  "t-e",
  "t-w",
]);

export const VALID_ENTITY_ACTIONS = Object.freeze(["more-info", "toggle", "none"]);

export const ENTITY_ACTION_MODES = Object.freeze([
  { value: "more-info", label: "More Info" },
  { value: "toggle", label: "Toggle" },
  { value: "none", label: "Do Nothing" },
]);

export const CONTROL_PANEL_CORNERS = Object.freeze([
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
]);

export const DEFAULT_CONTROL_PANEL_CORNER = "top-left";

export const CONTROL_PANEL_CORNER_META = Object.freeze({
  "top-left": { label: "Top-Left", shortLabel: "Top-Left", icon: "mdi:arrow-top-left" },
  "top-right": { label: "Top-Right", shortLabel: "Top-Right", icon: "mdi:arrow-top-right" },
  "bottom-left": { label: "Bottom-Left", shortLabel: "Bottom-Left", icon: "mdi:arrow-bottom-left" },
  "bottom-right": { label: "Bottom-Right", shortLabel: "Bottom-Right", icon: "mdi:arrow-bottom-right" },
});

/**
 * Computes the next per-entity action override when clicking the rotating action button:
 *   `null` (Global Default) -> non-default actions -> pinned current global action -> `null` (Global Default).
 */
export function nextEntityActionOverride(currentOverride, globalDefault = "more-info") {
  const normGlobal = VALID_ENTITY_ACTIONS.includes(globalDefault) ? globalDefault : "more-info";
  const baseOrder = ["toggle", "more-info", "none"];
  const others = baseOrder.filter((a) => a !== normGlobal);
  const cycle = [null, ...others, normGlobal];
  const cur = VALID_ENTITY_ACTIONS.includes(currentOverride) ? currentOverride : null;
  const idx = cycle.indexOf(cur);
  return cycle[(idx + 1) % cycle.length];
}

export const DEFAULT_CONFIG = Object.freeze({
  type: `custom:${CARD_TAG}`,
  card_id: null,
  admin_lock: true,
  title: "Home Floorplan",
  show_header: true,
  haptics: true,
  height_mode: "auto",
  card_height: 520,
  target_floor: "all",
  target_room: "all",
  default_view_mode: "single",
  grid_snap: 0.5,
  wall_height: 1.4,
  front_wall_opacity: 0.28,
  lock_zoom: false,
  locked_zoom: 1,
  locked_center: null,
  show_grid: true,
  show_compass: true,
  show_room_labels: true,
  show_climate_pills: true,
  ambient_lighting: true,
  gear_visibility: "admin",
  enable_build_button: true,
  confirm_sensitive_actions: true,
  allow_more_info: true,
  kiosk_reset_seconds: 0,
  room_tap_action: "summary",
  entity_tap_action: "more-info",
  entity_hold_action: "toggle",
  control_panel: null,
  rooms: Object.freeze({}),
  entity_overrides: Object.freeze({}),
  shared_doorways: Object.freeze({}),
});

export const ALLOWED_CONFIG_KEYS = new Set(Object.keys(DEFAULT_CONFIG));

export const EDITOR_SCHEMA = Object.freeze([
  {
    key: "title",
    label: "Card Title",
    type: "text",
    placeholder: "Home Floorplan",
  },
  {
    key: "show_header",
    label: "Show Header Overlay",
    type: "boolean",
  },
  {
    key: "haptics",
    label: "Haptic Feedback",
    type: "boolean",
  },
  {
    key: "height_mode",
    label: "Card Height Mode",
    type: "select",
    options: [
      { value: "auto", label: "Auto (Full-Screen on Panel & Cast)" },
      { value: "fullscreen", label: "Always Full-Screen Height" },
      { value: "fixed", label: "Always Fixed Height" },
    ],
  },
  {
    key: "card_height",
    label: "Fixed Card Height",
    type: "range",
    min: 260,
    max: 900,
    step: 20,
    unit: "px",
  },
  {
    key: "target_room",
    label: "Displayed Room",
    type: "select",
    dynamicRoomOptions: true,
    options: [{ value: "all", label: "All Rooms (Floorplan View)" }],
  },
  {
    key: "target_floor",
    label: "Displayed Floor",
    type: "select",
    dynamicFloorOptions: true,
    options: [{ value: "all", label: "All Floors (Switcher & Stack)" }],
  },
  {
    key: "default_view_mode",
    label: "Initial Multi-Floor View",
    type: "select",
    options: [
      { value: "single", label: "Single Floor View" },
      { value: "exploded", label: "Exploded Isometric Stack" },
    ],
  },
  {
    key: "grid_snap",
    label: "Build Mode Grid Snap",
    type: "select",
    numeric: true,
    options: [
      { value: "0.25", label: "Fine (0.25 units)" },
      { value: "0.5", label: "Standard (0.5 units)" },
      { value: "1", label: "Coarse (1.0 unit)" },
    ],
  },
  {
    key: "wall_height",
    label: "Default Wall Height",
    type: "range",
    min: 0.6,
    max: 2.8,
    step: 0.1,
    unit: "u",
  },
  {
    key: "front_wall_opacity",
    label: "Front Cutaway Wall Opacity",
    type: "range",
    min: 0.08,
    max: 0.64,
    step: 0.04,
    unit: "",
  },
  {
    key: "room_tap_action",
    label: "Room Floorplate Tap Action",
    type: "select",
    options: [
      { value: "summary", label: "Show Compact Room Summary" },
      { value: "toggle_lights", label: "Toggle All Room Lights" },
      { value: "none", label: "None" },
    ],
  },
  {
    key: "entity_tap_action",
    label: "Default Entity Tap Action",
    type: "select",
    options: [
      { value: "more-info", label: "More Info (Default)" },
      { value: "toggle", label: "Toggle" },
      { value: "none", label: "Do Nothing" },
    ],
  },
  {
    key: "entity_hold_action",
    label: "Default Entity Hold Action",
    type: "select",
    options: [
      { value: "toggle", label: "Toggle (Default)" },
      { value: "more-info", label: "More Info" },
      { value: "none", label: "Do Nothing" },
    ],
  },
  {
    key: "gear_visibility",
    label: "Live Settings Gear Access",
    type: "select",
    options: [
      { value: "admin", label: "Admins Only (Recommended)" },
      { value: "hidden", label: "Hidden on Card (Edit Mode Only / Kiosk)" },
      { value: "everyone", label: "Everyone (Allow Local Device Tweaks)" },
    ],
  },
  {
    key: "kiosk_reset_seconds",
    label: "Wall-Tablet Idle View Reset",
    type: "select",
    numeric: true,
    options: [
      { value: "0", label: "Off (Keep Manual Pan/Zoom)" },
      { value: "30", label: "Reset After 30 Seconds" },
      { value: "60", label: "Reset After 1 Minute" },
      { value: "120", label: "Reset After 2 Minutes" },
      { value: "300", label: "Reset After 5 Minutes" },
    ],
  },
  {
    key: "lock_zoom",
    label: "Lock Initial Zoom Level",
    type: "boolean",
  },
  {
    key: "locked_zoom",
    label: "Locked Zoom Level",
    type: "range",
    min: 0.3,
    max: 3.5,
    step: 0.05,
    unit: "x",
  },
  {
    key: "show_grid",
    label: "Show Grid Lines (Build Mode)",
    type: "boolean",
  },
  {
    key: "show_compass",
    label: "Show Compass N/S/E/W (Build Mode)",
    type: "boolean",
  },
  {
    key: "show_room_labels",
    label: "Show Room Labels",
    type: "boolean",
  },
  {
    key: "show_climate_pills",
    label: "Show Room Climate Pills (Temp & Humidity)",
    type: "boolean",
  },
  {
    key: "ambient_lighting",
    label: "Ambient Room Light Glow",
    type: "boolean",
  },
  {
    key: "enable_build_button",
    label: "Show On-Canvas Build Button (Admins)",
    type: "boolean",
  },
  {
    key: "confirm_sensitive_actions",
    label: "Confirm Lock & Garage Door Taps",
    type: "boolean",
  },
  {
    key: "allow_more_info",
    label: "Allow More-Info Dialogs (Kiosk Guard)",
    type: "boolean",
  },
  {
    key: "control_panel",
    label: "Quick Access Control Panel",
    type: "select",
    isControlPanelCorner: true,
    options: [
      { value: "none", label: "None (Disabled)" },
      { value: "top-left", label: "Top-Left Corner (Default)" },
      { value: "top-right", label: "Top-Right Corner" },
      { value: "bottom-left", label: "Bottom-Left Corner" },
      { value: "bottom-right", label: "Bottom-Right Corner" },
    ],
  },
]);

export const USER_SPECIFIC_KEYS = Object.freeze(
  new Set(
    EDITOR_SCHEMA.filter((field) => field && field.scope === "user" && field.key).map(
      (field) => field.key
    )
  )
);
export const HAS_USER_SPECIFIC_SETTINGS = USER_SPECIFIC_KEYS.size > 0;

export const ICON_KEY_TO_MDI = Object.freeze({
  lightbulb: "mdi:lightbulb-outline",
  lamp: "mdi:lamp-outline",
  floorLamp: "mdi:floor-lamp-outline",
  ceilingLight: "mdi:ceiling-light-outline",
  ledStrip: "mdi:led-strip-variant",
  thermostat: "mdi:thermostat",
  fan: "mdi:fan",
  power: "mdi:power",
  powerPlug: "mdi:power-plug-outline",
  speaker: "mdi:speaker",
  television: "mdi:television",
  blinds: "mdi:blinds-horizontal",
  garage: "mdi:garage",
  garageOpen: "mdi:garage-open",
  radiator: "mdi:radiator",
  fire: "mdi:fire",
  snowflake: "mdi:snowflake",
  waterPercent: "mdi:water-percent",
  flash: "mdi:flash-outline",
  bell: "mdi:bell-outline",
  cctv: "mdi:cctv",
  robotVacuum: "mdi:robot-vacuum",
  lock: "mdi:lock-outline",
  lockOpen: "mdi:lock-open-variant-outline",
  lockAlert: "mdi:lock-alert-outline",
  motion: "mdi:motion-sensor",
  doorOpen: "mdi:door-open",
  doorClosed: "mdi:door-closed",
  windowOpen: "mdi:window-open-variant",
  windowClosed: "mdi:window-closed-variant",
  stairs: "mdi:stairs",
  palette: "mdi:palette-outline",
  scriptText: "mdi:script-text-outline",
  toggleSwitch: "mdi:toggle-switch-outline",
  toggleSwitchOff: "mdi:toggle-switch-off-outline",
  gestureTapButton: "mdi:gesture-tap-button",
  formatListBulleted: "mdi:format-list-bulleted",
  tuneVariant: "mdi:tune-variant",
  timerOutline: "mdi:timer-outline",
  formTextbox: "mdi:form-textbox",
  sensor: "mdi:eye-outline",
  info: "mdi:information-outline",
  cancel: "mdi:cancel",
});

export function resolveEntityMdiIcon(ent) {
  const explicit = typeof ent?.icon === "string" ? ent.icon.trim() : "";
  if (explicit && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(explicit)) {
    return explicit;
  }
  return ICON_KEY_TO_MDI[ent?.iconKey] || "mdi:eye-outline";
}

export function formatHaEntityState(hass, stateObj, overrideState) {
  if (!stateObj) return "Unavailable";
  if (hass && typeof hass.formatEntityState === "function") {
    try {
      const formatted = hass.formatEntityState(stateObj, overrideState);
      if (typeof formatted === "string" && formatted.trim()) return formatted;
    } catch (_) {}
  }
  const raw = overrideState !== undefined ? overrideState : stateObj.state;
  const unit = stateObj.attributes?.unit_of_measurement;
  return unit ? `${raw} ${unit}` : String(raw ?? "Unavailable");
}

export function formatHaEntityAttributeValue(hass, stateObj, attribute, overrideValue) {
  if (!stateObj) return "";
  if (hass && typeof hass.formatEntityAttributeValue === "function") {
    try {
      const formatted = hass.formatEntityAttributeValue(stateObj, attribute, overrideValue);
      if (typeof formatted === "string" && formatted.trim()) return formatted;
    } catch (_) {}
  }
  const val = overrideValue !== undefined ? overrideValue : stateObj.attributes?.[attribute];
  return val === undefined || val === null ? "" : String(val);
}

export function formatHaEntityName(hass, stateObj, fallbackName = "") {
  if (stateObj && hass && typeof hass.formatEntityName === "function") {
    try {
      const formatted = hass.formatEntityName(stateObj);
      if (typeof formatted === "string" && formatted.trim()) return formatted.trim();
    } catch (_) {}
  }
  return stateObj?.attributes?.friendly_name || fallbackName || stateObj?.entity_id || "";
}

/* Inline standard MDI 24x24 vector paths (for pure 2.5D SVG scene pins) */
export const MDI_PATHS = Object.freeze({
  lightbulb:
    "M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z",
  lamp:
    "M8,2H16L20,14H4L8,2M11,15H13V20H18V22H6V20H11V15Z",
  floorLamp:
    "M15,2L17,9H7L9,2H15M11,10H13V20H16V22H8V20H11V10Z",
  ceilingLight:
    "M8,9H16L21,16H3L8,9M11,2H13V7H11V2M12,19A2,2 0 0,1 10,17H14A2,2 0 0,1 12,19Z",
  ledStrip:
    "M3,9H21V15H3V9M5,11V13H7V11H5M9,11V13H11V11H9M13,11V13H15V11H13M17,11V13H19V11H17Z",
  thermostat:
    "M15,13V5A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z",
  fan: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22,8.92 22,12.5C22,17 18.43,17.11 17.25,14.75C16.76,13.76 15.71,13.32 14.78,13.13C14.58,13.61 14.27,14.03 13.87,14.35C15.87,18.05 15.08,22 11.5,22C7,22 6.89,18.43 9.25,17.25C10.24,16.76 10.68,15.71 10.87,14.78C10.39,14.58 9.97,14.27 9.65,13.87C5.95,15.87 2,15.08 2,11.5C2,7 5.57,6.89 6.75,9.25C7.24,10.24 8.29,10.68 9.22,10.87C9.42,10.39 9.73,9.97 10.13,9.65C8.13,5.95 8.92,2 12.5,2Z",
  power:
    "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13V3Z",
  powerPlug:
    "M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z",
  speaker:
    "M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z",
  television:
    "M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z",
  blinds:
    "M20,19V3H4V19H2V21H22V19H20M6,5H18V7H6V5M6,9H18V11H6V9M6,13H18V19H6V13Z",
  garage:
    "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z",
  garageOpen:
    "M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12Z",
  radiator:
    "M5,4A2,2 0 0,0 3,6V18A2,2 0 0,0 5,20A2,2 0 0,0 7,18V6A2,2 0 0,0 5,4M10,4A2,2 0 0,0 8,6V18A2,2 0 0,0 10,20A2,2 0 0,0 12,18V6A2,2 0 0,0 10,4M15,4A2,2 0 0,0 13,6V18A2,2 0 0,0 15,20A2,2 0 0,0 17,18V6A2,2 0 0,0 15,4M20,4A2,2 0 0,0 18,6V18A2,2 0 0,0 20,20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4Z",
  fire:
    "M17.66,11.2C17.43,10.9 17.15,10.64 16.89,10.38C16.22,9.78 15.46,9.35 14.82,8.72C13.33,7.26 13,4.85 13.95,3C13,3.23 12.17,3.75 11.46,4.32C8.87,6.4 7.85,10.07 9.07,13.22C9.11,13.32 9.15,13.42 9.15,13.55C9.15,13.77 9,13.97 8.8,14.05C8.57,14.15 8.33,14.09 8.14,13.93C8.08,13.88 8.04,13.83 8,13.76C6.87,12.33 6.69,10.28 7.45,8.64C5.78,10 4.87,12.3 5,14.47C5.06,14.97 5.12,15.47 5.29,15.97C5.43,16.57 5.7,17.17 6,17.7C7.08,19.43 8.95,20.67 10.96,20.92C13.1,21.19 15.39,20.8 17.03,19.32C18.86,17.66 19.5,15 18.56,12.72L18.43,12.46C18.22,12 17.66,11.2 17.66,11.2Z",
  snowflake:
    "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  waterPercent:
    "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z",
  flash: "M7,2V13H10V22L17,10H13L17,2H7Z",
  bell: "M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21",
  cctv: "M18,6L13.85,7.78L10.39,4.33L1.8,7.95L5.26,16.14L13.15,12.8L16.3,15.95V20H20V14H18.17L15.63,11.46L19.65,9.76L18,6Z",
  robotVacuum:
    "M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12C4,12.69 4.09,13.37 4.26,14H19.74C19.91,13.37 20,12.69 20,12A8,8 0 0,0 12,4M12,7A2,2 0 0,1 14,9A2,2 0 0,1 12,11A2,2 0 0,1 10,9A2,2 0 0,1 12,7Z",
  lock: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z",
  lockOpen:
    "M18,8H17V6A5,5 0 0,0 12,1A5,5 0 0,0 7,6H9A3,3 0 0,1 12,3A3,3 0 0,1 15,6V8H6A2,2 0 0,0 4,10V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V10A2,2 0 0,0 18,8M12,17A2,2 0 0,1 10,15A2,2 0 0,1 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17Z",
  lockAlert:
    "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3M22,13H24V17H22V13M22,19H24V21H22V19Z",
  motion:
    "M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.18L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z",
  doorOpen:
    "M19,19V5C19,3.89 18.1,3 17,3H7A2,2 0 0,0 5,5V19H3V21H21V19H19M17,19H15V5H17V19M12,11H10V13H12V11Z",
  doorClosed:
    "M16,11H18V13H16V11M12,3H19A2,2 0 0,1 21,5V19H22V21H2V19H6V5A2,2 0 0,1 8,3H12M8,5V19H14V5H8Z",
  windowOpen:
    "M18,4V20H6V4H18M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M8,11H16V9H8V11Z",
  windowClosed:
    "M18,4V11H6V4H18M18,13V20H6V13H18M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2Z",
  stairs:
    "M15,5V9H11V13H7V17H3V20H10V16H14V12H18V8H22V5H15Z",
  palette:
    "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z",
  scriptText:
    "M17.8,20C17.4,21.2 16.3,22 15,22H5C3.3,22 2,20.7 2,19V18H5L14.2,18C14.6,19.2 15.7,20 17,20H17.8M19,2C20.7,2 22,3.3 22,5V6H20V5C20,4.4 19.6,4 19,4C18.4,4 18,4.4 18,5V18H17C16.4,18 16,17.6 16,17V16H5V5C5,3.3 6.3,2 8,2H19M8,6V8H15V6H8M8,10V12H14V10H8Z",
  toggleSwitch:
    "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M17,15A3,3 0 0,1 14,12A3,3 0 0,1 17,9A3,3 0 0,1 20,12A3,3 0 0,1 17,15Z",
  toggleSwitchOff:
    "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M7,15A3,3 0 0,1 4,12A3,3 0 0,1 7,9A3,3 0 0,1 10,12A3,3 0 0,1 7,15Z",
  gestureTapButton:
    "M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V10.24C13.61,9.69 14,8.89 14,8A3,3 0 0,0 11,5A3,3 0 0,0 8,8C8,8.89 8.39,9.69 9,10.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z",
  formatListBulleted:
    "M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z",
  tuneVariant:
    "M8,13C6.14,13 4.59,14.28 4.14,16H2V18H4.14C4.59,19.72 6.14,21 8,21C9.86,21 11.41,19.72 11.86,18H22V16H11.86C11.41,14.28 9.86,13 8,13M8,19C6.9,19 6,18.1 6,17C6,15.9 6.9,15 8,15C9.1,15 10,15.9 10,17C10,18.1 9.1,19 8,19M19.86,6C19.41,4.28 17.86,3 16,3C14.14,3 12.59,4.28 12.14,6H2V8H12.14C12.59,9.72 14.14,11 16,11C17.86,11 19.41,9.72 19.86,8H22V6H19.86M16,9C14.9,9 14,8.1 14,7C14,5.9 14.9,5 16,5C17.1,5 18,5.9 18,7C18,8.1 17.1,9 16,9Z",
  timerOutline:
    "M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M19.03,7.39L20.45,5.97C20,5.46 19.55,5 19.04,4.56L17.62,6C16.07,4.74 14.12,4 12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22C17,22 21,17.97 21,13C21,10.88 20.26,8.93 19.03,7.39M11,14H13V8H11M15,1H9V3H15V1Z",
  formTextbox: "M2,7H22V17H2V7M4,9V15H20V9H4M6,11H14V13H6V11Z",
  sensor:
    "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z",
  info: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
  cancel:
    "M12,2C17.5,2 22,6.5 22,12C22,17.5 17.5,22 12,22C6.5,22 2,17.5 2,12C2,6.5 6.5,2 12,2M12,4C7.58,4 4,7.58 4,12C4,13.85 4.63,15.55 5.68,16.91L16.91,5.68C15.55,4.63 13.85,4 12,4M12,20C16.42,20 20,16.42 20,12C20,10.15 19.37,8.45 18.32,7.09L7.09,18.32C8.45,19.37 10.15,20 12,20Z",
  fitScreen:
    "M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z",
  layers:
    "M12,16L19.36,10.27L21,9L12,2L3,9L4.63,10.27M12,18.54L4.62,12.81L3,14.07L12,21.07L21,14.07L19.37,12.8L12,18.54Z",
  pencil:
    "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
  undo: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z",
  redo: "M18.4,10.6C16.55,9 14.15,8 11.5,8C6.85,8 2.92,11.03 1.54,15.22L3.9,16C4.95,12.81 7.95,10.5 11.5,10.5C13.45,10.5 15.23,11.22 16.62,12.38L13,16H22V7L18.4,10.6Z",
  eye: "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z",
  eyeOff:
    "M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z",
  plus: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",
  check: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z",
  close:
    "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  trash:
    "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
  controlPanel:
    "M3,11H11V3H3M5,5H9V9H5M13,21H21V13H13M15,15H19V19H15M3,21H11V13H3M5,15H9V19H5M13,3V11H21V3M19,9H15V5H19Z",
  minimizePanel:
    "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
});

/* -------------------------------------------------------------------------- */
/* Pure Math, Isometric Projection & Topological Painter's Sort               */
/* -------------------------------------------------------------------------- */

export function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (typeof structuredClone === "function") {
    try {
      return structuredClone(value);
    } catch (_) {
      // Fallback to JSON clone
    }
  }
  return JSON.parse(JSON.stringify(value));
}

export function cleanNumber(value, decimals = 4) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  const factor = 10 ** decimals;
  const rounded = Math.round(num * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Exact grid snapping without IEEE-754 tail noise (e.g. `4.5`, never `4.500000000000001`).
 */
export function snapCoord(value, step = 0.5) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  const s = Number(step);
  if (!Number.isFinite(s) || s <= 0) return cleanNumber(num, 4);
  const inv = Math.round(1 / s);
  if (inv > 0 && Math.abs(1 / inv - s) < 1e-9) {
    const snapped = Math.round(num * inv) / inv;
    return Object.is(snapped, -0) ? 0 : cleanNumber(snapped, 4);
  }
  return cleanNumber(Math.round(num / s) * s, 4);
}

/**
 * Projects world `(x, y, z)` coordinates into unzoomed 2.5D SVG stage `(sx, sy)`.
 */
export function projectIso(x, y, z = 0) {
  return {
    sx: (x - y) * ISO_UX,
    sy: (x + y) * ISO_UY - z * ISO_UZ,
  };
}

/**
 * Exact inverse of `projectIso` along constant `z`: converts screen pointer delta
 * `(dpx, dpy)` at viewport `zoom` into world floor-plane `(dx, dy)` with 0 drift.
 */
export function screenDeltaToWorldDelta(dpx, dpy, zoom = 1) {
  const k = Math.max(0.05, Number(zoom) || 1);
  const dsx = dpx / k;
  const dsy = dpy / k;
  return {
    dx: 0.5 * (dsx / ISO_UX + dsy / ISO_UY),
    dy: 0.5 * (dsy / ISO_UY - dsx / ISO_UX),
  };
}

export function screenPointToWorldFloor(px, py, panX = 0, panY = 0, zoom = 1, z = 0) {
  const k = Math.max(0.05, Number(zoom) || 1);
  const sx = (px - panX) / k;
  const sy = (py - panY) / k + z * ISO_UZ;
  return {
    x: 0.5 * (sx / ISO_UX + sy / ISO_UY),
    y: 0.5 * (sy / ISO_UY - sx / ISO_UX),
  };
}

/**
 * Resolves exact world-space coordinate planes and notch dimensions for rectangular,
 * L-shaped (`l-ne`, `l-nw`, `l-se`, `l-sw`), and T-shaped (`t-s`, `t-n`, `t-e`, `t-w`) rooms.
 */
export function resolveRoomShapePlanes(room) {
  const x0 = cleanNumber(Number(room?.x) || 0);
  const y0 = cleanNumber(Number(room?.y) || 0);
  const w = cleanNumber(Math.max(MIN_ROOM_SIZE, Number(room?.width) || MIN_ROOM_SIZE));
  const d = cleanNumber(Math.max(MIN_ROOM_SIZE, Number(room?.depth) || MIN_ROOM_SIZE));
  const x1 = cleanNumber(x0 + w);
  const y1 = cleanNumber(y0 + d);
  const isStairs = room?.room_type === "stairs" || String(room?.id || "").startsWith("stairs_");
  const shape = !isStairs && ROOM_SHAPES.includes(room?.shape) ? room.shape : "rect";

  if (shape === "rect") {
    return { kind: "rect", shape: "rect", x0, x1, y0, y1, w, d };
  }

  if (shape === "t-s" || shape === "t-n") {
    const hasCustom =
      Number.isFinite(Number(room?.cut_a)) ||
      Number.isFinite(Number(room?.cut_b)) ||
      Number.isFinite(Number(room?.cut_d));
    if (w < (hasCustom ? 1.5 : 2.5) || d < (hasCustom ? 1.5 : 2)) {
      return { kind: "rect", shape: "rect", x0, x1, y0, y1, w, d };
    }
    const defWing = cleanNumber(Math.min((w - 0.5) * 0.5, Math.max(0.5, Math.round(w * 0.28 * 2) / 2)));
    const defCutD = cleanNumber(Math.min(d - 0.5, Math.max(0.5, Math.round(d * 0.45 * 2) / 2)));
    const rawA = Number(room?.cut_a) > 0 ? Number(room.cut_a) : defWing;
    const rawB = Number(room?.cut_b) > 0 ? Number(room.cut_b) : defWing;
    const rawD = Number(room?.cut_d) > 0 ? Number(room.cut_d) : defCutD;

    const cutA = cleanNumber(Math.min(Math.max(0.5, w - 1.0), Math.max(0.5, rawA)));
    const cutB = cleanNumber(Math.min(Math.max(0.5, w - 0.5 - cutA), Math.max(0.5, rawB)));
    const cutD = cleanNumber(Math.min(d - 0.5, Math.max(0.5, rawD)));
    const xa = cleanNumber(x0 + cutA);
    const xb = cleanNumber(x1 - cutB);
    const ym = shape === "t-s" ? cleanNumber(y1 - cutD) : cleanNumber(y0 + cutD);
    return {
      kind: "t-y",
      shape,
      x0,
      xa,
      xb,
      x1,
      y0,
      ym,
      y1,
      w,
      d,
      cutA,
      cutB,
      cutD,
      stemW: cleanNumber(xb - xa),
      barD: cleanNumber(d - cutD),
    };
  }

  if (shape === "t-e" || shape === "t-w") {
    const hasCustom =
      Number.isFinite(Number(room?.cut_a)) ||
      Number.isFinite(Number(room?.cut_b)) ||
      Number.isFinite(Number(room?.cut_w));
    if (d < (hasCustom ? 1.5 : 2.5) || w < (hasCustom ? 1.5 : 2)) {
      return { kind: "rect", shape: "rect", x0, x1, y0, y1, w, d };
    }
    const defWing = cleanNumber(Math.min((d - 0.5) * 0.5, Math.max(0.5, Math.round(d * 0.28 * 2) / 2)));
    const defCutW = cleanNumber(Math.min(w - 0.5, Math.max(0.5, Math.round(w * 0.45 * 2) / 2)));
    const rawA = Number(room?.cut_a) > 0 ? Number(room.cut_a) : defWing;
    const rawB = Number(room?.cut_b) > 0 ? Number(room.cut_b) : defWing;
    const rawW = Number(room?.cut_w) > 0 ? Number(room.cut_w) : defCutW;

    const cutA = cleanNumber(Math.min(Math.max(0.5, d - 1.0), Math.max(0.5, rawA)));
    const cutB = cleanNumber(Math.min(Math.max(0.5, d - 0.5 - cutA), Math.max(0.5, rawB)));
    const cutW = cleanNumber(Math.min(w - 0.5, Math.max(0.5, rawW)));
    const ya = cleanNumber(y0 + cutA);
    const yb = cleanNumber(y1 - cutB);
    const xm = shape === "t-e" ? cleanNumber(x1 - cutW) : cleanNumber(x0 + cutW);
    return {
      kind: "t-x",
      shape,
      x0,
      xm,
      x1,
      y0,
      ya,
      yb,
      y1,
      w,
      d,
      cutA,
      cutB,
      cutW,
      stemD: cleanNumber(yb - ya),
      barW: cleanNumber(w - cutW),
    };
  }

  // L-shaped rooms (`l-ne`, `l-nw`, `l-se`, `l-sw`)
  const hasCustomL = Number.isFinite(Number(room?.cut_w)) || Number.isFinite(Number(room?.cut_d));
  if (w < (hasCustomL ? 1.5 : 2) || d < (hasCustomL ? 1.5 : 2)) {
    return { kind: "rect", shape: "rect", x0, x1, y0, y1, w, d };
  }
  const defCutW = cleanNumber(Math.min(w - 0.5, Math.max(0.5, Math.round(w * 0.45 * 2) / 2)));
  const defCutD = cleanNumber(Math.min(d - 0.5, Math.max(0.5, Math.round(d * 0.45 * 2) / 2)));
  const cutW = cleanNumber(
    Math.min(w - 0.5, Math.max(0.5, Number(room?.cut_w) > 0 ? Number(room.cut_w) : defCutW))
  );
  const cutD = cleanNumber(
    Math.min(d - 0.5, Math.max(0.5, Number(room?.cut_d) > 0 ? Number(room.cut_d) : defCutD))
  );
  const xm = shape === "l-ne" || shape === "l-se" ? cleanNumber(x1 - cutW) : cleanNumber(x0 + cutW);
  const ym = shape === "l-ne" || shape === "l-nw" ? cleanNumber(y0 + cutD) : cleanNumber(y1 - cutD);
  return { kind: "l", shape, x0, xm, x1, y0, ym, y1, w, d, cutW, cutD };
}

/**
 * Plane-anchored room resize supporting rectangular outer handles plus per-arm, per-stem,
 * and inner-notch handles (`plane:<xPlane>:<yPlane>`) on L-shaped and T-shaped rooms.
 * Dragging any arm, stem, or notch wall moves ONLY that plane while keeping every other
 * wall of the L/T room anchored in world coordinates!
 */
export function resizeRoomFromHandle(
  startRoom,
  handle,
  worldDx,
  worldDy,
  snapStep = 0.5,
  minSize = MIN_ROOM_SIZE
) {
  const planes = resolveRoomShapePlanes(startRoom);
  const hRaw = String(handle || "se");

  let xTok = "";
  let yTok = "";
  if (hRaw.startsWith("plane:")) {
    const parts = hRaw.split(":");
    xTok = parts[1] || "";
    yTok = parts[2] || "";
  } else {
    const h = hRaw.toLowerCase();
    if (h.includes("e")) xTok = "x1";
    else if (h.includes("w")) xTok = "x0";
    if (h.includes("s")) yTok = "y1";
    else if (h.includes("n")) yTok = "y0";
  }

  if (planes.kind === "rect") {
    let nextX0 = planes.x0;
    let nextX1 = planes.x1;
    let nextY0 = planes.y0;
    let nextY1 = planes.y1;

    if (xTok === "x1") {
      nextX1 = Math.max(cleanNumber(planes.x0 + minSize), snapCoord(planes.x1 + worldDx, snapStep));
    } else if (xTok === "x0") {
      nextX0 = Math.min(cleanNumber(planes.x1 - minSize), snapCoord(planes.x0 + worldDx, snapStep));
    }
    if (yTok === "y1") {
      nextY1 = Math.max(cleanNumber(planes.y0 + minSize), snapCoord(planes.y1 + worldDy, snapStep));
    } else if (yTok === "y0") {
      nextY0 = Math.min(cleanNumber(planes.y1 - minSize), snapCoord(planes.y0 + worldDy, snapStep));
    }

    return {
      x: cleanNumber(nextX0),
      y: cleanNumber(nextY0),
      width: cleanNumber(Math.max(minSize, nextX1 - nextX0)),
      depth: cleanNumber(Math.max(minSize, nextY1 - nextY0)),
    };
  }

  const segMin = 0.5;

  if (planes.kind === "l") {
    let { x0, xm, x1, y0, ym, y1, shape } = planes;
    if (xTok === "x0") {
      x0 = Math.min(cleanNumber(xm - segMin), snapCoord(x0 + worldDx, snapStep));
    } else if (xTok === "xm") {
      xm = Math.min(
        cleanNumber(x1 - segMin),
        Math.max(cleanNumber(x0 + segMin), snapCoord(xm + worldDx, snapStep))
      );
    } else if (xTok === "x1") {
      x1 = Math.max(cleanNumber(xm + segMin), snapCoord(x1 + worldDx, snapStep));
    }

    if (yTok === "y0") {
      y0 = Math.min(cleanNumber(ym - segMin), snapCoord(y0 + worldDy, snapStep));
    } else if (yTok === "ym") {
      ym = Math.min(
        cleanNumber(y1 - segMin),
        Math.max(cleanNumber(y0 + segMin), snapCoord(ym + worldDy, snapStep))
      );
    } else if (yTok === "y1") {
      y1 = Math.max(cleanNumber(ym + segMin), snapCoord(y1 + worldDy, snapStep));
    }

    const width = cleanNumber(x1 - x0);
    const depth = cleanNumber(y1 - y0);
    const cut_w = shape === "l-ne" || shape === "l-se" ? cleanNumber(x1 - xm) : cleanNumber(xm - x0);
    const cut_d = shape === "l-ne" || shape === "l-nw" ? cleanNumber(ym - y0) : cleanNumber(y1 - ym);
    return {
      x: cleanNumber(x0),
      y: cleanNumber(y0),
      width,
      depth,
      cut_w,
      cut_d,
    };
  }

  if (planes.kind === "t-y") {
    let { x0, xa, xb, x1, y0, ym, y1, shape } = planes;
    if (xTok === "x0") {
      x0 = Math.min(cleanNumber(xa - segMin), snapCoord(x0 + worldDx, snapStep));
    } else if (xTok === "xa") {
      xa = Math.min(
        cleanNumber(xb - segMin),
        Math.max(cleanNumber(x0 + segMin), snapCoord(xa + worldDx, snapStep))
      );
    } else if (xTok === "xb") {
      xb = Math.min(
        cleanNumber(x1 - segMin),
        Math.max(cleanNumber(xa + segMin), snapCoord(xb + worldDx, snapStep))
      );
    } else if (xTok === "x1") {
      x1 = Math.max(cleanNumber(xb + segMin), snapCoord(x1 + worldDx, snapStep));
    }

    if (yTok === "y0") {
      y0 = Math.min(cleanNumber(ym - segMin), snapCoord(y0 + worldDy, snapStep));
    } else if (yTok === "ym") {
      ym = Math.min(
        cleanNumber(y1 - segMin),
        Math.max(cleanNumber(y0 + segMin), snapCoord(ym + worldDy, snapStep))
      );
    } else if (yTok === "y1") {
      y1 = Math.max(cleanNumber(ym + segMin), snapCoord(y1 + worldDy, snapStep));
    }

    return {
      x: cleanNumber(x0),
      y: cleanNumber(y0),
      width: cleanNumber(x1 - x0),
      depth: cleanNumber(y1 - y0),
      cut_a: cleanNumber(xa - x0),
      cut_b: cleanNumber(x1 - xb),
      cut_d: shape === "t-s" ? cleanNumber(y1 - ym) : cleanNumber(ym - y0),
    };
  }

  // `planes.kind === "t-x"` (`t-e` / `t-w`)
  let { x0, xm, x1, y0, ya, yb, y1, shape } = planes;
  if (xTok === "x0") {
    x0 = Math.min(cleanNumber(xm - segMin), snapCoord(x0 + worldDx, snapStep));
  } else if (xTok === "xm") {
    xm = Math.min(
      cleanNumber(x1 - segMin),
      Math.max(cleanNumber(x0 + segMin), snapCoord(xm + worldDx, snapStep))
    );
  } else if (xTok === "x1") {
    x1 = Math.max(cleanNumber(xm + segMin), snapCoord(x1 + worldDx, snapStep));
  }

  if (yTok === "y0") {
    y0 = Math.min(cleanNumber(ya - segMin), snapCoord(y0 + worldDy, snapStep));
  } else if (yTok === "ya") {
    ya = Math.min(
      cleanNumber(yb - segMin),
      Math.max(cleanNumber(y0 + segMin), snapCoord(ya + worldDy, snapStep))
    );
  } else if (yTok === "yb") {
    yb = Math.min(
      cleanNumber(y1 - segMin),
      Math.max(cleanNumber(ya + segMin), snapCoord(yb + worldDy, snapStep))
    );
  } else if (yTok === "y1") {
    y1 = Math.max(cleanNumber(yb + segMin), snapCoord(y1 + worldDy, snapStep));
  }

  return {
    x: cleanNumber(x0),
    y: cleanNumber(y0),
    width: cleanNumber(x1 - x0),
    depth: cleanNumber(y1 - y0),
    cut_a: cleanNumber(ya - y0),
    cut_b: cleanNumber(y1 - yb),
    cut_w: shape === "t-e" ? cleanNumber(x1 - xm) : cleanNumber(xm - x0),
  };
}

/**
 * Returns disjoint convex axis-aligned sub-rectangles `[{ x0, y0, x1, y1 }]` for rectangular,
 * L-shaped (`l-ne`, `l-nw`, `l-se`, `l-sw`), and T-shaped (`t-s`, `t-n`, `t-e`, `t-w`) rooms.
 */
export function getRoomSubBoxes(room) {
  const p = resolveRoomShapePlanes(room);
  if (p.kind === "rect") {
    return [{ x0: p.x0, y0: p.y0, x1: p.x1, y1: p.y1 }];
  }
  if (p.kind === "t-y") {
    return p.shape === "t-s"
      ? [
          { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.ym },
          { x0: p.xa, y0: p.ym, x1: p.xb, y1: p.y1 },
        ]
      : [
          { x0: p.xa, y0: p.y0, x1: p.xb, y1: p.ym },
          { x0: p.x0, y0: p.ym, x1: p.x1, y1: p.y1 },
        ];
  }
  if (p.kind === "t-x") {
    return p.shape === "t-e"
      ? [
          { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
          { x0: p.xm, y0: p.ya, x1: p.x1, y1: p.yb },
        ]
      : [
          { x0: p.x0, y0: p.ya, x1: p.xm, y1: p.yb },
          { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.y1 },
        ];
  }
  if (p.shape === "l-ne") {
    return [
      { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
      { x0: p.xm, y0: p.ym, x1: p.x1, y1: p.y1 },
    ];
  }
  if (p.shape === "l-nw") {
    return [
      { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.y1 },
      { x0: p.x0, y0: p.ym, x1: p.xm, y1: p.y1 },
    ];
  }
  if (p.shape === "l-se") {
    return [
      { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
      { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.ym },
    ];
  }
  return [
    { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.ym },
    { x0: p.xm, y0: p.ym, x1: p.x1, y1: p.y1 },
  ];
}

/**
 * Returns overlapping maximal interior rectangles `[{ x0, y0, x1, y1 }]` covering the
 * room footprint so shrinking each maximal rectangle by `(padX, padY)` yields a seamless
 * wall-padded region across L-junctions and T-junctions.
 */
function getRoomMaximalBoxes(room) {
  const p = resolveRoomShapePlanes(room);
  if (p.kind === "rect") {
    return [{ x0: p.x0, y0: p.y0, x1: p.x1, y1: p.y1 }];
  }
  if (p.kind === "t-y") {
    return p.shape === "t-s"
      ? [
          { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.ym },
          { x0: p.xa, y0: p.y0, x1: p.xb, y1: p.y1 },
        ]
      : [
          { x0: p.x0, y0: p.ym, x1: p.x1, y1: p.y1 },
          { x0: p.xa, y0: p.y0, x1: p.xb, y1: p.y1 },
        ];
  }
  if (p.kind === "t-x") {
    return p.shape === "t-e"
      ? [
          { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
          { x0: p.x0, y0: p.ya, x1: p.x1, y1: p.yb },
        ]
      : [
          { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.y1 },
          { x0: p.x0, y0: p.ya, x1: p.x1, y1: p.yb },
        ];
  }
  if (p.shape === "l-ne") {
    return [
      { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
      { x0: p.x0, y0: p.ym, x1: p.x1, y1: p.y1 },
    ];
  }
  if (p.shape === "l-nw") {
    return [
      { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.y1 },
      { x0: p.x0, y0: p.ym, x1: p.x1, y1: p.y1 },
    ];
  }
  if (p.shape === "l-se") {
    return [
      { x0: p.x0, y0: p.y0, x1: p.xm, y1: p.y1 },
      { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.ym },
    ];
  }
  return [
    { x0: p.xm, y0: p.y0, x1: p.x1, y1: p.y1 },
    { x0: p.x0, y0: p.y0, x1: p.x1, y1: p.ym },
  ];
}

/**
 * Returns clockwise world `(x, y)` polygon vertices for a room footprint.
 */
export function getRoomPolygonPoints(room) {
  const p = resolveRoomShapePlanes(room);
  if (p.kind === "rect") {
    return [
      { x: p.x0, y: p.y0 },
      { x: p.x1, y: p.y0 },
      { x: p.x1, y: p.y1 },
      { x: p.x0, y: p.y1 },
    ];
  }
  if (p.kind === "t-y") {
    return p.shape === "t-s"
      ? [
          { x: p.x0, y: p.y0 },
          { x: p.x1, y: p.y0 },
          { x: p.x1, y: p.ym },
          { x: p.xb, y: p.ym },
          { x: p.xb, y: p.y1 },
          { x: p.xa, y: p.y1 },
          { x: p.xa, y: p.ym },
          { x: p.x0, y: p.ym },
        ]
      : [
          { x: p.xa, y: p.y0 },
          { x: p.xb, y: p.y0 },
          { x: p.xb, y: p.ym },
          { x: p.x1, y: p.ym },
          { x: p.x1, y: p.y1 },
          { x: p.x0, y: p.y1 },
          { x: p.x0, y: p.ym },
          { x: p.xa, y: p.ym },
        ];
  }
  if (p.kind === "t-x") {
    return p.shape === "t-e"
      ? [
          { x: p.x0, y: p.y0 },
          { x: p.xm, y: p.y0 },
          { x: p.xm, y: p.ya },
          { x: p.x1, y: p.ya },
          { x: p.x1, y: p.yb },
          { x: p.xm, y: p.yb },
          { x: p.xm, y: p.y1 },
          { x: p.x0, y: p.y1 },
        ]
      : [
          { x: p.xm, y: p.y0 },
          { x: p.x1, y: p.y0 },
          { x: p.x1, y: p.y1 },
          { x: p.xm, y: p.y1 },
          { x: p.xm, y: p.yb },
          { x: p.x0, y: p.yb },
          { x: p.x0, y: p.ya },
          { x: p.xm, y: p.ya },
        ];
  }
  if (p.shape === "l-ne") {
    return [
      { x: p.x0, y: p.y0 },
      { x: p.xm, y: p.y0 },
      { x: p.xm, y: p.ym },
      { x: p.x1, y: p.ym },
      { x: p.x1, y: p.y1 },
      { x: p.x0, y: p.y1 },
    ];
  }
  if (p.shape === "l-nw") {
    return [
      { x: p.xm, y: p.y0 },
      { x: p.x1, y: p.y0 },
      { x: p.x1, y: p.y1 },
      { x: p.x0, y: p.y1 },
      { x: p.x0, y: p.ym },
      { x: p.xm, y: p.ym },
    ];
  }
  if (p.shape === "l-se") {
    return [
      { x: p.x0, y: p.y0 },
      { x: p.x1, y: p.y0 },
      { x: p.x1, y: p.ym },
      { x: p.xm, y: p.ym },
      { x: p.xm, y: p.y1 },
      { x: p.x0, y: p.y1 },
    ];
  }
  return [
    { x: p.x0, y: p.y0 },
    { x: p.x1, y: p.y0 },
    { x: p.x1, y: p.y1 },
    { x: p.xm, y: p.y1 },
    { x: p.xm, y: p.ym },
    { x: p.x0, y: p.ym },
  ];
}

/**
 * Generates polygon-accurate resize handles (`{ key, x, y, isCorner, isInner, tooltip }`)
 * for rectangular, L-shaped, and T-shaped rooms so every arm, leg, stem, and inner notch
 * corner can be dragged independently without floating handles in empty cutout space.
 */
export function getRoomResizeHandles(room) {
  const p = resolveRoomShapePlanes(room);
  if (p.kind === "rect") {
    const xm = cleanNumber((p.x0 + p.x1) * 0.5);
    const ym = cleanNumber((p.y0 + p.y1) * 0.5);
    return [
      { key: "nw", x: p.x0, y: p.y0, isCorner: true, isInner: false, tooltip: "Resize NW corner" },
      { key: "ne", x: p.x1, y: p.y0, isCorner: true, isInner: false, tooltip: "Resize NE corner" },
      { key: "se", x: p.x1, y: p.y1, isCorner: true, isInner: false, tooltip: "Resize SE corner" },
      { key: "sw", x: p.x0, y: p.y1, isCorner: true, isInner: false, tooltip: "Resize SW corner" },
      { key: "n", x: xm, y: p.y0, isCorner: false, isInner: false, tooltip: "Resize North wall" },
      { key: "e", x: p.x1, y: ym, isCorner: false, isInner: false, tooltip: "Resize East wall" },
      { key: "s", x: xm, y: p.y1, isCorner: false, isInner: false, tooltip: "Resize South wall" },
      { key: "w", x: p.x0, y: ym, isCorner: false, isInner: false, tooltip: "Resize West wall" },
    ];
  }

  const xPlanes =
    p.kind === "t-y"
      ? [
          ["x0", p.x0],
          ["xa", p.xa],
          ["xb", p.xb],
          ["x1", p.x1],
        ]
      : [
          ["x0", p.x0],
          ["xm", p.xm],
          ["x1", p.x1],
        ];
  const yPlanes =
    p.kind === "t-x"
      ? [
          ["y0", p.y0],
          ["ya", p.ya],
          ["yb", p.yb],
          ["y1", p.y1],
        ]
      : [
          ["y0", p.y0],
          ["ym", p.ym],
          ["y1", p.y1],
        ];

  const matchPlane = (val, entries) => {
    for (const [tok, coord] of entries) {
      if (Math.abs(val - coord) < 1e-4) return tok;
    }
    return "";
  };

  const isInnerX = (tok) => tok === "xm" || tok === "xa" || tok === "xb";
  const isInnerY = (tok) => tok === "ym" || tok === "ya" || tok === "yb";

  const poly = getRoomPolygonPoints(room);
  const handles = [];

  for (const v of poly) {
    const xt = matchPlane(v.x, xPlanes);
    const yt = matchPlane(v.y, yPlanes);
    if (!xt || !yt) continue;
    const isInner = isInnerX(xt) && isInnerY(yt);
    handles.push({
      key: `plane:${xt}:${yt}`,
      x: v.x,
      y: v.y,
      isCorner: true,
      isInner,
      tooltip: isInner ? "Drag inner corner to adjust notch / stem" : "Drag corner to resize",
    });
  }

  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    if (Math.abs(a.y - b.y) < 1e-5) {
      const yt = matchPlane(a.y, yPlanes);
      if (!yt) continue;
      if (isInnerY(yt) && segLen < 1.2) continue;
      handles.push({
        key: `plane::${yt}`,
        x: cleanNumber((a.x + b.x) * 0.5),
        y: a.y,
        isCorner: false,
        isInner: isInnerY(yt),
        tooltip: isInnerY(yt) ? "Drag inner wall" : "Extend / shorten arm or stem",
      });
    } else if (Math.abs(a.x - b.x) < 1e-5) {
      const xt = matchPlane(a.x, xPlanes);
      if (!xt) continue;
      if (isInnerX(xt) && segLen < 1.2) continue;
      handles.push({
        key: `plane:${xt}:`,
        x: a.x,
        y: cleanNumber((a.y + b.y) * 0.5),
        isCorner: false,
        isInner: isInnerX(xt),
        tooltip: isInnerX(xt) ? "Drag inner wall" : "Extend / shorten arm or stem",
      });
    }
  }

  return handles;
}

/**
 * Clamps normalized `(rx, ry)` entity coordinates smoothly inside the room's inner
 * wall padding margin (handling rectangular, L-shaped, and T-shaped rooms).
 */
export function clampEntityToRoom(room, rx, ry, paddingUnits = WALL_PADDING_UNITS) {
  const w = Math.max(MIN_ROOM_SIZE, Number(room.width) || MIN_ROOM_SIZE);
  const d = Math.max(MIN_ROOM_SIZE, Number(room.depth) || MIN_ROOM_SIZE);
  const x0 = Number(room.x) || 0;
  const y0 = Number(room.y) || 0;
  const padX = Math.min(w * 0.42, Math.max(0.08, paddingUnits));
  const padY = Math.min(d * 0.42, Math.max(0.08, paddingUnits));

  const targetWX = x0 + (Number.isFinite(rx) ? rx : 0.5) * w;
  const targetWY = y0 + (Number.isFinite(ry) ? ry : 0.5) * d;

  const maximalBoxes = getRoomMaximalBoxes(room);
  if (maximalBoxes.length === 1) {
    const cx = Math.min(x0 + w - padX, Math.max(x0 + padX, targetWX));
    const cy = Math.min(y0 + d - padY, Math.max(y0 + padY, targetWY));
    return {
      rx: cleanNumber((cx - x0) / w, 4),
      ry: cleanNumber((cy - y0) / d, 4),
      wx: cleanNumber(cx, 4),
      wy: cleanNumber(cy, 4),
    };
  }

  let best = null;
  let bestDistSq = Infinity;

  for (const b of maximalBoxes) {
    const bw = Math.max(0.2, b.x1 - b.x0);
    const bd = Math.max(0.2, b.y1 - b.y0);
    const effPadX = Math.min(bw * 0.42, Math.max(0.08, paddingUnits));
    const effPadY = Math.min(bd * 0.42, Math.max(0.08, paddingUnits));
    const minX = b.x0 + effPadX;
    const maxX = b.x1 - effPadX;
    const minY = b.y0 + effPadY;
    const maxY = b.y1 - effPadY;
    const cx = Math.min(maxX, Math.max(minX, targetWX));
    const cy = Math.min(maxY, Math.max(minY, targetWY));
    const dSq = (cx - targetWX) ** 2 + (cy - targetWY) ** 2;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      best = { cx, cy };
    }
  }

  const finalX = best ? best.cx : x0 + w * 0.5;
  const finalY = best ? best.cy : y0 + d * 0.5;
  return {
    rx: cleanNumber((finalX - x0) / w, 4),
    ry: cleanNumber((finalY - y0) / d, 4),
    wx: cleanNumber(finalX, 4),
    wy: cleanNumber(finalY, 4),
  };
}

export function worldToRoomRelative(room, wx, wy, paddingUnits = WALL_PADDING_UNITS) {
  const w = Math.max(MIN_ROOM_SIZE, Number(room.width) || MIN_ROOM_SIZE);
  const d = Math.max(MIN_ROOM_SIZE, Number(room.depth) || MIN_ROOM_SIZE);
  const rawRx = (wx - (Number(room.x) || 0)) / w;
  const rawRy = (wy - (Number(room.y) || 0)) / d;
  return clampEntityToRoom(room, rawRx, rawRy, paddingUnits);
}

/**
 * Exact isometric box occlusion relation: returns true when `boxA` must draw BEFORE
 * (behind) `boxB` so `boxB`'s walls/fills cleanly occlude `boxA` across all widths,
 * depths, and wall heights.
 */
export function isBoxBehindIso(boxA, boxB) {
  const eps = 1e-6;
  if (boxA.x1 <= boxB.x0 + eps && boxA.y0 < boxB.y1 - eps) {
    return true;
  }
  if (boxA.y1 <= boxB.y0 + eps && boxA.x0 < boxB.x1 - eps) {
    return true;
  }
  return false;
}

/**
 * Sorts rooms on a floor in exact back-to-front Painter's Algorithm order using
 * Kahn's topological sort over convex sub-box occlusion edges.
 */
export function sortRoomsTopological(rooms) {
  if (!Array.isArray(rooms) || rooms.length <= 1) {
    return Array.isArray(rooms) ? [...rooms] : [];
  }

  const n = rooms.length;
  const subBoxes = rooms.map((r) => getRoomSubBoxes(r));
  const adj = Array.from({ length: n }, () => new Set());
  const inDegree = new Array(n).fill(0);

  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      let iBehindJ = false;
      let jBehindI = false;
      for (const ba of subBoxes[i]) {
        for (const bb of subBoxes[j]) {
          if (isBoxBehindIso(ba, bb)) iBehindJ = true;
          if (isBoxBehindIso(bb, ba)) jBehindI = true;
        }
      }
      if (iBehindJ && !jBehindI) {
        adj[i].add(j);
        inDegree[j] += 1;
      } else if (jBehindI && !iBehindJ) {
        adj[j].add(i);
        inDegree[i] += 1;
      }
    }
  }

  const depthScore = (idx) => {
    const r = rooms[idx];
    return (Number(r.x) || 0) + (Number(r.y) || 0) + ((Number(r.width) || 1) + (Number(r.depth) || 1)) * 0.5;
  };

  const compareIdx = (a, b) => {
    const diff = depthScore(a) - depthScore(b);
    if (Math.abs(diff) > 1e-6) return diff;
    return String(rooms[a].id || "").localeCompare(String(rooms[b].id || ""));
  };

  const ready = [];
  for (let i = 0; i < n; i += 1) {
    if (inDegree[i] === 0) ready.push(i);
  }
  ready.sort(compareIdx);

  const ordered = [];
  const visited = new Array(n).fill(false);

  while (ordered.length < n) {
    let pick = -1;
    if (ready.length > 0) {
      pick = ready.shift();
    } else {
      // Deterministic cycle-breaker if user manually overlaps two rooms via YAML
      const remaining = [];
      for (let i = 0; i < n; i += 1) {
        if (!visited[i]) remaining.push(i);
      }
      remaining.sort(compareIdx);
      pick = remaining[0];
    }

    if (visited[pick]) continue;
    visited[pick] = true;
    ordered.push(rooms[pick]);

    for (const next of adj[pick]) {
      inDegree[next] -= 1;
      if (inDegree[next] === 0 && !visited[next]) {
        ready.push(next);
        ready.sort(compareIdx);
      }
    }
  }

  return ordered;
}

/* -------------------------------------------------------------------------- */
/* Shared-Wall Deduplication & Dual-Sensor Architectural Doorway Solver       */
/* -------------------------------------------------------------------------- */

export function makeSharedDoorwayKey(areaA, areaB, axis = "x") {
  const pair = [String(areaA || ""), String(areaB || "")].sort();
  return `${pair[0]}|${pair[1]}|${axis}`;
}

/**
 * Independently resolves physical leaf state (`open` | `closed`) from `door_entity`
 * (falling back to `default_state` -> `"open"`) and deadbolt/latch state from
 * `lock_entity` (`locked` | `unlocked` | `jammed` | `transitioning` | `unavailable` | `null`).
 */
export function resolveDoorwayState(doorway = {}, states = {}) {
  const defaultLeaf = doorway.default_state === "closed" ? "closed" : "open";
  const doorEntityId = doorway.door_entity || doorway.entity_id || null;
  const lockEntityId = doorway.lock_entity || null;

  let leafState = defaultLeaf;
  let doorSensorActive = false;
  let doorUnavailable = false;
  let doorFriendlyName = "";

  if (doorEntityId && states && typeof states === "object") {
    const st = states[doorEntityId];
    if (!st || st.state === "unavailable" || st.state === "unknown") {
      doorUnavailable = true;
      leafState = defaultLeaf;
      doorFriendlyName = st?.attributes?.friendly_name || doorEntityId;
    } else {
      const domain = doorEntityId.split(".")[0];
      const raw = String(st.state).toLowerCase();
      doorFriendlyName = st.attributes?.friendly_name || doorEntityId;
      doorSensorActive = true;
      if (domain === "cover") {
        leafState = raw === "closed" || raw === "closing" ? "closed" : "open";
      } else if (domain === "lock") {
        leafState = raw === "open" ? "open" : "closed";
      } else {
        // binary_sensor (door, opening, garage_door, window): "on" = open, "off" = closed
        leafState = raw === "on" || raw === "open" ? "open" : "closed";
      }
    }
  }

  let lockState = null;
  let lockFriendlyName = "";
  if (lockEntityId && states && typeof states === "object") {
    const lst = states[lockEntityId];
    if (!lst || lst.state === "unavailable" || lst.state === "unknown") {
      lockState = "unavailable";
      lockFriendlyName = lst?.attributes?.friendly_name || lockEntityId;
    } else {
      const domain = lockEntityId.split(".")[0];
      const raw = String(lst.state).toLowerCase();
      lockFriendlyName = lst.attributes?.friendly_name || lockEntityId;
      if (domain === "binary_sensor") {
        // HA binary_sensor[device_class=lock]: "on" means unlocked, "off" means locked
        lockState = raw === "on" ? "unlocked" : "locked";
      } else if (raw === "jammed") {
        lockState = "jammed";
      } else if (raw === "locking" || raw === "unlocking") {
        lockState = "transitioning";
      } else if (raw === "unlocked" || raw === "open") {
        lockState = "unlocked";
      } else {
        lockState = "locked";
      }
    }
  }

  const labelParts = [];
  const titleBase = doorFriendlyName || lockFriendlyName || doorway.label || "Doorway";
  labelParts.push(leafState === "open" ? "Open" : "Closed");
  if (doorUnavailable) labelParts[0] += " (Offline)";
  if (lockState) {
    const lockMap = {
      locked: "Locked",
      unlocked: "Unlocked",
      jammed: "Jammed",
      transitioning: "Locking…",
      unavailable: "Lock Offline",
    };
    labelParts.push(lockMap[lockState] || lockState);
  }

  return {
    leafState,
    doorSensorActive,
    doorUnavailable,
    lockState,
    doorEntityId,
    lockEntityId,
    tooltip: `${titleBase} — ${labelParts.join(" · ")}`,
  };
}

/**
 * Extracts raw boundary wall segments for a room polygon:
 *   - `side`: `"n"` (back, y const, normal -y), `"w"` (back, x const, normal -x),
 *             `"e"` (front, x const, normal +x), `"s"` (front, y const, normal +y)
 *   - `axis`: `"x"` (runs along x at fixed `coord = y`) or `"y"` (runs along y at fixed `coord = x`)
 *   - `start`, `end` (`start < end`)
 */
export function getRoomRawWalls(room) {
  const poly = getRoomPolygonPoints(room);
  const segs = [];
  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (Math.abs(dy) < 1e-6 && Math.abs(dx) > 1e-6) {
      // Clockwise in (x right/SE, y down/SW): dx > 0 has interior at +y -> North-facing wall ("n")
      // dx < 0 has interior at -y -> South-facing wall ("s")
      const side = dx > 0 ? "n" : "s";
      segs.push({
        roomId: room.id,
        side,
        isBack: side === "n",
        axis: "x",
        coord: cleanNumber(a.y),
        start: cleanNumber(Math.min(a.x, b.x)),
        end: cleanNumber(Math.max(a.x, b.x)),
        edgeIndex: i,
      });
    } else if (Math.abs(dx) < 1e-6 && Math.abs(dy) > 1e-6) {
      // dy > 0 has interior at -x -> East-facing wall ("e"); dy < 0 has interior at +x -> West-facing ("w")
      const side = dy > 0 ? "e" : "w";
      segs.push({
        roomId: room.id,
        side,
        isBack: side === "w",
        axis: "y",
        coord: cleanNumber(a.x),
        start: cleanNumber(Math.min(a.y, b.y)),
        end: cleanNumber(Math.max(a.y, b.y)),
        edgeIndex: i,
      });
    }
  }
  return segs;
}

export function isWallSurface(surface) {
  return (
    surface === "wall_n" ||
    surface === "wall_e" ||
    surface === "wall_s" ||
    surface === "wall_w"
  );
}

export const SCENE_SCRIPT_DOMAINS = Object.freeze(["scene", "script"]);

export const PURE_HELPER_DOMAINS = Object.freeze([
  "input_boolean",
  "input_button",
  "input_select",
  "input_number",
  "input_text",
  "input_datetime",
  "timer",
  "counter",
  "schedule",
  "group",
]);

export const HELPER_DOMAINS = Object.freeze([
  ...PURE_HELPER_DOMAINS,
  "button",
  "select",
  "number",
  "text",
]);

const PURE_HELPER_DOMAIN_SET = new Set(PURE_HELPER_DOMAINS);
const HELPER_DOMAIN_SET = new Set(HELPER_DOMAINS);
const STATELESS_ACTION_DOMAIN_SET = new Set(["scene", "button", "input_button", "event"]);

export function isStatelessActionDomain(domain) {
  return STATELESS_ACTION_DOMAIN_SET.has(String(domain || "").toLowerCase());
}

export function getEntityKindBadge(domain) {
  const d = String(domain || "").toLowerCase();
  if (d === "scene") return "Scene";
  if (d === "script") return "Script";
  if (PURE_HELPER_DOMAIN_SET.has(d)) return "Helper";
  return null;
}

export function formatEntityPinStateLabel(domain, rawState, unavailable = false) {
  if (unavailable) return "unavailable";
  const d = String(domain || "").toLowerCase();
  const s = String(rawState || "");
  if (d === "scene") return "Scene";
  if (d === "button" || d === "input_button") return "Press";
  if (d === "script") return s.toLowerCase() === "on" ? "Running" : "Ready";
  return s;
}

export function normalizeEntitySurface(rawElev, domain = "") {
  if (ENTITY_SURFACES.includes(rawElev)) return rawElev;
  if (rawElev === "wall") return "wall_n";
  if (domain === "light" || domain === "fan") return "ceiling";
  if (
    domain === "climate" ||
    domain === "cover" ||
    domain === "lock" ||
    domain === "switch" ||
    domain === "scene" ||
    domain === "script" ||
    HELPER_DOMAIN_SET.has(domain)
  ) {
    return "wall_n";
  }
  return "floor";
}

export function getRoomWallSegmentsForSide(room, side) {
  return getRoomRawWalls(room)
    .filter((s) => s.side === side)
    .sort((a, b) => a.start - b.start);
}

/**
 * Clamps world `(wx, wy)` coordinates to the entity's assigned surface:
 *   - `wall_n | wall_e | wall_s | wall_w`: flush along that cardinal wall's polygon segment(s)
 *     at `WALL_MOUNT_INSET` inside the room, returning `wallAnchor` on the exact wall plane.
 *   - `ceiling | floor`: smoothly padded inside the room footprint (`wallAnchor: null`).
 */
export function clampEntityToSurface(room, surface, wx, wy) {
  if (!isWallSurface(surface)) {
    const rel = worldToRoomRelative(room, wx, wy);
    return { ...rel, wallAnchor: null };
  }

  const side = surface.slice(5);
  const w = Math.max(MIN_ROOM_SIZE, Number(room.width) || MIN_ROOM_SIZE);
  const d = Math.max(MIN_ROOM_SIZE, Number(room.depth) || MIN_ROOM_SIZE);
  const x0 = Number(room.x) || 0;
  const y0 = Number(room.y) || 0;
  const inset = Math.min(WALL_MOUNT_INSET, Math.min(w, d) * 0.24);
  const segs = getRoomWallSegmentsForSide(room, side);

  if (segs.length === 0) {
    const rel = worldToRoomRelative(room, wx, wy);
    return { ...rel, wallAnchor: null };
  }

  let best = null;
  let bestDistSq = Infinity;

  for (const seg of segs) {
    const segLen = Math.max(0.2, seg.end - seg.start);
    const margin = Math.min(0.22, segLen * 0.18);
    const alongRaw = seg.axis === "x" ? wx : wy;
    const along = Math.min(seg.end - margin, Math.max(seg.start + margin, alongRaw));
    const wallX = seg.axis === "x" ? along : seg.coord;
    const wallY = seg.axis === "x" ? seg.coord : along;
    const pinX = side === "w" ? wallX + inset : side === "e" ? wallX - inset : wallX;
    const pinY = side === "n" ? wallY + inset : side === "s" ? wallY - inset : wallY;
    const dSq = (pinX - wx) ** 2 + (pinY - wy) ** 2;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      best = { pinX, pinY, wallX, wallY };
    }
  }

  return {
    rx: cleanNumber((best.pinX - x0) / w, 4),
    ry: cleanNumber((best.pinY - y0) / d, 4),
    wx: cleanNumber(best.pinX, 4),
    wy: cleanNumber(best.pinY, 4),
    wallAnchor: {
      x: cleanNumber(best.wallX, 4),
      y: cleanNumber(best.wallY, 4),
    },
  };
}

export function getLayoutModesForSurface(surface) {
  return isWallSurface(surface) ? WALL_LAYOUT_MODES : PLANAR_LAYOUT_MODES;
}

export function resolveRoomSurfaceLayout(room, surface) {
  const modes = getLayoutModesForSurface(surface);
  const fallback = isWallSurface(surface) ? "spread" : "auto";
  const fromMap = room?.surface_layouts?.[surface];
  if (fromMap && modes.some((m) => m.value === fromMap)) {
    return fromMap;
  }
  if (surface === "ceiling" && room?.ceiling_layout && modes.some((m) => m.value === room.ceiling_layout)) {
    return room.ceiling_layout;
  }
  return fallback;
}

/**
 * Distributes `count` ordered pins along a specific cardinal wall (`n`, `e`, `s`, `w`)
 * using `layoutMode` (`"spread" | "left" | "center" | "right" | "ends"`), handling
 * rectangular, L-shaped, and T-shaped room wall segments.
 * Note: On `n`/`s` (`axis === "x"`), `0 -> totalLen` runs Left -> Right on screen;
 * on `w`/`e` (`axis === "y"`), `totalLen -> 0` runs Left -> Right on screen!
 */
export function computeWallSurfaceSlots(count, side, room, layoutMode = "spread") {
  if (count <= 0) return [];
  const segs = getRoomWallSegmentsForSide(room, side);
  if (segs.length === 0) {
    return computePlanarSurfaceSlots(count, "auto", room);
  }
  const totalLen = segs.reduce((acc, s) => acc + Math.max(0.1, s.end - s.start), 0);
  const surface = `wall_${side}`;
  const mode = WALL_LAYOUT_MODES.some((m) => m.value === layoutMode) ? layoutMode : "spread";

  const edgeMargin = Math.min(0.28, totalLen * 0.18);
  const usableSpan = Math.max(0.1, totalLen - 2 * edgeMargin);
  const clusterStep =
    count > 1 ? Math.min(0.42, usableSpan / Math.max(1, count - 1)) : 0;
  const clusterSpan = clusterStep * Math.max(0, count - 1);

  // On West/East walls (`y` increases downward-left on screen), screen-left is near `totalLen`
  // and screen-right is near `0`. On North/South walls (`x` increases downward-right), screen-left is near `0`.
  const isAxisY = side === "w" || side === "e";

  const mapDistToSlot = (rawDist) => {
    const targetDist = Math.min(totalLen - 0.02, Math.max(0.02, rawDist));
    let accum = 0;
    let chosenSeg = segs[segs.length - 1];
    let localOffset = (chosenSeg.end - chosenSeg.start) * 0.5;
    for (const seg of segs) {
      const len = Math.max(0.1, seg.end - seg.start);
      if (targetDist <= accum + len + 1e-6) {
        chosenSeg = seg;
        localOffset = Math.min(len, Math.max(0, targetDist - accum));
        break;
      }
      accum += len;
    }
    const along = chosenSeg.start + localOffset;
    const wx = chosenSeg.axis === "x" ? along : chosenSeg.coord;
    const wy = chosenSeg.axis === "x" ? chosenSeg.coord : along;
    return clampEntityToSurface(room, surface, wx, wy);
  };

  const slots = [];
  for (let i = 0; i < count; i += 1) {
    let dist;
    if (mode === "spread") {
      dist = ((i + 1) / (count + 1)) * totalLen;
    } else if (mode === "center") {
      const start = totalLen * 0.5 - clusterSpan * 0.5;
      const idx = isAxisY ? count - 1 - i : i;
      dist = start + idx * clusterStep;
    } else if (mode === "left") {
      if (isAxisY) {
        // Near `totalLen - edgeMargin`, ordered Left -> Right (`totalLen` -> `0`)
        dist = totalLen - edgeMargin - i * clusterStep;
      } else {
        dist = edgeMargin + i * clusterStep;
      }
    } else if (mode === "right") {
      if (isAxisY) {
        // Near `edgeMargin`, ordered Left -> Right (`clusterSpan` -> `0`)
        dist = edgeMargin + (count - 1 - i) * clusterStep;
      } else {
        dist = totalLen - edgeMargin - (count - 1 - i) * clusterStep;
      }
    } else {
      // `mode === "ends"`
      if (count === 1) {
        dist = isAxisY ? totalLen - edgeMargin : edgeMargin;
      } else {
        const frac = i / (count - 1);
        dist = isAxisY
          ? totalLen - edgeMargin - frac * usableSpan
          : edgeMargin + frac * usableSpan;
      }
    }
    slots.push(mapDistToSlot(dist));
  }
  return slots;
}

/**
 * Distributes `count` ordered pins across a room's Ceiling or Floor using `layoutMode`:
 *   - `"auto"`: clean 2D grid in row-major list order
 *   - `"left" | "center" | "right" | "top" | "bottom"`: aligned cluster inside the room
 *   - `"corners"`: 4 inner corners first (`NW, NE, SW, SE`), then perimeter midpoints
 *   - `"screen_lr"`: angled SW → NE in world units so pins read strictly Left → Right on screen
 *   - `"screen_tb"`: angled NW → SE in world units so pins read strictly Top → Bottom on screen
 *   - `"along_x"`: parallel to North/South walls (`x0 → x1`)
 *   - `"along_y"`: parallel to West/East walls (`y0 → y1`)
 */
export function computePlanarSurfaceSlots(count, layoutMode = "auto", room) {
  if (count <= 0) return [];

  const mode = PLANAR_LAYOUT_MODES.some((m) => m.value === layoutMode) ? layoutMode : "auto";
  const w = Math.max(MIN_ROOM_SIZE, Number(room.width) || MIN_ROOM_SIZE);
  const d = Math.max(MIN_ROOM_SIZE, Number(room.depth) || MIN_ROOM_SIZE);
  const padX = Math.min(WALL_PADDING_UNITS, w * 0.25);
  const padY = Math.min(WALL_PADDING_UNITS, d * 0.25);

  if (mode === "corners") {
    const cornerAnchors = [
      [0.14, 0.14], // Top (NW)
      [0.86, 0.14], // Right-Top (NE)
      [0.14, 0.86], // Left-Bottom (SW)
      [0.86, 0.86], // Bottom (SE)
      [0.5, 0.14],
      [0.86, 0.5],
      [0.14, 0.5],
      [0.5, 0.86],
    ];
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const [rxRaw, ryRaw] = cornerAnchors[i % cornerAnchors.length];
      slots.push({ ...clampEntityToRoom(room, rxRaw, ryRaw), wallAnchor: null });
    }
    return slots;
  }

  if (
    mode === "left" ||
    mode === "right" ||
    mode === "center" ||
    mode === "top" ||
    mode === "bottom"
  ) {
    const center = clampEntityToRoom(room, 0.5, 0.5);
    const halfW = Math.max(0.15, (w - 2 * padX) * 0.5);
    const halfD = Math.max(0.15, (d - 2 * padY) * 0.5);
    const diagShift = Math.min(halfW, halfD) * 0.68;

    let baseWX = center.wx;
    let baseWY = center.wy;
    if (mode === "left") {
      baseWX -= diagShift;
      baseWY += diagShift;
    } else if (mode === "right") {
      baseWX += diagShift;
      baseWY -= diagShift;
    } else if (mode === "top") {
      baseWX -= diagShift * 0.85;
      baseWY -= diagShift * 0.85;
    } else if (mode === "bottom") {
      baseWX += diagShift * 0.85;
      baseWY += diagShift * 0.85;
    }

    if (count === 1) {
      return [{ ...worldToRoomRelative(room, baseWX, baseWY), wallAnchor: null }];
    }

    const spreadLimit = Math.max(0.18, Math.min(halfW, halfD) * 0.62);
    const step = Math.min(0.36, (spreadLimit * 2) / Math.max(1, count - 1));
    const span = step * (count - 1);
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const offset = -span * 0.5 + i * step;
      // For left/right, stack neatly Top -> Bottom (`+offset, +offset`);
      // for center/top/bottom, arrange neatly Left -> Right (`+offset, -offset`).
      const wx = baseWX + offset;
      const wy = mode === "left" || mode === "right" ? baseWY + offset : baseWY - offset;
      slots.push({ ...worldToRoomRelative(room, wx, wy), wallAnchor: null });
    }
    return slots;
  }

  if (count === 1) {
    return [{ ...clampEntityToRoom(room, 0.5, 0.5), wallAnchor: null }];
  }

  if (mode === "auto") {
    const cols = Math.max(
      1,
      Math.ceil(Math.sqrt(count * ((room.width || 3) / (room.depth || 3))))
    );
    const rows = Math.max(1, Math.ceil(count / cols));
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rxRaw = (col + 0.5) / cols;
      const ryRaw = (row + 0.5) / rows;
      slots.push({ ...clampEntityToRoom(room, rxRaw, ryRaw), wallAnchor: null });
    }
    return slots;
  }

  if (mode === "screen_lr" || mode === "screen_tb") {
    const center = clampEntityToRoom(room, 0.5, 0.5);
    const halfSpan = Math.max(0.18, Math.min((w - 2 * padX) * 0.5, (d - 2 * padY) * 0.5));
    const slots = [];
    for (let i = 0; i < count; i += 1) {
      const u = (((i + 1) / (count + 1)) * 2 - 1) * halfSpan;
      const targetWX = center.wx + u;
      const targetWY = mode === "screen_lr" ? center.wy - u : center.wy + u;
      slots.push({ ...worldToRoomRelative(room, targetWX, targetWY), wallAnchor: null });
    }
    return slots;
  }

  const slots = [];
  for (let i = 0; i < count; i += 1) {
    const t = (i + 1) / (count + 1);
    const rxRaw = mode === "along_x" ? t : 0.5;
    const ryRaw = mode === "along_y" ? t : 0.5;
    slots.push({ ...clampEntityToRoom(room, rxRaw, ryRaw), wallAnchor: null });
  }
  return slots;
}

function subtractIntervals(baseStart, baseEnd, cuts) {
  if (!cuts || cuts.length === 0) {
    return baseEnd - baseStart > 1e-4 ? [[baseStart, baseEnd]] : [];
  }
  const sorted = [...cuts]
    .map(([a, b]) => [Math.max(baseStart, a), Math.min(baseEnd, b)])
    .filter(([a, b]) => b - a > 1e-4)
    .sort((u, v) => u[0] - v[0]);

  const result = [];
  let cursor = baseStart;
  for (const [c0, c1] of sorted) {
    if (c0 > cursor + 1e-4) {
      result.push([cleanNumber(cursor), cleanNumber(c0)]);
    }
    cursor = Math.max(cursor, c1);
  }
  if (baseEnd > cursor + 1e-4) {
    result.push([cleanNumber(cursor), cleanNumber(baseEnd)]);
  }
  return result;
}

/**
 * Computes 2.5D wireframe geometry for a doorway along a wall segment:
 *   - `axis === "x"`: wall runs along `x in [d0, d1]` at fixed `y = coord`
 *   - `axis === "y"`: wall runs along `y in [d0, d1]` at fixed `x = coord`
 *   - `normalSign`: `+1` or `-1` along the perpendicular axis pointing into `opens_into`
 */
export function buildDoorwayVisualGeometry({
  key,
  kind,
  axis,
  coord,
  segStart,
  segEnd,
  doorway,
  normalSign,
  wallHeight,
  layerPlacement,
  roomId,
  partnerRoomId = null,
  isExteriorWall = false,
  opensExterior = false,
  overrideCenter = null,
  states = {},
}) {
  const segLen = Math.max(0.2, segEnd - segStart);
  const rawOffset = Number.isFinite(Number(doorway.offset)) ? Number(doorway.offset) : 0.5;
  const clampedOffset = Math.min(0.95, Math.max(0.05, rawOffset));
  const reqWidth = Math.max(0.45, Math.min(1.6, Number(doorway.width) || 0.9));
  const doorWidth = cleanNumber(Math.min(reqWidth, segLen * 0.84));
  const halfW = doorWidth * 0.5;
  const rawCenter = Number.isFinite(overrideCenter)
    ? Number(overrideCenter)
    : segStart + clampedOffset * segLen;
  const center = Math.min(
    segEnd - halfW - 0.04,
    Math.max(segStart + halfW + 0.04, rawCenter)
  );
  const d0 = cleanNumber(Math.max(segStart, center - halfW));
  const d1 = cleanNumber(Math.min(segEnd, center + halfW));
  const actualW = cleanNumber(Math.max(0.2, d1 - d0));
  const doorH = cleanNumber(Math.min(wallHeight * 0.86, Math.max(0.55, wallHeight - 0.14)));

  const swing = ["left", "right", "sliding"].includes(doorway.swing) ? doorway.swing : "left";
  const stateInfo = resolveDoorwayState(doorway, states);

  const pt = (along, perp = 0) =>
    axis === "x"
      ? { x: cleanNumber(along), y: cleanNumber(coord + perp) }
      : { x: cleanNumber(coord + perp), y: cleanNumber(along) };

  // Standing on threshold facing `normalSign`:
  // Using world frame (X East/right-down, Y South/left-down), 2D cross product (tx, ty) x (nx, ny):
  // If axis === "x" (tangent +x): facing +y (normalSign=+1) has left at +x (d1), right at -x (d0);
  //                               facing -y (normalSign=-1) has left at -x (d0), right at +x (d1).
  // If axis === "y" (tangent +y): facing +x (normalSign=+1) has left at -y (d0), right at +y (d1);
  //                               facing -x (normalSign=-1) has left at +y (d1), right at -y (d0).
  let hingeAtStart = true;
  if (axis === "x") {
    hingeAtStart = normalSign > 0 ? swing === "right" : swing === "left";
  } else {
    hingeAtStart = normalSign > 0 ? swing === "left" : swing === "right";
  }

  const jambStart = pt(d0, 0);
  const jambEnd = pt(d1, 0);
  const hingePt = hingeAtStart ? jambStart : jambEnd;
  const latchJambPt = hingeAtStart ? jambEnd : jambStart;
  const closedDir = hingeAtStart ? 1 : -1;

  let leafBaseA = jambStart;
  let leafBaseB = jambEnd;
  const arcPoints = [];
  let trackLine = null;

  const swingAngleRad = (78 * Math.PI) / 180;
  if (swing === "sliding") {
    const trackOffset = normalSign * 0.08;
    trackLine = [pt(Math.max(segStart, d0 - actualW * 0.65), trackOffset), pt(d1, trackOffset)];
    if (stateInfo.leafState === "open") {
      const slideShift = actualW * 0.72;
      const sA = Math.max(segStart, d0 - slideShift);
      leafBaseA = pt(sA, trackOffset);
      leafBaseB = pt(sA + actualW * 0.9, trackOffset);
    } else {
      leafBaseA = pt(d0, trackOffset);
      leafBaseB = pt(d1, trackOffset);
    }
  } else {
    // Architectural swing arc points (always computed so Build Mode can show ghost arc even when closed)
    const steps = 10;
    for (let s = 0; s <= steps; s += 1) {
      const theta = (s / steps) * swingAngleRad;
      const along = (hingeAtStart ? d0 : d1) + closedDir * actualW * Math.cos(theta);
      const perp = normalSign * actualW * Math.sin(theta);
      arcPoints.push(pt(along, perp));
    }

    if (stateInfo.leafState === "open") {
      leafBaseA = hingePt;
      leafBaseB = arcPoints[arcPoints.length - 1];
    } else {
      leafBaseA = jambStart;
      leafBaseB = jambEnd;
    }
  }

  const midPoint = pt((d0 + d1) * 0.5, 0);
  const lockAnchor = {
    x: latchJambPt.x * 0.65 + midPoint.x * 0.35,
    y: latchJambPt.y * 0.65 + midPoint.y * 0.35,
    z: cleanNumber(doorH * 0.56),
  };

  const boundsPoints = [jambStart, jambEnd, leafBaseA, leafBaseB, ...arcPoints];

  return {
    key,
    kind, // "shared" | "exterior"
    roomId,
    partnerRoomId,
    isExteriorWall,
    opensExterior,
    layerPlacement, // "behind-back" | "back" | "front" | "front-exterior"
    axis,
    coord,
    d0,
    d1,
    width: actualW,
    doorH,
    swing,
    hingePt,
    latchJambPt,
    midPoint,
    leafBaseA,
    leafBaseB,
    arcPoints,
    trackLine,
    lockAnchor,
    boundsPoints,
    configRef: doorway,
    ...stateInfo,
  };
}

/**
 * Independently resolves physical window sash state (`closed` | `open`, defaulting to `closed`)
 * from `window_entity` (`binary_sensor`) and motorized shade/blind state + louver drop fraction
 * (`0..1` closed ratio) from `shade_entity` (`cover.*`).
 */
export function resolveWindowState(winCfg = {}, states = {}) {
  const defaultSash = winCfg.default_state === "open" ? "open" : "closed";
  const windowEntityId = winCfg.window_entity || null;
  const shadeEntityId = winCfg.shade_entity || null;

  let sashState = defaultSash;
  let windowSensorActive = false;
  let windowUnavailable = false;
  let windowFriendlyName = "";

  if (windowEntityId && states && typeof states === "object") {
    const wst = states[windowEntityId];
    if (!wst || wst.state === "unavailable" || wst.state === "unknown") {
      windowUnavailable = true;
      sashState = defaultSash;
      windowFriendlyName = wst?.attributes?.friendly_name || windowEntityId;
    } else {
      windowSensorActive = true;
      windowFriendlyName = wst.attributes?.friendly_name || windowEntityId;
      const raw = String(wst.state).toLowerCase();
      sashState = raw === "on" || raw === "open" ? "open" : "closed";
    }
  }

  let shadeState = null; // "open" | "closed" | "partial" | "unavailable" | null
  let shadeClosedRatio = 0; // 0 = retracted open, 1 = fully closed
  let shadePositionPct = null;
  let shadeFriendlyName = "";

  if (shadeEntityId && states && typeof states === "object") {
    const sst = states[shadeEntityId];
    if (!sst || sst.state === "unavailable" || sst.state === "unknown") {
      shadeState = "unavailable";
      shadeClosedRatio = 0.25;
      shadeFriendlyName = sst?.attributes?.friendly_name || shadeEntityId;
    } else {
      shadeFriendlyName = sst.attributes?.friendly_name || shadeEntityId;
      const raw = String(sst.state).toLowerCase();
      const pos = Number(sst.attributes?.current_position);
      if (Number.isFinite(pos)) {
        const clampedPos = Math.min(100, Math.max(0, Math.round(pos)));
        shadePositionPct = clampedPos;
        shadeClosedRatio = cleanNumber(1 - clampedPos / 100, 3);
        shadeState =
          clampedPos <= 2 ? "closed" : clampedPos >= 98 ? "open" : "partial";
      } else if (raw === "closed" || raw === "closing") {
        shadeState = "closed";
        shadeClosedRatio = 1;
      } else {
        shadeState = "open";
        shadeClosedRatio = 0.14; // Subtle retracted valance header
      }
    }
  }

  const titleBase = windowFriendlyName || shadeFriendlyName || winCfg.label || "Window";
  const parts = [sashState === "open" ? "Open" : "Closed"];
  if (windowUnavailable) parts[0] += " (Offline)";
  if (shadeState) {
    if (shadeState === "unavailable") {
      parts.push("Shades Offline");
    } else if (shadePositionPct !== null && shadeState === "partial") {
      parts.push(`Shades ${shadePositionPct}% Open`);
    } else {
      parts.push(shadeState === "closed" ? "Shades Closed" : "Shades Open");
    }
  }

  return {
    sashState,
    windowSensorActive,
    windowUnavailable,
    shadeState,
    shadeClosedRatio,
    shadePositionPct,
    windowEntityId,
    shadeEntityId,
    tooltip: `${titleBase} — ${parts.join(" · ")}`,
  };
}

/**
 * Computes 2.5D wireframe geometry for a wall window spanning `[w0, w1]` vertically
 * between `sillZ` (`0.32 * wallHeight`) and `headZ` (`0.88 * wallHeight`), plus
 * angled open casement sash and proportional blind/shade louver lines.
 */
export function buildWindowVisualGeometry({
  key,
  axis,
  coord,
  segStart,
  segEnd,
  winCfg,
  outwardSign,
  wallHeight,
  roomId,
  parentRoomId = null,
  isUpperWindow = false,
  isFront = false,
  overrideCenter = null,
  states = {},
}) {
  const segLen = Math.max(0.3, segEnd - segStart);
  const rawOffset = Number.isFinite(Number(winCfg.offset)) ? Number(winCfg.offset) : 0.5;
  const clampedOffset = Math.min(0.95, Math.max(0.05, rawOffset));
  const reqWidth = Math.max(0.6, Math.min(2.8, Number(winCfg.width) || 1.2));
  const winW = cleanNumber(Math.min(reqWidth, segLen * 0.86));
  const halfW = winW * 0.5;
  const rawCenter = Number.isFinite(overrideCenter)
    ? Number(overrideCenter)
    : segStart + clampedOffset * segLen;
  const center = Math.min(
    segEnd - halfW - 0.03,
    Math.max(segStart + halfW + 0.03, rawCenter)
  );
  const w0 = cleanNumber(Math.max(segStart, center - halfW));
  const w1 = cleanNumber(Math.min(segEnd, center + halfW));
  const actualW = cleanNumber(Math.max(0.3, w1 - w0));

  const sillZ = cleanNumber(wallHeight * 0.32, 2);
  const headZ = cleanNumber(wallHeight * 0.88, 2);
  const frameH = cleanNumber(Math.max(0.25, headZ - sillZ), 2);

  const pt = (along, perp = 0) =>
    axis === "x"
      ? { x: cleanNumber(along), y: cleanNumber(coord + perp) }
      : { x: cleanNumber(coord + perp), y: cleanNumber(along) };

  const pStart = pt(w0, 0);
  const pEnd = pt(w1, 0);
  const midPoint = pt((w0 + w1) * 0.5, 0);
  const stateInfo = resolveWindowState(winCfg, states);

  // Angled outward awning/casement sash when window is open
  let openSashQuad = null;
  if (stateInfo.sashState === "open") {
    const tiltOut = outwardSign * 0.28;
    openSashQuad = {
      topA: { ...pStart, z: headZ },
      topB: { ...pEnd, z: headZ },
      botB: { ...pt(w1, tiltOut), z: cleanNumber(sillZ + frameH * 0.14, 2) },
      botA: { ...pt(w0, tiltOut), z: cleanNumber(sillZ + frameH * 0.14, 2) },
    };
  }

  // Horizontal shade louver altitudes from `headZ` downward by `shadeClosedRatio`
  const louverZs = [];
  let shadeBottomZ = headZ;
  if (stateInfo.shadeState && stateInfo.shadeClosedRatio > 0.05) {
    const drop = frameH * Math.min(1, Math.max(0.12, stateInfo.shadeClosedRatio));
    shadeBottomZ = cleanNumber(headZ - drop, 3);
    const louverCount = Math.max(1, Math.round(stateInfo.shadeClosedRatio * 5));
    for (let i = 1; i <= louverCount; i += 1) {
      louverZs.push(cleanNumber(headZ - (drop * i) / louverCount, 3));
    }
  }

  const boundsPoints = [pStart, pEnd];
  if (openSashQuad) {
    boundsPoints.push(openSashQuad.botA, openSashQuad.botB);
  }

  return {
    key,
    roomId,
    parentRoomId: parentRoomId || roomId,
    isUpperWindow,
    isFront,
    axis,
    coord,
    side: winCfg.side,
    w0,
    w1,
    width: actualW,
    sillZ,
    headZ,
    pStart,
    pEnd,
    midPoint,
    openSashQuad,
    shadeBottomZ,
    louverZs,
    boundsPoints,
    configRef: winCfg,
    ...stateInfo,
  };
}

/**
 * Generates schematic 2.5D rectilinear staircase tread planes & directional callout
 * (`direction`: `"n" | "s" | "e" | "w"`, `slope`: `"up" | "down"`).
 * Spiral staircases are explicitly excluded by design.
 */
export function buildStairGeometry(room) {
  const x0 = Number(room.x) || 0;
  const y0 = Number(room.y) || 0;
  const w = Math.max(MIN_ROOM_SIZE, Number(room.width) || 1.5);
  const d = Math.max(MIN_ROOM_SIZE, Number(room.depth) || 3);
  const wallH = Number(room.wall_height) || DEFAULT_CONFIG.wall_height;
  const dir = ["n", "s", "e", "w"].includes(room.stair_direction) ? room.stair_direction : "n";
  const slope = room.stair_slope === "down" ? "down" : "up";

  const stepCount = 6;
  const inset = 0.1;
  const treads = [];
  const maxClimbZ = slope === "up" ? cleanNumber(wallH * 0.72, 2) : 0;

  for (let i = 0; i < stepCount; i += 1) {
    const t0 = i / stepCount;
    const t1 = (i + 1) / stepCount;
    const stepZ =
      slope === "up"
        ? cleanNumber(((i + 1) / stepCount) * maxClimbZ, 3)
        : 0.02;

    let poly;
    if (dir === "n") {
      // Travel from y0 + d -> y0 (-y)
      const ya = cleanNumber(y0 + d - t0 * d);
      const yb = cleanNumber(y0 + d - t1 * d);
      poly = [
        { x: x0 + inset, y: ya, z: stepZ },
        { x: x0 + w - inset, y: ya, z: stepZ },
        { x: x0 + w - inset, y: yb, z: stepZ },
        { x: x0 + inset, y: yb, z: stepZ },
      ];
    } else if (dir === "s") {
      // Travel from y0 -> y0 + d (+y)
      const ya = cleanNumber(y0 + t0 * d);
      const yb = cleanNumber(y0 + t1 * d);
      poly = [
        { x: x0 + inset, y: ya, z: stepZ },
        { x: x0 + w - inset, y: ya, z: stepZ },
        { x: x0 + w - inset, y: yb, z: stepZ },
        { x: x0 + inset, y: yb, z: stepZ },
      ];
    } else if (dir === "e") {
      // Travel from x0 -> x0 + w (+x)
      const xa = cleanNumber(x0 + t0 * w);
      const xb = cleanNumber(x0 + t1 * w);
      poly = [
        { x: xa, y: y0 + inset, z: stepZ },
        { x: xb, y: y0 + inset, z: stepZ },
        { x: xb, y: y0 + d - inset, z: stepZ },
        { x: xa, y: y0 + d - inset, z: stepZ },
      ];
    } else {
      // "w": Travel from x0 + w -> x0 (-x)
      const xa = cleanNumber(x0 + w - t0 * w);
      const xb = cleanNumber(x0 + w - t1 * w);
      poly = [
        { x: xa, y: y0 + inset, z: stepZ },
        { x: xb, y: y0 + inset, z: stepZ },
        { x: xb, y: y0 + d - inset, z: stepZ },
        { x: xa, y: y0 + d - inset, z: stepZ },
      ];
    }
    treads.push({ index: i, z: stepZ, poly });
  }

  const cx = x0 + w * 0.5;
  const cy = y0 + d * 0.5;
  const arrowStart =
    dir === "n"
      ? { x: cx, y: y0 + d * 0.8, z: 0.05 }
      : dir === "s"
        ? { x: cx, y: y0 + d * 0.2, z: 0.05 }
        : dir === "e"
          ? { x: x0 + w * 0.2, y: cy, z: 0.05 }
          : { x: x0 + w * 0.8, y: cy, z: 0.05 };
  const arrowEnd =
    dir === "n"
      ? { x: cx, y: y0 + d * 0.2, z: maxClimbZ + 0.05 }
      : dir === "s"
        ? { x: cx, y: y0 + d * 0.8, z: maxClimbZ + 0.05 }
        : dir === "e"
          ? { x: x0 + w * 0.8, y: cy, z: maxClimbZ + 0.05 }
          : { x: x0 + w * 0.2, y: cy, z: maxClimbZ + 0.05 };

  return {
    direction: dir,
    slope,
    callout: slope === "down" ? "DN" : "UP",
    treads,
    arrowStart,
    arrowEnd,
  };
}

/**
 * Solves shared-wall deduplication, interior partitions, shared & exterior doorways,
 * and sill/head wall windows across all rooms on a single floor.
 */
function matchesWallEdge(opening, seg, firstEdgeIdxForSide) {
  if (!opening) return false;
  if (
    opening.edge_index !== undefined &&
    opening.edge_index !== null &&
    opening.edge_index !== "" &&
    Number.isInteger(Number(opening.edge_index))
  ) {
    return Number(opening.edge_index) === seg.edgeIndex;
  }
  if (opening.side !== seg.side) return false;
  return firstEdgeIdxForSide === undefined || seg.edgeIndex === firstEdgeIdxForSide;
}

export function isSharedWallHidden(rawEntry, segCoord = null, spanStart = null, spanEnd = null) {
  if (!rawEntry || typeof rawEntry !== "object" || rawEntry.active === false) {
    return false;
  }
  if (Array.isArray(rawEntry.hidden_segments) && rawEntry.hidden_segments.length > 0) {
    return rawEntry.hidden_segments.some((hs) => {
      if (!hs || typeof hs !== "object") return false;
      if (
        segCoord !== null &&
        hs.coord !== undefined &&
        Math.abs(Number(hs.coord) - segCoord) >= 1e-3
      ) {
        return false;
      }
      if (
        spanStart !== null &&
        spanEnd !== null &&
        Number.isFinite(Number(hs.start)) &&
        Number.isFinite(Number(hs.end))
      ) {
        return Math.min(spanEnd, Number(hs.end)) - Math.max(spanStart, Number(hs.start)) > 0.05;
      }
      return true;
    });
  }
  return rawEntry.hidden === true;
}

export function normalizeSharedDoorEntries(rawEntry, pairKey, segCoord = null) {
  if (!rawEntry || typeof rawEntry !== "object" || rawEntry.active === false) {
    return [];
  }
  if (isSharedWallHidden(rawEntry, segCoord)) {
    return [];
  }
  if (Array.isArray(rawEntry.doors)) {
    return rawEntry.doors
      .map((d, idx) => ({
        door: d,
        key: `shared:${pairKey}:${d?.id || `sd_${idx}`}`,
      }))
      .filter(
        ({ door }) =>
          door &&
          door.active !== false &&
          (segCoord === null ||
            door.coord === undefined ||
            Math.abs(Number(door.coord) - segCoord) < 1e-3)
      );
  }
  const hasDoorFields =
    rawEntry.offset !== undefined ||
    rawEntry.width !== undefined ||
    rawEntry.swing !== undefined ||
    Boolean(rawEntry.door_entity) ||
    Boolean(rawEntry.lock_entity) ||
    Boolean(rawEntry.opens_into);
  if (!hasDoorFields) {
    return [];
  }
  if (
    segCoord !== null &&
    rawEntry.coord !== undefined &&
    Math.abs(Number(rawEntry.coord) - segCoord) >= 1e-3
  ) {
    return [];
  }
  return [{ door: rawEntry, key: `shared:${pairKey}` }];
}

export function computeFloorWallsAndDoorways(roomsOnFloor, sharedDoorways = {}, states = {}) {
  const rawByRoom = new Map();
  const allRaw = [];
  const roomMap = new Map();

  for (const room of roomsOnFloor) {
    roomMap.set(room.id, room);
    const segs = getRoomRawWalls(room);
    rawByRoom.set(room.id, segs);
    allRaw.push(...segs);
  }

  // Detect flush shared intervals between opposite-facing walls on the same axis & coord
  // Back wall ("w" or "n") owns the shared interior partition; Front wall ("e" or "s") suppresses it!
  const sharedPairs = new Map();
  const suppressedFrontCuts = new WeakMap();
  const sharedBackIntervals = new WeakMap();

  for (let i = 0; i < allRaw.length; i += 1) {
    const a = allRaw[i];
    if (a.side !== "e" && a.side !== "s") continue;
    const expectedOpposite = a.side === "e" ? "w" : "n";

    for (let j = 0; j < allRaw.length; j += 1) {
      const b = allRaw[j];
      if (b.roomId === a.roomId || b.axis !== a.axis || b.side !== expectedOpposite) continue;
      if (Math.abs(a.coord - b.coord) > 1e-4) continue;

      const ovStart = Math.max(a.start, b.start);
      const ovEnd = Math.min(a.end, b.end);
      if (ovEnd - ovStart <= 0.05) continue;

      if (!suppressedFrontCuts.has(a)) suppressedFrontCuts.set(a, []);
      suppressedFrontCuts.get(a).push([ovStart, ovEnd]);

      const pairKey = makeSharedDoorwayKey(a.roomId, b.roomId, a.axis);
      if (!sharedBackIntervals.has(b)) sharedBackIntervals.set(b, []);
      sharedBackIntervals.get(b).push({
        start: cleanNumber(ovStart),
        end: cleanNumber(ovEnd),
        pairKey,
        frontRoomId: a.roomId,
        backRoomId: b.roomId,
      });

      sharedPairs.set(pairKey, {
        pairKey,
        axis: a.axis,
        coord: a.coord,
        start: cleanNumber(ovStart),
        end: cleanNumber(ovEnd),
        frontRoomId: a.roomId,
        backRoomId: b.roomId,
      });
    }
  }

  const roomRenderPlans = new Map();
  const activeDoorways = [];
  const activeWindows = [];
  const allWallHitboxes = [];

  const applyWindowsToWallSpans = ({
    solidSpans,
    seg,
    firstEdgeIdxForSide,
    room,
    wallHeight,
    isFront,
    targetWallArray,
    targetWindowArray,
    occupiedOut,
  }) => {
    const roomWindows = Array.isArray(room.windows) ? room.windows : [];
    const matchingWins = roomWindows.filter((w) =>
      matchesWallEdge(w, seg, firstEdgeIdxForSide)
    );
    const isOpenRailingStair = room.room_type === "stairs" && room.stair_open_railing;
    const effWallH = isOpenRailingStair ? Math.min(wallHeight, 0.52) : wallHeight;

    if (matchingWins.length === 0 || isOpenRailingStair) {
      for (const [s0, s1] of solidSpans) {
        targetWallArray.push({
          axis: seg.axis,
          coord: seg.coord,
          start: s0,
          end: s1,
          zOffset: 0,
          height: effWallH,
          side: seg.side,
          shared: false,
        });
      }
      return;
    }

    for (const [s0, s1] of solidSpans) {
      const winCuts = [];
      for (const wCfg of matchingWins) {
        const centerGuess =
          seg.start +
          (Number.isFinite(Number(wCfg.offset)) ? Number(wCfg.offset) : 0.5) *
            (seg.end - seg.start);
        if (centerGuess < s0 - 1e-3 || centerGuess > s1 + 1e-3 || s1 - s0 < 0.65) continue;

        const outwardSign = seg.isBack ? -1 : 1;
        const winKeyPrefix = room.isUpperVolume ? "uwin" : "win";
        const ownerId = room.parentRoomId || room.id;
        const wKey = `${winKeyPrefix}:${ownerId}:${wCfg.id || `${seg.side}-${wCfg.offset}`}`;
        const wGeom = buildWindowVisualGeometry({
          key: wKey,
          axis: seg.axis,
          coord: seg.coord,
          segStart: s0,
          segEnd: s1,
          winCfg: wCfg,
          outwardSign,
          wallHeight,
          roomId: room.id,
          parentRoomId: ownerId,
          isUpperWindow: Boolean(room.isUpperVolume),
          isFront,
          overrideCenter: centerGuess,
          states,
        });

        // Prevent horizontal window overlap on the same wall segment!
        const overlapsExisting = winCuts.some(
          ([c0, c1]) => Math.min(c1, wGeom.w1) - Math.max(c0, wGeom.w0) > 0.02
        );
        if (overlapsExisting) continue;

        winCuts.push([wGeom.w0, wGeom.w1]);
        occupiedOut?.push({ start: wGeom.w0, end: wGeom.w1, key: wKey, kind: "window" });
        activeWindows.push(wGeom);
        targetWindowArray.push(wGeom);

        // Emit lower sill wall band [0..sillZ] and upper header lintel [headZ..wallHeight]
        targetWallArray.push({
          axis: seg.axis,
          coord: seg.coord,
          start: wGeom.w0,
          end: wGeom.w1,
          zOffset: 0,
          height: wGeom.sillZ,
          side: seg.side,
          shared: false,
        });
        if (wallHeight - wGeom.headZ > 0.04) {
          targetWallArray.push({
            axis: seg.axis,
            coord: seg.coord,
            start: wGeom.w0,
            end: wGeom.w1,
            zOffset: wGeom.headZ,
            height: cleanNumber(wallHeight - wGeom.headZ, 2),
            side: seg.side,
            shared: false,
          });
        }
      }

      for (const [rem0, rem1] of subtractIntervals(s0, s1, winCuts)) {
        targetWallArray.push({
          axis: seg.axis,
          coord: seg.coord,
          start: rem0,
          end: rem1,
          zOffset: 0,
          height: effWallH,
          side: seg.side,
          shared: false,
        });
      }
    }
  };

  for (const room of roomsOnFloor) {
    const wallHeight = Number(room.wall_height) || DEFAULT_CONFIG.wall_height;
    const plan = {
      behindBackDoors: [],
      backWalls: [],
      backDoors: [],
      backWindows: [],
      frontWalls: [],
      frontDoors: [],
      frontWindows: [],
      hiddenSeams: [],
      wallHitboxes: [],
    };
    const segs = rawByRoom.get(room.id) || [];
    const firstEdgeBySide = new Map();
    for (const s of segs) {
      if (!firstEdgeBySide.has(s.side)) firstEdgeBySide.set(s.side, s.edgeIndex);
    }
    const extDoors = room.isUpperVolume ? [] : Array.isArray(room.doorways) ? room.doorways : [];
    const roomHiddenWalls = Array.isArray(room.hidden_walls) ? room.hidden_walls : [];

    const resolveHiddenExteriorCuts = (seg, spanStart, spanEnd, firstEdgeIdx, isFront) => {
      const cuts = [];
      const matchingHidden = roomHiddenWalls.filter((hw) =>
        matchesWallEdge(hw, seg, firstEdgeIdx)
      );
      const isUpperFlag = Boolean(room.isUpperVolume || room.openBelow);

      for (const hw of matchingHidden) {
        const hs = cleanNumber(
          Number.isFinite(Number(hw.start)) ? Math.max(spanStart, Number(hw.start)) : spanStart
        );
        const he = cleanNumber(
          Number.isFinite(Number(hw.end)) ? Math.min(spanEnd, Number(hw.end)) : spanEnd
        );
        if (he - hs <= 0.05) continue;
        cuts.push([hs, he]);

        const isProjectedShared = Boolean(hw.projectedPairKey);
        const wallId = isProjectedShared
          ? `shared:${hw.projectedPairKey}:${seg.coord}:${hs}`
          : `ext:${room.id}:${seg.edgeIndex}:${hs}`;

        plan.hiddenSeams.push({
          wallId,
          axis: seg.axis,
          coord: seg.coord,
          start: hs,
          end: he,
          side: seg.side,
          shared: isProjectedShared,
          pairKey: hw.projectedPairKey || null,
        });

        if (he - hs >= 0.45) {
          const wh = {
            wallId,
            kind: isProjectedShared ? "shared" : isUpperFlag ? "upper-exterior" : "exterior",
            pairKey: hw.projectedPairKey || null,
            roomId: room.parentRoomId || room.id,
            renderRoomId: room.id,
            partnerRoomId: hw.projectedPartnerId || null,
            isUpperVolume: isUpperFlag,
            isFront,
            isHidden: true,
            side: seg.side,
            edgeIndex: seg.edgeIndex,
            axis: seg.axis,
            coord: seg.coord,
            start: hs,
            end: he,
            fullStart: isProjectedShared ? hs : seg.start,
            fullEnd: isProjectedShared ? he : seg.end,
            height: 0.28,
            fullHeight: wallHeight,
            occupiedSpans: [],
          };
          plan.wallHitboxes.push(wh);
          allWallHitboxes.push(wh);
        }
      }
      return cuts;
    };

    for (const seg of segs) {
      const firstEdgeIdx = firstEdgeBySide.get(seg.side);
      if (seg.isBack) {
        const sharedList = sharedBackIntervals.get(seg) || [];
        const sharedCuts = sharedList.map((s) => [s.start, s.end]);

        // 1. Unshared exterior sub-segments of this back wall
        const rawUnsharedSpans = subtractIntervals(seg.start, seg.end, sharedCuts);
        for (const [ru0, ru1] of rawUnsharedSpans) {
          const extHiddenCuts = resolveHiddenExteriorCuts(seg, ru0, ru1, firstEdgeIdx, false);
          const unsharedSpans = subtractIntervals(ru0, ru1, extHiddenCuts);

          for (const [u0, u1] of unsharedSpans) {
            const doorCuts = [];
            const occupiedSpans = [];
            const matchingExt = extDoors.filter((d) => matchesWallEdge(d, seg, firstEdgeIdx));
            for (const d of matchingExt) {
              const centerGuess =
                seg.start +
                (Number.isFinite(Number(d.offset)) ? Number(d.offset) : 0.5) *
                  (seg.end - seg.start);
              if (centerGuess >= u0 - 1e-3 && centerGuess <= u1 + 1e-3 && u1 - u0 >= 0.6) {
                const opensExterior = d.opens_into === "exterior";
                const normalSign = opensExterior ? -1 : 1;
                const dKey = d.projectedKey || `ext:${room.id}:${d.id || `${seg.side}-${d.offset}`}`;
                const geom = buildDoorwayVisualGeometry({
                  key: dKey,
                  kind: d.projectedKind || "exterior",
                  pairKey: d.projectedPairKey || null,
                  axis: seg.axis,
                  coord: seg.coord,
                  segStart: u0,
                  segEnd: u1,
                  doorway: d,
                  normalSign,
                  wallHeight,
                  layerPlacement: opensExterior && d.swing !== "sliding" ? "behind-back" : "back",
                  roomId: room.id,
                  partnerRoomId: d.projectedPartnerId || null,
                  isExteriorWall: !d.projectedKind,
                  opensExterior,
                  overrideCenter: centerGuess,
                  states,
                });
                const overlapsDoor = doorCuts.some(
                  ([c0, c1]) => Math.min(c1, geom.d1) - Math.max(c0, geom.d0) > 0.02
                );
                if (overlapsDoor) continue;
                doorCuts.push([geom.d0, geom.d1]);
                occupiedSpans.push({ start: geom.d0, end: geom.d1, key: dKey, kind: "door" });
                activeDoorways.push(geom);
                if (geom.layerPlacement === "behind-back") {
                  plan.behindBackDoors.push(geom);
                } else {
                  plan.backDoors.push(geom);
                }
              }
            }

            applyWindowsToWallSpans({
              solidSpans: subtractIntervals(u0, u1, doorCuts),
              seg,
              firstEdgeIdxForSide: firstEdgeIdx,
              room,
              wallHeight,
              isFront: false,
              targetWallArray: plan.backWalls,
              targetWindowArray: plan.backWindows,
              occupiedOut: occupiedSpans,
            });

            if (u1 - u0 >= 0.45) {
              const isUpperFlag = Boolean(room.isUpperVolume || room.openBelow);
              const wh = {
                wallId: `ext:${room.id}:${seg.edgeIndex}:${u0}`,
                kind: isUpperFlag ? "upper-exterior" : "exterior",
                roomId: room.parentRoomId || room.id,
                renderRoomId: room.id,
                isUpperVolume: isUpperFlag,
                isFront: false,
                isHidden: false,
                side: seg.side,
                edgeIndex: seg.edgeIndex,
                axis: seg.axis,
                coord: seg.coord,
                start: u0,
                end: u1,
                fullStart: seg.start,
                fullEnd: seg.end,
                height: wallHeight,
                fullHeight: wallHeight,
                occupiedSpans,
              };
              plan.wallHitboxes.push(wh);
              allWallHitboxes.push(wh);
            }
          }
        }

        // 2. Shared interior partition sub-segments owned by this back wall
        for (const sh of sharedList) {
          const partner = roomMap.get(sh.frontRoomId);
          const partnerH = Number(partner?.wall_height) || DEFAULT_CONFIG.wall_height;
          const selfUpper = Boolean(room.isUpperVolume || room.openBelow);
          const partnerUpper = Boolean(partner?.isUpperVolume || partner?.openBelow);
          const isOpenBalcony = (selfUpper && !partnerUpper) || (!selfUpper && partnerUpper);
          const partH = isOpenBalcony
            ? cleanNumber(Math.min(wallHeight, partnerH) * 0.58, 2)
            : Math.max(wallHeight, partnerH);
          const rawDoorEntry = !isOpenBalcony ? sharedDoorways?.[sh.pairKey] : null;
          const shHidden =
            !isOpenBalcony && isSharedWallHidden(rawDoorEntry, seg.coord, sh.start, sh.end);

          if (shHidden) {
            const wallId = `shared:${sh.pairKey}:${seg.coord}:${sh.start}`;
            plan.hiddenSeams.push({
              wallId,
              axis: seg.axis,
              coord: seg.coord,
              start: sh.start,
              end: sh.end,
              side: seg.side,
              shared: true,
              pairKey: sh.pairKey,
            });
            if (sh.end - sh.start >= 0.45) {
              const wh = {
                wallId,
                kind: "shared",
                pairKey: sh.pairKey,
                roomId: sh.backRoomId,
                renderRoomId: sh.backRoomId,
                partnerRoomId: sh.frontRoomId,
                isUpperVolume: false,
                isFront: false,
                isHidden: true,
                side: seg.side,
                edgeIndex: seg.edgeIndex,
                axis: seg.axis,
                coord: seg.coord,
                start: sh.start,
                end: sh.end,
                fullStart: sh.start,
                fullEnd: sh.end,
                height: 0.28,
                fullHeight: partH,
                occupiedSpans: [],
              };
              plan.wallHitboxes.push(wh);
              allWallHitboxes.push(wh);
            }
            continue;
          }

          const doorEntries = normalizeSharedDoorEntries(rawDoorEntry, sh.pairKey, seg.coord);
          const shDoorCuts = [];
          const occupiedSpans = [];

          if (sh.end - sh.start >= 0.65) {
            for (const { door: doorCfg, key: sKey } of doorEntries) {
              const targetRoom =
                doorCfg.opens_into === sh.frontRoomId ? sh.frontRoomId : sh.backRoomId;
              const normalSign = targetRoom === sh.backRoomId ? 1 : -1;
              const geom = buildDoorwayVisualGeometry({
                key: sKey,
                kind: "shared",
                axis: seg.axis,
                coord: seg.coord,
                segStart: sh.start,
                segEnd: sh.end,
                doorway: doorCfg,
                normalSign,
                wallHeight: partH,
                layerPlacement: "back",
                roomId: sh.backRoomId,
                partnerRoomId: sh.frontRoomId,
                isExteriorWall: false,
                opensExterior: false,
                states,
              });
              const overlapsDoor = shDoorCuts.some(
                ([c0, c1]) => Math.min(c1, geom.d1) - Math.max(c0, geom.d0) > 0.02
              );
              if (overlapsDoor) continue;
              shDoorCuts.push([geom.d0, geom.d1]);
              occupiedSpans.push({ start: geom.d0, end: geom.d1, key: sKey, kind: "door" });
              activeDoorways.push(geom);
              plan.backDoors.push(geom);
            }
          }

          for (const [w0, w1] of subtractIntervals(sh.start, sh.end, shDoorCuts)) {
            plan.backWalls.push({
              axis: seg.axis,
              coord: seg.coord,
              start: w0,
              end: w1,
              zOffset: 0,
              height: partH,
              side: seg.side,
              shared: true,
            });
          }
          if (sh.end - sh.start >= 0.45 && !isOpenBalcony) {
            const wh = {
              wallId: `shared:${sh.pairKey}:${seg.coord}:${sh.start}`,
              kind: "shared",
              pairKey: sh.pairKey,
              roomId: sh.backRoomId,
              renderRoomId: sh.backRoomId,
              partnerRoomId: sh.frontRoomId,
              isUpperVolume: false,
              isFront: false,
              isHidden: false,
              side: seg.side,
              edgeIndex: seg.edgeIndex,
              axis: seg.axis,
              coord: seg.coord,
              start: sh.start,
              end: sh.end,
              fullStart: sh.start,
              fullEnd: sh.end,
              height: partH,
              fullHeight: partH,
              occupiedSpans,
            };
            plan.wallHitboxes.push(wh);
            allWallHitboxes.push(wh);
          }
        }
      } else {
        // Front cutaway wall ("e" at x1 or "s" at y1): subtract shared intervals completely!
        const supCuts = suppressedFrontCuts.get(seg) || [];
        const rawUnsharedSpans = subtractIntervals(seg.start, seg.end, supCuts);

        for (const [ru0, ru1] of rawUnsharedSpans) {
          const extHiddenCuts = resolveHiddenExteriorCuts(seg, ru0, ru1, firstEdgeIdx, true);
          const unsharedSpans = subtractIntervals(ru0, ru1, extHiddenCuts);

          for (const [u0, u1] of unsharedSpans) {
            const doorCuts = [];
            const occupiedSpans = [];
            const matchingExt = extDoors.filter((d) => matchesWallEdge(d, seg, firstEdgeIdx));
            for (const d of matchingExt) {
              const centerGuess =
                seg.start +
                (Number.isFinite(Number(d.offset)) ? Number(d.offset) : 0.5) *
                  (seg.end - seg.start);
              if (centerGuess >= u0 - 1e-3 && centerGuess <= u1 + 1e-3 && u1 - u0 >= 0.6) {
                const opensExterior = d.opens_into === "exterior";
                const normalSign = opensExterior ? 1 : -1;
                const dKey = d.projectedKey || `ext:${room.id}:${d.id || `${seg.side}-${d.offset}`}`;
                const geom = buildDoorwayVisualGeometry({
                  key: dKey,
                  kind: d.projectedKind || "exterior",
                  pairKey: d.projectedPairKey || null,
                  axis: seg.axis,
                  coord: seg.coord,
                  segStart: u0,
                  segEnd: u1,
                  doorway: d,
                  normalSign,
                  wallHeight,
                  layerPlacement: opensExterior ? "front-exterior" : "front",
                  roomId: room.id,
                  partnerRoomId: d.projectedPartnerId || null,
                  isExteriorWall: !d.projectedKind,
                  opensExterior,
                  overrideCenter: centerGuess,
                  states,
                });
                const overlapsDoor = doorCuts.some(
                  ([c0, c1]) => Math.min(c1, geom.d1) - Math.max(c0, geom.d0) > 0.02
                );
                if (overlapsDoor) continue;
                doorCuts.push([geom.d0, geom.d1]);
                occupiedSpans.push({ start: geom.d0, end: geom.d1, key: dKey, kind: "door" });
                activeDoorways.push(geom);
                plan.frontDoors.push(geom);
              }
            }

            applyWindowsToWallSpans({
              solidSpans: subtractIntervals(u0, u1, doorCuts),
              seg,
              firstEdgeIdxForSide: firstEdgeIdx,
              room,
              wallHeight,
              isFront: true,
              targetWallArray: plan.frontWalls,
              targetWindowArray: plan.frontWindows,
              occupiedOut: occupiedSpans,
            });

            if (u1 - u0 >= 0.45) {
              const isUpperFlag = Boolean(room.isUpperVolume || room.openBelow);
              const wh = {
                wallId: `ext:${room.id}:${seg.edgeIndex}:${u0}`,
                kind: isUpperFlag ? "upper-exterior" : "exterior",
                roomId: room.parentRoomId || room.id,
                renderRoomId: room.id,
                isUpperVolume: isUpperFlag,
                isFront: true,
                isHidden: false,
                side: seg.side,
                edgeIndex: seg.edgeIndex,
                axis: seg.axis,
                coord: seg.coord,
                start: u0,
                end: u1,
                fullStart: seg.start,
                fullEnd: seg.end,
                height: wallHeight,
                fullHeight: wallHeight,
                occupiedSpans,
              };
              plan.wallHitboxes.push(wh);
              allWallHitboxes.push(wh);
            }
          }
        }
      }
    }

    roomRenderPlans.set(room.id, plan);
  }

  return { roomRenderPlans, activeDoorways, activeWindows, sharedPairs, allWallHitboxes };
}

/**
 * Exact 2D footprint overlap test across rectangular & L-shaped rooms (`getRoomSubBoxes`).
 * Flush touching walls (`overlap === 0`) and nesting inside an L-shape notch return `false`!
 */
export function doRoomFootprintsOverlap(roomA, roomB) {
  const boxesA = getRoomSubBoxes(roomA);
  const boxesB = getRoomSubBoxes(roomB);
  for (const a of boxesA) {
    for (const b of boxesB) {
      const ix = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
      const iy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ix > 1e-3 && iy > 1e-3) {
        return true;
      }
    }
  }
  return false;
}

function pointToSegmentDistSq(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq < 1e-9) {
    return (px - ax) ** 2 + (py - ay) ** 2;
  }
  const t = Math.min(1, Math.max(0, ((px - ax) * vx + (py - ay) * vy) / lenSq));
  const cx = ax + t * vx;
  const cy = ay + t * vy;
  return (px - cx) ** 2 + (py - cy) ** 2;
}

/**
 * Pure Red/Green placement & move validator for Parts Box items and `"✥ Move"` mode:
 * - Rooms (`rect`, `l-*`, `area-room`) & `stairs`: snaps to `gridSnap` and rejects footprint overlaps.
 * - `door` & `window`: magnetically snaps to walls within `snapRadiusPx` (or world radius),
 *   rejecting off-wall positions, overlap with existing doors/windows, doors on 2nd-floor
 *   `Open to Below` atrium walls, and windows on indoor shared partitions.
 */
export function computePlacementCandidate({
  partType,
  width = null,
  depth = null,
  shape = "rect",
  shapeExtras = null,
  swing = "left",
  preferredOpensInto = null,
  movingKey = null,
  grabOffset = null,
  worldPoint = null,
  screenPoint = null,
  viewportSize = null,
  camera = { panX: 0, panY: 0, zoom: 1, zBase: 0 },
  gridSnap = 0.5,
  roomsOnFloor = [],
  wallHitboxes = [],
  overUiChrome = false,
}) {
  const panX = Number(camera?.panX) || 0;
  const panY = Number(camera?.panY) || 0;
  const zoom = Math.max(0.2, Number(camera?.zoom) || 1);
  const zBase = Number(camera?.zBase) || 0;
  const step = Number(gridSnap) || 0.5;

  const resolvedWorld =
    worldPoint ||
    (screenPoint
      ? screenPointToWorldFloor(screenPoint.x, screenPoint.y, panX, panY, zoom, zBase)
      : { x: 0, y: 0 });

  const resolvedScreen =
    screenPoint ||
    (() => {
      const p = projectIso(resolvedWorld.x, resolvedWorld.y, zBase);
      return { x: panX + p.sx * zoom, y: panY + p.sy * zoom };
    })();

  // 0. Screen-Corner HUD Part: Quick Access Control Panel (snaps to 1 of 4 screen corners)
  if (partType === "control-panel") {
    if (overUiChrome) {
      return {
        category: "screen-corner",
        partType: "control-panel",
        valid: false,
        reason: "Move toward any screen corner",
        corner: null,
        alignmentGuides: [],
      };
    }
    const vpW = Math.max(120, Number(viewportSize?.width) || 640);
    const vpH = Math.max(120, Number(viewportSize?.height) || 480);
    const isRight = Number(resolvedScreen.x) >= vpW * 0.5;
    const isBottom = Number(resolvedScreen.y) >= vpH * 0.5;
    const corner = `${isBottom ? "bottom" : "top"}-${isRight ? "right" : "left"}`;
    const cornerLabel = CONTROL_PANEL_CORNER_META[corner]?.label || corner;
    return {
      category: "screen-corner",
      partType: "control-panel",
      valid: true,
      reason: `Snap Control Panel to ${cornerLabel} corner — click to drop`,
      corner,
      alignmentGuides: [],
    };
  }

  const isWallOpening = partType === "door" || partType === "window";

  // 1. Footprint Parts: Rect Room, L-Room, T-Room, Unplaced HA Area Room, or Stairs
  if (!isWallOpening) {
    const isStairs = partType === "stairs";
    const effW = cleanNumber(Math.max(MIN_ROOM_SIZE, Number(width) || (isStairs ? 1.5 : 4)));
    const effD = cleanNumber(Math.max(MIN_ROOM_SIZE, Number(depth) || (isStairs ? 3 : 3.5)));
    const effShape = !isStairs && ROOM_SHAPES.includes(shape) ? shape : "rect";

    const rawX = grabOffset ? resolvedWorld.x - grabOffset.dx : resolvedWorld.x - effW * 0.5;
    const rawY = grabOffset ? resolvedWorld.y - grabOffset.dy : resolvedWorld.y - effD * 0.5;
    const x = snapCoord(rawX, step);
    const y = snapCoord(rawY, step);

    const candidateRoom = {
      ...(shapeExtras && typeof shapeExtras === "object" ? shapeExtras : {}),
      id: movingKey || "__candidate__",
      x,
      y,
      width: effW,
      depth: effD,
      shape: effShape,
      room_type: isStairs ? "stairs" : "room",
    };

    if (overUiChrome) {
      return {
        category: "footprint",
        partType,
        valid: false,
        reason: "Move cursor onto floorplan",
        x,
        y,
        width: effW,
        depth: effD,
        shape: effShape,
        alignmentGuides: [],
      };
    }

    const others = roomsOnFloor.filter(
      (r) =>
        r &&
        r.id !== movingKey &&
        r.parentRoomId !== movingKey
    );

    const colliding = others.find((other) => doRoomFootprintsOverlap(candidateRoom, other));
    if (colliding) {
      return {
        category: "footprint",
        partType,
        valid: false,
        reason: `Overlaps ${colliding.name || colliding.id}`,
        x,
        y,
        width: effW,
        depth: effD,
        shape: effShape,
        alignmentGuides: [],
      };
    }

    return {
      category: "footprint",
      partType,
      valid: true,
      reason: "Valid grid spot — click to drop",
      x,
      y,
      width: effW,
      depth: effD,
      shape: effShape,
      alignmentGuides: computeAlignmentGuides(candidateRoom, others),
    };
  }

  // 2. Wall Opening Parts: Door or Window (Magnetic Wall Snap)
  const reqW = cleanNumber(
    Number(width) || (partType === "door" ? 0.9 : 1.2),
    2
  );

  if (overUiChrome) {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: "Move cursor onto a wall",
      worldX: cleanNumber(resolvedWorld.x, 2),
      worldY: cleanNumber(resolvedWorld.y, 2),
      width: reqW,
      wall: null,
    };
  }

  const snapThresholdPx = 38;
  let bestWall = null;
  let bestDistPx = Infinity;

  for (const wh of wallHitboxes) {
    // Check screen distance to base line, mid-wall line, and top-wall line so hovering ANY part of the 2.5D wall snaps cleanly!
    for (const zFrac of [0.15, 0.5, 0.82]) {
      const zSample = zBase + (wh.height || 1.4) * zFrac;
      const pA =
        wh.axis === "x"
          ? projectIso(wh.start, wh.coord, zSample)
          : projectIso(wh.coord, wh.start, zSample);
      const pB =
        wh.axis === "x"
          ? projectIso(wh.end, wh.coord, zSample)
          : projectIso(wh.coord, wh.end, zSample);
      const dSq = pointToSegmentDistSq(
        resolvedScreen.x,
        resolvedScreen.y,
        panX + pA.sx * zoom,
        panY + pA.sy * zoom,
        panX + pB.sx * zoom,
        panY + pB.sy * zoom
      );
      const dPx = Math.sqrt(dSq);
      if (dPx < bestDistPx) {
        bestDistPx = dPx;
        bestWall = wh;
      }
    }
  }

  if (!bestWall || bestDistPx > snapThresholdPx) {
    return {
      category: "opening",
      partType,
      valid: false,
      reason:
        partType === "door"
          ? "Snap to an interior or exterior wall"
          : "Snap to an exterior wall",
      worldX: cleanNumber(resolvedWorld.x, 2),
      worldY: cleanNumber(resolvedWorld.y, 2),
      width: reqW,
      wall: null,
    };
  }

  // Sample cursor along the matched wall at mid-height (`0.38 * height`)
  const wpMid = screenPoint
    ? screenPointToWorldFloor(
        screenPoint.x,
        screenPoint.y,
        panX,
        panY,
        zoom,
        zBase + (bestWall.height || 1.4) * 0.38
      )
    : resolvedWorld;

  const rawAlong = bestWall.axis === "x" ? wpMid.x : wpMid.y;
  const fineSnap = Math.min(0.25, step * 0.5);
  const snappedAlong = snapCoord(rawAlong, fineSnap);
  const segLen = bestWall.end - bestWall.start;
  const minW = partType === "door" ? 0.6 : 0.65;

  if (bestWall.isHidden) {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: "Wall is hidden (Open Passage) — set to Solid Wall first",
      worldX: cleanNumber(wpMid.x, 2),
      worldY: cleanNumber(wpMid.y, 2),
      center: cleanNumber(Math.min(bestWall.end, Math.max(bestWall.start, snappedAlong)), 2),
      width: Math.min(reqW, Math.max(0.4, segLen * 0.8)),
      wall: bestWall,
    };
  }

  if (partType === "door" && bestWall.kind === "upper-exterior") {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: "Doors cannot go on 2nd-floor Open-Below walls",
      worldX: cleanNumber(wpMid.x, 2),
      worldY: cleanNumber(wpMid.y, 2),
      center: cleanNumber(Math.min(bestWall.end, Math.max(bestWall.start, snappedAlong)), 2),
      width: Math.min(reqW, segLen * 0.8),
      wall: bestWall,
    };
  }

  if (partType === "window" && bestWall.kind === "shared") {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: "Windows require an exterior wall",
      worldX: cleanNumber(wpMid.x, 2),
      worldY: cleanNumber(wpMid.y, 2),
      center: cleanNumber(Math.min(bestWall.end, Math.max(bestWall.start, snappedAlong)), 2),
      width: Math.min(reqW, segLen * 0.8),
      wall: bestWall,
    };
  }

  if (segLen < minW + 0.14) {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: "Wall segment too short",
      worldX: cleanNumber(wpMid.x, 2),
      worldY: cleanNumber(wpMid.y, 2),
      center: cleanNumber((bestWall.start + bestWall.end) * 0.5, 2),
      width: cleanNumber(Math.max(0.4, segLen * 0.7), 2),
      wall: bestWall,
    };
  }

  const jambMargin = 0.08;
  const effW = cleanNumber(Math.min(reqW, segLen - jambMargin * 2), 2);
  const halfW = effW * 0.5;
  const clampedCenter = cleanNumber(
    Math.min(bestWall.end - halfW - jambMargin, Math.max(bestWall.start + halfW + jambMargin, snappedAlong)),
    3
  );
  const c0 = cleanNumber(clampedCenter - halfW, 3);
  const c1 = cleanNumber(clampedCenter + halfW, 3);

  const refStart = bestWall.kind === "shared" ? bestWall.start : bestWall.fullStart;
  const refEnd = bestWall.kind === "shared" ? bestWall.end : bestWall.fullEnd;
  const offset = cleanNumber(
    Math.min(0.95, Math.max(0.05, (clampedCenter - refStart) / Math.max(0.2, refEnd - refStart))),
    3
  );

  // Live swing-side (`opens_into`) preview based on cursor perpendicular side of the wall!
  const perp = bestWall.axis === "x" ? wpMid.y - bestWall.coord : wpMid.x - bestWall.coord;
  let opensInto = preferredOpensInto;
  if (partType === "door") {
    if (bestWall.kind === "shared") {
      if (Math.abs(perp) > 0.08 || !opensInto) {
        opensInto = perp >= 0 ? bestWall.roomId : bestWall.partnerRoomId;
      }
    } else {
      const isBackSide = bestWall.side === "n" || bestWall.side === "w";
      if (Math.abs(perp) > 0.12) {
        const towardInterior = isBackSide ? perp >= 0 : perp <= 0;
        opensInto = towardInterior ? "interior" : "exterior";
      } else if (!opensInto || (opensInto !== "interior" && opensInto !== "exterior")) {
        opensInto = "interior";
      }
    }
  }

  const collidingOpening = (bestWall.occupiedSpans || []).find(
    (sp) =>
      sp.key !== movingKey &&
      Math.min(c1, sp.end) - Math.max(c0, sp.start) > 0.03
  );

  if (collidingOpening) {
    return {
      category: "opening",
      partType,
      valid: false,
      reason: `Overlaps existing ${collidingOpening.kind}`,
      center: clampedCenter,
      c0,
      c1,
      width: effW,
      offset,
      swing,
      opensInto,
      wall: bestWall,
    };
  }

  return {
    category: "opening",
    partType,
    valid: true,
    reason: "Valid wall spot — click to drop",
    center: clampedCenter,
    c0,
    c1,
    width: effW,
    offset,
    swing,
    opensInto,
    wall: bestWall,
  };
}


/* -------------------------------------------------------------------------- */
/* Registry Sync, Smart Filtering, Ambient Blending & Config Sanitizer        */
/* -------------------------------------------------------------------------- */

const SIMPLE_ROOM_DOMAINS = new Set([
  "light",
  "climate",
  "fan",
  "switch",
  "media_player",
  "cover",
  "lock",
  "button",
]);

const EXCLUDED_BUTTON_CLASSES = new Set(["restart", "identify", "update"]);

const HIGH_SIGNAL_BINARY_CLASSES = new Set([
  "motion",
  "occupancy",
  "presence",
  "door",
  "garage_door",
  "window",
  "opening",
  "lock",
  "smoke",
  "moisture",
]);

const ACTIONABLE_LOOKUP_DOMAINS = new Set([
  "scene",
  "script",
  "input_boolean",
  "input_button",
  "input_select",
  "light",
  "switch",
  "button",
  "fan",
  "climate",
  "cover",
  "lock",
  "media_player",
]);

const SECONDARY_LOOKUP_DOMAINS = new Set([
  ...PURE_HELPER_DOMAINS,
  "select",
  "number",
  "text",
  "humidifier",
  "vacuum",
  "valve",
  "siren",
  "automation",
]);

export function isSimpleRoomEntity(entityId, stateObj = null, regEntry = null) {
  if (!entityId || typeof entityId !== "string") return false;
  if (regEntry) {
    if (regEntry.disabled_by || regEntry.hidden_by || regEntry.hidden) return false;
    if (regEntry.entity_category === "diagnostic" || regEntry.entity_category === "config") {
      return false;
    }
  }
  const domain = entityId.split(".")[0];
  const devClass = String(
    stateObj?.attributes?.device_class || regEntry?.original_device_class || regEntry?.device_class || ""
  ).toLowerCase();
  if (domain === "button") {
    return !EXCLUDED_BUTTON_CLASSES.has(devClass);
  }
  if (SIMPLE_ROOM_DOMAINS.has(domain)) return true;
  if (domain === "binary_sensor") {
    return HIGH_SIGNAL_BINARY_CLASSES.has(devClass);
  }
  return false;
}

export function isSmartDefaultEntity(entityId, stateObj = null, regEntry = null) {
  return isSimpleRoomEntity(entityId, stateObj, regEntry);
}

export function resolveEntityAreaId(entityId, hass = null, registryFallback = null) {
  if (!entityId) return null;
  const states = hass?.states || {};
  const entitiesReg = hass?.entities || registryFallback?.entities || {};
  const devicesReg = hass?.devices || registryFallback?.devices || {};
  const reg = entitiesReg[entityId] || null;
  const st = states[entityId] || null;
  if (reg?.area_id) return String(reg.area_id);
  if (reg?.device_id && devicesReg[reg.device_id]?.area_id) {
    return String(devicesReg[reg.device_id].area_id);
  }
  if (st?.attributes?.area_id) return String(st.attributes.area_id);
  return null;
}

export function isAutoDiscoveredSimpleRoomEntity(
  entityId,
  roomId,
  hass = null,
  registryFallback = null
) {
  if (!entityId || !roomId) return false;
  const areasReg = hass?.areas || registryFallback?.areas || {};
  if (!areasReg[roomId]) return false;
  if (resolveEntityAreaId(entityId, hass, registryFallback) !== roomId) return false;
  const st = hass?.states?.[entityId] || null;
  const reg = (hass?.entities || registryFallback?.entities || {})[entityId] || null;
  return isSimpleRoomEntity(entityId, st, reg);
}

export function searchAddableEntitiesForRoom(
  hass,
  registryFallback = null,
  roomId = null,
  currentRoomEntityIds = new Set(),
  rawQuery = "",
  limit = 10
) {
  const lq = String(rawQuery || "").trim().toLowerCase();
  if (!lq) return [];
  const tokens = lq.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const states = hass?.states || {};
  const entitiesReg = hass?.entities || registryFallback?.entities || {};
  const devicesReg = hass?.devices || registryFallback?.devices || {};
  const candidateIds = new Set([...Object.keys(states), ...Object.keys(entitiesReg)]);
  const results = [];

  for (const eId of candidateIds) {
    if (!eId || eId.startsWith("demo.") || currentRoomEntityIds.has(eId)) continue;
    const reg = entitiesReg[eId] || null;
    if (reg?.disabled_by) continue;
    const st = states[eId] || null;
    if (!st && !reg) continue;

    const friendlyName = String(
      st?.attributes?.friendly_name || reg?.name || reg?.original_name || eId
    );
    const nameLower = friendlyName.toLowerCase();
    const idLower = eId.toLowerCase();
    const haystack = `${nameLower} ${idLower}`;
    if (!tokens.every((tok) => haystack.includes(tok))) continue;

    const domain = eId.split(".")[0];
    const objectIdLower = idLower.slice(domain.length + 1);
    const resolvedAreaId =
      reg?.area_id ||
      (reg?.device_id && devicesReg[reg.device_id]?.area_id) ||
      st?.attributes?.area_id ||
      null;
    const inCurrentArea = Boolean(roomId && resolvedAreaId === roomId);

    let score = 0;
    if (inCurrentArea) score -= 100;
    if (ACTIONABLE_LOOKUP_DOMAINS.has(domain)) score += 0;
    else if (SECONDARY_LOOKUP_DOMAINS.has(domain)) score += 15;
    else score += 30;
    if (reg?.entity_category === "diagnostic" || reg?.entity_category === "config") {
      score += 25;
    }
    if (nameLower.startsWith(lq) || objectIdLower.startsWith(lq) || idLower.startsWith(lq)) {
      score -= 20;
    }

    results.push({
      entity_id: eId,
      name: friendlyName,
      domain,
      kindBadge: getEntityKindBadge(domain),
      inCurrentArea,
      score,
    });
  }

  results.sort(
    (a, b) =>
      a.score - b.score ||
      a.name.localeCompare(b.name) ||
      a.entity_id.localeCompare(b.entity_id)
  );
  return results.slice(0, Math.max(1, limit)).map(({ score, ...rest }) => rest);
}

/**
 * Distributes `count` starter pins evenly inside padded room bounds so starter
 * entities never stack at `(0, 0)` or collide.
 */
export function distributeStarterPins(count, room) {
  if (count <= 0) return [];
  const cols = Math.max(1, Math.ceil(Math.sqrt(count * ((room.width || 3) / (room.depth || 3)))));
  const rows = Math.max(1, Math.ceil(count / cols));
  const coords = [];

  for (let i = 0; i < count; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const rxRaw = (col + 0.5) / cols;
    const ryRaw = (row + 0.5) / rows;
    coords.push(clampEntityToRoom(room, rxRaw, ryRaw));
  }
  return coords;
}

/**
 * Converts Kelvin color temperature (`1500..10000K`) into safe `[r, g, b]` (`0..255`).
 */
export function kelvinToRgb(kelvin) {
  const k = Math.min(10000, Math.max(1500, Number(kelvin) || 3500)) / 100;
  let r;
  let g;
  let b;
  if (k <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(k) - 161.1195681661;
    b = k <= 19 ? 0 : 138.5177312231 * Math.log(k - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * (k - 60) ** -0.1332047592;
    g = 288.1221695283 * (k - 60) ** -0.0755148492;
    b = 255;
  }
  return [
    Math.round(Math.min(255, Math.max(0, r))),
    Math.round(Math.min(255, Math.max(0, g))),
    Math.round(Math.min(255, Math.max(0, b))),
  ];
}

/**
 * Blends multiple active light states in a room into a clean, safe floorplate
 * tint without `NaN` values or blown-out opacity.
 */
export function blendRoomAmbientLighting(lightStates = []) {
  const active = [];
  for (const st of lightStates) {
    if (!st || st.state !== "on") continue;
    const attrs = st.attributes || {};
    let rgb = [253, 224, 130]; // Warm incandescent default
    if (Array.isArray(attrs.rgb_color) && attrs.rgb_color.length >= 3) {
      const [r, g, b] = attrs.rgb_color.map((c) => Number(c));
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
        rgb = [
          Math.round(Math.min(255, Math.max(0, r))),
          Math.round(Math.min(255, Math.max(0, g))),
          Math.round(Math.min(255, Math.max(0, b))),
        ];
      }
    } else if (Number.isFinite(Number(attrs.color_temp_kelvin))) {
      rgb = kelvinToRgb(Number(attrs.color_temp_kelvin));
    } else if (Number.isFinite(Number(attrs.color_temp)) && Number(attrs.color_temp) > 0) {
      rgb = kelvinToRgb(Math.round(1000000 / Number(attrs.color_temp)));
    }

    const rawBri = Number(attrs.brightness);
    const brightnessRatio = Number.isFinite(rawBri)
      ? Math.min(1, Math.max(0.15, rawBri / 255))
      : 0.75;
    active.push({ rgb, weight: brightnessRatio });
  }

  if (active.length === 0) {
    return { activeCount: 0, rgbaFill: null, hex: null, intensity: 0 };
  }

  let sumW = 0;
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let maxBri = 0;
  for (const item of active) {
    sumW += item.weight;
    sumR += item.rgb[0] * item.weight;
    sumG += item.rgb[1] * item.weight;
    sumB += item.rgb[2] * item.weight;
    if (item.weight > maxBri) maxBri = item.weight;
  }

  const r = Math.round(sumR / (sumW || 1));
  const g = Math.round(sumG / (sumW || 1));
  const b = Math.round(sumB / (sumW || 1));
  // Cap opacity strictly in [0.09, 0.28] even when 10+ lights are on simultaneously
  const alpha = cleanNumber(Math.min(0.28, 0.08 + maxBri * 0.16 + Math.min(0.04, (active.length - 1) * 0.015)), 3);

  return {
    activeCount: active.length,
    r,
    g,
    b,
    intensity: cleanNumber(maxBri, 3),
    rgbaFill: `rgba(${r}, ${g}, ${b}, ${alpha})`,
    haloColor: `rgba(${r}, ${g}, ${b}, 0.42)`,
    hex: `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`,
  };
}

/**
 * Sorts defined HA floors strictly by numeric `level` ascending (`-1`, `0`, `1`, `2`),
 * appending `"__unassigned__"` when mixed unassigned Areas exist, or collapsing to a
 * single ground floor `"__ground__"` when 0 floors are defined.
 */
export function sortFloorsByLevel(floorsRegistry = {}, hasUnassignedAreas = false, hasAssignedAreas = false) {
  const entries = Object.values(floorsRegistry || {}).filter((f) => f && f.floor_id);

  if (entries.length === 0) {
    return [
      {
        floor_id: "__ground__",
        name: "Main Floor",
        level: 0,
        synthetic: true,
      },
    ];
  }

  const sorted = entries
    .map((f) => ({
      floor_id: String(f.floor_id),
      name: f.name || String(f.floor_id),
      level: Number.isFinite(Number(f.level)) ? Number(f.level) : 0,
      icon: f.icon || null,
      synthetic: false,
    }))
    .sort((a, b) => {
      if (a.level !== b.level) return a.level - b.level;
      return String(a.name).localeCompare(String(b.name));
    });

  if (hasUnassignedAreas && (hasAssignedAreas || sorted.length > 0)) {
    const maxLevel = sorted.reduce((acc, f) => Math.max(acc, f.level), 0);
    sorted.push({
      floor_id: "__unassigned__",
      name: "Other / Unassigned",
      level: maxLevel + 1,
      synthetic: true,
    });
  }

  return sorted;
}

/**
 * Generates a neat, non-overlapping starter layout grid for Areas on a floor.
 * Flush walls (`gap = 0`) let neighboring starter rooms share clean interior partitions!
 */
export function buildStarterGridForAreas(areasList, defaultWallHeight = 1.4) {
  const result = {};
  const count = areasList.length;
  if (count === 0) return result;

  const cols = Math.max(1, Math.ceil(Math.sqrt(count)));
  const cellW = 4;
  const cellD = 3.5;

  areasList.forEach((area, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    result[area.area_id] = {
      id: area.area_id,
      x: cleanNumber(col * cellW),
      y: cleanNumber(row * cellD),
      width: cellW,
      depth: cellD,
      floor_id: area.resolved_floor_id,
      wall_height: defaultWallHeight,
      show_label: true,
      shape: "rect",
      doorways: [],
    };
  });

  return result;
}

/**
 * Sample non-persisted blueprint shown ONLY when Home Assistant has 0 Areas AND
 * `config.rooms` is empty (e.g. fresh headless sandbox / standalone Cast preview).
 */
export function buildEmptySandboxPreviewModel(config) {
  const wallH = Number(config.wall_height) || DEFAULT_CONFIG.wall_height;
  const floors = [{ floor_id: "__ground__", name: "Main Floor", level: 0, synthetic: true }];
  const rooms = [
    {
      id: "demo_living",
      name: "Living Room",
      x: 0,
      y: 0,
      width: 4.5,
      depth: 4,
      floor_id: "__ground__",
      wall_height: wallH,
      show_label: true,
      show_temp_pill: true,
      show_humidity_pill: true,
      hasTempSensor: true,
      hasHumiditySensor: true,
      tempSummary: "21.5°C",
      humiditySummary: "46%",
      shape: "rect",
      doorways: [
        {
          id: "front_entry",
          side: "s",
          offset: 0.45,
          width: 0.95,
          opens_into: "exterior",
          swing: "left",
          default_state: "closed",
          label: "Front Entry",
        },
      ],
      ambient: {
        activeCount: 1,
        r: 251,
        g: 191,
        b: 36,
        intensity: 0.7,
        rgbaFill: "rgba(251, 191, 36, 0.14)",
        haloColor: "rgba(251, 191, 36, 0.38)",
        hex: "#fbbf24",
      },
      climateSummary: "21.5°C · 46%",
      hvacAction: "idle",
      entities: [
        {
          entity_id: "demo.living_lamp",
          name: "Sofa Lamp",
          domain: "light",
          iconKey: "lightbulb",
          state: "on",
          isActive: true,
          unavailable: false,
          visible: true,
          elevation: "floor",
          rx: 0.3,
          ry: 0.34,
          wx: 1.35,
          wy: 1.36,
          z: 0.1,
          glowColor: "rgba(251, 191, 36, 0.4)",
          isDemo: true,
        },
        {
          entity_id: "demo.living_media",
          name: "Living Speaker",
          domain: "media_player",
          iconKey: "speaker",
          state: "playing",
          isActive: true,
          unavailable: false,
          visible: true,
          elevation: "wall_n",
          rx: 0.72,
          ry: 0.045,
          wx: 3.24,
          wy: 0.18,
          wallAnchor: { x: 3.24, y: 0 },
          z: cleanNumber(wallH * 0.52, 2),
          glowColor: "rgba(56, 189, 248, 0.35)",
          isDemo: true,
        },
      ],
      allEntities: [],
    },
    {
      id: "demo_kitchen",
      name: "Kitchen",
      x: 4.5,
      y: 0,
      width: 3.5,
      depth: 4,
      floor_id: "__ground__",
      wall_height: wallH,
      show_label: true,
      show_temp_pill: true,
      show_humidity_pill: true,
      hasTempSensor: true,
      hasHumiditySensor: true,
      tempSummary: "22.0°C",
      humiditySummary: "52%",
      shape: "rect",
      doorways: [
        {
          id: "patio_slider",
          side: "e",
          offset: 0.55,
          width: 1.1,
          opens_into: "exterior",
          swing: "sliding",
          default_state: "open",
          label: "Patio Slider",
        },
      ],
      ambient: { activeCount: 0, rgbaFill: null, hex: null, intensity: 0 },
      climateSummary: "22.0°C · 52%",
      hvacAction: "idle",
      entities: [
        {
          entity_id: "demo.kitchen_pendant",
          name: "Island Pendants",
          domain: "light",
          iconKey: "lightbulb",
          state: "off",
          isActive: false,
          unavailable: false,
          visible: true,
          elevation: "ceiling",
          rx: 0.5,
          ry: 0.5,
          wx: 6.25,
          wy: 2.0,
          z: cleanNumber(wallH * 0.85, 2),
          glowColor: null,
          isDemo: true,
        },
      ],
      allEntities: [],
    },
    {
      id: "demo_study",
      name: "Study",
      x: 0,
      y: -3,
      width: 4.5,
      depth: 3,
      floor_id: "__ground__",
      wall_height: wallH,
      show_label: true,
      show_temp_pill: true,
      show_humidity_pill: true,
      hasTempSensor: true,
      hasHumiditySensor: false,
      tempSummary: "20.8°C",
      humiditySummary: null,
      shape: "rect",
      doorways: [],
      ambient: { activeCount: 0, rgbaFill: null, hex: null, intensity: 0 },
      climateSummary: "20.8°C",
      hvacAction: "idle",
      entities: [
        {
          entity_id: "demo.study_climate",
          name: "Study Thermostat",
          domain: "climate",
          iconKey: "thermostat",
          state: "heat",
          isActive: false,
          unavailable: false,
          visible: true,
          elevation: "wall_w",
          rx: 0.04,
          ry: 0.5,
          wx: 0.18,
          wy: -1.5,
          wallAnchor: { x: 0, y: -1.5 },
          z: cleanNumber(wallH * 0.52, 2),
          glowColor: null,
          isDemo: true,
        },
      ],
      allEntities: [],
    },
  ];

  const sharedDoorways = {
    [makeSharedDoorwayKey("demo_living", "demo_kitchen", "y")]: {
      offset: 0.5,
      width: 0.95,
      opens_into: "demo_kitchen",
      swing: "left",
      default_state: "open",
    },
    [makeSharedDoorwayKey("demo_study", "demo_living", "x")]: {
      offset: 0.55,
      width: 0.9,
      opens_into: "demo_study",
      swing: "right",
      default_state: "open",
    },
  };

  const demoRoomsByFloor = new Map([["__ground__", sortRoomsTopological(rooms)]]);
  return {
    isDemoPreview: true,
    floors,
    visibleFloors: floors,
    targetFloorLocked: false,
    targetFloorMissing: false,
    targetRoomLocked: false,
    targetRoomMissing: false,
    lockedRoomId: null,
    lockedRoomName: null,
    roomsByFloor: demoRoomsByFloor,
    visibleRoomsByFloor: demoRoomsByFloor,
    sharedDoorways,
    unplacedAreas: [],
    deletedAreaIds: [],
    deletedEntityIds: [],
    areaNameMap: new Map(rooms.map((r) => [r.id, r.name])),
  };
}

/**
 * Projects any flush `shared_doorways` (including hidden open-passage shared walls!)
 * shared between `targetRoom` and adjacent rooms on the same floor onto `targetRoom`'s
 * own wall segments so an isolated single-room card (`target_room`) renders complete
 * geometry AND honors shared hidden walls, interior doors, sensors, and lock badges!
 */
export function projectSingleRoomForIsolation(
  targetRoom,
  fullFloorRooms = [],
  sharedDoorways = {}
) {
  const isolated = deepClone(targetRoom);
  if (!Array.isArray(isolated.doorways)) isolated.doorways = [];
  if (!Array.isArray(isolated.hidden_walls)) isolated.hidden_walls = [];

  const targetSegs = getRoomRawWalls(targetRoom);
  const others = (fullFloorRooms || []).filter(
    (r) => r && r.id !== targetRoom.id && !r.isUpperVolume && !r.openBelow
  );

  for (const other of others) {
    const otherSegs = getRoomRawWalls(other);
    for (const segT of targetSegs) {
      for (const segO of otherSegs) {
        if (segT.axis !== segO.axis) continue;
        if (Math.abs(segT.coord - segO.coord) > 1e-4) continue;
        if (segT.isBack === segO.isBack) continue;

        const shStart = Math.max(segT.start, segO.start);
        const shEnd = Math.min(segT.end, segO.end);
        if (shEnd - shStart < 0.45) continue;

        const pairKey = makeSharedDoorwayKey(targetRoom.id, other.id, segT.axis);
        const sharedCfg = sharedDoorways?.[pairKey];
        if (!sharedCfg) continue;

        if (isSharedWallHidden(sharedCfg, segT.coord, shStart, shEnd)) {
          isolated.hidden_walls.push({
            side: segT.side,
            edge_index: segT.edgeIndex,
            start: cleanNumber(shStart),
            end: cleanNumber(shEnd),
            projectedPairKey: pairKey,
            projectedPartnerId: other.id,
          });
          continue;
        }

        if (shEnd - shStart < 0.65) continue;

        const backRoomId = segT.isBack ? targetRoom.id : other.id;
        const frontRoomId = segT.isBack ? other.id : targetRoom.id;
        const doorList = normalizeSharedDoorEntries(sharedCfg, pairKey, segT.coord);
        const segLen = Math.max(0.2, segT.end - segT.start);

        for (const { door: doorCfg, key: projectedKey } of doorList) {
          const sdOffset = Number.isFinite(Number(doorCfg.offset))
            ? Number(doorCfg.offset)
            : 0.5;
          const worldCenter = shStart + sdOffset * (shEnd - shStart);
          const mappedOffset = cleanNumber(
            Math.min(0.95, Math.max(0.05, (worldCenter - segT.start) / segLen)),
            3
          );
          const opensIntoRoomId =
            doorCfg.opens_into === frontRoomId ? frontRoomId : backRoomId;
          const opensIntoTarget = opensIntoRoomId === targetRoom.id;

          isolated.doorways.push({
            id: doorCfg.id || `proj_${pairKey}`,
            side: segT.side,
            edge_index: segT.edgeIndex,
            offset: mappedOffset,
            width: doorCfg.width || 0.9,
            opens_into: opensIntoTarget ? "interior" : "exterior",
            swing: doorCfg.swing || "left",
            door_entity: doorCfg.door_entity || null,
            lock_entity: doorCfg.lock_entity || null,
            default_state: doorCfg.default_state === "closed" ? "closed" : "open",
            projectedKey,
            projectedKind: "shared",
            projectedPairKey: pairKey,
            projectedPartnerId: other.id,
          });
        }
      }
    }
  }

  return isolated;
}

export function normalizeEntityIconName(rawIcon) {
  if (!rawIcon || typeof rawIcon !== "string") return null;
  const trimmed = rawIcon.trim();
  if (!trimmed) return null;
  if (trimmed.includes(":")) {
    const [rawPrefix, ...rest] = trimmed.split(":");
    const name = rest.join(":").trim();
    if (!name) return null;
    const prefix = rawPrefix.trim().toLowerCase();
    return `${prefix === "hass" ? "mdi" : prefix}:${name}`;
  }
  return `mdi:${trimmed.toLowerCase()}`;
}

export function resolveExplicitEntityIcon(stateObj = null, regEntry = null) {
  return normalizeEntityIconName(
    regEntry?.icon || stateObj?.attributes?.icon || regEntry?.original_icon || null
  );
}

function mapMdiSlugToIconKey(rawSlug) {
  if (!rawSlug) return null;
  const slug = String(rawSlug).trim().toLowerCase();
  if (!slug) return null;

  if (MDI_PATHS[slug]) return slug;

  // Convert kebab-case to camelCase and check MDI_PATHS directly (e.g. `floor-lamp` -> `floorLamp`)
  const camel = slug.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase());
  if (MDI_PATHS[camel]) return camel;

  if (slug === "fan" || slug.startsWith("fan-") || slug.includes("ceiling-fan") || slug.includes("air-purifier") || slug.includes("air-filter") || slug.startsWith("hvac")) {
    return "fan";
  }
  if (
    slug.startsWith("ceiling-light") ||
    slug.startsWith("chandelier") ||
    slug.startsWith("wall-sconce") ||
    slug.startsWith("track-light") ||
    slug.startsWith("spotlight") ||
    slug.startsWith("outdoor-lamp")
  ) {
    return "ceilingLight";
  }
  if (slug.startsWith("floor-lamp")) return "floorLamp";
  if (slug.includes("lamp")) return "lamp";
  if (slug.startsWith("led-strip") || slug.startsWith("string-lights")) return "ledStrip";
  if (slug.startsWith("lightbulb") || slug.startsWith("light-")) return "lightbulb";
  if (slug.startsWith("power-plug") || slug.startsWith("power-socket") || slug.includes("outlet")) {
    return "powerPlug";
  }
  if (slug === "power" || slug.startsWith("power-") || slug.includes("switch")) return "power";
  if (slug.startsWith("television") || slug === "tv" || slug.startsWith("tv-") || slug.startsWith("monitor")) {
    return "television";
  }
  if (
    slug.startsWith("speaker") ||
    slug.startsWith("cast") ||
    slug.startsWith("soundbar") ||
    slug.startsWith("music") ||
    slug.startsWith("audio")
  ) {
    return "speaker";
  }
  if (slug.startsWith("thermostat") || slug.includes("thermometer") || slug.includes("temperature")) {
    return "thermostat";
  }
  if (slug.startsWith("radiator") || slug.startsWith("heating-coil")) return "radiator";
  if (slug === "fire" || slug.startsWith("fireplace") || slug.startsWith("flame") || slug.startsWith("water-boiler")) {
    return "fire";
  }
  if (slug.startsWith("snowflake") || slug.startsWith("air-conditioner")) return "snowflake";
  if (slug.startsWith("water-percent") || slug.includes("humid") || slug.startsWith("water")) {
    return "waterPercent";
  }
  if (slug.startsWith("garage-open")) return "garageOpen";
  if (slug.startsWith("garage")) return "garage";
  if (
    slug.startsWith("blinds") ||
    slug.startsWith("curtains") ||
    slug.startsWith("roller-shade") ||
    slug.includes("shutter")
  ) {
    return "blinds";
  }
  if (slug.startsWith("lock-alert")) return "lockAlert";
  if (slug.startsWith("lock-open")) return "lockOpen";
  if (slug.startsWith("lock")) return "lock";
  if (slug.startsWith("door-open")) return "doorOpen";
  if (slug.startsWith("door")) return "doorClosed";
  if (slug.startsWith("window-open")) return "windowOpen";
  if (slug.startsWith("window")) return "windowClosed";
  if (slug.startsWith("motion") || slug.startsWith("run") || slug.startsWith("walk") || slug.startsWith("account")) {
    return "motion";
  }
  if (slug.includes("vacuum")) return "robotVacuum";
  if (slug.startsWith("cctv") || slug.startsWith("video") || slug.startsWith("webcam") || slug.startsWith("camera")) {
    return "cctv";
  }
  if (slug.startsWith("bell") || slug.startsWith("alarm") || slug.startsWith("siren")) return "bell";
  if (slug.startsWith("flash") || slug.startsWith("lightning") || slug.startsWith("bolt") || slug.startsWith("battery")) {
    return "flash";
  }
  if (slug.startsWith("stairs")) return "stairs";
  if (slug.startsWith("palette")) return "palette";
  if (slug.startsWith("script") || slug.startsWith("file-document") || slug.startsWith("playlist-play")) {
    return "scriptText";
  }
  if (slug.startsWith("toggle-switch-off")) return "toggleSwitchOff";
  if (slug.startsWith("toggle-switch")) return "toggleSwitch";
  if (slug.startsWith("gesture-tap") || slug.includes("button")) return "gestureTapButton";
  if (slug.startsWith("format-list") || slug.startsWith("menu") || slug.includes("dropdown")) {
    return "formatListBulleted";
  }
  if (slug.startsWith("tune") || slug.startsWith("slider") || slug.startsWith("counter") || slug.startsWith("numeric")) {
    return "tuneVariant";
  }
  if (slug.startsWith("timer") || slug.startsWith("clock") || slug.startsWith("calendar")) {
    return "timerOutline";
  }
  if (slug.startsWith("form-textbox") || slug.startsWith("textbox")) return "formTextbox";
  if (slug.startsWith("information") || slug.startsWith("info")) return "info";
  if (slug.startsWith("cancel") || slug.startsWith("block") || slug.startsWith("close-circle")) {
    return "cancel";
  }
  return null;
}

export function selectIconKeyForEntity(entityId, stateObj = null, regEntry = null) {
  const explicitIcon = resolveExplicitEntityIcon(stateObj, regEntry);
  if (explicitIcon) {
    const slug = explicitIcon.split(":").slice(1).join(":");
    const mapped = mapMdiSlugToIconKey(slug);
    if (mapped) return mapped;
  }

  const domain = String(entityId || "").split(".")[0];
  const devClass = String(stateObj?.attributes?.device_class || "").toLowerCase();
  const state = String(stateObj?.state || "").toLowerCase();

  if (domain === "light") return "lightbulb";
  if (domain === "climate") return "thermostat";
  if (domain === "fan") return "fan";
  if (domain === "switch") return devClass === "outlet" ? "powerPlug" : "power";
  if (domain === "scene") return "palette";
  if (domain === "script") return "scriptText";
  if (domain === "input_boolean") return state === "on" ? "toggleSwitch" : "toggleSwitchOff";
  if (domain === "input_button" || domain === "button") return "gestureTapButton";
  if (domain === "input_select" || domain === "select") return "formatListBulleted";
  if (domain === "input_number" || domain === "number" || domain === "counter") return "tuneVariant";
  if (domain === "timer" || domain === "schedule" || domain === "input_datetime") return "timerOutline";
  if (domain === "input_text" || domain === "text") return "formTextbox";
  if (domain === "group") return "layers";
  if (domain === "media_player") {
    return devClass === "tv" ? "television" : "speaker";
  }
  if (domain === "vacuum") return "robotVacuum";
  if (domain === "humidifier") return "waterPercent";
  if (domain === "siren") return "bell";
  if (domain === "camera") return "cctv";
  if (domain === "cover") {
    if (devClass === "garage") {
      return state === "open" || state === "opening" ? "garageOpen" : "garage";
    }
    return "blinds";
  }
  if (domain === "lock") {
    if (state === "jammed") return "lockAlert";
    return state === "unlocked" || state === "open" ? "lockOpen" : "lock";
  }
  if (domain === "sensor") {
    if (devClass === "temperature") return "thermostat";
    if (devClass === "humidity" || devClass === "moisture") return "waterPercent";
    if (devClass === "power" || devClass === "energy" || devClass === "voltage" || devClass === "battery") {
      return "flash";
    }
  }
  if (domain === "binary_sensor") {
    if (devClass === "motion" || devClass === "occupancy" || devClass === "presence") {
      return "motion";
    }
    if (devClass === "garage_door") {
      return state === "on" ? "garageOpen" : "garage";
    }
    if (devClass === "door" || devClass === "opening") {
      return state === "on" ? "doorOpen" : "doorClosed";
    }
    if (devClass === "window") return state === "on" ? "windowOpen" : "windowClosed";
    if (devClass === "lock") return state === "on" ? "lockOpen" : "lock";
    if (devClass === "smoke" || devClass === "heat" || devClass === "gas") return "fire";
    if (devClass === "moisture") return "waterPercent";
    if (devClass === "plug" || devClass === "power") return "powerPlug";
  }
  return "sensor";
}

/**
 * Reconciles Home Assistant's live Floor, Area, Device, Entity & State registries
 * with the card's portable `config` (`rooms`, `entity_overrides`, `shared_doorways`, `target_floor`).
 */
export function reconcileFloorplanModel(config = {}, hass = null, registryFallback = null) {
  const floorsReg = { ...(registryFallback?.floors || {}), ...(hass?.floors || {}) };
  const areasReg = { ...(registryFallback?.areas || {}), ...(hass?.areas || {}) };
  const devicesReg = { ...(registryFallback?.devices || {}), ...(hass?.devices || {}) };
  const entitiesReg = { ...(registryFallback?.entities || {}), ...(hass?.entities || {}) };
  const states = hass?.states || {};

  const savedRooms = config?.rooms && typeof config.rooms === "object" ? config.rooms : {};
  const savedOverrides =
    config?.entity_overrides && typeof config.entity_overrides === "object"
      ? config.entity_overrides
      : {};
  const sharedDoorways =
    config?.shared_doorways && typeof config.shared_doorways === "object"
      ? config.shared_doorways
      : {};

  const areaEntries = Object.values(areasReg).filter((a) => a && a.area_id);
  const savedRoomIds = Object.keys(savedRooms);

  if (areaEntries.length === 0 && savedRoomIds.length === 0) {
    return buildEmptySandboxPreviewModel(config);
  }

  const definedFloorIds = new Set(
    Object.values(floorsReg)
      .filter((f) => f && f.floor_id)
      .map((f) => String(f.floor_id))
  );

  let hasUnassigned = false;
  let hasAssigned = false;

  const normalizedAreas = areaEntries.map((a) => {
    const rawFloor = a.floor_id ? String(a.floor_id) : null;
    if (rawFloor && definedFloorIds.has(rawFloor)) {
      hasAssigned = true;
      return { ...a, area_id: String(a.area_id), resolved_floor_id: rawFloor };
    }
    hasUnassigned = true;
    return {
      ...a,
      area_id: String(a.area_id),
      resolved_floor_id: definedFloorIds.size === 0 ? "__ground__" : "__unassigned__",
    };
  });

  // Also check custom/saved rooms if `areasReg` is empty (e.g. offline/Cast with saved config)
  if (normalizedAreas.length === 0 && savedRoomIds.length > 0) {
    for (const rId of savedRoomIds) {
      const sr = savedRooms[rId];
      const rf = sr?.floor_id && definedFloorIds.has(String(sr.floor_id))
        ? String(sr.floor_id)
        : definedFloorIds.size === 0
          ? "__ground__"
          : "__unassigned__";
      if (rf === "__unassigned__") hasUnassigned = true;
      else if (rf !== "__ground__") hasAssigned = true;
    }
  }

  const floors = sortFloorsByLevel(floorsReg, hasUnassigned, hasAssigned);

  // If only 1 floor exists but a room explicitly spans 2 floors or references "__upper__", synthesize Upper Level
  const needsUpperSynthetic = Object.values(savedRooms).some(
    (sr) =>
      sr &&
      (sr.spans_two_floors === true ||
        sr.floor_id === "__upper__" ||
        sr.upper_floor_id === "__upper__" ||
        sr.connects_to_floor === "__upper__")
  );
  if (floors.length === 1 && needsUpperSynthetic) {
    floors.push({
      floor_id: "__upper__",
      name: "Upper Level",
      level: (Number(floors[0]?.level) || 0) + 1,
      synthetic: true,
    });
  }

  const validFloorIds = new Set(floors.map((f) => f.floor_id));
  const fallbackFloorId = floors[0]?.floor_id || "__ground__";

  const areaMap = new Map(normalizedAreas.map((a) => [a.area_id, a]));
  const hasSavedLayout = savedRoomIds.length > 0;
  const defaultWallHeight = Number(config.wall_height) || DEFAULT_CONFIG.wall_height;

  const isVirtualRoom = (rId, rCfg) =>
    String(rId).startsWith("stairs_") ||
    String(rId).startsWith("room_") ||
    Boolean(rCfg?.virtual);

  // Detect deleted Areas & deleted Entities (never flag virtual room/stair blocks!)
  const deletedAreaIds = [];
  if (areaEntries.length > 0) {
    for (const rId of savedRoomIds) {
      if (!areaMap.has(rId) && !isVirtualRoom(rId, savedRooms[rId])) {
        deletedAreaIds.push(rId);
      }
    }
  }

  const deletedEntityIds = [];
  const stateKeys = Object.keys(states);
  if (stateKeys.length > 0 || Object.keys(entitiesReg).length > 0) {
    for (const eId of Object.keys(savedOverrides)) {
      if (!states[eId] && !entitiesReg[eId]) {
        deletedEntityIds.push(eId);
      }
    }
  }

  // Collect entities bound to doorways OR lower/upper windows to avoid duplicate room floor pins
  const wallBoundEntities = new Set();
  for (const [pk, sd] of Object.entries(sharedDoorways)) {
    for (const { door } of normalizeSharedDoorEntries(sd, pk)) {
      if (door?.door_entity) wallBoundEntities.add(door.door_entity);
      if (door?.entity_id) wallBoundEntities.add(door.entity_id);
      if (door?.lock_entity) wallBoundEntities.add(door.lock_entity);
    }
  }
  for (const sr of Object.values(savedRooms)) {
    for (const d of sr?.doorways || []) {
      if (d?.door_entity) wallBoundEntities.add(d.door_entity);
      if (d?.entity_id) wallBoundEntities.add(d.entity_id);
      if (d?.lock_entity) wallBoundEntities.add(d.lock_entity);
    }
    for (const w of [...(sr?.windows || []), ...(sr?.upper_windows || [])]) {
      if (w?.window_entity) wallBoundEntities.add(w.window_entity);
      if (w?.shade_entity) wallBoundEntities.add(w.shade_entity);
    }
  }

  // Map every entity in HA to its resolved Area (`entity.area_id || device.area_id`)
  const entitiesByArea = new Map();
  const seenEntityIds = new Set();

  const registerEntityForArea = (entityId, areaId, regEntry = null) => {
    if (!entityId || !areaId || seenEntityIds.has(entityId)) return;
    seenEntityIds.add(entityId);
    if (!entitiesByArea.has(areaId)) entitiesByArea.set(areaId, []);
    entitiesByArea.get(areaId).push({
      entity_id: entityId,
      regEntry,
      stateObj: states[entityId] || null,
    });
  };

  for (const [eId, entry] of Object.entries(entitiesReg)) {
    if (!entry || entry.disabled_by) continue;
    const areaId =
      entry.area_id || (entry.device_id && devicesReg[entry.device_id]?.area_id) || null;
    if (areaId) {
      registerEntityForArea(eId, String(areaId), entry);
    }
  }

  for (const [eId, st] of Object.entries(states)) {
    if (seenEntityIds.has(eId)) continue;
    const attrArea = st?.attributes?.area_id;
    if (attrArea) {
      registerEntityForArea(eId, String(attrArea), entitiesReg[eId] || null);
    }
  }

  // Determine placed rooms vs unplaced new Areas
  let activeRoomConfigs = {};
  const unplacedAreas = [];
  const requestedTargetRoom = String(config.target_room || "all");

  if (!hasSavedLayout) {
    const areasPerFloor = new Map();
    for (const area of normalizedAreas) {
      const fId = validFloorIds.has(area.resolved_floor_id)
        ? area.resolved_floor_id
        : fallbackFloorId;
      if (!areasPerFloor.has(fId)) areasPerFloor.set(fId, []);
      areasPerFloor.get(fId).push(area);
    }
    for (const [, list] of areasPerFloor.entries()) {
      Object.assign(activeRoomConfigs, buildStarterGridForAreas(list, defaultWallHeight));
    }
  } else {
    activeRoomConfigs = deepClone(savedRooms);
    for (const area of normalizedAreas) {
      if (!activeRoomConfigs[area.area_id]) {
        if (requestedTargetRoom !== "all" && area.area_id === requestedTargetRoom) {
          const targetFloorId = validFloorIds.has(area.resolved_floor_id)
            ? area.resolved_floor_id
            : fallbackFloorId;
          let maxX = 0;
          let hasFloorPeer = false;
          for (const existing of Object.values(activeRoomConfigs)) {
            if ((existing.floor_id || fallbackFloorId) === targetFloorId) {
              maxX = Math.max(maxX, (Number(existing.x) || 0) + (Number(existing.width) || 4) + 1);
              hasFloorPeer = true;
            }
          }
          activeRoomConfigs[area.area_id] = {
            id: area.area_id,
            x: hasFloorPeer ? cleanNumber(maxX) : 0,
            y: 0,
            width: 4,
            depth: 3.5,
            floor_id: targetFloorId,
            wall_height: defaultWallHeight,
            show_label: true,
            shape: "rect",
            doorways: [],
          };
        } else {
          unplacedAreas.push({
            area_id: area.area_id,
            name: area.name || area.area_id,
            floor_id: validFloorIds.has(area.resolved_floor_id)
              ? area.resolved_floor_id
              : fallbackFloorId,
          });
        }
      }
    }
  }

  const roomsByFloor = new Map(floors.map((f) => [f.floor_id, []]));
  const areaNameMap = new Map();
  for (const a of normalizedAreas) {
    areaNameMap.set(a.area_id, a.name || a.area_id);
  }

  const MAX_AUTO_STARTER_PINS = 12;
  const pendingUpperProjections = [];
  const defaultTempUnit = hass?.config?.unit_system?.temperature || "°";

  for (const [roomId, rawRoom] of Object.entries(activeRoomConfigs)) {
    const virtual = isVirtualRoom(roomId, rawRoom);
    if (areaEntries.length > 0 && !areaMap.has(roomId) && !virtual) {
      continue;
    }

    const liveArea = areaMap.get(roomId);
    const roomFloorCandidate =
      rawRoom.floor_id && validFloorIds.has(String(rawRoom.floor_id))
        ? String(rawRoom.floor_id)
        : liveArea && validFloorIds.has(liveArea.resolved_floor_id)
          ? liveArea.resolved_floor_id
          : fallbackFloorId;

    const isStairs = rawRoom.room_type === "stairs" || String(roomId).startsWith("stairs_");
    const width = Math.max(MIN_ROOM_SIZE, Number(rawRoom.width) || (isStairs ? 1.5 : 4));
    const depth = Math.max(MIN_ROOM_SIZE, Number(rawRoom.depth) || (isStairs ? 3 : 3.5));
    const wallHeight = Math.max(0.6, Math.min(3.2, Number(rawRoom.wall_height) || defaultWallHeight));

    const roomObj = {
      id: roomId,
      parentRoomId: roomId,
      isVirtual: virtual,
      isUpperVolume: false,
      openBelow: false,
      room_type: isStairs ? "stairs" : "room",
      stair_direction: ["n", "s", "e", "w"].includes(rawRoom.stair_direction)
        ? rawRoom.stair_direction
        : "n",
      stair_slope: rawRoom.stair_slope === "down" ? "down" : "up",
      stair_open_railing: Boolean(rawRoom.stair_open_railing),
      connects_to_floor: rawRoom.connects_to_floor || null,
      spans_two_floors: !isStairs && Boolean(rawRoom.spans_two_floors),
      upper_floor_id: rawRoom.upper_floor_id || null,
      name:
        rawRoom.custom_label ||
        liveArea?.name ||
        rawRoom.name ||
        (isStairs ? "Stairs" : roomId),
      x: cleanNumber(Number(rawRoom.x) || 0),
      y: cleanNumber(Number(rawRoom.y) || 0),
      width: cleanNumber(width),
      depth: cleanNumber(depth),
      floor_id: roomFloorCandidate,
      wall_height: cleanNumber(wallHeight, 2),
      show_label: rawRoom.show_label !== false,
      show_temp_pill: rawRoom.show_temp_pill !== false,
      show_humidity_pill: rawRoom.show_humidity_pill !== false,
      shape:
        !isStairs && ROOM_SHAPES.includes(rawRoom.shape)
          ? rawRoom.shape
          : "rect",
      cut_w: Number(rawRoom.cut_w) > 0 ? cleanNumber(rawRoom.cut_w) : undefined,
      cut_d: Number(rawRoom.cut_d) > 0 ? cleanNumber(rawRoom.cut_d) : undefined,
      cut_a: Number(rawRoom.cut_a) > 0 ? cleanNumber(rawRoom.cut_a) : undefined,
      cut_b: Number(rawRoom.cut_b) > 0 ? cleanNumber(rawRoom.cut_b) : undefined,
      ceiling_layout: PLANAR_LAYOUT_MODES.some((m) => m.value === rawRoom.ceiling_layout)
        ? rawRoom.ceiling_layout
        : "auto",
      surface_layouts:
        rawRoom.surface_layouts && typeof rawRoom.surface_layouts === "object"
          ? deepClone(rawRoom.surface_layouts)
          : {},
      hidden_walls: Array.isArray(rawRoom.hidden_walls) ? deepClone(rawRoom.hidden_walls) : [],
      doorways: Array.isArray(rawRoom.doorways) ? deepClone(rawRoom.doorways) : [],
      windows: Array.isArray(rawRoom.windows) ? deepClone(rawRoom.windows) : [],
      upper_windows: Array.isArray(rawRoom.upper_windows) ? deepClone(rawRoom.upper_windows) : [],
    };
    areaNameMap.set(roomId, roomObj.name);

    const rawEntities = entitiesByArea.get(roomId) || [];
    rawEntities.sort((a, b) => a.entity_id.localeCompare(b.entity_id));

    const lightStates = [];
    let hasTempSensor = false;
    let hasHumiditySensor = false;
    let tempSummary = null;
    let humiditySummary = null;
    let hvacAction = "idle";

    if (liveArea?.temperature_entity_id) {
      const tEntId = liveArea.temperature_entity_id;
      const tReg = entitiesReg[tEntId];
      const tSt = states[tEntId];
      if ((tSt || tReg) && !tReg?.disabled_by) {
        hasTempSensor = true;
        const numT = tSt ? Number(tSt.state) : NaN;
        if (tSt && tSt.state !== "" && tSt.state !== null && Number.isFinite(numT)) {
          const unit = tSt.attributes?.unit_of_measurement || defaultTempUnit;
          tempSummary = `${cleanNumber(numT, 1)}${unit}`;
        }
      }
    }

    if (liveArea?.humidity_entity_id) {
      const hEntId = liveArea.humidity_entity_id;
      const hReg = entitiesReg[hEntId];
      const hSt = states[hEntId];
      if ((hSt || hReg) && !hReg?.disabled_by) {
        hasHumiditySensor = true;
        const numH = hSt ? Number(hSt.state) : NaN;
        if (hSt && hSt.state !== "" && hSt.state !== null && Number.isFinite(numH)) {
          const hUnit = hSt.attributes?.unit_of_measurement || "%";
          humiditySummary = `${Math.round(numH)}${hUnit}`;
        }
      }
    }

    let autoVisibleCount = 0;
    const classified = [];

    for (const item of rawEntities) {
      const { entity_id: eId, stateObj, regEntry } = item;
      const ov = savedOverrides[eId];
      if (!stateObj && !regEntry) continue;

      const domain = eId.split(".")[0];
      const itemDevClass = String(
        stateObj?.attributes?.device_class ||
          regEntry?.original_device_class ||
          regEntry?.device_class ||
          ""
      ).toLowerCase();

      const excludedForRoom = Boolean(
        ov?.excluded === true && (!ov.area_id || ov.area_id === roomId)
      );
      const reassignedElsewhere = Boolean(
        ov?.manual === true && ov?.area_id && ov.area_id !== roomId
      );

      if (domain === "light" && stateObj && !excludedForRoom && !reassignedElsewhere) {
        lightStates.push(stateObj);
      }
      if (domain === "climate" && stateObj) {
        const rawCurT = stateObj.attributes?.current_temperature ?? stateObj.attributes?.temperature;
        if (rawCurT !== undefined && rawCurT !== null) {
          hasTempSensor = true;
          const curT = Number(rawCurT);
          if (!tempSummary && Number.isFinite(curT)) {
            const unit = stateObj.attributes?.temperature_unit || defaultTempUnit;
            tempSummary = `${cleanNumber(curT, 1)}${unit}`;
          }
        }
        const rawCurH = stateObj.attributes?.current_humidity;
        if (rawCurH !== undefined && rawCurH !== null) {
          hasHumiditySensor = true;
          const curH = Number(rawCurH);
          if (!humiditySummary && Number.isFinite(curH)) {
            humiditySummary = `${Math.round(curH)}%`;
          }
        }
        const action = String(stateObj.attributes?.hvac_action || stateObj.state || "").toLowerCase();
        if (action === "heating" || action === "heat") hvacAction = "heating";
        else if ((action === "cooling" || action === "cool") && hvacAction !== "heating") {
          hvacAction = "cooling";
        }
      } else if (domain === "humidifier" && stateObj) {
        const rawHum = stateObj.attributes?.current_humidity ?? stateObj.attributes?.humidity;
        if (rawHum !== undefined && rawHum !== null) {
          hasHumiditySensor = true;
          const curH = Number(rawHum);
          if (!humiditySummary && Number.isFinite(curH)) {
            humiditySummary = `${Math.round(curH)}%`;
          }
        }
      } else if (domain === "sensor" && itemDevClass === "temperature") {
        hasTempSensor = true;
        if (
          !tempSummary &&
          stateObj &&
          stateObj.state !== "" &&
          stateObj.state !== null &&
          Number.isFinite(Number(stateObj.state))
        ) {
          tempSummary = `${cleanNumber(Number(stateObj.state), 1)}${
            stateObj.attributes?.unit_of_measurement || defaultTempUnit
          }`;
        }
      } else if (domain === "sensor" && itemDevClass === "humidity") {
        hasHumiditySensor = true;
        if (
          !humiditySummary &&
          stateObj &&
          stateObj.state !== "" &&
          stateObj.state !== null &&
          Number.isFinite(Number(stateObj.state))
        ) {
          humiditySummary = `${Math.round(Number(stateObj.state))}${
            stateObj.attributes?.unit_of_measurement || "%"
          }`;
        }
      }
    }

    const candidatePinEntries = [];
    const includedEntityIds = new Set();

    for (const item of rawEntities) {
      const { entity_id: eId, stateObj, regEntry } = item;
      if (!stateObj && !regEntry) continue;
      const ov = savedOverrides[eId];
      if (ov?.excluded === true && (!ov.area_id || ov.area_id === roomId)) continue;
      if (ov?.manual === true && ov?.area_id && ov.area_id !== roomId) continue;
      if (!isSimpleRoomEntity(eId, stateObj, regEntry)) continue;
      includedEntityIds.add(eId);
      candidatePinEntries.push({
        entity_id: eId,
        stateObj,
        regEntry,
        ov: ov && (!ov.area_id || ov.area_id === roomId) ? ov : null,
        isManual: Boolean(ov?.manual === true && ov?.area_id === roomId),
      });
    }

    const sortedOverrideEntries = Object.entries(savedOverrides).sort(([a], [b]) =>
      a.localeCompare(b)
    );
    for (const [eId, ov] of sortedOverrideEntries) {
      if (!ov || typeof ov !== "object" || ov.excluded === true) continue;
      if (ov.area_id !== roomId || includedEntityIds.has(eId)) continue;
      if (ov.manual !== true && ov.visible !== true) continue;
      const regEntry = entitiesReg[eId] || null;
      if (regEntry?.disabled_by) continue;
      const stateObj = states[eId] || null;
      includedEntityIds.add(eId);
      if (eId.split(".")[0] === "light" && stateObj && !lightStates.includes(stateObj)) {
        lightStates.push(stateObj);
      }
      candidatePinEntries.push({
        entity_id: eId,
        stateObj,
        regEntry,
        ov,
        isManual: true,
      });
    }

    for (const item of candidatePinEntries) {
      const { entity_id: eId, stateObj, regEntry, ov, isManual } = item;
      const domain = eId.split(".")[0];

      let visible;
      if (ov && typeof ov.visible === "boolean") {
        visible = ov.visible;
      } else if (isManual) {
        visible = true;
      } else if (wallBoundEntities.has(eId)) {
        visible = false;
      } else if (isSmartDefaultEntity(eId, stateObj, regEntry) && autoVisibleCount < MAX_AUTO_STARTER_PINS) {
        visible = true;
        autoVisibleCount += 1;
      } else {
        visible = false;
      }

      const hasValidSavedPos =
        ov &&
        Number.isFinite(Number(ov.rx)) &&
        Number.isFinite(Number(ov.ry)) &&
        (!ov.area_id || ov.area_id === roomId);

      const friendlyName = formatHaEntityName(
        hass,
        stateObj,
        regEntry?.name || regEntry?.original_name || eId
      );
      const surface = normalizeEntitySurface(ov?.elevation, domain);
      const rawOrder = Number(ov?.order);
      const order = Number.isFinite(rawOrder) ? rawOrder : Infinity;

      classified.push({
        eId,
        domain,
        friendlyName,
        stateObj,
        regEntry,
        ov,
        isManual,
        visible,
        hasValidSavedPos,
        surface,
        order,
      });
    }

    classified.sort((a, b) => {
      const sDiff = ENTITY_SURFACES.indexOf(a.surface) - ENTITY_SURFACES.indexOf(b.surface);
      if (sDiff !== 0) return sDiff;
      if (a.order !== b.order) return a.order - b.order;
      const nDiff = a.friendlyName.localeCompare(b.friendlyName);
      if (nDiff !== 0) return nDiff;
      return a.eId.localeCompare(b.eId);
    });

    // Compute deterministic surface-specific slots in exact section order (0..k-1)
    const visibleBySurface = new Map(ENTITY_SURFACES.map((s) => [s, []]));
    for (const c of classified) {
      if (c.visible) {
        visibleBySurface.get(c.surface)?.push(c);
      }
    }

    for (const [surfKey, list] of visibleBySurface.entries()) {
      if (list.length === 0) continue;
      const surfLayout = resolveRoomSurfaceLayout(roomObj, surfKey);
      let slots;
      if (surfKey === "ceiling" || surfKey === "floor") {
        slots = computePlanarSurfaceSlots(list.length, surfLayout, roomObj);
      } else {
        slots = computeWallSurfaceSlots(list.length, surfKey.slice(5), roomObj, surfLayout);
      }
      list.forEach((item, idx) => {
        item.surfaceOrder = idx;
        item.autoSlot = slots[idx] || null;
      });
    }

    const allRoomEntities = [];
    const visibleRoomEntities = [];

    for (const c of classified) {
      const { eId, domain, friendlyName, stateObj, ov, visible, hasValidSavedPos, surface } = c;
      const rawState = stateObj ? String(stateObj.state) : "unavailable";
      const rawLower = rawState.toLowerCase();
      const unavailable = isStatelessActionDomain(domain)
        ? !stateObj || rawLower === "unavailable"
        : !stateObj || rawLower === "unavailable" || rawLower === "unknown";

      let pos;
      if (hasValidSavedPos) {
        const savedWX = roomObj.x + Number(ov.rx) * roomObj.width;
        const savedWY = roomObj.y + Number(ov.ry) * roomObj.depth;
        pos = clampEntityToSurface(roomObj, surface, savedWX, savedWY);
      } else if (visible && c.autoSlot) {
        pos = c.autoSlot;
      } else {
        pos = clampEntityToSurface(
          roomObj,
          surface,
          roomObj.x + roomObj.width * 0.5,
          roomObj.y + roomObj.depth * 0.5
        );
      }

      const z =
        surface === "ceiling"
          ? cleanNumber(roomObj.wall_height * 0.86, 2)
          : isWallSurface(surface)
            ? cleanNumber(roomObj.wall_height * 0.52, 2)
            : 0.08;

      const isActive =
        !unavailable &&
        (["on", "playing", "open", "opening", "unlocked", "heating", "cooling", "active"].includes(
          rawLower
        ) ||
          (domain === "climate" && !["off", "unavailable"].includes(rawLower)));

      let glowColor = null;
      if (isActive && domain === "light") {
        const singleLight = blendRoomAmbientLighting([stateObj]);
        glowColor = singleLight.haloColor || "rgba(251, 191, 36, 0.4)";
      } else if (isActive && domain === "media_player") {
        glowColor = "rgba(56, 189, 248, 0.36)";
      } else if (
        !unavailable &&
        ((domain === "lock" && rawState === "unlocked") ||
          (domain === "binary_sensor" &&
            ["door", "garage_door", "window", "opening", "lock", "smoke", "moisture"].includes(
              String(stateObj?.attributes?.device_class || "").toLowerCase()
            ) &&
            rawState === "on"))
      ) {
        glowColor = "rgba(245, 158, 11, 0.42)";
      }

      const entityModel = {
        entity_id: eId,
        area_id: roomId,
        name: friendlyName,
        domain,
        kindBadge: getEntityKindBadge(domain),
        isManual: Boolean(c.isManual || ov?.manual),
        deviceClass: String(stateObj?.attributes?.device_class || "").toLowerCase(),
        icon: resolveExplicitEntityIcon(stateObj, c.regEntry),
        iconKey: selectIconKeyForEntity(eId, stateObj, c.regEntry),
        tapActionOverride: VALID_ENTITY_ACTIONS.includes(ov?.tap_action) ? ov.tap_action : null,
        holdActionOverride: VALID_ENTITY_ACTIONS.includes(ov?.hold_action) ? ov.hold_action : null,
        state: rawState,
        displayState: formatEntityPinStateLabel(domain, rawState, unavailable),
        unavailable,
        isActive,
        visible,
        elevation: surface,
        order: c.surfaceOrder ?? (Number.isFinite(c.order) ? c.order : 0),
        wallAnchor: pos.wallAnchor || null,
        rx: pos.rx,
        ry: pos.ry,
        wx: pos.wx,
        wy: pos.wy,
        z,
        glowColor,
      };

      allRoomEntities.push(entityModel);
      if (visible) {
        visibleRoomEntities.push(entityModel);
      }
    }

    visibleRoomEntities.sort((a, b) => {
      const da = a.wx + a.wy + a.z * 0.01;
      const db = b.wx + b.wy + b.z * 0.01;
      if (Math.abs(da - db) > 1e-6) return da - db;
      return a.entity_id.localeCompare(b.entity_id);
    });

    const summaryParts = [];
    if (roomObj.show_temp_pill && tempSummary) summaryParts.push(tempSummary);
    if (roomObj.show_humidity_pill && humiditySummary) summaryParts.push(humiditySummary);
    const climateSummary = summaryParts.length > 0 ? summaryParts.join(" · ") : null;

    roomObj.ambient = config.ambient_lighting !== false
      ? blendRoomAmbientLighting(lightStates)
      : { activeCount: 0, rgbaFill: null, hex: null, intensity: 0 };
    roomObj.hasTempSensor = hasTempSensor;
    roomObj.hasHumiditySensor = hasHumiditySensor;
    roomObj.tempSummary = tempSummary;
    roomObj.humiditySummary = humiditySummary;
    roomObj.climateSummary = climateSummary;
    roomObj.hvacAction = hvacAction;
    roomObj.entities = visibleRoomEntities;
    roomObj.allEntities = allRoomEntities;

    if (!roomsByFloor.has(roomObj.floor_id)) {
      roomsByFloor.set(roomObj.floor_id, []);
    }
    roomsByFloor.get(roomObj.floor_id).push(roomObj);

    if (roomObj.spans_two_floors) {
      pendingUpperProjections.push({ baseRoom: roomObj, rawRoom });
    }
  }

  // Project Double-Height ("Open to Below") upper volumes onto the floor directly above!
  for (const { baseRoom, rawRoom } of pendingUpperProjections) {
    let targetUpperFloorId = null;
    if (
      rawRoom.upper_floor_id &&
      validFloorIds.has(String(rawRoom.upper_floor_id)) &&
      String(rawRoom.upper_floor_id) !== baseRoom.floor_id
    ) {
      targetUpperFloorId = String(rawRoom.upper_floor_id);
    } else {
      const curIdx = floors.findIndex((f) => f.floor_id === baseRoom.floor_id);
      if (curIdx >= 0 && curIdx + 1 < floors.length) {
        targetUpperFloorId = floors[curIdx + 1].floor_id;
      }
    }

    if (!targetUpperFloorId) continue;
    baseRoom.resolved_upper_floor_id = targetUpperFloorId;

    const upperObj = {
      id: `__upper__:${baseRoom.id}`,
      parentRoomId: baseRoom.id,
      isVirtual: true,
      isUpperVolume: true,
      openBelow: true,
      room_type: "room",
      name: `${baseRoom.name} · Open Below`,
      x: baseRoom.x,
      y: baseRoom.y,
      width: baseRoom.width,
      depth: baseRoom.depth,
      floor_id: targetUpperFloorId,
      wall_height: baseRoom.wall_height,
      show_label: baseRoom.show_label,
      show_temp_pill: false,
      show_humidity_pill: false,
      hasTempSensor: false,
      hasHumiditySensor: false,
      tempSummary: null,
      humiditySummary: null,
      shape: baseRoom.shape,
      cut_w: baseRoom.cut_w,
      cut_d: baseRoom.cut_d,
      cut_a: baseRoom.cut_a,
      cut_b: baseRoom.cut_b,
      hidden_walls: [],
      doorways: [],
      windows: Array.isArray(rawRoom.upper_windows) ? deepClone(rawRoom.upper_windows) : [],
      ambient: { activeCount: 0, rgbaFill: null, hex: null, intensity: 0 },
      climateSummary: null,
      hvacAction: "idle",
      entities: [],
      allEntities: baseRoom.allEntities,
    };
    areaNameMap.set(upperObj.id, upperObj.name);
    if (!roomsByFloor.has(targetUpperFloorId)) {
      roomsByFloor.set(targetUpperFloorId, []);
    }
    roomsByFloor.get(targetUpperFloorId).push(upperObj);
  }

  for (const [fId, list] of roomsByFloor.entries()) {
    roomsByFloor.set(fId, sortRoomsTopological(list));
  }

  const targetFloor = String(config.target_floor || "all");
  let visibleFloors = floors;
  let targetFloorLocked = false;
  let targetFloorMissing = false;

  if (targetFloor !== "all") {
    const matched = floors.filter((f) => f.floor_id === targetFloor);
    if (matched.length > 0) {
      visibleFloors = matched;
      targetFloorLocked = true;
    } else {
      targetFloorMissing = true;
      visibleFloors = floors;
    }
  }

  let visibleRoomsByFloor = roomsByFloor;
  let targetRoomLocked = false;
  let targetRoomMissing = false;
  let lockedRoomId = null;
  let lockedRoomName = null;

  if (requestedTargetRoom !== "all") {
    let matchedTargetRoom = null;
    for (const [, list] of roomsByFloor.entries()) {
      const found = list.find((r) => r.id === requestedTargetRoom && !r.isUpperVolume);
      if (found) {
        matchedTargetRoom = found;
        break;
      }
    }

    if (matchedTargetRoom) {
      targetRoomLocked = true;
      lockedRoomId = matchedTargetRoom.id;
      lockedRoomName = matchedTargetRoom.name;

      const baseFloorId = matchedTargetRoom.floor_id;
      const baseFloorObj = floors.find((f) => f.floor_id === baseFloorId) || floors[0];
      const fullBaseFloorRooms = roomsByFloor.get(baseFloorId) || [];
      const isolatedRoom = projectSingleRoomForIsolation(
        matchedTargetRoom,
        fullBaseFloorRooms,
        sharedDoorways
      );

      visibleRoomsByFloor = new Map(floors.map((f) => [f.floor_id, []]));
      visibleRoomsByFloor.set(baseFloorId, [isolatedRoom]);

      const nextVisibleFloors = baseFloorObj ? [baseFloorObj] : [];
      if (matchedTargetRoom.spans_two_floors && matchedTargetRoom.resolved_upper_floor_id) {
        const upFloorId = matchedTargetRoom.resolved_upper_floor_id;
        const upperVol = (roomsByFloor.get(upFloorId) || []).find(
          (u) => u.parentRoomId === matchedTargetRoom.id
        );
        const upFloorObj = floors.find((f) => f.floor_id === upFloorId);
        if (upperVol && upFloorObj) {
          visibleRoomsByFloor.set(upFloorId, [upperVol]);
          if (
            (upperVol.windows && upperVol.windows.length > 0) ||
            config.default_view_mode === "exploded"
          ) {
            nextVisibleFloors.push(upFloorObj);
          }
        }
      }
      if (nextVisibleFloors.length > 0) {
        visibleFloors = nextVisibleFloors;
        targetFloorLocked = nextVisibleFloors.length === 1;
      }
    } else {
      targetRoomMissing = true;
    }
  }

  return {
    isDemoPreview: false,
    floors,
    visibleFloors,
    targetFloorLocked,
    targetFloorMissing,
    targetRoomLocked,
    targetRoomMissing,
    lockedRoomId,
    lockedRoomName,
    roomsByFloor,
    visibleRoomsByFloor,
    sharedDoorways,
    unplacedAreas,
    deletedAreaIds,
    deletedEntityIds,
    areaNameMap,
  };
}

function sanitizeWindowArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  return arr.map((w, idx) => {
    const cw = {
      id: String(w.id || `win_${idx}`),
      side: ["n", "s", "e", "w"].includes(w.side) ? w.side : "s",
      offset: cleanNumber(Math.min(0.95, Math.max(0.05, Number(w.offset ?? 0.5))), 3),
      width: cleanNumber(Math.min(2.8, Math.max(0.6, Number(w.width ?? 1.2))), 2),
      default_state: w.default_state === "open" ? "open" : "closed",
    };
    if (
      w.edge_index !== undefined &&
      w.edge_index !== null &&
      w.edge_index !== "" &&
      Number.isInteger(Number(w.edge_index))
    ) {
      cw.edge_index = Number(w.edge_index);
    }
    if (w.window_entity) cw.window_entity = String(w.window_entity);
    if (w.shade_entity) cw.shade_entity = String(w.shade_entity);
    return cw;
  });
}

function sanitizeHiddenWallsArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  const cleaned = [];
  for (const hw of arr) {
    if (!hw || typeof hw !== "object" || hw.projectedPairKey) continue;
    if (!["n", "s", "e", "w"].includes(hw.side)) continue;
    const item = { side: hw.side };
    if (
      hw.edge_index !== undefined &&
      hw.edge_index !== null &&
      hw.edge_index !== "" &&
      Number.isInteger(Number(hw.edge_index))
    ) {
      item.edge_index = Number(hw.edge_index);
    }
    if (Number.isFinite(Number(hw.start)) && Number.isFinite(Number(hw.end))) {
      item.start = cleanNumber(hw.start, 3);
      item.end = cleanNumber(hw.end, 3);
    }
    cleaned.push(item);
  }
  return cleaned.length > 0 ? cleaned : undefined;
}

function sanitizeSingleSharedDoor(sd, fallbackId = null) {
  const csd = {
    offset: cleanNumber(Math.min(0.95, Math.max(0.05, Number(sd.offset ?? 0.5))), 3),
    width: cleanNumber(Math.min(1.6, Math.max(0.45, Number(sd.width ?? 0.9))), 2),
    swing: ["left", "right", "sliding"].includes(sd.swing) ? sd.swing : "left",
    default_state: sd.default_state === "closed" ? "closed" : "open",
  };
  if (sd.id || fallbackId) csd.id = String(sd.id || fallbackId);
  if (sd.coord !== undefined && Number.isFinite(Number(sd.coord))) {
    csd.coord = cleanNumber(sd.coord, 3);
  }
  if (sd.opens_into) csd.opens_into = String(sd.opens_into);
  if (sd.door_entity) csd.door_entity = String(sd.door_entity);
  if (sd.lock_entity) csd.lock_entity = String(sd.lock_entity);
  return csd;
}

export function normalizeControlPanelCorner(rawCorner) {
  return CONTROL_PANEL_CORNERS.includes(rawCorner) ? rawCorner : DEFAULT_CONTROL_PANEL_CORNER;
}

export function sanitizeControlPanelConfig(rawPanel) {
  if (rawPanel === true) {
    return { corner: DEFAULT_CONTROL_PANEL_CORNER };
  }
  if (typeof rawPanel === "string") {
    const trimmed = rawPanel.trim().toLowerCase();
    if (!trimmed || trimmed === "none" || trimmed === "false") return null;
    if (CONTROL_PANEL_CORNERS.includes(trimmed)) {
      return { corner: trimmed };
    }
    return null;
  }
  if (!rawPanel || typeof rawPanel !== "object" || Array.isArray(rawPanel)) {
    return null;
  }
  if (rawPanel.enabled === false) {
    return null;
  }
  const cleanPanel = {
    corner: normalizeControlPanelCorner(rawPanel.corner),
  };
  if (rawPanel.start_minimized === true) {
    cleanPanel.start_minimized = true;
  }
  if (
    typeof rawPanel.default_room === "string" &&
    rawPanel.default_room.trim() &&
    rawPanel.default_room.trim() !== "auto"
  ) {
    cleanPanel.default_room = rawPanel.default_room.trim();
  }
  if (rawPanel.entity_overrides && typeof rawPanel.entity_overrides === "object") {
    const cleanPanelOv = {};
    for (const [eId, ov] of Object.entries(rawPanel.entity_overrides)) {
      if (!eId || !ov || typeof ov !== "object") continue;
      const entry = {};
      if (typeof ov.visible === "boolean") {
        entry.visible = ov.visible;
      }
      if (Number.isFinite(Number(ov.order))) {
        entry.order = Math.max(0, Math.round(Number(ov.order)));
      }
      if (Object.keys(entry).length > 0) {
        cleanPanelOv[eId] = entry;
      }
    }
    if (Object.keys(cleanPanelOv).length > 0) {
      cleanPanel.entity_overrides = cleanPanelOv;
    }
  }
  return cleanPanel;
}

/**
 * Produces a concise display label for Control Panel buttons by stripping redundant
 * leading room-name prefixes (e.g. `"Living Room Ceiling Light"` -> `"Ceiling Light"`),
 * falling back to the full entity name when stripping would leave it blank.
 */
export function deriveControlPanelShortName(entityName, roomName = "") {
  const full = String(entityName || "").trim();
  if (!full) return "Control";
  const rName = String(roomName || "").trim();
  if (!rName) return full;
  const escapedRoom = rName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const prefixRe = new RegExp(`^${escapedRoom}(?:'s\\s+|[\\s\\-–—:·|/_]+)`, "i");
  const stripped = full.replace(prefixRe, "").trim();
  return stripped.length > 0 ? stripped : full;
}

/**
 * Collects all non-staircase, non-upper-volume rooms visible in the card so the
 * Control Panel knows whether to render Single-Room controls (`rooms.length <= 1`)
 * or a Multi-Room selector dropdown (`rooms.length > 1`).
 */
export function collectControllableRoomsForPanel(model) {
  const rooms = [];
  const byFloor = [];
  if (!model) {
    return { rooms, byFloor, isSingleRoom: true };
  }
  const sourceFloors = model.visibleFloors || model.floors || [];
  const mapSource = model.visibleRoomsByFloor || model.roomsByFloor || new Map();
  for (const fl of sourceFloors) {
    const flList = (mapSource.get(fl.floor_id) || []).filter(
      (r) => r && !r.isUpperVolume && r.room_type !== "stairs"
    );
    if (flList.length === 0) continue;
    const mapped = flList
      .map((r) => ({
        id: r.id,
        name: r.name || r.id,
        floorId: fl.floor_id,
        floorName: fl.name || fl.floor_id,
        room: r,
      }))
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
    rooms.push(...mapped);
    byFloor.push({
      floorId: fl.floor_id,
      floorName: fl.name || fl.floor_id,
      rooms: mapped,
    });
  }
  return {
    rooms,
    byFloor,
    isSingleRoom: rooms.length <= 1,
  };
}

/**
 * Resolves panel-specific entity visibility and ordering for `roomModel` without
 * mutating or affecting the room's 2.5D floorplan pins (`config.entity_overrides`).
 * By default, each entity inherits its room visibility (`ent.visible`).
 */
export function resolveControlPanelEntitiesForRoom(roomModel, panelConfig = null) {
  const sourceList = Array.isArray(roomModel?.allEntities) ? roomModel.allEntities : [];
  const roomName = roomModel?.name || "";
  const panelOverrides =
    panelConfig && typeof panelConfig.entity_overrides === "object" && panelConfig.entity_overrides
      ? panelConfig.entity_overrides
      : {};

  const decorated = sourceList.map((ent, roomIdx) => {
    const pOv = panelOverrides[ent.entity_id];
    const panelVisible =
      pOv && typeof pOv.visible === "boolean" ? pOv.visible : Boolean(ent.visible);
    const hasPanelOrder = pOv && Number.isFinite(Number(pOv.order));
    const panelOrder = hasPanelOrder ? Number(pOv.order) : Infinity;
    return {
      ...ent,
      roomIdx,
      panelVisible,
      panelOrder,
      shortName: deriveControlPanelShortName(ent.name, roomName),
    };
  });

  const visibleEntities = decorated
    .filter((item) => item.panelVisible)
    .sort((a, b) => {
      if (a.panelOrder !== b.panelOrder) return a.panelOrder - b.panelOrder;
      return a.roomIdx - b.roomIdx;
    });

  const hiddenEntities = decorated
    .filter((item) => !item.panelVisible)
    .sort((a, b) => a.roomIdx - b.roomIdx);

  return {
    visibleEntities,
    hiddenEntities,
    allEntities: [...visibleEntities, ...hiddenEntities],
  };
}

/**
 * Strips all ephemeral UI state and rounds numeric coordinates cleanly so saved
 * card configs remain 100% portable and deterministic.
 */
export function sanitizeConfigForSave(rawConfig = {}) {
  const clean = {};
  for (const key of ALLOWED_CONFIG_KEYS) {
    if (
      key === "rooms" ||
      key === "entity_overrides" ||
      key === "shared_doorways" ||
      key === "control_panel"
    ) {
      continue;
    }
    clean[key] = rawConfig[key] !== undefined ? deepClone(rawConfig[key]) : DEFAULT_CONFIG[key];
  }
  clean.type = `custom:${CARD_TAG}`;
  clean.card_id = rawConfig.card_id || null;
  clean.admin_lock =
    rawConfig.admin_lock !== undefined ? Boolean(rawConfig.admin_lock) : DEFAULT_CONFIG.admin_lock;
  clean.haptics =
    rawConfig.haptics !== undefined ? Boolean(rawConfig.haptics) : DEFAULT_CONFIG.haptics;
  clean.grid_snap = Number(clean.grid_snap) || DEFAULT_CONFIG.grid_snap;
  clean.card_height = Math.min(900, Math.max(260, Number(clean.card_height) || DEFAULT_CONFIG.card_height));
  clean.wall_height = cleanNumber(Math.min(2.8, Math.max(0.6, Number(clean.wall_height) || DEFAULT_CONFIG.wall_height)), 2);
  clean.front_wall_opacity = cleanNumber(
    Math.min(0.64, Math.max(0.08, Number(clean.front_wall_opacity ?? DEFAULT_CONFIG.front_wall_opacity))),
    2
  );
  clean.lock_zoom =
    rawConfig.lock_zoom !== undefined ? Boolean(rawConfig.lock_zoom) : DEFAULT_CONFIG.lock_zoom;
  const rawLockedZoom = Number(
    rawConfig.locked_zoom !== undefined ? rawConfig.locked_zoom : DEFAULT_CONFIG.locked_zoom
  );
  clean.locked_zoom = Number.isFinite(rawLockedZoom)
    ? cleanNumber(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, rawLockedZoom)), 4)
    : DEFAULT_CONFIG.locked_zoom;
  if (
    clean.lock_zoom &&
    rawConfig.locked_center &&
    typeof rawConfig.locked_center === "object" &&
    Number.isFinite(Number(rawConfig.locked_center.sx)) &&
    Number.isFinite(Number(rawConfig.locked_center.sy))
  ) {
    clean.locked_center = {
      sx: cleanNumber(Number(rawConfig.locked_center.sx), 4),
      sy: cleanNumber(Number(rawConfig.locked_center.sy), 4),
    };
  } else {
    clean.locked_center = null;
  }
  clean.show_grid =
    rawConfig.show_grid !== undefined ? Boolean(rawConfig.show_grid) : DEFAULT_CONFIG.show_grid;
  clean.show_compass =
    rawConfig.show_compass !== undefined ? Boolean(rawConfig.show_compass) : DEFAULT_CONFIG.show_compass;
  clean.gear_visibility = ["admin", "hidden", "everyone"].includes(rawConfig.gear_visibility)
    ? rawConfig.gear_visibility
    : DEFAULT_CONFIG.gear_visibility;
  clean.enable_build_button =
    rawConfig.enable_build_button !== undefined
      ? Boolean(rawConfig.enable_build_button)
      : DEFAULT_CONFIG.enable_build_button;
  clean.confirm_sensitive_actions =
    rawConfig.confirm_sensitive_actions !== undefined
      ? Boolean(rawConfig.confirm_sensitive_actions)
      : DEFAULT_CONFIG.confirm_sensitive_actions;
  clean.allow_more_info =
    rawConfig.allow_more_info !== undefined
      ? Boolean(rawConfig.allow_more_info)
      : DEFAULT_CONFIG.allow_more_info;
  clean.entity_tap_action = VALID_ENTITY_ACTIONS.includes(rawConfig.entity_tap_action)
    ? rawConfig.entity_tap_action
    : DEFAULT_CONFIG.entity_tap_action;
  clean.entity_hold_action = VALID_ENTITY_ACTIONS.includes(rawConfig.entity_hold_action)
    ? rawConfig.entity_hold_action
    : DEFAULT_CONFIG.entity_hold_action;
  const rawKioskReset = Number(
    rawConfig.kiosk_reset_seconds !== undefined
      ? rawConfig.kiosk_reset_seconds
      : DEFAULT_CONFIG.kiosk_reset_seconds
  );
  clean.kiosk_reset_seconds = [0, 30, 60, 120, 300].includes(rawKioskReset)
    ? rawKioskReset
    : DEFAULT_CONFIG.kiosk_reset_seconds;
  clean.control_panel = sanitizeControlPanelConfig(rawConfig.control_panel);

  const cleanRooms = {};
  if (rawConfig.rooms && typeof rawConfig.rooms === "object") {
    for (const [rId, r] of Object.entries(rawConfig.rooms)) {
      if (!r || typeof r !== "object" || String(rId).startsWith("__upper__:")) continue;
      const isStairs = r.room_type === "stairs" || String(rId).startsWith("stairs_");
      const roomEntry = {
        x: cleanNumber(r.x),
        y: cleanNumber(r.y),
        width: cleanNumber(Math.max(MIN_ROOM_SIZE, Number(r.width) || (isStairs ? 1.5 : 4))),
        depth: cleanNumber(Math.max(MIN_ROOM_SIZE, Number(r.depth) || (isStairs ? 3 : 3.5))),
        floor_id: r.floor_id || null,
      };
      if (r.wall_height !== undefined) roomEntry.wall_height = cleanNumber(r.wall_height, 2);
      if (r.show_label !== undefined) roomEntry.show_label = Boolean(r.show_label);
      if (!isStairs && r.show_temp_pill !== undefined) {
        roomEntry.show_temp_pill = Boolean(r.show_temp_pill);
      }
      if (!isStairs && r.show_humidity_pill !== undefined) {
        roomEntry.show_humidity_pill = Boolean(r.show_humidity_pill);
      }
      if (!isStairs && r.shape && r.shape !== "rect" && ROOM_SHAPES.includes(r.shape)) {
        roomEntry.shape = String(r.shape);
        if (Number(r.cut_w) > 0) roomEntry.cut_w = cleanNumber(r.cut_w);
        if (Number(r.cut_d) > 0) roomEntry.cut_d = cleanNumber(r.cut_d);
        if (Number(r.cut_a) > 0) roomEntry.cut_a = cleanNumber(r.cut_a);
        if (Number(r.cut_b) > 0) roomEntry.cut_b = cleanNumber(r.cut_b);
      }
      if (
        !isStairs &&
        r.ceiling_layout &&
        r.ceiling_layout !== "auto" &&
        PLANAR_LAYOUT_MODES.some((m) => m.value === r.ceiling_layout)
      ) {
        roomEntry.ceiling_layout = String(r.ceiling_layout);
      }
      if (!isStairs && r.surface_layouts && typeof r.surface_layouts === "object") {
        const cleanSurfLayouts = {};
        for (const sk of ENTITY_SURFACES) {
          const val = r.surface_layouts[sk];
          if (!val) continue;
          const defVal = isWallSurface(sk) ? "spread" : "auto";
          const validModes = getLayoutModesForSurface(sk);
          if (val !== defVal && validModes.some((m) => m.value === val)) {
            cleanSurfLayouts[sk] = String(val);
          }
        }
        if (Object.keys(cleanSurfLayouts).length > 0) {
          roomEntry.surface_layouts = cleanSurfLayouts;
        }
      }
      if (r.custom_label) roomEntry.custom_label = String(r.custom_label);
      if (r.virtual || String(rId).startsWith("stairs_") || String(rId).startsWith("room_")) {
        roomEntry.virtual = true;
      }

      if (isStairs) {
        roomEntry.room_type = "stairs";
        roomEntry.stair_direction = ["n", "s", "e", "w"].includes(r.stair_direction)
          ? r.stair_direction
          : "n";
        roomEntry.stair_slope = r.stair_slope === "down" ? "down" : "up";
        if (r.stair_open_railing) roomEntry.stair_open_railing = true;
        if (r.connects_to_floor) roomEntry.connects_to_floor = String(r.connects_to_floor);
      } else if (r.spans_two_floors) {
        roomEntry.spans_two_floors = true;
        if (r.upper_floor_id) roomEntry.upper_floor_id = String(r.upper_floor_id);
      }

      if (Array.isArray(r.doorways) && r.doorways.length > 0) {
        roomEntry.doorways = r.doorways.map((d, idx) => {
          const cd = {
            id: String(d.id || `door_${idx}`),
            side: ["n", "s", "e", "w"].includes(d.side) ? d.side : "s",
            offset: cleanNumber(Math.min(0.95, Math.max(0.05, Number(d.offset ?? 0.5))), 3),
            width: cleanNumber(Math.min(1.6, Math.max(0.45, Number(d.width ?? 0.9))), 2),
            opens_into: d.opens_into === "exterior" ? "exterior" : "interior",
            swing: ["left", "right", "sliding"].includes(d.swing) ? d.swing : "left",
            default_state: d.default_state === "closed" ? "closed" : "open",
          };
          if (
            d.edge_index !== undefined &&
            d.edge_index !== null &&
            d.edge_index !== "" &&
            Number.isInteger(Number(d.edge_index))
          ) {
            cd.edge_index = Number(d.edge_index);
          }
          if (d.door_entity) cd.door_entity = String(d.door_entity);
          if (d.lock_entity) cd.lock_entity = String(d.lock_entity);
          return cd;
        });
      }

      const sanitizedWins = sanitizeWindowArray(r.windows);
      if (sanitizedWins) roomEntry.windows = sanitizedWins;

      const sanitizedUpperWins = sanitizeWindowArray(r.upper_windows);
      if (sanitizedUpperWins) roomEntry.upper_windows = sanitizedUpperWins;

      const sanitizedHiddenWalls = sanitizeHiddenWallsArray(r.hidden_walls);
      if (sanitizedHiddenWalls) roomEntry.hidden_walls = sanitizedHiddenWalls;

      cleanRooms[rId] = roomEntry;
    }
  }
  clean.rooms = cleanRooms;

  const cleanOverrides = {};
  if (rawConfig.entity_overrides && typeof rawConfig.entity_overrides === "object") {
    for (const [eId, ov] of Object.entries(rawConfig.entity_overrides)) {
      if (!ov || typeof ov !== "object") continue;
      if (ov.excluded === true) {
        const ex = { excluded: true };
        if (ov.area_id) ex.area_id = String(ov.area_id);
        cleanOverrides[eId] = ex;
        continue;
      }
      const co = {};
      if (typeof ov.visible === "boolean") co.visible = ov.visible;
      if (ov.manual === true) co.manual = true;
      if (Number.isFinite(Number(ov.rx))) co.rx = cleanNumber(ov.rx, 4);
      if (Number.isFinite(Number(ov.ry))) co.ry = cleanNumber(ov.ry, 4);
      if (ENTITY_SURFACES.includes(ov.elevation)) co.elevation = ov.elevation;
      else if (ov.elevation === "wall") co.elevation = "wall_n";
      if (Number.isFinite(Number(ov.order))) {
        co.order = Math.max(0, Math.round(Number(ov.order)));
      }
      if (VALID_ENTITY_ACTIONS.includes(ov.tap_action)) co.tap_action = ov.tap_action;
      if (VALID_ENTITY_ACTIONS.includes(ov.hold_action)) co.hold_action = ov.hold_action;
      if (ov.area_id) co.area_id = String(ov.area_id);
      if (Object.keys(co).length > 0) cleanOverrides[eId] = co;
    }
  }
  clean.entity_overrides = cleanOverrides;

  const cleanShared = {};
  if (rawConfig.shared_doorways && typeof rawConfig.shared_doorways === "object") {
    for (const [pk, sd] of Object.entries(rawConfig.shared_doorways)) {
      if (!sd || typeof sd !== "object" || sd.active === false) continue;
      const isHidden = sd.hidden === true;
      const validHiddenSegs = Array.isArray(sd.hidden_segments)
        ? sd.hidden_segments
            .filter((hs) => hs && typeof hs === "object")
            .map((hs) => {
              const out = {};
              if (Number.isFinite(Number(hs.coord))) out.coord = cleanNumber(hs.coord, 3);
              if (Number.isFinite(Number(hs.start)) && Number.isFinite(Number(hs.end))) {
                out.start = cleanNumber(hs.start, 3);
                out.end = cleanNumber(hs.end, 3);
              }
              return out;
            })
            .filter((hs) => Object.keys(hs).length > 0)
        : [];

      const hasSingleDoorFields =
        sd.offset !== undefined ||
        sd.width !== undefined ||
        sd.swing !== undefined ||
        Boolean(sd.door_entity) ||
        Boolean(sd.lock_entity) ||
        Boolean(sd.opens_into);

      if (Array.isArray(sd.doors)) {
        const validDoors = sd.doors
          .filter((d) => d && typeof d === "object" && d.active !== false)
          .map((d, idx) => sanitizeSingleSharedDoor(d, `sd_${idx}`));
        let built = null;
        if (validDoors.length === 1 && validDoors[0].coord === undefined) {
          built = { ...validDoors[0] };
          delete built.id;
        } else if (validDoors.length > 0) {
          built = { doors: validDoors };
        } else if (isHidden || validHiddenSegs.length > 0) {
          built = {};
        }
        if (built) {
          if (isHidden) built.hidden = true;
          if (validHiddenSegs.length > 0) built.hidden_segments = validHiddenSegs;
          cleanShared[pk] = built;
        }
      } else if (hasSingleDoorFields) {
        const single = sanitizeSingleSharedDoor(sd);
        if (!sd.id) delete single.id;
        if (isHidden) single.hidden = true;
        if (validHiddenSegs.length > 0) single.hidden_segments = validHiddenSegs;
        cleanShared[pk] = single;
      } else if (isHidden || validHiddenSegs.length > 0) {
        const hiddenEntry = {};
        if (isHidden) hiddenEntry.hidden = true;
        if (validHiddenSegs.length > 0) hiddenEntry.hidden_segments = validHiddenSegs;
        cleanShared[pk] = hiddenEntry;
      }
    }
  }
  clean.shared_doorways = cleanShared;

  return clean;
}

function formatYamlScalar(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "0";
  const str = String(value);
  if (str.length === 0) return '""';
  const reserved = /^(true|false|null|yes|no|on|off|~)$/i;
  const numericLike = /^[-+]?(\d+|\d*\.\d+)([eE][-+]?\d+)?$/;
  const needsQuotes =
    reserved.test(str) ||
    numericLike.test(str) ||
    /^\s|\s$/.test(str) ||
    /[:#{}[\],&*?|<>=!%@`"'\\\n\r\t]/.test(str) ||
    str.startsWith("-");
  return needsQuotes ? JSON.stringify(str) : str;
}

function formatYamlKey(key) {
  const str = String(key);
  if (/^[A-Za-z0-9_.-]+$/.test(str) && !/^(true|false|null|yes|no|on|off|~)$/i.test(str)) {
    return str;
  }
  return JSON.stringify(str);
}

function renderYamlNode(value, indent = 0) {
  const pad = "  ".repeat(indent);
  if (value === null || value === undefined || typeof value !== "object") {
    return formatYamlScalar(value);
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const lines = [];
    for (const item of value) {
      if (item !== null && typeof item === "object" && !Array.isArray(item)) {
        const entries = Object.entries(item).filter(([, v]) => v !== undefined);
        if (entries.length === 0) {
          lines.push(`${pad}- {}`);
        } else {
          const [firstK, firstV] = entries[0];
          if (firstV !== null && typeof firstV === "object") {
            lines.push(`${pad}- ${formatYamlKey(firstK)}:`);
            lines.push(renderYamlNode(firstV, indent + 2));
          } else {
            lines.push(`${pad}- ${formatYamlKey(firstK)}: ${formatYamlScalar(firstV)}`);
          }
          for (let i = 1; i < entries.length; i += 1) {
            const [k, v] = entries[i];
            if (v !== null && typeof v === "object") {
              const emptyCol =
                (Array.isArray(v) && v.length === 0) ||
                (!Array.isArray(v) && Object.keys(v).length === 0);
              if (emptyCol) {
                lines.push(`${pad}  ${formatYamlKey(k)}: ${Array.isArray(v) ? "[]" : "{}"}`);
              } else {
                lines.push(`${pad}  ${formatYamlKey(k)}:`);
                lines.push(renderYamlNode(v, indent + 2));
              }
            } else {
              lines.push(`${pad}  ${formatYamlKey(k)}: ${formatYamlScalar(v)}`);
            }
          }
        }
      } else if (Array.isArray(item)) {
        lines.push(`${pad}-`);
        lines.push(renderYamlNode(item, indent + 1));
      } else {
        lines.push(`${pad}- ${formatYamlScalar(item)}`);
      }
    }
    return lines.join("\n");
  }

  const entries = Object.entries(value).filter(([, v]) => v !== undefined);
  if (entries.length === 0) return "{}";
  const lines = [];
  for (const [k, v] of entries) {
    if (v !== null && typeof v === "object") {
      const isEmptyArr = Array.isArray(v) && v.length === 0;
      const isEmptyObj = !Array.isArray(v) && Object.keys(v).length === 0;
      if (isEmptyArr) {
        lines.push(`${pad}${formatYamlKey(k)}: []`);
      } else if (isEmptyObj) {
        lines.push(`${pad}${formatYamlKey(k)}: {}`);
      } else {
        lines.push(`${pad}${formatYamlKey(k)}:`);
        lines.push(renderYamlNode(v, indent + 1));
      }
    } else {
      lines.push(`${pad}${formatYamlKey(k)}: ${formatYamlScalar(v)}`);
    }
  }
  return lines.join("\n");
}

/**
 * Serializes a sanitized `room-snap` configuration object into clean Home Assistant
 * Lovelace YAML (zero external runtime libraries).
 */
export function serializeConfigToYaml(rawConfig = {}) {
  const clean = sanitizeConfigForSave(rawConfig);
  if (clean.card_id === null) {
    delete clean.card_id;
  }
  if (clean.locked_center === null) {
    delete clean.locked_center;
  }
  return `${renderYamlNode(clean, 0)}\n`;
}

/**
 * Serializes `rawConfig` into `"yaml"` or `"json"` for Download Config / Copy to Clipboard.
 */
export function serializeConfigForExport(rawConfig = {}, format = "yaml") {
  if (format === "json") {
    const clean = sanitizeConfigForSave(rawConfig);
    return `${JSON.stringify(clean, null, 2)}\n`;
  }
  return serializeConfigToYaml(rawConfig);
}

/**
 * Re-keys `oldRoomId` -> `newRoomId` inside `workingConfig` (updating `rooms`,
 * `shared_doorways` pairKeys/`opens_into`, and `entity_overrides` `area_id`) so a
 * generic custom room (`room_*`) can link or unlink a Home Assistant Area cleanly.
 */
export function rekeyRoomIdInConfig(workingConfig, oldRoomId, newRoomId, isNewVirtual = false) {
  if (!workingConfig?.rooms?.[oldRoomId] || !newRoomId || oldRoomId === newRoomId) {
    return null;
  }
  if (workingConfig.rooms[newRoomId]) {
    return null;
  }

  const movedRoom = deepClone(workingConfig.rooms[oldRoomId]);
  if (isNewVirtual) {
    movedRoom.virtual = true;
  } else {
    delete movedRoom.virtual;
    delete movedRoom.custom_label;
  }
  delete workingConfig.rooms[oldRoomId];
  workingConfig.rooms[newRoomId] = movedRoom;

  if (workingConfig.shared_doorways && typeof workingConfig.shared_doorways === "object") {
    const nextShared = {};
    for (const [pk, val] of Object.entries(workingConfig.shared_doorways)) {
      const parts = pk.split("|");
      if (parts.length === 3 && (parts[0] === oldRoomId || parts[1] === oldRoomId)) {
        const a = parts[0] === oldRoomId ? newRoomId : parts[0];
        const b = parts[1] === oldRoomId ? newRoomId : parts[1];
        const nextPk = makeSharedDoorwayKey(a, b, parts[2]);
        const cloned = deepClone(val);
        if (Array.isArray(cloned.doors)) {
          for (const d of cloned.doors) {
            if (d.opens_into === oldRoomId) d.opens_into = newRoomId;
          }
        } else if (cloned.opens_into === oldRoomId) {
          cloned.opens_into = newRoomId;
        }
        nextShared[nextPk] = cloned;
      } else {
        nextShared[pk] = val;
      }
    }
    workingConfig.shared_doorways = nextShared;
  }

  if (workingConfig.entity_overrides && typeof workingConfig.entity_overrides === "object") {
    for (const ov of Object.values(workingConfig.entity_overrides)) {
      if (ov && ov.area_id === oldRoomId) {
        ov.area_id = newRoomId;
      }
    }
  }

  if (
    workingConfig.control_panel &&
    typeof workingConfig.control_panel === "object" &&
    workingConfig.control_panel.default_room === oldRoomId
  ) {
    workingConfig.control_panel.default_room = newRoomId;
  }

  return newRoomId;
}

/**
 * Promotes a 1st-floor window (`rooms[roomId].windows`) onto the room's 2nd-floor
 * `upper_windows[]` array and enables `spans_two_floors = true` while preserving
 * any bound 1st-floor `window_entity` and `shade_entity`.
 */
export function promoteWindowToUpperWall(workingConfig, roomId, windowId, floors = []) {
  const roomCfg = workingConfig?.rooms?.[roomId];
  if (!roomCfg || !Array.isArray(roomCfg.windows)) return null;
  const idx = roomCfg.windows.findIndex((w) => String(w.id) === String(windowId));
  if (idx < 0) return null;

  const [moved] = roomCfg.windows.splice(idx, 1);
  roomCfg.spans_two_floors = true;

  let targetFloorId = roomCfg.upper_floor_id || null;
  if (!targetFloorId) {
    const curIdx = floors.findIndex((f) => f.floor_id === (roomCfg.floor_id || "__ground__"));
    if (curIdx >= 0 && curIdx + 1 < floors.length) {
      targetFloorId = floors[curIdx + 1].floor_id;
    } else {
      targetFloorId = "__upper__";
    }
    roomCfg.upper_floor_id = targetFloorId;
  }

  if (!Array.isArray(roomCfg.upper_windows)) roomCfg.upper_windows = [];
  roomCfg.upper_windows.push(moved);
  return {
    targetFloorId,
    upperWindowKey: `uwin:${roomId}:${moved.id}`,
  };
}

/**
 * Creates or updates a vertically aligned stair landing block on `targetFloorId`
 * matching the `(x, y, width, depth)` of `stairRoomId` with opposite UP/DN callout.
 */
export function mirrorStairLandingOnFloor(workingConfig, stairRoomId, targetFloorId) {
  const src = workingConfig?.rooms?.[stairRoomId];
  if (!src || !targetFloorId || targetFloorId === src.floor_id) return null;

  src.connects_to_floor = targetFloorId;
  const mirrorId = `stairs_mirror_${String(stairRoomId).replace(/^stairs_/, "")}_${targetFloorId}`;
  workingConfig.rooms[mirrorId] = {
    x: cleanNumber(src.x),
    y: cleanNumber(src.y),
    width: cleanNumber(src.width || 1.5),
    depth: cleanNumber(src.depth || 3),
    floor_id: targetFloorId,
    wall_height: cleanNumber(src.wall_height || DEFAULT_CONFIG.wall_height, 2),
    show_label: src.show_label !== false,
    virtual: true,
    room_type: "stairs",
    custom_label: src.custom_label || "Stairs",
    stair_direction: src.stair_direction || "n",
    stair_slope: src.stair_slope === "down" ? "up" : "down",
    stair_open_railing: Boolean(src.stair_open_railing),
    connects_to_floor: src.floor_id || "__ground__",
    doorways: [],
  };
  return mirrorId;
}

/**
 * Computes unzoomed SVG bounds `(minSX, minSY, maxSX, maxSY)` across rendered stories
 * (including wall heights and outward `"exterior"` door swings) and returns optimal
 * `{ zoom, panX, panY }` for any viewport aspect ratio.
 */
export function computeFitToScreenTransform(
  scenePoints,
  viewportWidth,
  viewportHeight,
  insets = { top: 58, right: 26, bottom: 64, left: 26 }
) {
  const vw = Math.max(120, Number(viewportWidth) || 640);
  const vh = Math.max(120, Number(viewportHeight) || 480);

  if (!Array.isArray(scenePoints) || scenePoints.length === 0) {
    return { zoom: 1, panX: vw * 0.5, panY: vh * 0.5 };
  }

  let minSX = Infinity;
  let maxSX = -Infinity;
  let minSY = Infinity;
  let maxSY = -Infinity;

  for (const pt of scenePoints) {
    if (pt.sx < minSX) minSX = pt.sx;
    if (pt.sx > maxSX) maxSX = pt.sx;
    if (pt.sy < minSY) minSY = pt.sy;
    if (pt.sy > maxSY) maxSY = pt.sy;
  }

  const contentW = Math.max(60, maxSX - minSX);
  const contentH = Math.max(60, maxSY - minSY);

  const padScale = vw < 480 ? 0.68 : 1;
  const top = (insets.top ?? 56) * padScale;
  const bottom = (insets.bottom ?? 60) * padScale;
  const left = (insets.left ?? 24) * padScale;
  const right = (insets.right ?? 24) * padScale;

  const availW = Math.max(80, vw - left - right);
  const availH = Math.max(80, vh - top - bottom);

  const rawZoom = Math.min(availW / contentW, availH / contentH) * 0.92;
  const zoom = cleanNumber(Math.min(2.1, Math.max(MIN_ZOOM, rawZoom)), 4);

  const centerSX = (minSX + maxSX) * 0.5;
  const centerSY = (minSY + maxSY) * 0.5;
  const targetCenterX = left + availW * 0.5;
  const targetCenterY = top + availH * 0.5;

  return {
    zoom,
    panX: cleanNumber(targetCenterX - centerSX * zoom, 2),
    panY: cleanNumber(targetCenterY - centerSY * zoom, 2),
  };
}

/**
 * Computes `{ zoom, panX, panY }` for a card whose initial zoom is locked (`lock_zoom: true`),
 * restoring the exact isometric stage focal center `lockedCenter` (or falling back to the
 * rendered scene bounding-box center when `lockedCenter` is omitted).
 */
export function computeLockedCameraTransform(
  scenePoints,
  viewportWidth,
  viewportHeight,
  lockedZoom = 1,
  lockedCenter = null
) {
  const vw = Math.max(120, Number(viewportWidth) || 640);
  const vh = Math.max(120, Number(viewportHeight) || 480);
  const zoom = cleanNumber(
    Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(lockedZoom) || 1)),
    4
  );

  let centerSX = 0;
  let centerSY = 0;
  if (
    lockedCenter &&
    typeof lockedCenter === "object" &&
    Number.isFinite(Number(lockedCenter.sx)) &&
    Number.isFinite(Number(lockedCenter.sy))
  ) {
    centerSX = Number(lockedCenter.sx);
    centerSY = Number(lockedCenter.sy);
  } else if (Array.isArray(scenePoints) && scenePoints.length > 0) {
    let minSX = Infinity;
    let maxSX = -Infinity;
    let minSY = Infinity;
    let maxSY = -Infinity;
    for (const pt of scenePoints) {
      if (pt.sx < minSX) minSX = pt.sx;
      if (pt.sx > maxSX) maxSX = pt.sx;
      if (pt.sy < minSY) minSY = pt.sy;
      if (pt.sy > maxSY) maxSY = pt.sy;
    }
    centerSX = (minSX + maxSX) * 0.5;
    centerSY = (minSY + maxSY) * 0.5;
  }

  return {
    zoom,
    panX: cleanNumber(vw * 0.5 - centerSX * zoom, 2),
    panY: cleanNumber(vh * 0.5 - centerSY * zoom, 2),
  };
}

/**
 * Finds subtle edge-alignment guides when dragging/resizing `activeRoom` near neighbors.
 */
export function computeAlignmentGuides(activeRoom, otherRooms) {
  const guides = [];
  const ax0 = activeRoom.x;
  const ax1 = cleanNumber(activeRoom.x + activeRoom.width);
  const ay0 = activeRoom.y;
  const ay1 = cleanNumber(activeRoom.y + activeRoom.depth);

  for (const other of otherRooms) {
    if (!other || other.id === activeRoom.id) continue;
    const ox0 = other.x;
    const ox1 = cleanNumber(other.x + other.width);
    const oy0 = other.y;
    const oy1 = cleanNumber(other.y + other.depth);

    for (const ax of [ax0, ax1]) {
      for (const ox of [ox0, ox1]) {
        if (Math.abs(ax - ox) < 1e-4) {
          guides.push({
            axis: "y",
            coord: ax,
            start: Math.min(ay0, oy0) - 0.6,
            end: Math.max(ay1, oy1) + 0.6,
          });
        }
      }
    }
    for (const ay of [ay0, ay1]) {
      for (const oy of [oy0, oy1]) {
        if (Math.abs(ay - oy) < 1e-4) {
          guides.push({
            axis: "x",
            coord: ay,
            start: Math.min(ax0, ox0) - 0.6,
            end: Math.max(ax1, ox1) + 0.6,
          });
        }
      }
    }
  }
  return guides;
}

/* -------------------------------------------------------------------------- */
/* Persistence, Cast-Safe Asset Resolver & Shared Visual Editor               */
/* -------------------------------------------------------------------------- */

export function generateUniqueCardId() {
  return `${CARD_PREFIX}_${Math.random().toString(36).slice(2, 9)}`;
}

export function normalizeOwnedStorageId(cardId) {
  const cleaned = String(cardId || "default")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned || "default";
}

export function getStorageKey(cardId) {
  return `${STORAGE_PREFIX}_${cardId || "default"}`;
}

export function getOwnedSystemDataKey(cardId) {
  return `${SYSTEM_DATA_KEY_PREFIX}${normalizeOwnedStorageId(cardId)}`;
}

const CARD_OWNED_STATE_CACHE = new Map();
const PENDING_EDIT_DIALOG_CONFIGS = new Map();

export function normalizeOwnedPayload(rawPayload) {
  if (!rawPayload || typeof rawPayload !== "object") return null;
  if (rawPayload.cleared === true) {
    return {
      version: 1,
      cleared: true,
      updated_at: Number(rawPayload.updated_at) || 0,
      base_config: null,
      config: null,
    };
  }
  if (rawPayload.config && typeof rawPayload.config === "object") {
    return {
      version: 1,
      cleared: false,
      updated_at: Number(rawPayload.updated_at) || 0,
      base_config:
        rawPayload.base_config && typeof rawPayload.base_config === "object"
          ? sanitizeConfigForSave(rawPayload.base_config)
          : null,
      config: sanitizeConfigForSave(rawPayload.config),
    };
  }
  if (
    rawPayload.type === `custom:${CARD_TAG}` ||
    rawPayload.rooms !== undefined ||
    rawPayload.title !== undefined ||
    rawPayload.card_height !== undefined
  ) {
    return {
      version: 1,
      cleared: false,
      updated_at: 0,
      base_config: null,
      config: sanitizeConfigForSave(rawPayload),
    };
  }
  return null;
}

export function buildOwnedStatePayload(liveConfig, incomingBaseConfig = null, cardId = "default") {
  const resolvedId = cardId || liveConfig?.card_id || incomingBaseConfig?.card_id || "default";
  const baseClean = sanitizeConfigForSave({
    ...deepClone(DEFAULT_CONFIG),
    ...deepClone(incomingBaseConfig || {}),
    type: `custom:${CARD_TAG}`,
    card_id: resolvedId,
  });
  const liveClean = sanitizeConfigForSave({
    ...deepClone(DEFAULT_CONFIG),
    ...deepClone(liveConfig || {}),
    type: `custom:${CARD_TAG}`,
    card_id: resolvedId,
  });
  return {
    version: 1,
    cleared: false,
    updated_at: Date.now(),
    base_config: baseClean,
    config: liveClean,
  };
}

export function pickFresherOwnedPayload(a, b) {
  const normA = normalizeOwnedPayload(a);
  const normB = normalizeOwnedPayload(b);
  if (normA && normB) {
    return (Number(normB.updated_at) || 0) > (Number(normA.updated_at) || 0) ? normB : normA;
  }
  return normA || normB || null;
}

/**
 * 3-way merge of `incomingRawConfig` (from Home Assistant's dashboard/editor) with
 * card-owned live state (`frontend/*_system_data` or `localStorage` fallback).
 * Any field whose incoming dashboard value changed relative to `ownedPayload.base_config`
 * wins over older live-drawer state, while untouched live-built rooms/settings stay intact.
 */
export function mergeCardConfigWithOwnedState(
  incomingRawConfig,
  ownedPayload,
  fallbackCardId = "default"
) {
  const resolvedCardId = incomingRawConfig?.card_id || fallbackCardId || "default";
  const cleanIncoming = sanitizeConfigForSave({
    ...deepClone(DEFAULT_CONFIG),
    ...deepClone(incomingRawConfig || {}),
    type: `custom:${CARD_TAG}`,
    card_id: resolvedCardId,
  });

  const norm = normalizeOwnedPayload(ownedPayload);
  if (!norm || norm.cleared || !norm.config) {
    return cleanIncoming;
  }

  const merged = deepClone(norm.config);
  if (norm.base_config) {
    for (const key of ALLOWED_CONFIG_KEYS) {
      if (key === "type" || key === "card_id") continue;
      if (JSON.stringify(cleanIncoming[key]) !== JSON.stringify(norm.base_config[key])) {
        merged[key] = deepClone(cleanIncoming[key]);
      }
    }
  }
  merged.type = `custom:${CARD_TAG}`;
  merged.card_id = resolvedCardId;
  return sanitizeConfigForSave(merged);
}

function recordPendingEditDialogConfig(cardId, config) {
  const normId = normalizeOwnedStorageId(cardId);
  const prev = PENDING_EDIT_DIALOG_CONFIGS.get(normId);
  if (prev?.timer) {
    clearTimeout(prev.timer);
  }
  const timer = setTimeout(() => {
    PENDING_EDIT_DIALOG_CONFIGS.delete(normId);
  }, 5000);
  if (typeof timer?.unref === "function") {
    timer.unref();
  }
  PENDING_EDIT_DIALOG_CONFIGS.set(normId, {
    config: sanitizeConfigForSave(config),
    timer,
  });
}

function consumePendingEditDialogConfig(cardId) {
  const normId = normalizeOwnedStorageId(cardId);
  const entry = PENDING_EDIT_DIALOG_CONFIGS.get(normId);
  if (!entry) return null;
  if (entry.timer) {
    clearTimeout(entry.timer);
  }
  PENDING_EDIT_DIALOG_CONFIGS.delete(normId);
  return entry.config;
}

function readLocalConfigOverride(cardId) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const raw = window.localStorage.getItem(getStorageKey(cardId));
    if (!raw) return null;
    return normalizeOwnedPayload(JSON.parse(raw));
  } catch (_) {
    return null;
  }
}

function writeLocalConfigOverride(cardId, payloadOrConfig) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    const norm =
      normalizeOwnedPayload(payloadOrConfig) ||
      buildOwnedStatePayload(payloadOrConfig, null, cardId);
    window.localStorage.setItem(getStorageKey(cardId), JSON.stringify(norm));
  } catch (_) {
    // Ignore storage quota or private-browsing restrictions
  }
}

function getAdminLockStorageKey(cardId) {
  return `${STORAGE_PREFIX}_lock_${normalizeOwnedStorageId(cardId)}`;
}

function readLocalAdminLockOverride(cardId) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const raw = window.localStorage.getItem(getAdminLockStorageKey(cardId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || typeof parsed.admin_lock !== "boolean") {
      return null;
    }
    return {
      updated_at: Number(parsed.updated_at) || 0,
      admin_lock: Boolean(parsed.admin_lock),
    };
  } catch (_) {
    return null;
  }
}

function writeLocalAdminLockOverride(cardId, adminLock, updatedAt = Date.now()) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(
      getAdminLockStorageKey(cardId),
      JSON.stringify({
        updated_at: Number(updatedAt) || Date.now(),
        admin_lock: Boolean(adminLock),
      })
    );
  } catch (_) {
    // Ignore storage quota or private-browsing restrictions
  }
}

function clearLocalAdminLockOverride(cardId) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.removeItem(getAdminLockStorageKey(cardId));
  } catch (_) {
    // Ignore storage errors
  }
}

function clearLocalConfigOverride(cardId) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.removeItem(getStorageKey(cardId));
  } catch (_) {
    // Ignore storage errors
  }
}

/**
 * Home Assistant Companion App Haptics (`window` `CustomEvent("haptic")`, zero audio).
 * Official HA `HapticType` values: "light", "medium", "heavy", "selection",
 * "success", "warning", "failure".
 */
const VALID_HAPTIC_TYPES = Object.freeze(
  new Set(["light", "medium", "heavy", "selection", "success", "warning", "failure"])
);
const HAPTIC_SELECTION_THROTTLE_MS = 50;
const HAPTIC_PENDING_DEFAULT_TTL_MS = 8000;

function isHapticTargetDisabled(el) {
  if (!el || typeof el !== "object") return true;
  if (el.disabled === true) return true;
  if (typeof el.matches === "function" && el.matches(":disabled")) return true;
  if (typeof el.getAttribute === "function" && el.getAttribute("aria-disabled") === "true") {
    return true;
  }
  if (typeof el.closest === "function" && el.closest("[disabled], [aria-disabled='true']")) {
    return true;
  }
  return false;
}

function dispatchCompanionHaptic(type = "light") {
  if (typeof window === "undefined" || !VALID_HAPTIC_TYPES.has(type)) return;
  window.dispatchEvent(new CustomEvent("haptic", { detail: type }));
}

const CARD_OWNED_FETCHED_SET = new Set();
const USER_OWNED_STATE_CACHE = new Map();

function getUserOwnedCacheKey(normId, hass) {
  const uid = String(hass?.user?.id || "anon");
  return `${normId}:${uid}`;
}

function resolveSharedAccessPolicy(rawIncoming, systemOwnedPayload, cardId) {
  const lookupId = cardId || "default";
  const baseMerged = mergeCardConfigWithOwnedState(
    rawIncoming || {},
    systemOwnedPayload || null,
    lookupId
  );
  const localLockEnv = readLocalAdminLockOverride(lookupId);
  const sysUpdatedAt = Number(systemOwnedPayload?.updated_at) || 0;
  const adminLock =
    localLockEnv !== null &&
    (!systemOwnedPayload || (Number(localLockEnv.updated_at) || 0) >= sysUpdatedAt)
      ? Boolean(localLockEnv.admin_lock)
      : Boolean(baseMerged.admin_lock !== false);
  const gearVisibility = baseMerged.gear_visibility || DEFAULT_CONFIG.gear_visibility;
  return {
    adminLock,
    gearVisibility,
    baseMerged,
  };
}

async function fetchUserOwnedCardStateFromHass(hass, cardId) {
  if (!hass || typeof hass.callWS !== "function") return null;
  const normId = normalizeOwnedStorageId(cardId);
  const key = getOwnedSystemDataKey(normId);
  const userCacheKey = getUserOwnedCacheKey(normId, hass);
  try {
    const userRes = await hass.callWS({ type: "frontend/get_user_data", key });
    if (userRes && Object.prototype.hasOwnProperty.call(userRes, "value")) {
      const userNorm = normalizeOwnedPayload(userRes.value);
      if (userNorm && !userNorm.cleared) {
        USER_OWNED_STATE_CACHE.set(userCacheKey, userNorm);
        return userNorm;
      }
      USER_OWNED_STATE_CACHE.delete(userCacheKey);
    }
  } catch (_) {
    // Ignore unsupported user_data WS environments
  }
  return null;
}

async function fetchOwnedCardStateFromHass(
  hass,
  cardId,
  allowUserFallback = false,
  rawIncomingConfig = null
) {
  if (!hass || typeof hass.callWS !== "function") return null;
  const normId = normalizeOwnedStorageId(cardId);
  const key = getOwnedSystemDataKey(normId);

  let sysParsed = CARD_OWNED_STATE_CACHE.get(normId) || null;
  try {
    const res = await hass.callWS({ type: "frontend/get_system_data", key });
    CARD_OWNED_FETCHED_SET.add(normId);
    if (res && Object.prototype.hasOwnProperty.call(res, "value")) {
      sysParsed = normalizeOwnedPayload(res.value);
      if (sysParsed) {
        CARD_OWNED_STATE_CACHE.set(normId, sysParsed);
      } else {
        CARD_OWNED_STATE_CACHE.delete(normId);
      }
    }
  } catch (_) {
    CARD_OWNED_FETCHED_SET.add(normId);
    // Unsupported or offline WS environment — rely on local/incoming config
  }

  const isNonAdmin = Boolean(hass.user && !isHassAdminUser(hass));
  const policy = resolveSharedAccessPolicy(rawIncomingConfig || {}, sysParsed, cardId);
  const effectiveAllowUser =
    Boolean(allowUserFallback) ||
    (isNonAdmin && !policy.adminLock && policy.gearVisibility === "everyone");

  if (isNonAdmin && effectiveAllowUser) {
    await fetchUserOwnedCardStateFromHass(hass, cardId);
  } else if (isNonAdmin) {
    USER_OWNED_STATE_CACHE.delete(getUserOwnedCacheKey(normId, hass));
  }

  return sysParsed;
}

async function saveOwnedCardStateToHass(hass, cardId, payload, useUserScope = false) {
  if (!hass || typeof hass.callWS !== "function") return false;
  const normId = normalizeOwnedStorageId(cardId);
  const key = getOwnedSystemDataKey(normId);
  const norm = normalizeOwnedPayload(payload);
  if (!norm) return false;

  if (useUserScope) {
    USER_OWNED_STATE_CACHE.set(getUserOwnedCacheKey(normId, hass), norm);
    try {
      await hass.callWS({
        type: "frontend/set_user_data",
        key,
        value: norm,
      });
      return true;
    } catch (err) {
      console.debug(
        `[${CARD_TAG}] Personal frontend/set_user_data unavailable, retaining localStorage override:`,
        err?.message || err
      );
      return false;
    }
  }

  if (hass.user && !isHassAdminUser(hass)) return false;

  try {
    CARD_OWNED_STATE_CACHE.set(normId, norm);
    CARD_OWNED_FETCHED_SET.add(normId);
    await hass.callWS({
      type: "frontend/set_system_data",
      key,
      value: norm,
    });
    void updateBlueprintIndexInHass(hass, normId, norm);
    return true;
  } catch (err) {
    console.debug(
      `[${CARD_TAG}] Shared frontend/set_system_data unavailable, retaining localStorage override:`,
      err?.message || err
    );
    return false;
  }
}

const BLUEPRINT_INDEX_KEY = "room_snap_blueprint_index";

async function fetchBlueprintIndexFromHass(hass) {
  if (!hass || typeof hass.callWS !== "function") return {};
  try {
    const res = await hass.callWS({ type: "frontend/get_system_data", key: BLUEPRINT_INDEX_KEY });
    if (res && res.value && typeof res.value === "object" && !Array.isArray(res.value)) {
      return { ...res.value };
    }
  } catch (_) {
    // Ignore when system_data is unavailable
  }
  return {};
}

async function updateBlueprintIndexInHass(hass, normId, norm) {
  if (!hass || typeof hass.callWS !== "function" || (hass.user && !isHassAdminUser(hass))) {
    return;
  }
  try {
    const index = await fetchBlueprintIndexFromHass(hass);
    if (norm?.cleared || !norm?.config) {
      delete index[normId];
    } else {
      const cfg = norm.config;
      const roomCount = Object.keys(cfg.rooms || {}).length;
      index[normId] = {
        cardId: normId,
        cardTitle: cfg.title || CARD_TITLE,
        roomCount,
        updatedAt: norm.updated_at || Date.now(),
      };
    }
    await hass.callWS({
      type: "frontend/set_system_data",
      key: BLUEPRINT_INDEX_KEY,
      value: index,
    });
  } catch (_) {
    // Non-fatal index sync error
  }
}

const INLINE_ASSETS = Object.freeze({});

/**
 * Resolves a canonical `/local/cards/room-snap/assets/...` URL against the
 * Home Assistant origin so cross-origin Google Cast receivers (`cast.home-assistant.io`)
 * and HACS / Marketplace bundles never 404 against the receiver origin.
 */
export function resolveAssetUrl(relativePath, hass = null) {
  const clean = String(relativePath || "").replace(/^\/+/, "");
  if (clean && Object.prototype.hasOwnProperty.call(INLINE_ASSETS, clean)) {
    return INLINE_ASSETS[clean];
  }

  try {
    if (
      typeof import.meta !== "undefined" &&
      import.meta.url &&
      /^https?:/i.test(import.meta.url) &&
      /\/(?:hacsfiles|local\/community|[a-z0-9_]+_static)\//i.test(import.meta.url)
    ) {
      const moduleDir = new URL("./", import.meta.url);
      return clean ? new URL(`assets/${clean}`, moduleDir).href : new URL("assets", moduleDir).href;
    }
  } catch (_) {
    // Fall through to canonical /local/cards/room-snap/assets resolution
  }

  const canonicalPath = clean ? `${ASSET_BASE_URL}/${clean}` : ASSET_BASE_URL;

  if (hass && typeof hass.hassUrl === "function") {
    try {
      const resolved = hass.hassUrl(canonicalPath);
      if (typeof resolved === "string" && resolved.length > 0) {
        return resolved;
      }
    } catch (_) {
      // Fall through
    }
  }

  if (typeof hass?.auth?.data?.hassUrl === "string" && hass.auth.data.hassUrl.length > 0) {
    try {
      return new URL(canonicalPath, hass.auth.data.hassUrl).href;
    } catch (_) {
      // Fall through
    }
  }

  try {
    if (
      typeof import.meta !== "undefined" &&
      import.meta.url &&
      /^https?:/i.test(import.meta.url)
    ) {
      return new URL(canonicalPath, import.meta.url).href;
    }
  } catch (_) {
    // Ignore non-HTTP module URLs
  }

  return canonicalPath;
}

/**
 * Returns `true` strictly when the active Home Assistant session belongs to an Administrator (`is_admin === true`).
 */
export function isHassAdminUser(hass) {
  return Boolean(hass && hass.user && typeof hass.user === "object" && hass.user.is_admin === true);
}

/**
 * Identifies security-sensitive entities (`lock.*` and garage/gate/door `cover.*` entities)
 * that require a 2-step confirmation tap when `confirm_sensitive_actions` is enabled.
 */
export function isSensitiveActionEntity(entityId, stateObj = null) {
  if (!entityId || typeof entityId !== "string" || entityId.startsWith("demo.")) {
    return false;
  }
  const domain = entityId.split(".")[0];
  if (domain === "lock") return true;
  if (domain === "cover") {
    const devClass = String(stateObj?.attributes?.device_class || "").toLowerCase();
    return devClass === "garage" || devClass === "gate" || devClass === "door";
  }
  return false;
}

/**
 * Extracts portable spatial layout fields (`rooms`, `shared_doorways`, `entity_overrides`,
 * and default `wall_height`) without copying per-card view/kiosk/lock settings.
 */
export function extractFloorplanBlueprint(sourceConfig = {}) {
  const cleanSource = sanitizeConfigForSave(sourceConfig);
  return {
    wall_height: cleanSource.wall_height,
    rooms: deepClone(cleanSource.rooms || {}),
    shared_doorways: deepClone(cleanSource.shared_doorways || {}),
    entity_overrides: deepClone(cleanSource.entity_overrides || {}),
  };
}

/**
 * Applies a spatial floorplan blueprint onto `targetConfig` while strictly preserving
 * `targetConfig`'s own `card_id`, `title`, `target_room`, `target_floor`, `gear_visibility`,
 * `enable_build_button`, and kiosk display settings.
 */
export function applyFloorplanBlueprint(targetConfig = {}, sourceConfig = {}) {
  const blueprint = extractFloorplanBlueprint(sourceConfig);
  return sanitizeConfigForSave({
    ...deepClone(targetConfig),
    wall_height: blueprint.wall_height,
    rooms: blueprint.rooms,
    shared_doorways: blueprint.shared_doorways,
    entity_overrides: blueprint.entity_overrides,
    type: `custom:${CARD_TAG}`,
    card_id: targetConfig?.card_id || null,
  });
}

/**
 * Recursively collects all cards matching `matcher` across a Lovelace dashboard config tree.
 */
export function collectCardsFromLovelaceNode(
  node,
  matcher,
  viewLabel = "",
  results = []
) {
  if (!node || typeof node !== "object") return results;

  if (Array.isArray(node.views)) {
    node.views.forEach((view, idx) => {
      const vLabel = String(view?.title || view?.path || `View ${idx + 1}`);
      collectCardsFromLovelaceNode(view, matcher, vLabel, results);
    });
    return results;
  }

  if (Array.isArray(node.sections)) {
    for (const section of node.sections) {
      collectCardsFromLovelaceNode(section, matcher, viewLabel, results);
    }
  }

  for (const arrayKey of ["cards", "elements", "badges"]) {
    if (Array.isArray(node[arrayKey])) {
      for (const child of node[arrayKey]) {
        if (child && typeof child === "object") {
          if (matcher(child)) {
            results.push({ card: child, viewLabel: viewLabel || "Main View" });
          }
          collectCardsFromLovelaceNode(child, matcher, viewLabel, results);
        }
      }
    }
  }

  if (node.card && typeof node.card === "object") {
    if (matcher(node.card)) {
      results.push({ card: node.card, viewLabel: viewLabel || "Main View" });
    }
    collectCardsFromLovelaceNode(node.card, matcher, viewLabel, results);
  }

  return results;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Parses `#rgb`, `#rrggbb`, `rgb(...)`, or `rgba(...)` CSS color strings and returns
 * relative WCAG luminance `0..1` (`null` when transparent or unparseable).
 */
export function parseCssColorLuminance(cssColor) {
  if (!cssColor || typeof cssColor !== "string") return null;
  const s = cssColor.trim().toLowerCase();
  if (!s || s === "transparent") return null;

  let r = null;
  let g = null;
  let b = null;
  let a = 1;

  if (s.startsWith("#")) {
    const hex = s.slice(1);
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length >= 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
  } else {
    const m = s.match(/rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/);
    if (m) {
      r = Number(m[1]);
      g = Number(m[2]);
      b = Number(m[3]);
      a = m[4] !== undefined ? Number(m[4]) : 1;
    }
  }

  if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b) || a < 0.08) {
    return null;
  }

  const lin = (v) => {
    const n = Math.min(255, Math.max(0, v)) / 255;
    return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  };
  return cleanNumber(0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b), 4);
}

function detectElementSurfaceTheme(startEl, hass = null) {
  if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
    let node = startEl;
    let hops = 0;
    while (node && hops < 12) {
      hops += 1;
      if (node.nodeType === 1) {
        const bg = window.getComputedStyle(node).backgroundColor;
        const lum = parseCssColorLuminance(bg);
        if (lum !== null) {
          return lum < 0.45 ? "dark" : "light";
        }
      }
      const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
      if (node.parentElement) {
        node = node.parentElement;
      } else if (root && root !== document && root.host) {
        node = root.host;
      } else {
        node = null;
      }
    }
  }
  if (typeof hass?.themes?.darkMode === "boolean") {
    return hass.themes.darkMode ? "dark" : "light";
  }
  return "dark";
}

const BaseHTMLElement = typeof HTMLElement !== "undefined" ? HTMLElement : class {};

export class RoomSnapCardEditor extends BaseHTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = sanitizeConfigForSave(DEFAULT_CONFIG);
    this._rawIncomingConfig = null;
    this._userEditedInSession = false;
    this._hydratedOwnedForCardId = null;
    this._hass = null;
    this._lovelace = null;
    this._rendered = false;
    this._hapticsBound = false;
    this._lastSelectionHaptic = 0;
    this._floorOptionsSig = "";
    this._roomOptionsSig = "";
    this._blueprintOptionsSig = "";
    this._peerCards = [];
    this._peerDiscoveryBusy = false;
    this._peerDiscoveredForCardId = null;
    this._blueprintStatus = "";
    this._exportFormat = "yaml";
    this._exportStatus = "";
    this._revokeBlobTimers = new Set();
  }

  connectedCallback() {
    this._syncSurfaceTheme();
    if (this._rendered) {
      this._syncAdminLockVisibility();
      this._syncAdminEditorExtras();
      this._hydrateEditorOwnedState();
      this._discoverPeerCards(false);
    }
  }

  disconnectedCallback() {
    for (const tid of this._revokeBlobTimers) {
      clearTimeout(tid);
    }
    this._revokeBlobTimers.clear();
    if (!this.shadowRoot) return;
    for (const sel of this.shadowRoot.querySelectorAll("select")) {
      if (sel._forgeFlushTimer) {
        clearTimeout(sel._forgeFlushTimer);
        sel._forgeFlushTimer = null;
      }
    }
  }

  _initHaptics() {
    if (this._hapticsBound || !this.shadowRoot) return;
    this._hapticsBound = true;
    this.shadowRoot.addEventListener(
      "click",
      (e) => {
        if (e.__forgeHapticHandled) return;
        const el = e.composedPath().find((n) => n?.dataset?.haptic);
        if (!el || isHapticTargetDisabled(el)) return;
        e.__forgeHapticHandled = true;
        this._haptic(el.dataset.haptic);
      },
      { capture: true }
    );
  }

  _haptic(type = "light") {
    if (this._config?.haptics === false) return;
    if (typeof document !== "undefined" && document.hidden) return;
    if (!VALID_HAPTIC_TYPES.has(type)) return;
    if (type === "selection") {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (now - (this._lastSelectionHaptic || 0) < HAPTIC_SELECTION_THROTTLE_MS) return;
      this._lastSelectionHaptic = now;
    }
    dispatchCompanionHaptic(type);
  }

  _isCurrentUserAdmin() {
    if (this._hass && this._hass.user) {
      return isHassAdminUser(this._hass);
    }
    return this.dataset?.role !== "live-editor" && this.dataset?.liveDrawer !== "true";
  }

  _isVisibleAdminUser() {
    return isHassAdminUser(this._hass);
  }

  _isRestrictedNonAdmin() {
    return Boolean(this._config?.admin_lock !== false) && !this._isCurrentUserAdmin();
  }

  _isSelectBusy(selectEl) {
    if (!selectEl) return false;
    if (Date.now() - (selectEl._forgePointerTs || 0) < 650) return true;
    if (typeof selectEl.matches === "function" && selectEl.matches(":focus-within")) return true;
    return this.shadowRoot?.activeElement === selectEl;
  }

  _bindSelectInteractionGuard(selectEl, onFlush) {
    if (!selectEl || selectEl._forgeSelectGuardBound) return;
    selectEl._forgeSelectGuardBound = true;
    const markPointer = () => {
      selectEl._forgePointerTs = Date.now();
    };
    selectEl.addEventListener("pointerdown", markPointer, { passive: true });
    selectEl.addEventListener("touchstart", markPointer, { passive: true });
    selectEl.addEventListener("focusout", () => {
      if (selectEl._forgeFlushTimer) {
        clearTimeout(selectEl._forgeFlushTimer);
      }
      selectEl._forgeFlushTimer = setTimeout(() => {
        selectEl._forgeFlushTimer = null;
        if (!this.isConnected || this._isSelectBusy(selectEl)) return;
        if (selectEl.dataset.pendingHassSync === "true") {
          delete selectEl.dataset.pendingHassSync;
          onFlush();
        }
      }, 90);
    });
  }

  set hass(hass) {
    if (this._hass === hass) return;
    const prevHass = this._hass;
    this._hass = hass;
    if (!this._rendered) return;

    const userChanged =
      !prevHass ||
      prevHass.user?.id !== hass?.user?.id ||
      prevHass.user?.is_admin !== hass?.user?.is_admin ||
      Boolean(prevHass.callWS) !== Boolean(hass?.callWS);
    const themeChanged =
      !prevHass ||
      prevHass.selectedTheme !== hass?.selectedTheme ||
      prevHass.themes?.darkMode !== hass?.themes?.darkMode;
    const registryChanged =
      !prevHass || prevHass.floors !== hass?.floors || prevHass.areas !== hass?.areas;

    if (themeChanged) {
      this._syncSurfaceTheme();
    }
    if (registryChanged) {
      this._refreshDynamicRoomOptions();
      this._refreshDynamicFloorOptions();
    }
    if (userChanged) {
      this._syncAdminLockVisibility();
      this._syncAdminEditorExtras();
    }
    if (this.isConnected && userChanged) {
      this._hydrateEditorOwnedState();
      this._discoverPeerCards(false);
    }
  }

  get hass() {
    return this._hass;
  }

  set lovelace(lovelace) {
    this._lovelace = lovelace;
  }

  get lovelace() {
    return this._lovelace;
  }

  setConfig(config) {
    const incoming = deepClone(config || {});
    this._rawIncomingConfig = deepClone(incoming);
    const resolvedCardId = incoming.card_id || this._config?.card_id || null;
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";

    if (!inLiveDrawer && !this._userEditedInSession) {
      const lookupId = resolvedCardId || "default";
      const normLookup = normalizeOwnedStorageId(lookupId);
      const cachedOwned = CARD_OWNED_STATE_CACHE.get(normLookup) || null;
      const policy = resolveSharedAccessPolicy(incoming, cachedOwned, lookupId);
      const isKnownNonAdmin = Boolean(this._hass?.user && !isHassAdminUser(this._hass));
      const allowLocal =
        !(isKnownNonAdmin && (policy.adminLock || policy.gearVisibility !== "everyone")) &&
        policy.gearVisibility !== "hidden";
      const userCached =
        isKnownNonAdmin && allowLocal
          ? USER_OWNED_STATE_CACHE.get(getUserOwnedCacheKey(normLookup, this._hass)) || null
          : null;
      const localOwned = allowLocal ? readLocalConfigOverride(lookupId) : null;
      const bestOwned = pickFresherOwnedPayload(
        cachedOwned,
        pickFresherOwnedPayload(userCached, localOwned)
      );
      const merged = mergeCardConfigWithOwnedState(incoming, bestOwned, lookupId);
      this._config = {
        ...merged,
        card_id: resolvedCardId,
      };
    } else {
      this._config = sanitizeConfigForSave({
        ...deepClone(DEFAULT_CONFIG),
        ...incoming,
        type: `custom:${CARD_TAG}`,
        card_id: resolvedCardId,
      });
    }

    if (!this._rendered) {
      this._buildDOM();
    }
    this._syncSurfaceTheme();
    this._refreshDynamicRoomOptions();
    this._refreshDynamicFloorOptions();
    this._syncControlsFromConfig();
    this._syncAdminLockVisibility();
    this._syncAdminEditorExtras();
    if (this.isConnected) {
      this._hydrateEditorOwnedState();
      if (this._peerDiscoveredForCardId !== this._config.card_id) {
        this._discoverPeerCards(false);
      }
    }
  }

  async _hydrateEditorOwnedState() {
    if (
      this.dataset?.liveDrawer === "true" ||
      this.dataset?.role === "live-editor" ||
      this._userEditedInSession ||
      !this._hass ||
      typeof this._hass.callWS !== "function"
    ) {
      return;
    }
    const resolvedCardId = this._config?.card_id || null;
    const lookupId = resolvedCardId || "default";
    const normId = normalizeOwnedStorageId(lookupId);
    if (this._hydratedOwnedForCardId === normId) return;
    this._hydratedOwnedForCardId = normId;

    const fetched = await fetchOwnedCardStateFromHass(
      this._hass,
      lookupId,
      false,
      this._rawIncomingConfig || this._config
    );
    if (
      !fetched ||
      this._userEditedInSession ||
      this.dataset?.liveDrawer === "true" ||
      this.dataset?.role === "live-editor"
    ) {
      return;
    }

    const merged = mergeCardConfigWithOwnedState(
      this._rawIncomingConfig || this._config,
      fetched,
      lookupId
    );
    this._config = {
      ...merged,
      card_id: resolvedCardId,
    };
    if (this._rendered) {
      this._refreshDynamicRoomOptions();
      this._refreshDynamicFloorOptions();
      this._syncControlsFromConfig();
      this._syncAdminLockVisibility();
      this._syncAdminEditorExtras();
    }
  }

  _syncSurfaceTheme(forcedTheme = null) {
    const resolved =
      forcedTheme === "light" || forcedTheme === "dark"
        ? forcedTheme
        : this.dataset?.forcedTheme === "light" || this.dataset?.forcedTheme === "dark"
          ? this.dataset.forcedTheme
          : detectElementSurfaceTheme(this, this._hass);
    if (this.dataset) {
      this.dataset.surfaceTheme = resolved;
    }
  }

  _buildDOM() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          box-sizing: border-box;
          font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif));
          color-scheme: dark;
          --ed-text: #f8fafc;
          --ed-label: #e2e8f0;
          --ed-muted: #cbd5e1;
          --ed-input-bg: #1e293b;
          --ed-border: rgba(148, 163, 184, 0.42);
          --ed-badge-bg: rgba(148, 163, 184, 0.22);
          --ed-hint-bg: rgba(56, 189, 248, 0.14);
          --ed-hint-border: rgba(56, 189, 248, 0.36);
          --ed-accent: var(--primary-color, #38bdf8);
          color: var(--ed-text);
        }
        :host([data-surface-theme="light"]) {
          color-scheme: light;
          --ed-text: #0f172a;
          --ed-label: #1e293b;
          --ed-muted: #334155;
          --ed-input-bg: #ffffff;
          --ed-border: rgba(100, 116, 139, 0.42);
          --ed-badge-bg: rgba(100, 116, 139, 0.14);
          --ed-hint-bg: rgba(2, 132, 199, 0.09);
          --ed-hint-border: rgba(2, 132, 199, 0.28);
          --ed-accent: var(--primary-color, #0284c7);
        }
        ha-icon {
          --mdc-icon-size: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .admin-lock-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 9px 11px;
          margin-bottom: 12px;
          border-radius: 9px;
          border: 1px solid var(--ed-hint-border);
          background: var(--ed-hint-bg);
        }
        .admin-lock-row[hidden],
        .launch-build-bar[hidden],
        .control-row[hidden],
        .kiosk-notice[hidden],
        .sync-panel[hidden],
        .editor-hint[hidden],
        .editor-footer[hidden] {
          display: none !important;
        }
        .admin-lock-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          color: var(--ed-text);
          cursor: pointer;
        }
        .admin-lock-label ha-icon {
          color: var(--ed-accent);
        }
        .editor-root {
          display: flex;
          flex-direction: column;
          gap: 13px;
          padding: 4px 0;
        }
        .launch-build-bar {
          margin-bottom: 10px;
        }
        .launch-build-btn {
          appearance: none;
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 9px 12px;
          border-radius: 9px;
          border: 1px solid var(--ed-hint-border);
          background: var(--ed-hint-bg);
          color: var(--ed-text);
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .launch-build-btn:hover {
          border-color: var(--ed-accent);
        }
        .control-row {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .control-row.inline {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .control-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          font-weight: 600;
          color: var(--ed-label);
        }
        .control-header label {
          color: var(--ed-label);
          cursor: pointer;
        }
        .value-badge {
          font-variant-numeric: tabular-nums;
          font-size: 11.5px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
          background: var(--ed-badge-bg);
          color: var(--ed-text);
        }
        input[type="text"],
        select {
          width: 100%;
          box-sizing: border-box;
          padding: 7px 10px;
          border-radius: 8px;
          border: 1px solid var(--ed-border);
          background: var(--ed-input-bg);
          color: var(--ed-text);
          font-size: 13px;
          font-weight: 500;
          outline: none;
        }
        select option {
          background: var(--ed-input-bg);
          color: var(--ed-text);
        }
        input[type="text"]:focus,
        select:focus {
          border-color: var(--ed-accent);
        }
        input[type="text"]:focus-visible,
        select:focus-visible,
        input[type="range"]:focus-visible,
        input[type="checkbox"]:focus-visible,
        .launch-build-btn:focus-visible,
        .sync-btn:focus-visible,
        .export-fmt-btn:focus-visible,
        .reset-btn:focus-visible {
          outline: 2px solid var(--ed-accent);
          outline-offset: 2px;
        }
        input[type="range"] {
          width: 100%;
          accent-color: var(--ed-accent);
          cursor: pointer;
        }
        input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: var(--ed-accent);
          cursor: pointer;
          flex-shrink: 0;
        }
        .sync-panel {
          margin-top: 10px;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid var(--ed-border);
          background: color-mix(in srgb, var(--ed-input-bg) 75%, transparent);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sync-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: var(--ed-label);
        }
        .sync-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 7px;
          border: 1px solid var(--ed-border);
          background: var(--ed-input-bg);
          color: var(--ed-text);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        .sync-btn:hover:not(:disabled) {
          border-color: var(--ed-accent);
        }
        .sync-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .export-format-group {
          display: inline-flex;
          border-radius: 7px;
          border: 1px solid var(--ed-border);
          overflow: hidden;
          background: var(--ed-input-bg);
        }
        .export-fmt-btn {
          appearance: none;
          border: none;
          background: transparent;
          color: var(--ed-muted);
          padding: 3px 9px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }
        .export-fmt-btn[data-active="true"] {
          background: color-mix(in srgb, var(--ed-accent) 24%, var(--ed-input-bg));
          color: var(--ed-accent);
        }
        .export-btn-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }
        .sync-status {
          font-size: 11.5px;
          color: var(--ed-muted);
          line-height: 1.35;
        }
        .kiosk-notice {
          margin-top: 8px;
          font-size: 11.5px;
          line-height: 1.4;
          padding: 8px 10px;
          border-radius: 8px;
          background: rgba(245, 158, 11, 0.14);
          border: 1px solid rgba(245, 158, 11, 0.42);
          color: var(--ed-text);
        }
        .editor-hint {
          margin-top: 8px;
          font-size: 11.5px;
          line-height: 1.45;
          padding: 8px 10px;
          border-radius: 8px;
          background: var(--ed-hint-bg);
          border: 1px solid var(--ed-hint-border);
          color: var(--ed-muted);
        }
        .editor-footer {
          display: flex;
          justify-content: flex-end;
          padding-top: 10px;
          margin-top: 8px;
          border-top: 1px solid var(--ed-border);
        }
        .reset-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1px solid rgba(239, 68, 68, 0.55);
          background: rgba(239, 68, 68, 0.14);
          color: #f87171;
          border-radius: 8px;
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        :host([data-surface-theme="light"]) .reset-btn {
          color: #dc2626;
        }
        .reset-btn:hover {
          background: rgba(239, 68, 68, 0.24);
          border-color: rgba(239, 68, 68, 0.8);
        }
      </style>
      <div class="admin-lock-row" data-role="admin-lock-row" hidden>
        <label
          class="admin-lock-label"
          for="ctrl-admin_lock"
          title="When checked, non-admin users cannot view or modify card settings"
        >
          <ha-icon icon="mdi:shield-lock-outline" aria-hidden="true"></ha-icon>
          <span>Admin Lock</span>
        </label>
        <input
          type="checkbox"
          id="ctrl-admin_lock"
          data-key="admin_lock"
          data-role="admin-lock"
          data-haptic="light"
          aria-label="Admin Lock"
        />
      </div>
      <div class="launch-build-bar" data-role="live-build-launcher" hidden>
        <button
          type="button"
          class="launch-build-btn"
          data-role="launch-build-mode"
          data-haptic="light"
          aria-label="Open Spatial Build Mode"
          title="Open Spatial Build Mode"
        >
          <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon>
          <span>Open Spatial Build Mode</span>
        </button>
      </div>
      <div class="editor-root" data-role="editor-controls"></div>
      <div class="kiosk-notice" data-role="hidden-gear-notice" hidden>
        <strong>Kiosk Gear Hidden:</strong> The on-card Settings Gear is hidden in View Mode. Reopen settings anytime via Home Assistant's Dashboard <strong>Edit</strong> pencil.
      </div>
      <div class="sync-panel" data-role="export-config-panel">
        <div class="sync-title-row">
          <span>Export / Backup Config</span>
          <div class="export-format-group" role="group" aria-label="Export Format">
            <button type="button" class="export-fmt-btn" data-export-format="yaml" data-active="true" data-haptic="light" title="Export as YAML" aria-label="Export as YAML">YAML</button>
            <button type="button" class="export-fmt-btn" data-export-format="json" data-active="false" data-haptic="light" title="Export as JSON" aria-label="Export as JSON">JSON</button>
          </div>
        </div>
        <div class="export-btn-row">
          <button type="button" class="sync-btn" data-role="download-config-btn" data-haptic="light" title="Download Config" aria-label="Download Config">
            <ha-icon icon="mdi:download-outline" aria-hidden="true"></ha-icon>
            <span>Download Config</span>
          </button>
          <button type="button" class="sync-btn" data-role="copy-config-btn" data-haptic="light" title="Copy Config to Clipboard" aria-label="Copy Config to Clipboard">
            <ha-icon icon="mdi:content-copy" aria-hidden="true"></ha-icon>
            <span>Copy Config to Clipboard</span>
          </button>
        </div>
        <div class="sync-status" data-role="export-config-status" hidden></div>
      </div>
      <div class="sync-panel" data-role="blueprint-sync-panel" hidden>
        <div class="sync-title-row">
          <span>Copy Floorplan Blueprint</span>
          <button type="button" class="sync-btn" data-role="refresh-peers-btn" data-haptic="light" title="Scan Dashboards" aria-label="Scan Dashboards" style="padding:3px 8px;font-size:11px;">
            <ha-icon icon="mdi:refresh" aria-hidden="true"></ha-icon>
            <span>Scan Dashboards</span>
          </button>
        </div>
        <div data-role="blueprint-copy-group" style="display:flex;flex-direction:column;gap:6px;" hidden>
          <select data-role="blueprint-source-select" aria-label="Source RoomSnap Card"></select>
          <button type="button" class="sync-btn" data-role="copy-blueprint-btn" data-haptic="light" title="Copy Layout Into This Card" aria-label="Copy Layout Into This Card">
            <ha-icon icon="mdi:content-duplicate" aria-hidden="true"></ha-icon>
            <span>Copy Layout Into This Card</span>
          </button>
        </div>
        <div class="sync-status" data-role="blueprint-sync-status"></div>
      </div>
      <div class="editor-hint" data-role="editor-hint">
        Tip: Turn off <strong>Show On-Canvas Build Button</strong> once your layout is ready so phones &amp; wall tablets stay locked; Admins can still launch Build Mode here or via Edit Mode.
      </div>
      <div class="editor-footer" data-role="editor-footer">
        <button
          type="button"
          class="reset-btn"
          data-role="reset-defaults"
          data-haptic="heavy"
          title="Reset card settings to defaults"
          aria-label="Reset to Defaults"
        >
          <ha-icon icon="mdi:restore" aria-hidden="true"></ha-icon>
          <span>Reset to Defaults</span>
        </button>
      </div>
    `;

    this._initHaptics();

    const adminLockInput = this.shadowRoot.querySelector('[data-role="admin-lock"]');
    adminLockInput?.addEventListener("change", () => {
      if (!this._isCurrentUserAdmin()) {
        adminLockInput.checked = Boolean(this._config?.admin_lock ?? DEFAULT_CONFIG.admin_lock);
        return;
      }
      this._updateField("admin_lock", adminLockInput.checked);
    });

    const container = this.shadowRoot.querySelector('[data-role="editor-controls"]');

    for (const field of EDITOR_SCHEMA) {
      const row = document.createElement("div");
      row.className = field.type === "boolean" ? "control-row inline" : "control-row";
      row.dataset.scope = field.scope === "user" ? "user" : "card";
      if (field.scope === "user") {
        row.dataset.userSetting = "true";
      }

      if (field.type === "boolean") {
        const label = document.createElement("label");
        label.className = "control-header";
        label.setAttribute("for", `ctrl-${field.key}`);
        label.textContent = field.label;

        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = `ctrl-${field.key}`;
        input.dataset.key = field.key;
        if (field.key !== "haptics") {
          input.dataset.haptic = "light";
        }
        input.addEventListener("change", () => {
          this._updateField(field.key, input.checked);
          if (field.key === "haptics" && input.checked) {
            this._haptic("light");
          }
        });

        row.append(label, input);
      } else if (field.type === "range") {
        const header = document.createElement("div");
        header.className = "control-header";

        const label = document.createElement("label");
        label.setAttribute("for", `ctrl-${field.key}`);
        label.textContent = field.label;

        const badge = document.createElement("span");
        badge.className = "value-badge";
        badge.dataset.badgeFor = field.key;

        header.append(label, badge);

        const input = document.createElement("input");
        input.type = "range";
        input.id = `ctrl-${field.key}`;
        input.dataset.key = field.key;
        input.min = String(field.min ?? 0);
        input.max = String(field.max ?? 100);
        input.step = String(field.step ?? 1);
        input.addEventListener("input", () => {
          const numericVal = cleanNumber(Number(input.value), 2);
          badge.textContent = `${numericVal}${field.unit || ""}`;
          if (String(numericVal) !== input.dataset.lastStepVal) {
            input.dataset.lastStepVal = String(numericVal);
            this._haptic("selection");
          }
          this._updateField(field.key, numericVal);
        });

        row.append(header, input);
      } else if (field.type === "select") {
        const header = document.createElement("div");
        header.className = "control-header";
        const label = document.createElement("label");
        label.setAttribute("for", `ctrl-${field.key}`);
        label.textContent = field.label;
        header.append(label);

        const select = document.createElement("select");
        select.id = `ctrl-${field.key}`;
        select.dataset.key = field.key;
        for (const opt of field.options || []) {
          const optionEl = document.createElement("option");
          optionEl.value = opt.value;
          optionEl.textContent = opt.label;
          select.appendChild(optionEl);
        }
        if (field.dynamicRoomOptions) {
          this._bindSelectInteractionGuard(select, () => this._refreshDynamicRoomOptions());
        } else if (field.dynamicFloorOptions) {
          this._bindSelectInteractionGuard(select, () => this._refreshDynamicFloorOptions());
        }
        select.addEventListener("change", () => {
          this._haptic("selection");
          if (field.isControlPanelCorner) {
            if (select.value === "none") {
              this._updateField("control_panel", null);
            } else {
              const prevPanel =
                this._config?.control_panel && typeof this._config.control_panel === "object"
                  ? deepClone(this._config.control_panel)
                  : {};
              this._updateField("control_panel", {
                ...prevPanel,
                corner: normalizeControlPanelCorner(select.value),
              });
            }
            return;
          }
          const val = field.numeric ? Number(select.value) : select.value;
          this._updateField(field.key, val);
        });

        row.append(header, select);
      } else {
        const header = document.createElement("div");
        header.className = "control-header";
        const label = document.createElement("label");
        label.setAttribute("for", `ctrl-${field.key}`);
        label.textContent = field.label;
        header.append(label);

        const input = document.createElement("input");
        input.type = "text";
        input.id = `ctrl-${field.key}`;
        input.dataset.key = field.key;
        input.placeholder = field.placeholder || "";
        input.addEventListener("input", () => {
          this._updateField(field.key, input.value);
        });

        row.append(header, input);
      }

      container.appendChild(row);
    }

    const blueprintSelect = this.shadowRoot.querySelector('[data-role="blueprint-source-select"]');
    this._bindSelectInteractionGuard(blueprintSelect, () => this._syncAdminEditorExtras());
    blueprintSelect?.addEventListener("change", () => {
      this._haptic("selection");
    });

    this.shadowRoot
      .querySelector('[data-role="launch-build-mode"]')
      ?.addEventListener("click", () => {
        if (!this._isCurrentUserAdmin()) return;
        this.dispatchEvent(
          new CustomEvent("room-snap-request-build", {
            bubbles: true,
            composed: true,
          })
        );
      });

    for (const fmtBtn of this.shadowRoot.querySelectorAll("[data-export-format]")) {
      fmtBtn.addEventListener("click", () => {
        this._exportFormat = fmtBtn.dataset.exportFormat === "json" ? "json" : "yaml";
        for (const b of this.shadowRoot.querySelectorAll("[data-export-format]")) {
          b.dataset.active = String(b.dataset.exportFormat === this._exportFormat);
        }
      });
    }

    this.shadowRoot
      .querySelector('[data-role="download-config-btn"]')
      ?.addEventListener("click", () => {
        this._downloadCurrentConfig();
      });

    this.shadowRoot
      .querySelector('[data-role="copy-config-btn"]')
      ?.addEventListener("click", () => {
        this._copyCurrentConfigToClipboard();
      });

    this.shadowRoot
      .querySelector('[data-role="refresh-peers-btn"]')
      ?.addEventListener("click", () => {
        this._discoverPeerCards(true);
      });

    this.shadowRoot
      .querySelector('[data-role="copy-blueprint-btn"]')
      ?.addEventListener("click", () => {
        this._copyBlueprintFromSelectedPeer();
      });

    const resetBtn = this.shadowRoot.querySelector('[data-role="reset-defaults"]');
    resetBtn.addEventListener("click", () => {
      this._resetToDefaults();
    });

    this._rendered = true;
    this._syncAdminLockVisibility();
  }

  _syncAdminLockVisibility() {
    if (!this._rendered || !this.shadowRoot) return;
    const adminLockRow = this.shadowRoot.querySelector('[data-role="admin-lock-row"]');
    if (adminLockRow) {
      adminLockRow.hidden = !this._isVisibleAdminUser();
    }
    const restrictToUserOnly = this._isRestrictedNonAdmin();
    for (const row of this.shadowRoot.querySelectorAll(".control-row")) {
      row.hidden = restrictToUserOnly && row.dataset.scope !== "user";
    }
    const exportPanel = this.shadowRoot.querySelector('[data-role="export-config-panel"]');
    if (exportPanel) {
      exportPanel.hidden = restrictToUserOnly;
    }
    const hintEl = this.shadowRoot.querySelector('[data-role="editor-hint"]');
    if (hintEl) {
      hintEl.hidden = restrictToUserOnly;
    }
    const footer = this.shadowRoot.querySelector('[data-role="editor-footer"]');
    if (footer) {
      footer.hidden = restrictToUserOnly;
    }
    if (restrictToUserOnly) {
      const launchBar = this.shadowRoot.querySelector('[data-role="live-build-launcher"]');
      if (launchBar) launchBar.hidden = true;
      const gearNotice = this.shadowRoot.querySelector('[data-role="hidden-gear-notice"]');
      if (gearNotice) gearNotice.hidden = true;
      const syncPanel = this.shadowRoot.querySelector('[data-role="blueprint-sync-panel"]');
      if (syncPanel) syncPanel.hidden = true;
    }
  }

  _showExportStatus(message) {
    this._exportStatus = message;
    const el = this.shadowRoot?.querySelector('[data-role="export-config-status"]');
    if (!el) return;
    el.hidden = !message;
    el.textContent = message;
  }

  _downloadCurrentConfig() {
    if (this._isRestrictedNonAdmin()) return;
    const fmt = this._exportFormat === "json" ? "json" : "yaml";
    const serialized = serializeConfigForExport(this._config, fmt);
    const mimeType =
      fmt === "json" ? "application/json;charset=utf-8" : "text/yaml;charset=utf-8";
    const rawSlug = String(this._config?.card_id || "card-config")
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const filename = `room-snap-${rawSlug || "card-config"}.${fmt}`;

    if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) {
      this._haptic("failure");
      this._showExportStatus("Blob download unavailable in this WebView — use Copy to Clipboard.");
      return;
    }

    const blob = new Blob([serialized], { type: mimeType });
    const blobUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = filename;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    this.shadowRoot?.appendChild(anchor);
    anchor.click();
    anchor.remove();
    const tid = setTimeout(() => {
      this._revokeBlobTimers.delete(tid);
      try {
        URL.revokeObjectURL(blobUrl);
      } catch (_) {
        // Ignore revoke errors
      }
    }, 1000);
    this._revokeBlobTimers.add(tid);
    this._showExportStatus(`Downloaded ${filename}`);
  }

  async _copyCurrentConfigToClipboard() {
    if (this._isRestrictedNonAdmin()) return false;
    const fmt = this._exportFormat === "json" ? "json" : "yaml";
    const serialized = serializeConfigForExport(this._config, fmt);
    const label = fmt.toUpperCase();

    let copied = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(serialized);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied && typeof document !== "undefined" && this.shadowRoot) {
      try {
        const ta = document.createElement("textarea");
        ta.value = serialized;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        ta.style.opacity = "0";
        this.shadowRoot.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, serialized.length);
        copied = Boolean(document.execCommand?.("copy"));
        ta.remove();
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      this._haptic("failure");
    }
    this._showExportStatus(
      copied
        ? `Copied ${label} config to clipboard!`
        : "Clipboard access blocked by browser — try Download Config."
    );
    return copied;
  }

  _syncAdminEditorExtras() {
    if (!this._rendered || !this.shadowRoot) return;
    if (this._isRestrictedNonAdmin()) {
      this._syncAdminLockVisibility();
      return;
    }
    const isAdmin = isHassAdminUser(this._hass);
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";

    const launchBar = this.shadowRoot.querySelector('[data-role="live-build-launcher"]');
    if (launchBar) {
      launchBar.hidden = !(isAdmin && inLiveDrawer);
    }

    const gearNotice = this.shadowRoot.querySelector('[data-role="hidden-gear-notice"]');
    if (gearNotice) {
      gearNotice.hidden = (this._config?.gear_visibility || "admin") !== "hidden";
    }

    const syncPanel = this.shadowRoot.querySelector('[data-role="blueprint-sync-panel"]');
    const copyGroup = this.shadowRoot.querySelector('[data-role="blueprint-copy-group"]');
    const sourceSelect = this.shadowRoot.querySelector('[data-role="blueprint-source-select"]');
    const statusEl = this.shadowRoot.querySelector('[data-role="blueprint-sync-status"]');

    if (!syncPanel || !copyGroup || !sourceSelect || !statusEl) return;

    const canSync = isAdmin && typeof this._hass?.callWS === "function";
    syncPanel.hidden = !canSync;
    if (!canSync) return;

    const copySources = this._peerCards.filter((p) => p.roomCount > 0);
    copyGroup.hidden = copySources.length === 0;

    if (copySources.length > 0) {
      const optionLabels = copySources.map(
        (peer, idx) =>
          `${idx}:${peer.dashboardTitle} · ${peer.viewLabel} — ${peer.cardTitle} (${peer.roomCount} room${peer.roomCount === 1 ? "" : "s"})`
      );
      const nextSig = optionLabels.join("\u0002");
      if (nextSig !== this._blueprintOptionsSig) {
        if (this._blueprintOptionsSig !== "" && this._isSelectBusy(sourceSelect)) {
          sourceSelect.dataset.pendingHassSync = "true";
        } else {
          delete sourceSelect.dataset.pendingHassSync;
          this._blueprintOptionsSig = nextSig;
          const prevVal = sourceSelect.value;
          const nodes = copySources.map((peer, idx) => {
            const opt = document.createElement("option");
            opt.value = String(idx);
            opt.textContent = `${peer.dashboardTitle} · ${peer.viewLabel} — ${peer.cardTitle} (${peer.roomCount} room${peer.roomCount === 1 ? "" : "s"})`;
            return opt;
          });
          sourceSelect.replaceChildren(...nodes);
          if (prevVal && Number(prevVal) < copySources.length) {
            sourceSelect.value = prevVal;
          }
        }
      }
    } else {
      this._blueprintOptionsSig = "";
    }

    if (this._blueprintStatus) {
      statusEl.textContent = this._blueprintStatus;
    } else if (this._peerCards.length === 0) {
      statusEl.textContent =
        "Place custom:room-snap on tablet or room-subview dashboards to copy an existing floorplan into this card.";
    } else if (copySources.length === 0) {
      statusEl.textContent = `Found ${this._peerCards.length} other RoomSnap card${this._peerCards.length === 1 ? "" : "s"} across your dashboards (none with saved rooms yet).`;
    } else {
      statusEl.textContent = `Found ${copySources.length} RoomSnap blueprint source${copySources.length === 1 ? "" : "s"} available to copy into this card.`;
    }
  }

  async _discoverPeerCards(force = false) {
    if (!isHassAdminUser(this._hass) || typeof this._hass?.callWS !== "function") return;
    if (this._peerDiscoveryPromise) {
      await this._peerDiscoveryPromise;
      if (!force) return;
    }
    const myCardId = this._config?.card_id || null;
    if (!force && this._peerDiscoveredForCardId === (myCardId || "__unassigned__")) {
      return;
    }

    this._peerDiscoveryBusy = true;
    const runTask = (async () => {
      try {
        const index = await fetchBlueprintIndexFromHass(this._hass);
        const candidateIds = new Set(Object.keys(index || {}));
        for (const cachedId of CARD_OWNED_STATE_CACHE.keys()) {
          candidateIds.add(cachedId);
        }

        const myNormId = myCardId ? normalizeOwnedStorageId(myCardId) : null;
        const peers = [];
        let idx = 0;
        for (const candidateId of candidateIds) {
          const normId = normalizeOwnedStorageId(candidateId);
          if (!normId || (myNormId && normId === myNormId)) continue;
          const ownedPeer =
            CARD_OWNED_STATE_CACHE.get(normId) ||
            (await fetchOwnedCardStateFromHass(this._hass, normId, false));
          if (!ownedPeer || ownedPeer.cleared || !ownedPeer.config) continue;

          const effectiveConfig = mergeCardConfigWithOwnedState(
            { type: `custom:${CARD_TAG}`, card_id: normId },
            ownedPeer,
            normId
          );
          const roomCount = Object.keys(effectiveConfig.rooms || {}).length;
          const meta = index?.[normId] || {};
          peers.push({
            urlPath: null,
            dashboardTitle: "Saved Blueprint",
            viewLabel: normId,
            cardId: normId,
            indexInDashboard: idx,
            cardTitle: effectiveConfig.title || meta.cardTitle || CARD_TITLE,
            roomCount,
            config: deepClone(effectiveConfig),
          });
          idx += 1;
        }

        this._peerCards = peers;
        this._peerDiscoveredForCardId = myCardId || "__unassigned__";
        if (force) {
          this._blueprintStatus =
            peers.length > 0
              ? `Scanned saved blueprints: ${peers.length} peer card${peers.length === 1 ? "" : "s"} available.`
              : "Scanned saved blueprints: no other saved RoomSnap layouts found yet.";
        }
        this._syncAdminEditorExtras();
      } finally {
        this._peerDiscoveryBusy = false;
        this._peerDiscoveryPromise = null;
      }
    })();

    this._peerDiscoveryPromise = runTask;
    await runTask;
  }

  _copyBlueprintFromSelectedPeer() {
    if (!this._isCurrentUserAdmin()) return;
    const copySources = this._peerCards.filter((p) => p.roomCount > 0);
    const sourceSelect = this.shadowRoot?.querySelector('[data-role="blueprint-source-select"]');
    const pickedIdx = Number(sourceSelect?.value || 0);
    const chosen = copySources[pickedIdx];
    if (!chosen) return;

    this._userEditedInSession = true;
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";
    const ensuredCardId =
      this._config?.card_id || (inLiveDrawer ? "default" : generateUniqueCardId());
    const merged = applyFloorplanBlueprint(
      { ...this._config, card_id: ensuredCardId },
      chosen.config
    );
    this._config = merged;
    this._blueprintStatus = `Copied ${chosen.roomCount} room${chosen.roomCount === 1 ? "" : "s"} from "${chosen.dashboardTitle} · ${chosen.viewLabel}".`;
    this._refreshDynamicRoomOptions();
    this._refreshDynamicFloorOptions();
    this._syncControlsFromConfig();
    this._syncAdminEditorExtras();
    this._emitConfigChanged(merged);
  }

  _refreshDynamicRoomOptions() {
    if (!this._rendered) return;
    const select = this.shadowRoot.querySelector('[data-key="target_room"]');
    if (!select) return;

    const floorsReg = this._hass?.floors || {};
    const areasReg = this._hass?.areas || {};
    const savedRooms = this._config?.rooms || {};

    const opts = [{ value: "all", label: "All Rooms (Floorplan View)" }];
    const seenIds = new Set(["all"]);

    const sortedAreas = Object.values(areasReg)
      .filter((a) => a && a.area_id)
      .sort((a, b) => String(a.name || a.area_id).localeCompare(String(b.name || b.area_id)));

    for (const area of sortedAreas) {
      const aId = String(area.area_id);
      const flName = area.floor_id && floorsReg[area.floor_id]?.name
        ? ` (${floorsReg[area.floor_id].name})`
        : "";
      opts.push({
        value: aId,
        label: `${area.name || aId}${flName}`,
      });
      seenIds.add(aId);
    }

    for (const [rId, rCfg] of Object.entries(savedRooms)) {
      if (seenIds.has(rId) || String(rId).startsWith("__upper__:")) continue;
      if (rCfg?.room_type === "stairs" || String(rId).startsWith("stairs_")) continue;
      opts.push({
        value: rId,
        label: `${rCfg?.custom_label || rId} (Custom Room)`,
      });
      seenIds.add(rId);
    }

    const currentVal = String(this._config.target_room || "all");
    if (currentVal !== "all" && !seenIds.has(currentVal)) {
      opts.push({ value: currentVal, label: `${currentVal} (Saved Room)` });
    }

    const sig = JSON.stringify(opts);
    if (sig !== this._roomOptionsSig) {
      if (this._roomOptionsSig !== "" && this._isSelectBusy(select)) {
        select.dataset.pendingHassSync = "true";
        return;
      }
      delete select.dataset.pendingHassSync;
      this._roomOptionsSig = sig;
      const nodes = opts.map((o) => {
        const el = document.createElement("option");
        el.value = o.value;
        el.textContent = o.label;
        return el;
      });
      select.replaceChildren(...nodes);
    }
    if (!this._isSelectBusy(select)) {
      select.value = currentVal;
    }
  }

  _refreshDynamicFloorOptions() {
    if (!this._rendered) return;
    const select = this.shadowRoot.querySelector('[data-key="target_floor"]');
    if (!select) return;

    const isRoomLocked = Boolean(
      this._config.target_room && String(this._config.target_room) !== "all"
    );
    select.disabled = isRoomLocked;
    select.title = isRoomLocked
      ? "Floor is selected automatically while Displayed Room is set"
      : "";

    const floorsReg = this._hass?.floors || {};
    const areasReg = this._hass?.areas || {};
    const definedIds = new Set(Object.keys(floorsReg));
    let hasUnassigned = false;
    for (const area of Object.values(areasReg)) {
      if (!area?.floor_id || !definedIds.has(String(area.floor_id))) {
        hasUnassigned = true;
        break;
      }
    }

    const opts = [{ value: "all", label: "All Floors (Switcher & Stack)" }];
    if (definedIds.size > 0) {
      const sorted = sortFloorsByLevel(floorsReg, hasUnassigned, true);
      for (const fl of sorted) {
        opts.push({
          value: fl.floor_id,
          label: fl.synthetic ? fl.name : `${fl.name} (Level ${fl.level})`,
        });
      }
    }

    const currentVal = String(this._config.target_floor || "all");
    if (currentVal !== "all" && !opts.some((o) => o.value === currentVal)) {
      opts.push({ value: currentVal, label: `${currentVal} (Saved Floor)` });
    }

    const sig = JSON.stringify(opts);
    if (sig !== this._floorOptionsSig) {
      if (this._floorOptionsSig !== "" && this._isSelectBusy(select)) {
        select.dataset.pendingHassSync = "true";
        return;
      }
      delete select.dataset.pendingHassSync;
      this._floorOptionsSig = sig;
      const nodes = opts.map((o) => {
        const el = document.createElement("option");
        el.value = o.value;
        el.textContent = o.label;
        return el;
      });
      select.replaceChildren(...nodes);
    }
    if (!this._isSelectBusy(select)) {
      select.value = currentVal;
    }
  }

  _syncControlsFromConfig() {
    if (!this._rendered) return;

    const adminLockInput = this.shadowRoot.querySelector('[data-role="admin-lock"]');
    if (adminLockInput) {
      adminLockInput.checked = Boolean(this._config.admin_lock ?? DEFAULT_CONFIG.admin_lock);
    }
    this._syncAdminLockVisibility();

    for (const field of EDITOR_SCHEMA) {
      const control = this.shadowRoot.querySelector(`[data-key="${field.key}"]`);
      if (!control) continue;

      const val = this._config[field.key] ?? DEFAULT_CONFIG[field.key];
      if (field.isControlPanelCorner) {
        if (this.shadowRoot.activeElement !== control) {
          control.value =
            val && typeof val === "object" ? normalizeControlPanelCorner(val.corner) : "none";
        }
      } else if (field.type === "boolean") {
        control.checked = Boolean(val);
      } else if (this.shadowRoot.activeElement !== control) {
        control.value = String(val ?? "");
        if (field.type === "range") {
          control.dataset.lastStepVal = String(val ?? "");
        }
      }

      const badge = this.shadowRoot.querySelector(`[data-badge-for="${field.key}"]`);
      if (badge) {
        badge.textContent =
          field.type === "range" ? `${val}${field.unit || ""}` : String(val ?? "");
      }
    }
  }

  _updateField(key, value) {
    if (key === "admin_lock" && !this._isCurrentUserAdmin()) {
      return;
    }
    if (this._isRestrictedNonAdmin() && !USER_SPECIFIC_KEYS.has(key)) {
      return;
    }
    this._userEditedInSession = true;
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";
    const ensuredCardId =
      this._config?.card_id || (inLiveDrawer ? "default" : generateUniqueCardId());
    const nextConfig = sanitizeConfigForSave({
      ...deepClone(this._config),
      [key]: value,
      type: `custom:${CARD_TAG}`,
      card_id: ensuredCardId,
    });
    this._config = nextConfig;
    if (key === "admin_lock") {
      this._syncAdminLockVisibility();
    }
    this._refreshDynamicFloorOptions();
    this._syncAdminEditorExtras();
    this._emitConfigChanged(nextConfig);
  }

  _resetToDefaults() {
    if (this._isRestrictedNonAdmin()) {
      return;
    }
    this._userEditedInSession = true;
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";
    const preservedCardId =
      this._config?.card_id || (inLiveDrawer ? "default" : generateUniqueCardId());
    const resetConfig = sanitizeConfigForSave({
      ...deepClone(DEFAULT_CONFIG),
      type: `custom:${CARD_TAG}`,
      card_id: preservedCardId,
    });
    this._config = resetConfig;
    this._refreshDynamicRoomOptions();
    this._refreshDynamicFloorOptions();
    this._syncControlsFromConfig();
    this._syncAdminLockVisibility();
    this._syncAdminEditorExtras();
    this._emitConfigChanged(resetConfig);
  }

  _emitConfigChanged(updatedConfig) {
    const sanitized = sanitizeConfigForSave(updatedConfig);
    const inLiveDrawer = this.dataset?.liveDrawer === "true" || this.dataset?.role === "live-editor";
    if (sanitized.card_id && !inLiveDrawer) {
      clearLocalConfigOverride(sanitized.card_id);
      clearLocalAdminLockOverride(sanitized.card_id);
      recordPendingEditDialogConfig(sanitized.card_id, sanitized);
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: sanitized },
        bubbles: true,
        composed: true,
      })
    );
  }
}

const HA_RESOLVED_ICON_CACHE = new Map();

function extractSvgSpecFromHaIconElement(rootEl) {
  if (!rootEl) return null;
  const visit = (node, depth) => {
    if (!node || depth > 5) return null;
    const tag = node.tagName ? node.tagName.toLowerCase() : "";
    if (tag === "ha-svg-icon") {
      const primary =
        typeof node.path === "string" && node.path.trim()
          ? node.path.trim()
          : node.shadowRoot?.querySelector("path")?.getAttribute("d") || "";
      if (primary) {
        const paths = node.shadowRoot ? Array.from(node.shadowRoot.querySelectorAll("path")) : [];
        const secondary =
          typeof node.secondaryPath === "string" && node.secondaryPath.trim()
            ? node.secondaryPath.trim()
            : paths.length > 1
              ? paths[1].getAttribute("d") || null
              : null;
        const vb =
          (typeof node.viewBox === "string" && node.viewBox.trim()) ||
          node.shadowRoot?.querySelector("svg")?.getAttribute("viewBox") ||
          "0 0 24 24";
        return { path: primary, secondaryPath: secondary, viewBox: vb };
      }
    }
    if (tag === "svg") {
      const paths = Array.from(node.querySelectorAll("path"));
      const primary = paths[0]?.getAttribute("d") || "";
      if (primary) {
        return {
          path: primary,
          secondaryPath: paths[1]?.getAttribute("d") || null,
          viewBox: node.getAttribute("viewBox") || "0 0 24 24",
        };
      }
    }
    if (node.shadowRoot) {
      for (const child of node.shadowRoot.children || []) {
        const found = visit(child, depth + 1);
        if (found) return found;
      }
    }
    for (const child of node.children || []) {
      const found = visit(child, depth + 1);
      if (found) return found;
    }
    return null;
  };
  return visit(rootEl, 0);
}

/* -------------------------------------------------------------------------- */
/* Main Standalone Custom Card (`room-snap`)                                  */
/* -------------------------------------------------------------------------- */

export class RoomSnapCard extends BaseHTMLElement {
  static generateCardId() {
    return generateUniqueCardId();
  }

  static getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  static getStubConfig() {
    return {
      ...sanitizeConfigForSave(DEFAULT_CONFIG),
      card_id: RoomSnapCard.generateCardId(),
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = sanitizeConfigForSave(DEFAULT_CONFIG);
    this._rawIncomingConfig = null;
    this._lastIncomingServerConfig = null;
    this._appliedLocalOverrideOnSetConfig = false;
    this._editDialogReceivedUpdate = false;
    this._matchedPendingEditDialog = false;
    this._pendingOwnedPayload = null;
    this._ownedStateUnsub = null;
    this._ownedStateSubKey = null;
    this._ownedStateSubConn = null;
    this._hydratedOwnedKey = null;
    this._workingConfig = null;
    this._savedSnapshotBeforeBuild = null;
    this._hass = null;
    this._registryFallback = null;
    this._registryFetched = false;
    this._lastHassSignature = "";
    this._lastInspectorStructureSignature = "";
    this._watchedHassCache = null;
    this._pendingStateRender = false;
    this._lastMotionStates = new Map();
    this._recentMotionRipples = new Map(); // entity_id -> expiry timestamp

    this._isPanel = false;
    this._editPreview = false;
    this._pickerPreviewMode = false;
    this._drawerOpen = false;
    this._domBuilt = false;
    this._hapticsBound = false;
    this._lastSelectionHaptic = 0;
    this._pendingHaptics = new Map();
    this._lastSnappedPlacementKey = "";

    // Ephemeral View & Build UI state (NEVER persisted into card config)
    this._buildMode = false;
    this._activeFloorId = null;
    this._explodedMode = false;
    this._userToggledViewMode = false;
    this._focusedFloorId = null;
    this._selectedRoomId = null;
    this._selectedDoorwayKey = null;
    this._selectedWall = null;
    this._selectedControlPanel = false;
    this._controlPanelRoomId = null;
    this._controlPanelMinimized = false;
    this._controlPanelLastStartMin = null;
    this._controlPanelFilterQuery = "";
    this._hoveredRoomId = null;
    this._hoveredWallId = null;
    this._activePlacement = null;
    this._partsBoxCollapsed = false;
    this._resizeInvalidReason = null;
    this._entitySearchQuery = "";
    this._addEntityLookupQuery = "";
    this._pendingInspectorHassSync = false;
    this._alignmentGuides = [];
    this._roomSummaryPopover = null; // { roomId, x, y }
    this._confirmActionPopover = null; // { entityId, title, subtitle, confirmLabel, danger, x, y, onConfirm }
    this._tooltipState = null; // { text, x, y }

    this._undoStack = [];
    this._redoStack = [];

    this._zoom = 1;
    this._panX = 0;
    this._panY = 0;
    this._initialFitDone = false;
    this._reopenNeedsCameraReset = false;
    this._lastViewportSize = { width: 0, height: 0 };

    // Pointer / touch gesture state
    this._pointers = new Map();
    this._gesture = null;
    this._holdTimer = null;
    this._controlPanelHoldTimer = null;

    this._resizeObserver = null;
    this._saveDebounceTimer = null;
    this._postLayoutTimer = null;
    this._rippleCleanupTimer = null;
    this._kioskIdleTimer = null;
    this._pendingIconProbes = new Map();
    this._iconRefreshTimer = null;
    this._inspectorFocusFlushTimer = null;
    this._boundWindowResize = () => this._handleViewportEnvironmentChange();
    this._boundVisibilityChange = () => this._handleVisibilityChange();
    this._boundWindowKeydown = (ev) => {
      if (ev.key !== "Escape" || ev.defaultPrevented) return;
      if (this.shadowRoot?.querySelector("dialog.ha-modal[open]")) return;
      if (this._drawerOpen) {
        ev.preventDefault();
        this._toggleDrawer(false);
        const gearBtn = this.shadowRoot?.querySelector('[data-role="settings-gear"]');
        if (gearBtn && !gearBtn.hidden) {
          gearBtn.focus({ preventScroll: true });
        }
        return;
      }
      if (this._buildMode && this._activePlacement) {
        ev.preventDefault();
        this.cancelActivePlacement();
      }
    };

    this._resolveAssetUrl = (relPath) => resolveAssetUrl(relPath, this._hass);
    this._latestModel = null;
    this._latestFloorDoorways = new Map();
    this._latestWallHitboxes = [];
  }

  _initHaptics() {
    if (this._hapticsBound || !this.shadowRoot) return;
    this._hapticsBound = true;
    this.shadowRoot.addEventListener(
      "click",
      (e) => {
        if (e.__forgeHapticHandled) return;
        const el = e.composedPath().find((n) => n?.dataset?.haptic);
        if (!el || isHapticTargetDisabled(el)) return;
        e.__forgeHapticHandled = true;
        this._haptic(el.dataset.haptic);
      },
      { capture: true }
    );
  }

  _haptic(type = "light") {
    if (this._config?.haptics === false) return;
    if (this._pickerPreviewMode) return;
    if (typeof document !== "undefined" && document.hidden) return;
    if (!VALID_HAPTIC_TYPES.has(type)) return;
    if (type === "selection") {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (now - (this._lastSelectionHaptic || 0) < HAPTIC_SELECTION_THROTTLE_MS) return;
      this._lastSelectionHaptic = now;
    }
    dispatchCompanionHaptic(type);
  }

  _expectHapticConfirmation(
    actionKey = "default",
    matcherFn = null,
    ttlMs = HAPTIC_PENDING_DEFAULT_TTL_MS
  ) {
    if (!actionKey || this._config?.haptics === false) return;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    this._pendingHaptics.set(actionKey, {
      expiresAt: now + Math.max(250, Number(ttlMs) || HAPTIC_PENDING_DEFAULT_TTL_MS),
      matcherFn: typeof matcherFn === "function" ? matcherFn : null,
    });
  }

  _confirmPendingHaptic(actionKey = "default", type = "success") {
    const entry = this._pendingHaptics.get(actionKey);
    if (!entry) return false;
    this._pendingHaptics.delete(actionKey);
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (now <= entry.expiresAt) {
      this._haptic(type);
      return true;
    }
    return false;
  }

  _checkPendingHapticConfirmations(hass) {
    if (!this._pendingHaptics || this._pendingHaptics.size === 0 || !hass?.states) return;
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    for (const [key, entry] of Array.from(this._pendingHaptics.entries())) {
      if (!entry || now > entry.expiresAt) {
        this._pendingHaptics.delete(key);
        continue;
      }
      if (entry.matcherFn && entry.matcherFn(hass)) {
        this._confirmPendingHaptic(key, "success");
      }
    }
  }

  _syncSurfaceTheme() {
    const haCard = this.shadowRoot?.querySelector("ha-card") || this;
    const theme = detectElementSurfaceTheme(haCard, this._hass);
    if (this.dataset) {
      this.dataset.surfaceTheme = theme;
    }
    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor) {
      liveEditor.dataset.forcedTheme = theme;
      if (typeof liveEditor._syncSurfaceTheme === "function") {
        liveEditor._syncSurfaceTheme(theme);
      } else {
        liveEditor.dataset.surfaceTheme = theme;
      }
    }
    return theme;
  }

  set isPanel(value) {
    const next = Boolean(value);
    if (this._isPanel !== next) {
      this._isPanel = next;
      if (this.isConnected && !this._pickerPreviewMode) {
        this._applyConfigToView();
      }
    }
  }

  get isPanel() {
    return this._isPanel;
  }

  set preview(value) {
    const next = Boolean(value);
    if (this._editPreview !== next) {
      this._editPreview = next;
      if (this.isConnected && !this._pickerPreviewMode) {
        this._handleViewportEnvironmentChange();
      }
    }
  }

  get preview() {
    return this._editPreview;
  }

  setConfig(config) {
    if (!config || typeof config !== "object") {
      throw new Error(`${CARD_TITLE}: Invalid configuration provided.`);
    }

    const prevTargetRoom = this._config?.target_room || "all";
    const prevTargetFloor = this._config?.target_floor || "all";
    const prevLockZoom = Boolean(this._config?.lock_zoom);
    const prevLockedZoom = Number(this._config?.locked_zoom ?? DEFAULT_CONFIG.locked_zoom);

    const clonedIncoming = deepClone(config);
    this._rawIncomingConfig = deepClone(clonedIncoming);
    const resolvedCardId = clonedIncoming.card_id || this._config?.card_id || "default";
    const normId = normalizeOwnedStorageId(resolvedCardId);
    const cleanServerIncoming = sanitizeConfigForSave({
      ...deepClone(DEFAULT_CONFIG),
      ...clonedIncoming,
      type: `custom:${CARD_TAG}`,
      card_id: resolvedCardId,
    });
    this._lastIncomingServerConfig = deepClone(cleanServerIncoming);

    const cachedOwned = CARD_OWNED_STATE_CACHE.get(normId) || null;
    const localLockEnv = readLocalAdminLockOverride(resolvedCardId);
    const policy = resolveSharedAccessPolicy(clonedIncoming, cachedOwned, resolvedCardId);
    const isKnownNonAdmin = Boolean(this._hass?.user && !isHassAdminUser(this._hass));
    const systemAlreadyChecked =
      CARD_OWNED_FETCHED_SET.has(normId) || typeof this._hass?.callWS !== "function";
    const insideEditDialog = this._editPreview || (this.isConnected && this._isInsideEditDialog());
    const pendingDialogEntry = PENDING_EDIT_DIALOG_CONFIGS.get(normId);
    const matchesPendingDialog = Boolean(
      pendingDialogEntry?.config &&
        JSON.stringify(pendingDialogEntry.config) === JSON.stringify(cleanServerIncoming)
    );

    if (
      (isKnownNonAdmin && (policy.adminLock || policy.gearVisibility !== "everyone")) ||
      policy.gearVisibility === "hidden"
    ) {
      if (policy.gearVisibility === "hidden" && this._saveDebounceTimer) {
        clearTimeout(this._saveDebounceTimer);
        this._saveDebounceTimer = null;
        this._pendingOwnedPayload = null;
      }
      if (policy.gearVisibility === "hidden" || systemAlreadyChecked) {
        clearLocalConfigOverride(resolvedCardId);
      }
      this._appliedLocalOverrideOnSetConfig = false;
    }

    if (insideEditDialog && this._domBuilt) {
      this._editDialogReceivedUpdate = true;
      this._matchedPendingEditDialog = false;
      this._config = deepClone(cleanServerIncoming);
    } else if (matchesPendingDialog) {
      this._matchedPendingEditDialog = true;
      this._appliedLocalOverrideOnSetConfig = false;
      clearLocalConfigOverride(resolvedCardId);
      clearLocalAdminLockOverride(resolvedCardId);
      this._config = deepClone(cleanServerIncoming);
    } else {
      this._matchedPendingEditDialog = false;
      const allowLocal =
        !(isKnownNonAdmin && (policy.adminLock || policy.gearVisibility !== "everyone")) &&
        policy.gearVisibility !== "hidden";
      const userCached =
        isKnownNonAdmin && allowLocal
          ? USER_OWNED_STATE_CACHE.get(getUserOwnedCacheKey(normId, this._hass)) || null
          : null;
      const localOwned = allowLocal ? readLocalConfigOverride(resolvedCardId) : null;
      this._appliedLocalOverrideOnSetConfig = Boolean(localOwned && !localOwned.cleared);
      const bestOwned = pickFresherOwnedPayload(
        cachedOwned,
        pickFresherOwnedPayload(userCached, localOwned)
      );
      const merged = mergeCardConfigWithOwnedState(clonedIncoming, bestOwned, resolvedCardId);
      if (
        !isKnownNonAdmin &&
        localLockEnv !== null &&
        (!bestOwned || localLockEnv.updated_at >= (bestOwned.updated_at || 0))
      ) {
        merged.admin_lock = Boolean(localLockEnv.admin_lock);
      }
      this._config = merged;
    }

    this._watchedHassCache = null;

    const nextStartMin = this._config.control_panel
      ? Boolean(this._config.control_panel.start_minimized)
      : null;
    if (nextStartMin !== this._controlPanelLastStartMin) {
      this._controlPanelLastStartMin = nextStartMin;
      this._controlPanelMinimized = Boolean(nextStartMin);
    }

    const scopeChanged =
      this._domBuilt &&
      (this._config.target_room !== prevTargetRoom ||
        this._config.target_floor !== prevTargetFloor);
    const zoomLockChanged =
      this._domBuilt &&
      !this._buildMode &&
      (this._config.lock_zoom !== prevLockZoom ||
        (this._config.lock_zoom && Math.abs(this._config.locked_zoom - prevLockedZoom) > 1e-4));

    if (!this._userToggledViewMode) {
      this._explodedMode = this._config.default_view_mode === "exploded";
    }

    if (this._buildMode && !this._gesture) {
      this._workingConfig = deepClone(this._config);
    }

    if (!this._domBuilt) {
      this._buildShadowDOM();
    }

    if (this.isConnected) {
      this._syncSurfaceTheme();
      this._pickerPreviewMode = this._isInsideCardPicker();
      this.dataset.pickerPreview = String(this._pickerPreviewMode);
      if (this._pickerPreviewMode) {
        this._applyPickerPreviewMode();
      } else {
        this._flushPendingEditDialogSyncIfNeeded();
        this._syncOwnedStateSubscription();
        this._applyConfigToView();
        if (scopeChanged || zoomLockChanged || !this._initialFitDone) {
          this._applyInitialCamera();
        }
      }
    }

    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor && typeof liveEditor.setConfig === "function") {
      liveEditor.setConfig(this._config);
    }
  }

  _computeConfigWatchKey(activeCfg) {
    if (!activeCfg || typeof activeCfg !== "object") return "";
    const parts = [];
    for (const k of Object.keys(activeCfg.entity_overrides || {})) parts.push(`O:${k}`);
    for (const k of Object.keys(activeCfg.control_panel?.entity_overrides || {})) parts.push(`CP:${k}`);
    for (const sd of Object.values(activeCfg.shared_doorways || {})) {
      const doorList = Array.isArray(sd?.doors) ? sd.doors : [sd];
      for (const d of doorList) {
        if (d?.door_entity) parts.push(`SD:${d.door_entity}`);
        if (d?.lock_entity) parts.push(`SL:${d.lock_entity}`);
      }
    }
    for (const rm of Object.values(activeCfg.rooms || {})) {
      for (const d of rm?.doorways || []) {
        if (d?.door_entity) parts.push(`D:${d.door_entity}`);
        if (d?.lock_entity) parts.push(`L:${d.lock_entity}`);
      }
      for (const w of [...(rm?.windows || []), ...(rm?.upper_windows || [])]) {
        if (w?.window_entity) parts.push(`W:${w.window_entity}`);
        if (w?.shade_entity) parts.push(`SH:${w.shade_entity}`);
      }
    }
    return parts.join("|");
  }

  _getOrBuildWatchedHassCache(hass) {
    if (!hass) {
      return { watchedIds: [], motionIds: [] };
    }
    const states = hass.states || {};
    const activeCfg = this._getActiveConfig();
    const cfgKey = this._computeConfigWatchKey(activeCfg);
    const cur = this._watchedHassCache;
    const now = Date.now();
    let stateKeys = null;

    if (
      cur &&
      cur.floorsRef === hass.floors &&
      cur.areasRef === hass.areas &&
      cur.devicesRef === hass.devices &&
      cur.entitiesRef === hass.entities &&
      cur.fallbackRef === this._registryFallback &&
      cur.cfgKey === cfgKey
    ) {
      if (cur.statesRef === states || now - (cur.verifiedStatesAt || 0) < 2500) {
        return cur;
      }
      stateKeys = Object.keys(states);
      if (cur.stateKeyCount === stateKeys.length) {
        cur.statesRef = states;
        cur.verifiedStatesAt = now;
        return cur;
      }
    }

    if (!stateKeys) {
      stateKeys = Object.keys(states);
    }

    const areas = { ...(this._registryFallback?.areas || {}), ...(hass.areas || {}) };
    const entities = { ...(this._registryFallback?.entities || {}), ...(hass.entities || {}) };
    const devices = { ...(this._registryFallback?.devices || {}), ...(hass.devices || {}) };

    const isRelevantAreaEntityForSig = (eId, st, reg) => {
      if (isSimpleRoomEntity(eId, st, reg)) return true;
      const domain = String(eId || "").split(".")[0];
      if (domain === "climate" || domain === "humidifier") return true;
      if (domain === "sensor") {
        const dc = String(
          st?.attributes?.device_class || reg?.original_device_class || reg?.device_class || ""
        ).toLowerCase();
        return dc === "temperature" || dc === "humidity";
      }
      return false;
    };

    const relevantSet = new Set();
    const motionIds = [];

    for (const a of Object.values(areas)) {
      if (a?.temperature_entity_id) relevantSet.add(a.temperature_entity_id);
      if (a?.humidity_entity_id) relevantSet.add(a.humidity_entity_id);
    }

    for (const [eId, reg] of Object.entries(entities)) {
      if (!reg || reg.disabled_by) continue;
      const areaId = reg.area_id || (reg.device_id && devices[reg.device_id]?.area_id) || "";
      if (areaId && isRelevantAreaEntityForSig(eId, states[eId] || null, reg)) {
        relevantSet.add(eId);
      }
    }

    for (const eId of stateKeys) {
      const st = states[eId];
      if (eId.startsWith("binary_sensor.")) {
        const dc = String(st?.attributes?.device_class || "").toLowerCase();
        if (dc === "motion" || dc === "occupancy" || dc === "presence") {
          motionIds.push(eId);
        }
      }
      if (st?.attributes?.area_id && isRelevantAreaEntityForSig(eId, st, entities[eId] || null)) {
        relevantSet.add(eId);
      }
    }

    for (const eId of Object.keys(activeCfg.entity_overrides || {})) {
      relevantSet.add(eId);
    }
    for (const eId of Object.keys(activeCfg.control_panel?.entity_overrides || {})) {
      relevantSet.add(eId);
    }
    for (const sd of Object.values(activeCfg.shared_doorways || {})) {
      const doorList = Array.isArray(sd?.doors) ? sd.doors : [sd];
      for (const d of doorList) {
        if (d?.door_entity) relevantSet.add(d.door_entity);
        if (d?.lock_entity) relevantSet.add(d.lock_entity);
      }
    }
    for (const rm of Object.values(activeCfg.rooms || {})) {
      for (const d of rm?.doorways || []) {
        if (d?.door_entity) relevantSet.add(d.door_entity);
        if (d?.lock_entity) relevantSet.add(d.lock_entity);
      }
      for (const w of [...(rm?.windows || []), ...(rm?.upper_windows || [])]) {
        if (w?.window_entity) relevantSet.add(w.window_entity);
        if (w?.shade_entity) relevantSet.add(w.shade_entity);
      }
    }

    const built = {
      floorsRef: hass.floors,
      areasRef: hass.areas,
      devicesRef: hass.devices,
      entitiesRef: hass.entities,
      fallbackRef: this._registryFallback,
      statesRef: states,
      verifiedStatesAt: now,
      stateKeyCount: stateKeys.length,
      cfgKey,
      watchedIds: Array.from(relevantSet).sort(),
      motionIds,
    };
    this._watchedHassCache = built;
    return built;
  }

  set hass(hass) {
    if (
      this._hass === hass &&
      this._watchedHassCache !== null &&
      this._lastHassSignature !== "" &&
      !this._matchedPendingEditDialog
    ) {
      return;
    }
    const prevHass = this._hass;
    this._hass = hass;
    let purgedStaleOverride = false;

    const userChanged =
      !prevHass ||
      prevHass.user?.id !== hass?.user?.id ||
      prevHass.user?.is_admin !== hass?.user?.is_admin ||
      prevHass.connection !== hass?.connection;
    const themeChanged =
      !prevHass ||
      prevHass.selectedTheme !== hass?.selectedTheme ||
      prevHass.themes?.darkMode !== hass?.themes?.darkMode;
    const localeChanged = prevHass?.locale?.language !== hass?.locale?.language;
    const registryChanged =
      !prevHass ||
      prevHass.floors !== hass?.floors ||
      prevHass.areas !== hass?.areas ||
      prevHass.devices !== hass?.devices ||
      prevHass.entities !== hass?.entities;

    // Purge any stale/poisoned localStorage override for non-admin sessions when locked or admin-only
    if (hass?.user && !isHassAdminUser(hass)) {
      const cid = this._config?.card_id || "default";
      const normCid = normalizeOwnedStorageId(cid);
      const cachedOwned = CARD_OWNED_STATE_CACHE.get(normCid) || null;
      const policy = resolveSharedAccessPolicy(
        this._rawIncomingConfig || this._lastIncomingServerConfig || {},
        cachedOwned,
        cid
      );
      if (policy.adminLock || policy.gearVisibility !== "everyone") {
        const systemChecked =
          CARD_OWNED_FETCHED_SET.has(normCid) || typeof hass.callWS !== "function";
        USER_OWNED_STATE_CACHE.delete(getUserOwnedCacheKey(normCid, hass));
        if (systemChecked && readLocalConfigOverride(cid)) {
          clearLocalConfigOverride(cid);
        }
        if (this._appliedLocalOverrideOnSetConfig) {
          if (systemChecked) {
            clearLocalConfigOverride(cid);
          }
          this._appliedLocalOverrideOnSetConfig = false;
          this._config = deepClone(policy.baseMerged);
          this._watchedHassCache = null;
          this._lastHassSignature = "";
          purgedStaleOverride = true;
        }
        if (this._buildMode) {
          this.cancelBuildMode();
        }
        if (this._drawerOpen) {
          this._toggleDrawer(false);
        }
      }
    }

    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor) {
      liveEditor.hass = hass;
    }

    if (!this.isConnected || this._pickerPreviewMode) {
      return;
    }

    this._checkPendingHapticConfirmations(hass);

    if (userChanged || this._matchedPendingEditDialog) {
      this._flushPendingEditDialogSyncIfNeeded();
      this._syncOwnedStateSubscription();
      this._syncAccessControls();
    }
    if (themeChanged) {
      this._syncSurfaceTheme();
    }
    if (purgedStaleOverride) {
      this._applyConfigToView();
      this._applyInitialCamera();
    }
    if (!this._registryFetched) {
      this._ensureRegistryFallback();
    }

    if (this._domBuilt && String(this._isFullHeightActive()) !== this.dataset.fullscreen) {
      this._handleViewportEnvironmentChange();
    }

    const watchCache = this._getOrBuildWatchedHassCache(hass);
    this._detectMotionRippleTransitions(hass, watchCache.motionIds, prevHass);

    if (
      !purgedStaleOverride &&
      !userChanged &&
      !themeChanged &&
      !localeChanged &&
      !registryChanged &&
      this._lastHassSignature !== ""
    ) {
      const prevStates = prevHass?.states;
      const nextStates = hass?.states;
      let anyWatchedChanged = false;
      for (let i = 0; i < watchCache.watchedIds.length; i += 1) {
        const eId = watchCache.watchedIds[i];
        if (prevStates?.[eId] !== nextStates?.[eId]) {
          anyWatchedChanged = true;
          break;
        }
      }
      if (!anyWatchedChanged && !this._buildMode) {
        return;
      }
    }

    const nextSig = this._computeHassRelevantSignature(hass, watchCache.watchedIds);
    if (nextSig === this._lastHassSignature) {
      return;
    }
    this._lastHassSignature = nextSig;

    // Never drop pointer capture or rebuild SVG mid-drag during rapid HA state ticks
    if (this._pointers.size > 0 || this._gesture) {
      this._pendingStateRender = true;
      return;
    }

    this._renderScene();
    if (this._roomSummaryPopover) {
      this._renderRoomPopover();
    }
    if (this._buildMode) {
      const nextInspSig = this._computeInspectorStructureSignature(hass);
      const inspStructChanged = nextInspSig !== this._lastInspectorStructureSignature;
      this._lastInspectorStructureSignature = nextInspSig;
      if (inspStructChanged) {
        if (this._isInspectorControlFocused() || this._inspectorPointerDown) {
          this._pendingInspectorHassSync = true;
        } else {
          this._renderBuildInspector();
        }
      } else {
        this._syncBuildInspectorLiveHints();
      }
    }
  }

  _isInspectorControlFocused() {
    if (!this._buildMode || !this.shadowRoot) return false;
    const panel = this.shadowRoot.querySelector('[data-role="inspector-panel"]');
    const active = this.shadowRoot.activeElement;
    if (!panel || !active || !panel.contains(active)) return false;
    const tag = String(active.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";
  }

  _computeInspectorStructureSignature(hass) {
    if (!hass) return "no-hass";
    const floors = { ...(this._registryFallback?.floors || {}), ...(hass.floors || {}) };
    const areas = { ...(this._registryFallback?.areas || {}), ...(hass.areas || {}) };
    const entities = { ...(this._registryFallback?.entities || {}), ...(hass.entities || {}) };
    const devices = { ...(this._registryFallback?.devices || {}), ...(hass.devices || {}) };
    const states = hass.states || {};
    const parts = [];

    for (const f of Object.values(floors)) {
      if (f?.floor_id) parts.push(`F:${f.floor_id}:${f.name}:${f.level}`);
    }
    for (const a of Object.values(areas)) {
      if (a?.area_id) {
        parts.push(
          `A:${a.area_id}:${a.name}:${a.floor_id || ""}:${a.temperature_entity_id || ""}:${
            a.humidity_entity_id || ""
          }`
        );
      }
    }
    for (const [eId, reg] of Object.entries(entities)) {
      if (!reg || reg.disabled_by) continue;
      const areaId = reg.area_id || (reg.device_id && devices[reg.device_id]?.area_id) || "";
      if (areaId) {
        parts.push(
          `R:${eId}:${areaId}:${reg.name || ""}:${reg.original_name || ""}:${
            reg.hidden ? "1" : "0"
          }:${reg.entity_category || ""}:${reg.original_device_class || ""}:${
            reg.device_class || ""
          }`
        );
      }
    }
    for (const [eId, st] of Object.entries(states)) {
      const a = st?.attributes || {};
      if (a.area_id) {
        parts.push(`SA:${eId}:${a.area_id}:${a.friendly_name || ""}:${a.device_class || ""}`);
      }
    }
    parts.sort();
    return parts.join("|");
  }

  _syncBuildInspectorLiveHints() {
    if (
      !this._buildMode ||
      this._selectedControlPanel ||
      !this._selectedRoomId ||
      this._selectedWall ||
      this._selectedDoorwayKey
    ) {
      return;
    }
    const panel = this.shadowRoot?.querySelector('[data-role="inspector-panel"]');
    if (!panel || panel.dataset.hidden === "true") return;
    const roomModel = this._findRoomModel(this._selectedRoomId);
    if (!roomModel) return;
    const tempHint = panel.querySelector('[data-role="room-temp-pill-hint"]');
    if (tempHint) {
      tempHint.textContent = roomModel.tempSummary ? `(${roomModel.tempSummary})` : "";
    }
    const humHint = panel.querySelector('[data-role="room-humidity-pill-hint"]');
    if (humHint) {
      humHint.textContent = roomModel.humiditySummary ? `(${roomModel.humiditySummary})` : "";
    }
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return Math.max(1, Math.round(this._getCardHeight() / 50));
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: 7,
      min_rows: 4,
    };
  }

  connectedCallback() {
    if (!this._domBuilt) {
      this._buildShadowDOM();
    }

    this._syncSurfaceTheme();
    this._pickerPreviewMode = this._isInsideCardPicker();
    this.dataset.pickerPreview = String(this._pickerPreviewMode);

    if (this._pickerPreviewMode) {
      this._applyPickerPreviewMode();
      return;
    }

    this._flushPendingEditDialogSyncIfNeeded();
    this._syncOwnedStateSubscription();
    this._ensureRegistryFallback();
    this._setupResizeObserver();
    this._applyConfigToView();

    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this._boundVisibilityChange);
    }

    if (typeof window !== "undefined") {
      window.addEventListener("resize", this._boundWindowResize, { passive: true });
      window.addEventListener("keydown", this._boundWindowKeydown);
      window.requestAnimationFrame(() => {
        if (!this.isConnected || this._pickerPreviewMode) return;
        this._syncSurfaceTheme();
        this._handleViewportEnvironmentChange();
        if (!this._initialFitDone) {
          this._applyInitialCamera();
          const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
          const vpRect = vp?.getBoundingClientRect();
          if (vpRect && vpRect.width > 0 && vpRect.height > 0) {
            this._initialFitDone = true;
          }
        }
      });
      this._postLayoutTimer = setTimeout(() => {
        this._postLayoutTimer = null;
        if (!this.isConnected || this._pickerPreviewMode) return;
        this._syncSurfaceTheme();
        this._handleViewportEnvironmentChange();
      }, 160);
    }
  }

  disconnectedCallback() {
    this._pendingHaptics.clear();
    for (const dlg of this.shadowRoot?.querySelectorAll("dialog[open]") || []) {
      try {
        dlg.close();
      } catch (_) {}
    }
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._boundVisibilityChange);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this._boundWindowResize);
      window.removeEventListener("keydown", this._boundWindowKeydown);
    }
    if (this._holdTimer) {
      clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }
    if (this._controlPanelHoldTimer) {
      clearTimeout(this._controlPanelHoldTimer);
      this._controlPanelHoldTimer = null;
    }
    if (this._postLayoutTimer) {
      clearTimeout(this._postLayoutTimer);
      this._postLayoutTimer = null;
    }
    if (this._rippleCleanupTimer) {
      clearTimeout(this._rippleCleanupTimer);
      this._rippleCleanupTimer = null;
    }
    if (this._kioskIdleTimer) {
      clearTimeout(this._kioskIdleTimer);
      this._kioskIdleTimer = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    this._teardownOwnedStateSubscription();
    this._hydratedOwnedKey = null;
    this._editDialogReceivedUpdate = false;
    if (this._saveDebounceTimer) {
      clearTimeout(this._saveDebounceTimer);
      this._saveDebounceTimer = null;
      this._persistCardOwnedState();
    }
    if (this._inspectorFocusFlushTimer) {
      clearTimeout(this._inspectorFocusFlushTimer);
      this._inspectorFocusFlushTimer = null;
    }
    this._clearPendingIconProbes();
    this._pointers.clear();
    this._gesture = null;
    // Reset camera-init flag so reopening/re-attaching the card returns to locked zoom (or Fit)
    this._initialFitDone = false;
    this._reopenNeedsCameraReset = false;
  }

  _handleVisibilityChange() {
    if (!this.isConnected || this._pickerPreviewMode) return;
    if (typeof document !== "undefined" && document.hidden) {
      if (this._rippleCleanupTimer) {
        clearTimeout(this._rippleCleanupTimer);
        this._rippleCleanupTimer = null;
      }
      if (this._kioskIdleTimer) {
        clearTimeout(this._kioskIdleTimer);
        this._kioskIdleTimer = null;
      }
      this._clearPendingIconProbes();
    } else {
      this._scheduleKioskIdleReset();
      if (!this._gesture) {
        this._renderScene();
      }
    }
  }

  _teardownOwnedStateSubscription() {
    const unsub = this._ownedStateUnsub;
    this._ownedStateUnsub = null;
    this._ownedStateSubKey = null;
    this._ownedStateSubConn = null;
    if (typeof unsub === "function") {
      Promise.resolve()
        .then(() => unsub())
        .catch(() => {});
    }
  }

  _flushPendingEditDialogSyncIfNeeded() {
    if (
      !this._matchedPendingEditDialog ||
      !this.isConnected ||
      this._pickerPreviewMode ||
      this._isInsideEditDialog() ||
      !this._hass ||
      typeof this._hass.callWS !== "function"
    ) {
      return;
    }
    const cardId = this._config?.card_id || "default";
    const consumed = consumePendingEditDialogConfig(cardId);
    this._matchedPendingEditDialog = false;
    if (!consumed) return;

    const syncedPayload = buildOwnedStatePayload(this._config, this._config, cardId);
    CARD_OWNED_STATE_CACHE.set(normalizeOwnedStorageId(cardId), syncedPayload);
    if (isHassAdminUser(this._hass)) {
      saveOwnedCardStateToHass(this._hass, cardId, syncedPayload, false);
    }
  }

  _syncOwnedStateSubscription() {
    if (
      !this.isConnected ||
      this._pickerPreviewMode ||
      !this._hass ||
      typeof this._hass.callWS !== "function"
    ) {
      return;
    }

    const cardId = this._config?.card_id || "default";
    const normId = normalizeOwnedStorageId(cardId);
    const key = getOwnedSystemDataKey(normId);

    if (this._isInsideEditDialog()) {
      this._teardownOwnedStateSubscription();
      if (!this._editDialogReceivedUpdate && this._hydratedOwnedKey !== key) {
        this._hydratedOwnedKey = key;
        this._hydrateOwnedStateOnce(cardId, false);
      }
      return;
    }

    const userId = String(this._hass?.user?.id || "anon");
    const roleTag = isHassAdminUser(this._hass) ? "admin" : "user";
    const hydrateToken = `${key}:${userId}:${roleTag}`;
    if (this._hydratedOwnedKey !== hydrateToken) {
      this._hydratedOwnedKey = hydrateToken;
      this._hydrateOwnedStateOnce(cardId, false);
    }

    const conn = this._hass.connection;
    if (!conn || typeof conn.subscribeMessage !== "function") {
      return;
    }
    if (this._ownedStateSubKey === key && this._ownedStateSubConn === conn) {
      return;
    }

    this._teardownOwnedStateSubscription();
    this._ownedStateSubKey = key;
    this._ownedStateSubConn = conn;

    Promise.resolve(
      conn.subscribeMessage(
        (event) => {
          if (event && Object.prototype.hasOwnProperty.call(event, "value")) {
            this._applyIncomingOwnedStatePayload(normId, event.value);
          }
        },
        {
          type: "frontend/subscribe_system_data",
          key,
        }
      )
    )
      .then((unsub) => {
        if (!this.isConnected || this._ownedStateSubKey !== key || this._ownedStateSubConn !== conn) {
          if (typeof unsub === "function") {
            Promise.resolve()
              .then(() => unsub())
              .catch(() => {});
          }
          return;
        }
        this._ownedStateUnsub = unsub;
      })
      .catch(() => {
        if (this._ownedStateSubKey === key) {
          this._ownedStateSubKey = null;
          this._ownedStateSubConn = null;
        }
      });
  }

  async _hydrateOwnedStateOnce(cardId, allowUserFallback = false) {
    const normId = normalizeOwnedStorageId(cardId);
    const fetched = await fetchOwnedCardStateFromHass(
      this._hass,
      cardId,
      allowUserFallback,
      this._rawIncomingConfig || this._lastIncomingServerConfig
    );
    if (!this.isConnected || this._pickerPreviewMode) return;
    if (this._isInsideEditDialog() && this._editDialogReceivedUpdate) return;
    const userCacheKey = getUserOwnedCacheKey(normId, this._hass);
    if (USER_OWNED_STATE_CACHE.has(userCacheKey)) {
      this._hydratedUserOwnedKey = userCacheKey;
    }
    this._applyIncomingOwnedStatePayload(normId, fetched, { skipUserFetch: true });
  }

  _applyIncomingOwnedStatePayload(normId, rawValue, options = {}) {
    const currentCardId = this._config?.card_id || "default";
    if (normalizeOwnedStorageId(currentCardId) !== normId) return;
    if (this._saveDebounceTimer || this._buildMode) return;
    if (this._isInsideEditDialog() && this._editDialogReceivedUpdate) return;

    CARD_OWNED_FETCHED_SET.add(normId);
    const parsed = normalizeOwnedPayload(rawValue);
    if (parsed) {
      CARD_OWNED_STATE_CACHE.set(normId, parsed);
    } else {
      CARD_OWNED_STATE_CACHE.delete(normId);
    }

    const policy = resolveSharedAccessPolicy(
      this._rawIncomingConfig || this._lastIncomingServerConfig || {},
      parsed,
      currentCardId
    );
    const isKnownNonAdmin = Boolean(this._hass?.user && !isHassAdminUser(this._hass));
    const allowLocal =
      !(isKnownNonAdmin && (policy.adminLock || policy.gearVisibility !== "everyone")) &&
      policy.gearVisibility !== "hidden";
    const userCacheKey = getUserOwnedCacheKey(normId, this._hass);

    if (parsed?.cleared) {
      clearLocalConfigOverride(currentCardId);
      clearLocalAdminLockOverride(currentCardId);
      USER_OWNED_STATE_CACHE.delete(userCacheKey);
    } else if (!allowLocal) {
      clearLocalConfigOverride(currentCardId);
      if (isKnownNonAdmin) {
        USER_OWNED_STATE_CACHE.delete(userCacheKey);
        if (this._drawerOpen) {
          this._toggleDrawer(false);
        }
      }
    } else if (parsed && !isKnownNonAdmin) {
      const localExisting = readLocalConfigOverride(currentCardId);
      if (
        !localExisting ||
        (Number(parsed.updated_at) || 0) >= (Number(localExisting.updated_at) || 0)
      ) {
        writeLocalConfigOverride(currentCardId, parsed);
      }
    }

    if (
      isKnownNonAdmin &&
      allowLocal &&
      !options.skipUserFetch &&
      this._hydratedUserOwnedKey !== userCacheKey &&
      typeof this._hass?.callWS === "function"
    ) {
      this._hydratedUserOwnedKey = userCacheKey;
      fetchUserOwnedCardStateFromHass(this._hass, currentCardId).then((userNorm) => {
        if (userNorm && this.isConnected && !this._pickerPreviewMode) {
          this._applyIncomingOwnedStatePayload(normId, parsed, { skipUserFetch: true });
        }
      });
    }

    const userCached =
      isKnownNonAdmin && allowLocal ? USER_OWNED_STATE_CACHE.get(userCacheKey) || null : null;
    const bestOwned = allowLocal
      ? pickFresherOwnedPayload(
          parsed,
          pickFresherOwnedPayload(userCached, readLocalConfigOverride(currentCardId))
        )
      : parsed;

    const prevTargetRoom = this._config?.target_room || "all";
    const prevTargetFloor = this._config?.target_floor || "all";
    const prevLockZoom = Boolean(this._config?.lock_zoom);
    const prevLockedZoom = Number(this._config?.locked_zoom ?? DEFAULT_CONFIG.locked_zoom);

    const nextConfig = mergeCardConfigWithOwnedState(
      this._rawIncomingConfig || this._lastIncomingServerConfig || {},
      bestOwned,
      currentCardId
    );
    if (JSON.stringify(nextConfig) === JSON.stringify(this._config)) {
      this._syncAccessControls();
      return;
    }

    this._config = nextConfig;
    this._watchedHassCache = null;
    const nextStartMin = this._config.control_panel
      ? Boolean(this._config.control_panel.start_minimized)
      : null;
    if (nextStartMin !== this._controlPanelLastStartMin) {
      this._controlPanelLastStartMin = nextStartMin;
      this._controlPanelMinimized = Boolean(nextStartMin);
    }
    if (!this._userToggledViewMode) {
      this._explodedMode = this._config.default_view_mode === "exploded";
    }

    const scopeChanged =
      this._config.target_room !== prevTargetRoom ||
      this._config.target_floor !== prevTargetFloor;
    const zoomLockChanged =
      this._config.lock_zoom !== prevLockZoom ||
      (this._config.lock_zoom && Math.abs(this._config.locked_zoom - prevLockedZoom) > 1e-4);

    this._lastHassSignature = "";
    this._applyConfigToView();
    if (scopeChanged || zoomLockChanged || !this._initialFitDone) {
      this._applyInitialCamera();
    }

    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor && typeof liveEditor.setConfig === "function") {
      liveEditor.setConfig(this._config);
    }
  }

  async _ensureRegistryFallback() {
    if (this._registryFetched || !this._hass || typeof this._hass.callWS !== "function") {
      return;
    }
    const hasNativeAreas =
      this._hass.areas && typeof this._hass.areas === "object" && Object.keys(this._hass.areas).length > 0;
    const hasNativeEntities =
      this._hass.entities &&
      typeof this._hass.entities === "object" &&
      Object.keys(this._hass.entities).length > 0;
    const hasNativeDevices =
      this._hass.devices &&
      typeof this._hass.devices === "object" &&
      Object.keys(this._hass.devices).length > 0;
    if (hasNativeAreas && hasNativeEntities && hasNativeDevices) return;

    this._registryFetched = true;
    try {
      const [floorsArr, areasArr, devicesArr, entitiesArr] = await Promise.all([
        this._hass.callWS({ type: "config/floor_registry/list" }).catch(() => []),
        this._hass.callWS({ type: "config/area_registry/list" }).catch(() => []),
        this._hass.callWS({ type: "config/device_registry/list" }).catch(() => []),
        this._hass.callWS({ type: "config/entity_registry/list" }).catch(() => []),
      ]);
      const toMap = (arr, key) => {
        const out = {};
        if (Array.isArray(arr)) {
          for (const item of arr) {
            if (item && item[key]) out[item[key]] = item;
          }
        }
        return out;
      };
      this._registryFallback = {
        floors: toMap(floorsArr, "floor_id"),
        areas: toMap(areasArr, "area_id"),
        devices: toMap(devicesArr, "id"),
        entities: toMap(entitiesArr, "entity_id"),
      };
      this._watchedHassCache = null;
      if (this.isConnected && !this._pickerPreviewMode && !this._gesture) {
        this._lastHassSignature = "";
        this._renderScene();
        if (this._buildMode) {
          if (this._isInspectorControlFocused()) {
            this._pendingInspectorHassSync = true;
          } else {
            this._renderBuildInspector();
          }
        } else {
          this._applyInitialCamera();
        }
        const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
        const vpRect = vp?.getBoundingClientRect();
        if (vpRect && vpRect.width > 0 && vpRect.height > 0) {
          this._initialFitDone = true;
        }
      }
    } catch (_) {
      // Ignore on restricted connections or mock test environments
    }
  }

  _detectMotionRippleTransitions(hass, motionIds = null, prevHass = null) {
    if (!hass?.states) return;
    const ids = Array.isArray(motionIds)
      ? motionIds
      : this._getOrBuildWatchedHassCache(hass).motionIds;
    if (ids.length === 0) return;

    const now = Date.now();
    let triggered = false;
    const prevStates = prevHass?.states;
    const nextStates = hass.states;
    for (let i = 0; i < ids.length; i += 1) {
      const eId = ids[i];
      const st = nextStates[eId];
      if (!st) continue;
      if (prevStates && prevStates[eId] === st && this._lastMotionStates.has(eId)) {
        continue;
      }
      const prev = this._lastMotionStates.get(eId);
      const cur = String(st.state || "off");
      this._lastMotionStates.set(eId, cur);
      if (prev === "off" && cur === "on") {
        this._recentMotionRipples.set(eId, now + 2200);
        triggered = true;
      }
    }
    if (
      triggered &&
      !this._rippleCleanupTimer &&
      (typeof document === "undefined" || !document.hidden)
    ) {
      this._rippleCleanupTimer = setTimeout(() => {
        this._rippleCleanupTimer = null;
        const ts = Date.now();
        for (const [k, exp] of this._recentMotionRipples.entries()) {
          if (exp <= ts) this._recentMotionRipples.delete(k);
        }
        if (this.isConnected && !this._pickerPreviewMode && !this._gesture) {
          this._renderScene();
        }
      }, 2300);
    }
  }

  _computeHassRelevantSignature(hass, precomputedWatchedIds = null) {
    if (!hass) return "no-hass";
    const floors = { ...(this._registryFallback?.floors || {}), ...(hass.floors || {}) };
    const areas = { ...(this._registryFallback?.areas || {}), ...(hass.areas || {}) };
    const entities = { ...(this._registryFallback?.entities || {}), ...(hass.entities || {}) };
    const devices = { ...(this._registryFallback?.devices || {}), ...(hass.devices || {}) };
    const states = hass.states || {};

    const sortedRel = Array.isArray(precomputedWatchedIds)
      ? precomputedWatchedIds
      : this._getOrBuildWatchedHassCache(hass).watchedIds;

    const parts = [
      `U:${Boolean(hass.user)}:${hass.user?.id || ""}:${isHassAdminUser(hass)}:${
        hass.locale?.language || ""
      }`,
    ];
    for (const f of Object.values(floors)) {
      if (f?.floor_id) parts.push(`F:${f.floor_id}:${f.name}:${f.level}`);
    }
    for (const a of Object.values(areas)) {
      if (a?.area_id) {
        parts.push(
          `A:${a.area_id}:${a.name}:${a.floor_id || ""}:${a.temperature_entity_id || ""}:${
            a.humidity_entity_id || ""
          }`
        );
      }
    }

    for (const eId of sortedRel) {
      const reg = entities[eId];
      if (reg && !reg.disabled_by) {
        const areaId = reg.area_id || (reg.device_id && devices[reg.device_id]?.area_id) || "";
        parts.push(
          `R:${eId}:${areaId}:${reg.name || ""}:${reg.icon || ""}:${reg.original_icon || ""}:${
            reg.hidden ? "1" : "0"
          }`
        );
      }
      const st = states[eId];
      if (!st) {
        parts.push(`S:${eId}:missing`);
        continue;
      }
      const a = st.attributes || {};
      const rgb = Array.isArray(a.rgb_color) ? a.rgb_color.join(",") : "";
      parts.push(
        `S:${eId}:${st.state}:${a.friendly_name || ""}:${a.icon || ""}:${
          a.device_class || ""
        }:${a.area_id || ""}:${a.brightness ?? ""}:${rgb}:${
          a.color_temp_kelvin ?? ""
        }:${a.hvac_action ?? ""}:${a.current_temperature ?? ""}:${a.temperature ?? ""}:${
          a.current_humidity ?? ""
        }:${a.humidity ?? ""}:${a.current_position ?? ""}`
      );
    }
    parts.sort();
    return parts.join("|");
  }

  _clearPendingIconProbes() {
    if (this._iconRefreshTimer) {
      clearTimeout(this._iconRefreshTimer);
      this._iconRefreshTimer = null;
    }
    if (!this._pendingIconProbes) return;
    for (const entry of this._pendingIconProbes.values()) {
      for (const tid of entry.timers || []) {
        clearTimeout(tid);
      }
      try {
        entry.el?.remove?.();
      } catch (_) {
        // Ignore
      }
    }
    this._pendingIconProbes.clear();
  }

  _resolveEntityPinIconSpec(ent) {
    const fallbackSpec = {
      path: MDI_PATHS[ent?.iconKey] || MDI_PATHS.sensor,
      secondaryPath: null,
      viewBox: "0 0 24 24",
    };
    if (!ent || ent.isDemo || String(ent.entity_id || "").startsWith("demo.")) {
      return fallbackSpec;
    }

    const hasHaIcon =
      typeof customElements !== "undefined" && Boolean(customElements.get("ha-icon"));
    const hasHaStateIcon =
      typeof customElements !== "undefined" && Boolean(customElements.get("ha-state-icon"));
    const stateObj = this._hass?.states?.[ent.entity_id] || null;

    let cacheKey = null;
    let mode = null;
    if (ent.icon) {
      cacheKey = `icon:${ent.icon}`;
      mode = hasHaIcon ? "icon" : null;
    } else if (hasHaStateIcon && stateObj) {
      cacheKey = `state:${ent.entity_id}:${ent.deviceClass || ""}:${ent.state || ""}`;
      mode = "state";
    }

    if (!cacheKey) return fallbackSpec;

    if (HA_RESOLVED_ICON_CACHE.has(cacheKey)) {
      return HA_RESOLVED_ICON_CACHE.get(cacheKey) || fallbackSpec;
    }

    if (
      mode &&
      this.isConnected &&
      !this._pickerPreviewMode &&
      typeof document !== "undefined" &&
      !document.hidden
    ) {
      this._queueHaIconProbe(cacheKey, mode, ent, stateObj);
    }
    return fallbackSpec;
  }

  _queueHaIconProbe(cacheKey, mode, ent, stateObj) {
    if (!this._pendingIconProbes || this._pendingIconProbes.has(cacheKey)) return;
    if (this._pendingIconProbes.size >= 64) return;
    const host = this.shadowRoot?.querySelector('[data-role="ha-icon-probe-host"]');
    if (!host) return;

    const el =
      mode === "icon"
        ? document.createElement("ha-icon")
        : document.createElement("ha-state-icon");
    if (mode === "icon") {
      el.icon = ent.icon;
      el.setAttribute("icon", ent.icon);
    } else {
      el.hass = this._hass;
      el.stateObj = stateObj;
    }
    host.appendChild(el);

    const timers = new Set();
    const entry = { el, timers };
    this._pendingIconProbes.set(cacheKey, entry);

    const finalize = (resolvedSpec) => {
      if (!this._pendingIconProbes.has(cacheKey)) return;
      for (const tid of timers) {
        clearTimeout(tid);
      }
      timers.clear();
      try {
        el.remove();
      } catch (_) {
        // Ignore
      }
      this._pendingIconProbes.delete(cacheKey);
      HA_RESOLVED_ICON_CACHE.set(cacheKey, resolvedSpec || null);
      if (resolvedSpec?.path && this.isConnected && !this._pickerPreviewMode) {
        if (!this._iconRefreshTimer) {
          this._iconRefreshTimer = setTimeout(() => {
            this._iconRefreshTimer = null;
            if (!this.isConnected || this._pickerPreviewMode) return;
            if (this._pointers.size > 0 || this._gesture) {
              this._pendingStateRender = true;
            } else {
              this._renderScene();
            }
          }, 16);
        }
      }
    };

    const delays = [0, 20, 75, 220, 600, 1400];
    delays.forEach((delay, idx) => {
      const tid = setTimeout(() => {
        timers.delete(tid);
        if (!this._pendingIconProbes.has(cacheKey)) return;
        const spec = extractSvgSpecFromHaIconElement(el);
        if (spec?.path) {
          finalize(spec);
        } else if (idx === delays.length - 1) {
          finalize(null);
        }
      }, delay);
      timers.add(tid);
    });
  }

  _getActiveConfig() {
    return this._buildMode && this._workingConfig ? this._workingConfig : this._config;
  }

  _getCardHeight() {
    const raw = Number(this._config.card_height ?? DEFAULT_CONFIG.card_height);
    if (!Number.isFinite(raw)) return DEFAULT_CONFIG.card_height;
    return Math.min(900, Math.max(260, raw));
  }

  _isCurrentUserAdmin() {
    return isHassAdminUser(this._hass);
  }

  _isCastContext() {
    let node = this;
    while (node) {
      const tag = node.tagName ? node.tagName.toUpperCase() : "";
      if (tag === "HC-LOVELACE" || tag === "HC-MAIN") {
        return true;
      }
      const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
      if (node.parentElement) {
        node = node.parentElement;
      } else if (root && root !== document && root.host) {
        node = root.host;
      } else {
        node = null;
      }
    }

    if (typeof document !== "undefined" && document.querySelector?.("hc-main, hc-lovelace")) {
      return true;
    }

    const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
    return ua.includes("CrKey") || ua.includes("Fuchsia");
  }

  _canShowSettingsGear() {
    if (this._pickerPreviewMode || this._isCastContext()) {
      return false;
    }
    const vis = this._config?.gear_visibility || DEFAULT_CONFIG.gear_visibility;
    if (vis === "hidden") return false;
    if (this._isCurrentUserAdmin()) {
      return true;
    }
    const isLocked = Boolean(this._config?.admin_lock !== false);
    if (isLocked && !HAS_USER_SPECIFIC_SETTINGS) {
      return false;
    }
    return vis === "everyone";
  }

  _canEnterBuildMode() {
    if (this._pickerPreviewMode || this._isCastContext()) {
      return false;
    }
    if (this._hass && this._hass.user) {
      return isHassAdminUser(this._hass);
    }
    return true;
  }

  _canShowBuildButton() {
    if (this._pickerPreviewMode || this._isCastContext()) {
      return false;
    }
    const activeCfg = this._getActiveConfig();
    if (activeCfg.enable_build_button === false) {
      return false;
    }
    if (!this._hass || !this._hass.user) {
      return false;
    }
    return this._isCurrentUserAdmin();
  }

  _syncAccessControls() {
    if (!this._domBuilt) return;
    const gearBtn = this.shadowRoot?.querySelector('[data-role="settings-gear"]');
    const showGear = this._canShowSettingsGear();
    if (gearBtn) {
      gearBtn.hidden = !showGear;
      gearBtn.dataset.hidden = String(!showGear);
    }
    if (!showGear && this._drawerOpen) {
      this._toggleDrawer(false);
    }
    const buildBar = this.shadowRoot?.querySelector('[data-role="build-toolbar"]');
    if (buildBar) {
      buildBar.dataset.noGear = String(!showGear);
    }
    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor) {
      liveEditor.hass = this._hass;
      if (typeof liveEditor.setConfig === "function") {
        liveEditor.setConfig(this._config);
      }
    }
  }

  _isInsideCardPicker() {
    let node = this;
    while (node) {
      const tag = node.tagName ? node.tagName.toUpperCase() : "";
      if (tag === "HUI-CARD-PICKER" || tag.endsWith("-CARD-PICKER")) {
        return true;
      }
      const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
      if (node.parentElement) {
        node = node.parentElement;
      } else if (root && root !== document && root.host) {
        node = root.host;
      } else {
        node = null;
      }
    }
    return false;
  }

  _isInsideEditDialog() {
    let node = this;
    while (node) {
      const tag = node.tagName ? node.tagName.toUpperCase() : "";
      if (tag === "HUI-DIALOG-EDIT-CARD" || tag === "HA-DIALOG" || tag === "HUI-CARD-PREVIEW") {
        return true;
      }
      const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
      if (node.parentElement) {
        node = node.parentElement;
      } else if (root && root !== document && root.host) {
        node = root.host;
      } else {
        node = null;
      }
    }
    return false;
  }

  _isFullHeightActive() {
    if (this._pickerPreviewMode || this._editPreview || this._isInsideEditDialog()) {
      return false;
    }

    const mode = this._config.height_mode || "auto";
    if (mode === "fullscreen") return true;
    if (mode === "fixed") return false;

    if (this._isPanel || this.hasAttribute("ispanel") || this._isCastContext()) {
      return true;
    }

    let node = this;
    while (node) {
      if (node !== this && node.isPanel === true) {
        return true;
      }
      const tag = node.tagName ? node.tagName.toUpperCase() : "";
      if (tag === "HUI-PANEL-VIEW") {
        return true;
      }
      const root = typeof node.getRootNode === "function" ? node.getRootNode() : null;
      if (node.parentElement) {
        node = node.parentElement;
      } else if (root && root !== document && root.host) {
        node = root.host;
      } else {
        node = null;
      }
    }

    return false;
  }

  _applyFullscreenHeight(viewport) {
    const fullHeight = this._isFullHeightActive();
    this.dataset.fullscreen = String(fullHeight);
    if (!viewport) return;

    if (!fullHeight) {
      viewport.style.height = `${this._getCardHeight()}px`;
      return;
    }

    viewport.style.height = "";

    if (this.isConnected && typeof window !== "undefined" && window.innerHeight > 0) {
      const hostRect = this.getBoundingClientRect();
      const pageTop = hostRect.top + (window.scrollY || 0);
      if (hostRect.width > 0 && pageTop >= 0 && pageTop <= 160) {
        const exactH = Math.max(220, Math.floor(window.innerHeight - pageTop));
        viewport.style.height = `${exactH}px`;
      }
    }
  }

  _applyPickerPreviewMode() {
    if (!this._domBuilt) return;
    this.dataset.fullscreen = "false";
    const viewport = this.shadowRoot.querySelector('[data-role="viewport"]');
    if (viewport) {
      viewport.style.height = "180px";
    }
    const pickerTitle = this.shadowRoot.querySelector('[data-role="picker-title"]');
    if (pickerTitle) {
      pickerTitle.textContent = this._config.title || CARD_TITLE;
    }
  }

  _syncViewportResponsiveTier(viewport = null, widthOverride = null, heightOverride = null) {
    const vp = viewport || this.shadowRoot?.querySelector('[data-role="viewport"]');
    if (!vp) return;
    const rect =
      Number(widthOverride) > 0 && Number(heightOverride) > 0
        ? { width: Number(widthOverride), height: Number(heightOverride) }
        : vp.getBoundingClientRect();
    const w =
      Number(rect?.width) ||
      (typeof window !== "undefined" ? Number(window.innerWidth) || 640 : 640);
    const h = Number(rect?.height) || this._getCardHeight();
    const tier = w <= 520 ? "mobile" : w < 920 ? "tablet" : "desktop";
    const isShort = h > 0 && h <= 430;
    const prevTier = vp.dataset.vpTier;
    const prevShort = vp.dataset.vpShort;
    const prevWideBuild = (this._lastViewportSize?.width || 0) >= 620;
    const nextWideBuild = w >= 620;
    const prevMidBuild = (this._lastViewportSize?.width || 0) >= 520;
    const nextMidBuild = w >= 520;
    vp.dataset.vpTier = tier;
    vp.dataset.vpShort = String(isShort);
    this._lastViewportSize = { width: w, height: h };
    if (
      (prevTier !== tier ||
        prevShort !== String(isShort) ||
        prevWideBuild !== nextWideBuild ||
        prevMidBuild !== nextMidBuild) &&
      this._latestModel
    ) {
      this._renderControlPanel(this._latestModel, this._getActiveConfig());
    }
  }

  _isOverlayFocusedWhileOpen() {
    const openModal = this.shadowRoot?.querySelector("dialog[open]");
    if (openModal && typeof openModal.matches === "function" && openModal.matches(":focus-within")) {
      return true;
    }
    const drawer = this.shadowRoot?.querySelector('[data-role="settings-drawer"]');
    if (drawer && drawer.dataset.open === "true") {
      if (typeof drawer.matches === "function" && drawer.matches(":focus-within")) {
        return true;
      }
      const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
      if (liveEditor?.shadowRoot?.activeElement) {
        return true;
      }
    }
    const insp = this.shadowRoot?.querySelector('[data-role="inspector-panel"]');
    if (insp && insp.dataset.hidden !== "true" && this._isInspectorControlFocused()) {
      return true;
    }
    return false;
  }

  _handleViewportEnvironmentChange() {
    if (!this._domBuilt || this._pickerPreviewMode) return;
    if (this._isOverlayFocusedWhileOpen()) return;
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    this._applyFullscreenHeight(viewport);
    this._syncViewportResponsiveTier(viewport);
    this._updateCameraTransformOnly();
  }

  _setupResizeObserver() {
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    if (!viewport) return;
    this._syncViewportResponsiveTier(viewport);
    if (typeof ResizeObserver === "function" && !this._resizeObserver) {
      this._resizeObserver = new ResizeObserver((entries) => {
        const entry = entries && entries[0];
        const cr = entry?.contentRect || viewport.getBoundingClientRect();
        const w = Number(cr?.width || 0);
        const h = Number(cr?.height || 0);
        if (w <= 0 || h <= 0) {
          if (this._initialFitDone) {
            this._reopenNeedsCameraReset = true;
          }
          return;
        }
        this._syncViewportResponsiveTier(viewport, w, h);
        if (!this._initialFitDone || (this._reopenNeedsCameraReset && !this._buildMode)) {
          this._applyInitialCamera();
          this._initialFitDone = true;
          this._reopenNeedsCameraReset = false;
        }
      });
      this._resizeObserver.observe(viewport);
    }
  }

  _buildShadowDOM() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          min-width: 0;
          color-scheme: dark;
          --fs-bg: var(--ha-card-background, var(--card-background-color, #0f172a));
          --fs-text: #f8fafc;
          --fs-muted: #cbd5e1;
          --fs-accent: var(--primary-color, #38bdf8);
          --fs-divider: rgba(148, 163, 184, 0.34);
          --fs-panel-bg: rgba(15, 23, 42, 0.96);
          --fs-input-bg: #1e293b;
          --fs-panel-text: #f8fafc;
          --fs-label-text: #e2e8f0;
          --fs-muted-text: #cbd5e1;
          --fs-input-border: rgba(148, 163, 184, 0.42);
          --fs-floor-fill: color-mix(in srgb, var(--fs-text) 5%, var(--fs-bg));
          --fs-floor-hover: color-mix(in srgb, var(--fs-accent) 14%, var(--fs-bg));
          --fs-wall-back: color-mix(in srgb, var(--fs-text) 11%, var(--fs-bg));
          --fs-wall-stroke: color-mix(in srgb, var(--fs-text) 48%, transparent);
          --fs-wall-shared: color-mix(in srgb, var(--fs-text) 36%, transparent);
          --fs-grid-line: color-mix(in srgb, var(--fs-text) 9%, transparent);
          --fs-pill-bg: rgba(15, 23, 42, 0.9);
          --fs-pin-bg: color-mix(in srgb, var(--fs-bg) 92%, var(--fs-text));
        }
        :host([data-surface-theme="light"]) {
          color-scheme: light;
          --fs-text: #0f172a;
          --fs-muted: #334155;
          --fs-accent: var(--primary-color, #0284c7);
          --fs-divider: rgba(100, 116, 139, 0.3);
          --fs-panel-bg: rgba(255, 255, 255, 0.97);
          --fs-input-bg: #f8fafc;
          --fs-panel-text: #0f172a;
          --fs-label-text: #1e293b;
          --fs-muted-text: #334155;
          --fs-input-border: rgba(100, 116, 139, 0.42);
          --fs-pill-bg: rgba(255, 255, 255, 0.92);
        }
        :host([data-fullscreen="true"]) {
          display: block;
          width: 100%;
          height: 100%;
        }
        ha-card {
          position: relative;
          overflow: hidden;
          min-width: 0;
          min-height: 220px;
          border-radius: var(--ha-card-border-radius, 16px);
          background: var(--fs-bg);
          color: var(--fs-text);
          user-select: none;
          -webkit-user-select: none;
          font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
        }
        :host([data-fullscreen="true"]) ha-card {
          width: 100%;
          height: 100%;
          border-radius: 0;
          border: none;
          box-shadow: none;
        }
        ha-icon {
          --mdc-icon-size: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        button:focus-visible,
        select:focus-visible,
        input:focus-visible {
          outline: 2px solid var(--fs-accent);
          outline-offset: 2px;
        }
        .viewport {
          position: relative;
          width: 100%;
          height: 520px;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--fs-accent) 8%, transparent), transparent 70%),
            var(--fs-bg);
        }
        :host([data-fullscreen="true"]) .viewport {
          width: 100%;
          height: calc(100vh - var(--header-height, 0px));
          height: calc(100dvh - var(--header-height, 0px));
          min-height: 100%;
        }
        :host([data-picker-preview="true"]) .viewport {
          height: 180px !important;
          min-height: 180px;
        }
        :host([data-picker-preview="true"]) .iso-svg,
        :host([data-picker-preview="true"]) .top-header,
        :host([data-picker-preview="true"]) .utility-bar,
        :host([data-picker-preview="true"]) .build-toolbar,
        :host([data-picker-preview="true"]) .parts-box,
        :host([data-picker-preview="true"]) .placement-banner,
        :host([data-picker-preview="true"]) .inspector-panel,
        :host([data-picker-preview="true"]) .control-panel-hud,
        :host([data-picker-preview="true"]) .corner-snap-overlay,
        :host([data-picker-preview="true"]) .settings-gear-btn {
          display: none !important;
        }
        .picker-preview {
          display: none;
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--fs-accent) 14%, var(--fs-bg)), var(--fs-bg));
          pointer-events: none;
        }
        :host([data-picker-preview="true"]) .picker-preview {
          display: flex;
        }
        .picker-preview svg {
          width: 100%;
          height: 100%;
          display: block;
        }
        .picker-badge {
          position: absolute;
          inset-inline-start: 14px;
          bottom: 12px;
          padding: 4px 10px;
          border-radius: 999px;
          background: var(--fs-pill-bg);
          border: 1px solid var(--fs-divider);
          color: var(--fs-panel-text);
          font-size: 12px;
          font-weight: 600;
        }
        .iso-svg {
          display: block;
          width: 100%;
          height: 100%;
          touch-action: none;
          cursor: grab;
        }
        .iso-svg[data-panning="true"] {
          cursor: grabbing;
        }
        .iso-svg[data-placing="true"] {
          cursor: crosshair;
        }
        .front-wall {
          pointer-events: none !important;
        }
        .room-floor {
          transition: fill 0.16s ease, stroke 0.16s ease;
          cursor: pointer;
        }
        .entity-pin {
          cursor: pointer;
        }
        :host([data-build="true"]) .entity-pin[data-draggable="true"] {
          cursor: move;
        }
        .resize-handle {
          cursor: nwse-resize;
        }
        .wall-hit-quad {
          cursor: pointer;
          fill: transparent;
          stroke: transparent;
          stroke-width: 1.5;
          transition: fill 0.12s ease, stroke 0.12s ease;
        }
        .wall-hit-quad:hover {
          fill: rgba(56, 189, 248, 0.18);
          stroke: var(--fs-accent);
        }
        .wall-hit-quad[data-selected="true"] {
          fill: rgba(56, 189, 248, 0.26);
          stroke: var(--fs-accent);
          stroke-width: 2.1;
        }
        .wall-hit-quad[data-hidden-wall="true"] {
          fill: none;
          pointer-events: stroke;
          stroke: rgba(56, 189, 248, 0.01);
          stroke-width: 15;
          stroke-linecap: round;
        }
        .wall-hit-quad[data-hidden-wall="true"]:hover {
          fill: none;
          stroke: rgba(56, 189, 248, 0.28);
          stroke-width: 13;
        }
        .wall-hit-quad[data-hidden-wall="true"][data-selected="true"] {
          fill: none;
          stroke: rgba(56, 189, 248, 0.36);
          stroke-width: 13;
        }
        .small-room-select-hit {
          cursor: pointer;
        }
        .small-room-select-hit:hover .small-room-ring {
          stroke: var(--fs-accent);
          fill: rgba(56, 189, 248, 0.28);
        }
        .move-badge-svg {
          cursor: pointer;
        }
        .move-badge-svg:hover rect {
          stroke: #10b981;
          fill: rgba(16, 185, 129, 0.24);
        }
        @keyframes fsRippleExpand {
          0% { transform: scale(0.55); opacity: 0.85; }
          100% { transform: scale(2.35); opacity: 0; }
        }
        .motion-ripple {
          transform-box: fill-box;
          transform-origin: center;
          animation: fsRippleExpand 1.8s ease-out infinite;
          pointer-events: none;
        }
        @keyframes fsMediaPulse {
          0%, 100% { stroke-opacity: 0.35; }
          50% { stroke-opacity: 0.95; }
        }
        .media-ring {
          animation: fsMediaPulse 1.8s ease-in-out infinite;
          pointer-events: none;
        }
        .top-header {
          position: absolute;
          top: 12px;
          inset-inline-start: 14px;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }
        .top-header[data-hidden="true"] {
          display: none;
        }
        .header-pill {
          padding: 5px 12px;
          border-radius: 999px;
          background: var(--fs-pill-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--fs-divider);
          font-size: 13px;
          font-weight: 600;
          color: var(--fs-panel-text);
          letter-spacing: 0.01em;
        }
        .demo-tag {
          padding: 4px 9px;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.16);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: var(--fs-accent);
          font-size: 11px;
          font-weight: 600;
        }
        .utility-bar {
          position: absolute;
          inset-inline-start: 14px;
          bottom: 14px;
          z-index: 5;
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          padding: 5px 7px;
          border-radius: 999px;
          background: var(--fs-pill-bg);
          backdrop-filter: blur(12px);
          border: 1px solid var(--fs-divider);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
        }
        .pill-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          min-width: 32px;
          height: 32px;
          padding: 0 9px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--fs-panel-text);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pill-btn:hover {
          background: color-mix(in srgb, var(--fs-panel-text) 10%, transparent);
        }
        .pill-btn[data-active="true"] {
          background: color-mix(in srgb, var(--fs-accent) 20%, transparent);
          border-color: color-mix(in srgb, var(--fs-accent) 55%, transparent);
          color: var(--fs-accent);
        }
        .pill-btn:disabled {
          opacity: 0.38;
          cursor: default;
        }
        .pill-btn ha-icon {
          --mdc-icon-size: 16px;
        }
        .floor-select {
          height: 30px;
          padding: 0 8px;
          border-radius: 999px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        .build-toolbar {
          position: absolute;
          top: 12px;
          inset-inline-end: 54px;
          z-index: 6;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .build-toolbar[data-no-gear="true"] {
          inset-inline-end: 12px;
        }
        .build-chip-bar {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 6px;
          border-radius: 999px;
          background: var(--fs-pill-bg);
          backdrop-filter: blur(12px);
          border: 1px solid var(--fs-divider);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
        }
        .btn-save {
          background: var(--fs-accent) !important;
          color: #020617 !important;
        }
        .btn-save-lock {
          background: rgba(16, 185, 129, 0.2) !important;
          border-color: rgba(16, 185, 129, 0.58) !important;
          color: #34d399 !important;
        }
        :host([data-surface-theme="light"]) .btn-save-lock {
          color: #047857 !important;
          background: rgba(16, 185, 129, 0.15) !important;
        }
        /* Left-Side Parts Box Dock */
        .parts-box {
          position: absolute;
          inset-inline-start: 12px;
          top: 52px;
          max-height: calc(100% - 110px);
          z-index: 7;
          width: 118px;
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          background: var(--fs-panel-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--fs-divider);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.26);
          overflow: hidden;
          user-select: none;
        }
        .parts-box[data-hidden="true"] {
          display: none;
        }
        .parts-box[data-collapsed="true"] {
          width: auto;
          max-height: none;
        }
        .parts-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          padding: 8px 9px;
          border-bottom: 1px solid var(--fs-divider);
        }
        .parts-title {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--fs-label-text);
        }
        .parts-body {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          padding: 7px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .parts-box[data-collapsed="true"] .parts-body,
        .parts-box[data-collapsed="true"] .parts-toggles {
          display: none;
        }
        .parts-toggles {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 7px 8px 8px;
          border-top: 1px solid var(--fs-divider);
          background: color-mix(in srgb, var(--fs-input-bg) 55%, transparent);
        }
        .parts-toggle-row {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 600;
          color: var(--fs-label-text);
          cursor: pointer;
          line-height: 1.2;
        }
        .parts-toggle-row ha-icon {
          --mdc-icon-size: 13px;
          color: var(--fs-muted-text);
        }
        .parts-toggle-row input[type="checkbox"] {
          width: 14px;
          height: 14px;
          margin: 0;
          accent-color: var(--fs-accent);
          cursor: pointer;
          flex-shrink: 0;
        }
        .parts-toggle-row span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .part-card {
          position: relative;
          appearance: none;
          width: 100%;
          padding: 6px 6px 5px;
          border-radius: 10px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          cursor: pointer;
          touch-action: none;
          transition: border-color 0.14s ease, transform 0.12s ease, background 0.14s ease;
        }
        .part-card:hover {
          border-color: var(--fs-accent);
          transform: translateY(-1px);
        }
        .part-card[data-active="true"] {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.16);
          box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.45);
        }
        .part-glyph {
          position: relative;
          width: 68px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .part-glyph svg {
          width: 68px;
          height: 36px;
          display: block;
        }
        .part-plus {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 19px;
          height: 19px;
          border-radius: 50%;
          background: var(--fs-accent);
          color: #020617;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
        }
        .part-plus ha-icon {
          --mdc-icon-size: 13px;
        }
        .part-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--fs-label-text);
          text-align: center;
          line-height: 1.15;
        }
        .parts-subhead {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--fs-muted-text);
          margin-top: 4px;
          padding: 2px 2px 0;
        }
        .area-part-chip {
          appearance: none;
          width: 100%;
          padding: 5px 7px;
          border-radius: 8px;
          border: 1px solid color-mix(in srgb, var(--fs-accent) 50%, transparent);
          background: color-mix(in srgb, var(--fs-accent) 14%, var(--fs-input-bg));
          color: var(--fs-panel-text);
          font-size: 11px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          cursor: pointer;
          touch-action: none;
          text-align: start;
        }
        .area-part-chip:hover {
          border-color: var(--fs-accent);
        }
        .area-part-chip ha-icon {
          --mdc-icon-size: 14px;
        }
        .area-part-chip span:first-child {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        /* Active Red / Green Placement Status Banner */
        .placement-banner {
          position: absolute;
          top: 52px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 8;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: var(--fs-panel-bg);
          backdrop-filter: blur(14px);
          border: 1.5px solid var(--fs-divider);
          color: var(--fs-panel-text);
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
          max-width: calc(100% - 260px);
          white-space: nowrap;
        }
        .placement-banner[data-hidden="true"] {
          display: none;
        }
        .placement-banner[data-valid="true"] {
          border-color: #10b981;
        }
        .placement-banner[data-valid="false"] {
          border-color: #ef4444;
        }
        @keyframes fsRejectShake {
          0%, 100% { transform: translateX(-50%); }
          25% { transform: translateX(calc(-50% - 6px)); }
          75% { transform: translateX(calc(-50% + 6px)); }
        }
        .placement-banner[data-shake="true"] {
          animation: fsRejectShake 0.24s ease;
        }
        .status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .status-dot[data-valid="true"] {
          background: #10b981;
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.8);
        }
        .status-dot[data-valid="false"] {
          background: #ef4444;
          box-shadow: 0 0 8px rgba(239, 68, 68, 0.8);
        }
        .banner-btn {
          appearance: none;
          width: 26px;
          height: 26px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          cursor: pointer;
          flex-shrink: 0;
        }
        .banner-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        .banner-btn.confirm {
          background: #10b981;
          border-color: #10b981;
          color: #022c22;
        }
        .banner-btn.confirm:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        /* Right Detail Inspector */
        .inspector-panel {
          position: absolute;
          inset-inline-end: 12px;
          top: 54px;
          bottom: 14px;
          z-index: 7;
          width: min(312px, calc(100% - 24px));
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          background: var(--fs-panel-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--fs-divider);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28);
          color: var(--fs-panel-text);
          overflow: hidden;
          user-select: auto;
        }
        .inspector-panel[data-hidden="true"] {
          display: none;
        }
        .insp-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding: 10px 12px;
          border-bottom: 1px solid var(--fs-divider);
        }
        .insp-title {
          font-size: 13px;
          font-weight: 700;
          color: var(--fs-panel-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .insp-room-switcher {
          flex: 1;
          min-width: 0;
          max-width: 178px;
          padding: 4px 7px;
          border-radius: 7px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
        }
        .insp-room-switcher:focus {
          border-color: var(--fs-accent);
        }
        .insp-room-switcher option,
        .insp-room-switcher optgroup {
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
        }
        .move-trigger-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          min-width: 28px;
          height: 26px;
          padding: 0 8px;
          border-radius: 999px;
          border: 1px solid rgba(16, 185, 129, 0.6);
          background: rgba(16, 185, 129, 0.16);
          color: #34d399;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
        }
        .move-trigger-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        :host([data-surface-theme="light"]) .move-trigger-btn {
          color: #047857;
          background: rgba(16, 185, 129, 0.14);
        }
        .move-trigger-btn:hover {
          background: rgba(16, 185, 129, 0.26);
        }
        .insp-body {
          flex: 1;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          padding: 10px 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .insp-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .insp-field {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 11.5px;
          font-weight: 600;
          color: var(--fs-label-text);
        }
        .insp-field label,
        .insp-field span {
          color: var(--fs-label-text);
        }
        .insp-field input,
        .insp-field select {
          width: 100%;
          box-sizing: border-box;
          padding: 6px 8px;
          border-radius: 7px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 12px;
          font-weight: 500;
        }
        .insp-field select option {
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
        }
        .seg-group {
          display: flex;
          gap: 4px;
        }
        .seg-btn {
          flex: 1;
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 5px 6px;
          border-radius: 7px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .seg-btn ha-icon {
          --mdc-icon-size: 14px;
        }
        .seg-btn[data-active="true"] {
          background: color-mix(in srgb, var(--fs-accent) 22%, var(--fs-input-bg));
          border-color: var(--fs-accent);
          color: var(--fs-accent);
        }
        .entity-group-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--fs-muted-text);
          margin-top: 4px;
        }
        .section-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          margin-top: 5px;
        }
        .section-header-row .entity-group-title {
          margin-top: 0;
        }
        .ceiling-layout-select {
          padding: 2px 5px;
          border-radius: 6px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 10.5px;
          font-weight: 600;
          max-width: 146px;
          cursor: pointer;
        }
        .insp-toggles-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 8px 10px;
          border-radius: 9px;
          background: var(--fs-input-bg);
          border: 1px solid var(--fs-divider);
        }
        .insp-toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--fs-label-text);
          cursor: pointer;
        }
        .insp-toggle-row input[type="checkbox"] {
          margin: 0;
          cursor: pointer;
          accent-color: var(--fs-accent);
        }
        .insp-toggle-hint {
          font-size: 11px;
          font-weight: 600;
          color: var(--fs-muted-text);
          margin-inline-start: 4px;
        }
        .entity-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          padding: 5px 6px;
          border-radius: 8px;
          background: var(--fs-input-bg);
          border: 1px solid var(--fs-divider);
          font-size: 12px;
        }
        .entity-row-name {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: var(--fs-panel-text);
        }
        .entity-kind-badge {
          display: inline-flex;
          align-items: center;
          padding: 1px 5px;
          border-radius: 999px;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.02em;
          background: color-mix(in srgb, var(--fs-accent) 16%, var(--fs-panel-bg));
          border: 1px solid color-mix(in srgb, var(--fs-accent) 42%, var(--fs-divider));
          color: var(--fs-panel-text);
          flex-shrink: 0;
        }
        .order-btn-group {
          display: inline-flex;
          gap: 2px;
          flex-shrink: 0;
        }
        .order-btn {
          appearance: none;
          width: 22px;
          height: 22px;
          padding: 0;
          border-radius: 5px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-panel-bg);
          color: var(--fs-panel-text);
          line-height: 1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .order-btn ha-icon {
          --mdc-icon-size: 13px;
        }
        .order-btn:hover:not(:disabled) {
          border-color: var(--fs-accent);
          color: var(--fs-accent);
        }
        .order-btn:disabled {
          opacity: 0.3;
          cursor: default;
        }
        .elev-select {
          padding: 2px 3px;
          border-radius: 6px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-panel-bg);
          color: var(--fs-panel-text);
          font-size: 11px;
          max-width: 78px;
        }
        .icon-btn {
          appearance: none;
          width: 25px;
          height: 25px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--fs-panel-text);
          cursor: pointer;
          flex-shrink: 0;
        }
        .icon-btn:hover {
          background: color-mix(in srgb, var(--fs-panel-text) 12%, transparent);
        }
        .icon-btn ha-icon {
          --mdc-icon-size: 16px;
        }
        .delete-entity-btn {
          color: var(--fs-muted-text);
          transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
        }
        .delete-entity-btn:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.14);
          border-color: rgba(239, 68, 68, 0.38);
        }
        .lookup-box {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .lookup-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .lookup-input-wrap input {
          padding-inline-end: 26px;
        }
        .lookup-clear-btn {
          position: absolute;
          inset-inline-end: 4px;
          width: 20px;
          height: 20px;
        }
        .lookup-clear-btn ha-icon {
          --mdc-icon-size: 14px;
        }
        .lookup-results {
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-height: 210px;
          overflow-y: auto;
          padding: 5px;
          border-radius: 9px;
          background: var(--fs-panel-bg);
          border: 1px solid color-mix(in srgb, var(--fs-accent) 45%, var(--fs-divider));
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
        }
        .lookup-empty {
          font-size: 11.5px;
          color: var(--fs-muted-text);
          padding: 4px 6px;
        }
        .lookup-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding: 5px 7px;
          border-radius: 7px;
          background: var(--fs-input-bg);
          border: 1px solid var(--fs-divider);
        }
        .lookup-item:hover {
          border-color: color-mix(in srgb, var(--fs-accent) 55%, var(--fs-divider));
        }
        .lookup-item-meta {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .lookup-item-title-row {
          display: flex;
          align-items: center;
          gap: 4px;
          min-width: 0;
        }
        .lookup-item-name {
          font-size: 12px;
          font-weight: 600;
          line-height: 1.3;
          color: var(--fs-panel-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .lookup-item-id {
          font-size: 10.5px;
          line-height: 1.4;
          padding-bottom: 1px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          color: var(--fs-muted-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .lookup-area-badge {
          background: rgba(16, 185, 129, 0.16);
          border-color: rgba(16, 185, 129, 0.45);
          color: #34d399;
        }
        :host([data-surface-theme="light"]) .lookup-area-badge {
          color: #047857;
        }
        .lookup-add-btn {
          appearance: none;
          width: 26px;
          height: 26px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          border: 1px solid color-mix(in srgb, var(--fs-accent) 55%, transparent);
          background: color-mix(in srgb, var(--fs-accent) 18%, var(--fs-panel-bg));
          color: var(--fs-accent);
          cursor: pointer;
          flex-shrink: 0;
        }
        .lookup-add-btn ha-icon {
          --mdc-icon-size: 16px;
        }
        .lookup-add-btn:hover {
          background: var(--fs-accent);
          color: #020617;
        }
        .action-cycle-btn {
          width: 24px;
          height: 24px;
          border: 1px dashed transparent;
          opacity: 0.72;
          transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, opacity 0.14s ease;
        }
        .action-cycle-btn ha-icon {
          --mdc-icon-size: 14px;
        }
        .action-cycle-btn:hover {
          opacity: 1;
          border-color: var(--fs-input-border);
        }
        .action-cycle-btn[data-overridden="true"] {
          opacity: 1;
          border-style: solid;
          border-color: var(--fs-accent);
          background: color-mix(in srgb, var(--fs-accent) 18%, transparent);
          color: var(--fs-accent);
        }
        .action-cycle-btn[data-overridden="true"][data-action-mode="none"] {
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.16);
          color: #fbbf24;
        }
        :host([data-surface-theme="light"]) .action-cycle-btn[data-overridden="true"][data-action-mode="none"] {
          color: #b45309;
        }
        .danger-btn {
          appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 8px;
          border: 1px solid rgba(239, 68, 68, 0.55);
          background: rgba(239, 68, 68, 0.14);
          color: #f87171;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        .danger-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        :host([data-surface-theme="light"]) .danger-btn {
          color: #dc2626;
        }
        .floating-tooltip {
          position: absolute;
          z-index: 9;
          padding: 5px 9px;
          border-radius: 8px;
          background: var(--fs-panel-bg);
          border: 1px solid var(--fs-divider);
          color: var(--fs-panel-text);
          font-size: 11.5px;
          font-weight: 600;
          pointer-events: none;
          white-space: nowrap;
          transform: translate(-50%, -130%);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }
        .floating-tooltip[data-hidden="true"] {
          display: none;
        }
        /* Home Assistant Top-Layer Native Modals (MODAL-*) */
        dialog.ha-modal {
          box-sizing: border-box;
          padding: 0;
          margin: auto;
          width: min(440px, calc(100vw - 32px));
          max-width: min(440px, calc(100vw - 32px));
          max-height: min(85vh, calc(100dvh - 32px));
          border: 1px solid var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
          border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 16px));
          background: var(--card-background-color, var(--ha-card-background, #ffffff));
          color: var(--primary-text-color, #212121);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.28);
          overflow: hidden;
        }
        dialog.ha-modal[open] {
          display: flex;
          flex-direction: column;
        }
        dialog.ha-modal::backdrop {
          background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.6));
        }
        @media (max-width: 600px) {
          dialog.ha-modal {
            width: 100vw;
            max-width: 100vw;
            height: 100vh;
            height: 100dvh;
            max-height: 100dvh;
            margin: 0;
            border: none;
            border-radius: 0;
            box-shadow: none;
            padding-top: env(safe-area-inset-top, 0px);
            padding-bottom: env(safe-area-inset-bottom, 0px);
            padding-left: env(safe-area-inset-left, 0px);
            padding-right: env(safe-area-inset-right, 0px);
          }
        }
        .ha-modal-surface {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          min-height: 0;
          margin: 0;
          overflow: hidden;
        }
        .ha-modal-header {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          min-height: 56px;
          padding: 8px 12px;
          border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
          flex-shrink: 0;
        }
        .ha-modal-title {
          flex: 1;
          min-width: 0;
          margin: 0;
          font-size: 16px;
          font-weight: 500;
          color: var(--primary-text-color, #212121);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ha-modal-actions {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }
        .ha-modal-icon-btn {
          appearance: none;
          width: 38px;
          height: 38px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: transparent;
          color: var(--secondary-text-color, #727272);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: color 0.15s ease, background-color 0.15s ease;
        }
        .ha-modal-icon-btn[hidden] {
          display: none !important;
        }
        .ha-modal-icon-btn ha-icon,
        .ha-modal-confirm-btn ha-icon {
          --mdc-icon-size: 20px;
        }
        .ha-modal-icon-btn:hover {
          color: var(--primary-text-color, #212121);
          background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
          background: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent);
        }
        .ha-modal-confirm-btn {
          appearance: none;
          width: 38px;
          height: 38px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: var(--primary-color, #03a9f4);
          color: var(--text-primary-color, #ffffff);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: opacity 0.15s ease;
        }
        .ha-modal-confirm-btn:hover {
          opacity: 0.9;
        }
        .ha-modal-icon-btn:focus-visible,
        .ha-modal-confirm-btn:focus-visible {
          outline: 2px solid var(--primary-color, #03a9f4);
          outline-offset: 2px;
        }
        .ha-modal-body {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .room-modal-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .room-modal-stat-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
          background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
          color: var(--primary-text-color, #212121);
          font-size: 13px;
          font-weight: 500;
        }
        .room-modal-stat-chip ha-icon {
          --mdc-icon-size: 16px;
          color: var(--secondary-text-color, #727272);
        }
        .room-modal-empty,
        .confirm-modal-subtitle {
          font-size: 14px;
          line-height: 1.45;
          color: var(--secondary-text-color, #727272);
          margin: 0;
        }
        .settings-gear-btn {
          position: absolute;
          top: 12px;
          inset-inline-end: 12px;
          z-index: 8;
          width: 34px;
          height: 34px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--fs-divider);
          border-radius: 50%;
          background: var(--fs-pill-bg);
          backdrop-filter: blur(8px);
          color: var(--fs-panel-text);
          cursor: pointer;
          opacity: 0.65;
          transition: opacity 0.2s ease, transform 0.2s ease, background 0.2s ease;
        }
        .settings-gear-btn[data-hidden="true"],
        .settings-gear-btn[hidden] {
          display: none !important;
        }
        ha-card:hover .settings-gear-btn,
        .settings-gear-btn:focus-visible,
        .settings-gear-btn[data-active="true"] {
          opacity: 1;
        }
        .settings-gear-btn:hover {
          transform: rotate(24deg);
        }
        .settings-gear-btn ha-icon {
          --mdc-icon-size: 18px;
        }
        .drawer-backdrop {
          position: absolute;
          inset: 0;
          z-index: 10;
          background: rgba(2, 6, 23, 0.5);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s ease;
        }
        .drawer-backdrop[data-open="true"] {
          opacity: 1;
          pointer-events: auto;
        }
        .settings-drawer {
          position: absolute;
          top: 0;
          bottom: 0;
          inset-inline-end: -350px;
          z-index: 11;
          width: min(334px, 92%);
          max-height: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          background: var(--fs-panel-bg);
          color: var(--fs-panel-text);
          backdrop-filter: blur(16px);
          border-inline-start: 1px solid var(--fs-divider);
          box-shadow: none;
          pointer-events: none;
          visibility: hidden;
          transform: none;
          transition: inset-inline-end 0.22s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.22s;
          user-select: auto;
        }
        .settings-drawer[data-open="true"] {
          inset-inline-end: 0;
          visibility: visible;
          pointer-events: auto;
          box-shadow: -10px 0 28px rgba(0, 0, 0, 0.28);
          transform: none;
        }
        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border-bottom: 1px solid var(--fs-divider);
        }
        .drawer-title {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: var(--fs-label-text);
        }
        .drawer-close-btn {
          appearance: none;
          width: 28px;
          height: 28px;
          padding: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--fs-label-text);
          border-radius: 6px;
          cursor: pointer;
        }
        .drawer-close-btn ha-icon {
          --mdc-icon-size: 18px;
        }
        .drawer-close-btn:hover {
          background: color-mix(in srgb, var(--fs-panel-text) 12%, transparent);
        }
        .drawer-body {
          flex: 1;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          padding: 12px 14px 16px;
        }
        .part-plus[data-placed="true"] {
          background: #10b981;
          color: #022c22;
        }
        /* 4-Corner Screen Snap Overlay (Build Mode Control Panel Placement) */
        .corner-snap-overlay {
          position: absolute;
          inset: 0;
          z-index: 6;
          pointer-events: none;
        }
        .corner-snap-overlay[data-hidden="true"] {
          display: none;
        }
        .corner-snap-zone {
          position: absolute;
          width: clamp(118px, 30%, 184px);
          height: clamp(78px, 24%, 132px);
          border-radius: 14px;
          border: 1.8px dashed color-mix(in srgb, var(--fs-accent) 55%, var(--fs-divider));
          background: color-mix(in srgb, var(--fs-accent) 8%, transparent);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 700;
          color: var(--fs-muted-text);
          transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease, transform 0.14s ease;
        }
        .corner-snap-zone ha-icon {
          --mdc-icon-size: 14px;
        }
        .corner-snap-zone[data-active="true"] {
          border-style: solid;
          border-width: 2.2px;
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.18);
          color: #34d399;
          box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25), 0 8px 22px rgba(0, 0, 0, 0.24);
          transform: scale(1.02);
        }
        :host([data-surface-theme="light"]) .corner-snap-zone[data-active="true"] {
          color: #047857;
          background: rgba(16, 185, 129, 0.15);
        }
        /* Floating Quick Access Control Panel HUD */
        .control-panel-hud {
          position: absolute;
          top: var(--cp-top, 50px);
          bottom: var(--cp-bottom, auto);
          left: var(--cp-left, 14px);
          right: var(--cp-right, auto);
          z-index: 5;
          width: clamp(188px, 27%, 236px);
          max-width: calc(100% - 28px);
          max-height: var(--cp-max-h, min(340px, calc(100% - 114px)));
          display: flex;
          flex-direction: column;
          border-radius: 14px;
          background: var(--fs-panel-bg);
          backdrop-filter: blur(16px);
          border: 1px solid var(--fs-divider);
          box-shadow: 0 8px 26px rgba(0, 0, 0, 0.26);
          color: var(--fs-panel-text);
          overflow: hidden;
          user-select: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
        }
        .control-panel-hud[data-hidden="true"] {
          display: none !important;
        }
        :host([data-build="true"]) .control-panel-hud {
          z-index: 6;
          cursor: pointer;
        }
        .control-panel-hud[data-selected="true"] {
          border-color: var(--fs-accent);
          box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--fs-accent) 65%, transparent), 0 10px 28px rgba(0, 0, 0, 0.3);
        }
        .control-panel-hud[data-moving="true"] {
          opacity: 0.28;
          pointer-events: none;
        }
        .viewport[data-vp-tier="mobile"] .control-panel-hud {
          width: clamp(146px, 43%, 178px);
          border-radius: 12px;
        }
        .viewport[data-vp-tier="tablet"] .control-panel-hud {
          width: clamp(188px, 28%, 226px);
        }
        .viewport[data-vp-tier="desktop"] .control-panel-hud {
          width: clamp(214px, 22%, 256px);
        }
        .control-panel-hud[data-minimized="true"] {
          width: auto !important;
          max-width: none !important;
          max-height: none !important;
          border-radius: 999px;
          background: transparent;
          backdrop-filter: none;
          border: none;
          box-shadow: none;
          overflow: visible;
        }
        .cp-expand-btn {
          position: relative;
          appearance: none;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          border: 1px solid var(--fs-divider);
          background: var(--fs-pill-bg);
          backdrop-filter: blur(12px);
          color: var(--fs-panel-text);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24);
          transition: border-color 0.15s ease, transform 0.15s ease, color 0.15s ease;
        }
        .viewport[data-vp-tier="mobile"] .cp-expand-btn,
        .viewport[data-vp-short="true"] .cp-expand-btn {
          width: 36px;
          height: 36px;
          border-radius: 11px;
        }
        .cp-expand-btn:hover {
          border-color: var(--fs-accent);
          color: var(--fs-accent);
          transform: translateY(-1px);
        }
        .control-panel-hud[data-selected="true"] .cp-expand-btn {
          border-color: var(--fs-accent);
          box-shadow: 0 0 0 1.5px var(--fs-accent), 0 6px 18px rgba(0, 0, 0, 0.26);
        }
        .cp-expand-btn ha-icon {
          --mdc-icon-size: 19px;
        }
        .viewport[data-vp-tier="mobile"] .cp-expand-btn ha-icon {
          --mdc-icon-size: 17px;
        }
        .cp-active-dot {
          position: absolute;
          top: 5px;
          inset-inline-end: 5px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #fbbf24;
          box-shadow: 0 0 6px rgba(251, 191, 36, 0.85);
          pointer-events: none;
        }
        .cp-header {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 5px;
          padding: 7px 7px 6px 10px;
          border-bottom: 1px solid var(--fs-divider);
          background: color-mix(in srgb, var(--fs-input-bg) 48%, transparent);
        }
        .viewport[data-vp-tier="mobile"] .cp-header,
        .viewport[data-vp-short="true"] .cp-header {
          padding: 5px 5px 5px 8px;
          gap: 4px;
        }
        .cp-room-title {
          flex: 1;
          min-width: 0;
          font-size: 12px;
          font-weight: 700;
          color: var(--fs-panel-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .viewport[data-vp-tier="mobile"] .cp-room-title {
          font-size: 11px;
        }
        .cp-room-select {
          flex: 1;
          min-width: 0;
          height: 26px;
          padding: 0 6px;
          border-radius: 7px;
          border: 1px solid var(--fs-input-border);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
        }
        .viewport[data-vp-tier="mobile"] .cp-room-select,
        .viewport[data-vp-short="true"] .cp-room-select {
          height: 24px;
          font-size: 11px;
          padding: 0 4px;
        }
        .cp-room-select:focus {
          border-color: var(--fs-accent);
        }
        .cp-room-select option,
        .cp-room-select optgroup {
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
        }
        .cp-min-btn {
          appearance: none;
          width: 25px;
          height: 25px;
          padding: 0;
          border-radius: 7px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--fs-muted-text);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
        }
        .viewport[data-vp-tier="mobile"] .cp-min-btn {
          width: 23px;
          height: 23px;
        }
        .cp-min-btn:hover {
          background: color-mix(in srgb, var(--fs-panel-text) 12%, transparent);
          color: var(--fs-panel-text);
        }
        .cp-min-btn ha-icon {
          --mdc-icon-size: 15px;
        }
        .cp-body {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          touch-action: pan-y;
          padding: 7px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }
        .cp-body[data-single-item="true"] {
          grid-template-columns: minmax(0, 1fr);
        }
        .viewport[data-vp-tier="mobile"] .cp-body,
        .viewport[data-vp-short="true"] .cp-body {
          padding: 5px;
          gap: 5px;
        }
        .cp-empty {
          grid-column: 1 / -1;
          font-size: 11px;
          line-height: 1.35;
          color: var(--fs-muted-text);
          text-align: center;
          padding: 8px 4px;
        }
        .cp-entity-btn {
          appearance: none;
          width: 100%;
          min-width: 0;
          padding: 7px 5px 6px;
          border-radius: 10px;
          border: 1px solid var(--fs-divider);
          background: var(--fs-input-bg);
          color: var(--fs-panel-text);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 4px;
          cursor: pointer;
          touch-action: pan-y;
          transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease;
        }
        .viewport[data-vp-tier="mobile"] .cp-entity-btn,
        .viewport[data-vp-short="true"] .cp-entity-btn {
          padding: 5px 4px 5px;
          border-radius: 9px;
          gap: 3px;
        }
        .cp-entity-btn:hover {
          border-color: color-mix(in srgb, var(--fs-accent) 65%, var(--fs-divider));
          background: color-mix(in srgb, var(--fs-accent) 10%, var(--fs-input-bg));
        }
        .cp-entity-btn:active {
          transform: scale(0.97);
        }
        .cp-entity-btn[data-active="true"] {
          border-color: color-mix(in srgb, var(--cp-item-accent, var(--fs-accent)) 68%, transparent);
          background: color-mix(in srgb, var(--cp-item-accent, var(--fs-accent)) 14%, var(--fs-input-bg));
        }
        .cp-entity-btn[data-unavailable="true"] {
          opacity: 0.58;
          border-style: dashed;
        }
        .cp-icon-medallion {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--fs-pin-bg);
          border: 1.4px solid var(--fs-divider);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--fs-text);
          transition: border-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease;
        }
        .viewport[data-vp-tier="mobile"] .cp-icon-medallion,
        .viewport[data-vp-short="true"] .cp-icon-medallion {
          width: 28px;
          height: 28px;
        }
        .viewport[data-vp-tier="desktop"] .cp-icon-medallion {
          width: 34px;
          height: 34px;
        }
        .cp-entity-btn[data-active="true"] .cp-icon-medallion {
          border-color: var(--cp-item-accent, var(--fs-accent));
          color: var(--cp-item-accent, var(--fs-accent));
          box-shadow: 0 0 10px color-mix(in srgb, var(--cp-item-accent, var(--fs-accent)) 36%, transparent);
        }
        .cp-entity-btn[data-rippling="true"] .cp-icon-medallion {
          border-color: var(--fs-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--fs-accent) 32%, transparent);
        }
        .cp-icon-medallion ha-icon {
          --mdc-icon-size: 17px;
        }
        .viewport[data-vp-tier="mobile"] .cp-icon-medallion ha-icon,
        .viewport[data-vp-short="true"] .cp-icon-medallion ha-icon {
          --mdc-icon-size: 15px;
        }
        .cp-short-name {
          width: 100%;
          font-size: 11px;
          font-weight: 600;
          line-height: 1.18;
          color: var(--fs-label-text);
          text-align: center;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-overflow: ellipsis;
          word-break: break-word;
        }
        .viewport[data-vp-tier="mobile"] .cp-short-name,
        .viewport[data-vp-short="true"] .cp-short-name {
          font-size: 10px;
          line-height: 1.14;
        }
        .cp-corner-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5px;
        }
        @media (max-width: 560px) {
          .parts-box {
            width: 96px;
          }
          .placement-banner {
            max-width: calc(100% - 24px);
            top: auto;
            bottom: 58px;
          }
          .control-panel-hud {
            width: clamp(146px, 43%, 178px);
            border-radius: 12px;
          }
        }
      </style>
      <ha-card>
        <div class="viewport" data-role="viewport">
          <!-- Static zero-lag isometric blueprint vignette for <hui-card-picker> -->
          <div class="picker-preview" data-role="picker-preview" aria-hidden="true">
            <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
              <polygon points="200,32 308,86 200,140 92,86" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
              <polyline points="92,86 92,54 200,0 308,54 308,86" fill="none" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.4"/>
              <line x1="200" y1="32" x2="200" y2="140" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.3"/>
              <line x1="146" y1="59" x2="254" y2="113" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="4 3" stroke-width="1.2"/>
              <circle cx="168" cy="78" r="8" fill="#fbbf24" fill-opacity="0.28" stroke="#fbbf24" stroke-width="1.4"/>
              <circle cx="236" cy="92" r="7" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.4"/>
            </svg>
            <div class="picker-badge" data-role="picker-title">${escapeHtml(CARD_TITLE)}</div>
          </div>

          <svg class="iso-svg" data-role="iso-svg" xmlns="http://www.w3.org/2000/svg">
            <g data-role="camera-stage"></g>
          </svg>

          <div class="top-header" data-role="title-overlay">
            <div class="header-pill" data-role="title-text"></div>
            <div class="demo-tag" data-role="demo-badge" hidden>Sample Blueprint</div>
          </div>

          <div class="corner-snap-overlay" data-role="corner-snap-overlay" data-hidden="true" aria-hidden="true"></div>
          <aside class="control-panel-hud" data-role="control-panel" data-hidden="true" aria-label="Quick Access Control Panel"></aside>
          <div class="build-toolbar" data-role="build-toolbar"></div>
          <aside class="parts-box" data-role="parts-box" data-hidden="true" aria-label="Floorplan Parts Box"></aside>
          <div class="placement-banner" data-role="placement-banner" data-hidden="true"></div>
          <div class="utility-bar" data-role="utility-bar"></div>
          <aside class="inspector-panel" data-role="inspector-panel" data-hidden="true"></aside>
          <div class="floating-tooltip" data-role="tooltip" data-hidden="true"></div>
          <div data-role="ha-icon-probe-host" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none;"></div>
        </div>

        <dialog
          class="ha-modal"
          data-role="room-modal"
          data-modal-kind="view"
          aria-labelledby="room-modal-title"
        >
          <div class="ha-modal-surface">
            <header class="ha-modal-header" data-role="modal-header">
              <button
                type="button"
                class="ha-modal-icon-btn"
                data-modal-action="close"
                data-haptic="light"
                aria-label="Close"
                title="Close"
              >
                <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
              </button>
              <h2 class="ha-modal-title" id="room-modal-title" data-role="room-modal-title"></h2>
              <div class="ha-modal-actions">
                <button
                  type="button"
                  class="ha-modal-icon-btn"
                  data-modal-action="toggle-lights"
                  data-haptic="light"
                  hidden
                  aria-label="Toggle Room Lights"
                  title="Toggle Room Lights"
                >
                  <ha-icon icon="mdi:lightbulb-group-outline" aria-hidden="true"></ha-icon>
                </button>
              </div>
            </header>
            <div class="ha-modal-body" data-role="room-modal-body"></div>
          </div>
        </dialog>

        <dialog
          class="ha-modal"
          data-role="confirm-modal"
          data-modal-kind="form"
          aria-labelledby="confirm-modal-title"
        >
          <form class="ha-modal-surface" data-role="confirm-modal-form" novalidate>
            <header class="ha-modal-header" data-role="modal-header">
              <button
                type="button"
                class="ha-modal-icon-btn"
                data-modal-action="close"
                data-haptic="light"
                aria-label="Cancel"
                title="Cancel"
              >
                <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
              </button>
              <h2 class="ha-modal-title" id="confirm-modal-title" data-role="confirm-modal-title"></h2>
              <button
                type="submit"
                class="ha-modal-confirm-btn"
                data-modal-action="confirm"
                data-haptic="heavy"
                aria-label="Confirm"
                title="Confirm"
              >
                <ha-icon icon="mdi:check" aria-hidden="true"></ha-icon>
              </button>
            </header>
            <div class="ha-modal-body" data-role="confirm-modal-body"></div>
          </form>
        </dialog>

        <button
          type="button"
          class="settings-gear-btn"
          data-role="settings-gear"
          data-haptic="light"
          data-hidden="true"
          hidden
          aria-label="Card Settings"
          title="Card Settings"
        >
          <ha-icon icon="mdi:cog" aria-hidden="true"></ha-icon>
        </button>

        <div class="drawer-backdrop" data-role="drawer-backdrop"></div>
        <aside
          class="settings-drawer"
          data-role="settings-drawer"
          data-open="false"
          aria-label="Card Settings Drawer"
        >
          <div class="drawer-header">
            <span class="drawer-title">Card Settings</span>
            <button
              type="button"
              class="drawer-close-btn"
              data-role="settings-close"
              data-haptic="light"
              aria-label="Close Settings"
              title="Close Settings"
            >
              <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
            </button>
          </div>
          <div class="drawer-body" data-role="drawer-body"></div>
        </aside>
      </ha-card>
    `;

    this._initHaptics();
    this._bindCoreDOMEvents();
    this._domBuilt = true;
  }

  /* ---------------- Events, Gestures, Build State & Persistence ------------- */

  _bindCoreDOMEvents() {
    const gearBtn = this.shadowRoot.querySelector('[data-role="settings-gear"]');
    const closeBtn = this.shadowRoot.querySelector('[data-role="settings-close"]');
    const backdrop = this.shadowRoot.querySelector('[data-role="drawer-backdrop"]');
    const inspectorPanel = this.shadowRoot.querySelector('[data-role="inspector-panel"]');
    const controlPanel = this.shadowRoot.querySelector('[data-role="control-panel"]');
    const roomModal = this.shadowRoot.querySelector('[data-role="room-modal"]');
    const confirmModal = this.shadowRoot.querySelector('[data-role="confirm-modal"]');
    const confirmModalForm = this.shadowRoot.querySelector('[data-role="confirm-modal-form"]');
    const svg = this.shadowRoot.querySelector('[data-role="iso-svg"]');

    roomModal
      ?.querySelector('[data-modal-action="close"]')
      ?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._roomSummaryPopover = null;
        this._renderRoomPopover();
      });

    roomModal
      ?.querySelector('[data-modal-action="toggle-lights"]')
      ?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const roomId = this._roomSummaryPopover?.roomId;
        const room = roomId ? this._findRoomModel(roomId) : null;
        const lights = (room?.allEntities || []).filter(
          (e) => e.domain === "light" && !e.entity_id.startsWith("demo.")
        );
        const lightsOn = lights.filter((e) => e.isActive).length;
        if (lights.length > 0 && this._hass && typeof this._hass.callService === "function") {
          try {
            const res = this._hass.callService("light", lightsOn > 0 ? "turn_off" : "turn_on", {
              entity_id: lights.map((l) => l.entity_id),
            });
            if (res && typeof res.catch === "function") {
              res.catch(() => this._haptic("failure"));
            }
          } catch (_) {
            this._haptic("failure");
          }
        }
        this._roomSummaryPopover = null;
        this._renderRoomPopover();
      });

    roomModal?.addEventListener("close", () => {
      if (this._roomSummaryPopover) {
        this._roomSummaryPopover = null;
      }
    });

    roomModal?.addEventListener("click", (ev) => {
      if (ev.target === roomModal) {
        this._roomSummaryPopover = null;
        this._renderRoomPopover();
      }
    });

    confirmModal
      ?.querySelector('[data-modal-action="close"]')
      ?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._confirmActionPopover = null;
        this._renderConfirmPopover();
      });

    confirmModalForm?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const cb = this._confirmActionPopover?.onConfirm;
      this._confirmActionPopover = null;
      this._renderConfirmPopover();
      if (typeof cb === "function") {
        cb();
      }
    });

    confirmModal?.addEventListener("close", () => {
      if (this._confirmActionPopover) {
        this._confirmActionPopover = null;
      }
    });

    confirmModal?.addEventListener("click", (ev) => {
      if (ev.target === confirmModal) {
        this._confirmActionPopover = null;
        this._renderConfirmPopover();
      }
    });

    controlPanel?.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      this._scheduleKioskIdleReset();
      if (this._roomSummaryPopover) {
        this._roomSummaryPopover = null;
        this._renderRoomPopover();
      }
      if (this._confirmActionPopover) {
        this._confirmActionPopover = null;
        this._renderConfirmPopover();
      }
    });

    controlPanel?.addEventListener(
      "wheel",
      (ev) => {
        ev.stopPropagation();
        this._scheduleKioskIdleReset();
      },
      { passive: true }
    );

    controlPanel?.addEventListener("dblclick", (ev) => {
      ev.stopPropagation();
    });

    const scheduleDeferredInspectorFlush = () => {
      if (this._inspectorFocusFlushTimer) {
        clearTimeout(this._inspectorFocusFlushTimer);
      }
      this._inspectorFocusFlushTimer = setTimeout(() => {
        this._inspectorFocusFlushTimer = null;
        if (
          this._pendingInspectorHassSync &&
          this._buildMode &&
          !this._inspectorPointerDown &&
          !this._isInspectorControlFocused()
        ) {
          this._pendingInspectorHassSync = false;
          this._renderBuildInspector();
        }
      }, 0);
    };

    inspectorPanel?.addEventListener("pointerdown", () => {
      this._inspectorPointerDown = true;
      const clearPtr = () => {
        this._inspectorPointerDown = false;
        window.removeEventListener("pointerup", clearPtr, true);
        window.removeEventListener("pointercancel", clearPtr, true);
        if (this._pendingInspectorHassSync) {
          scheduleDeferredInspectorFlush();
        }
      };
      if (typeof window !== "undefined") {
        window.addEventListener("pointerup", clearPtr, true);
        window.addEventListener("pointercancel", clearPtr, true);
      }
    });

    inspectorPanel?.addEventListener("focusout", () => {
      if (this._pendingInspectorHassSync && !this._inspectorPointerDown) {
        scheduleDeferredInspectorFlush();
      }
    });

    gearBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!this._drawerOpen && !this._canShowSettingsGear()) {
        return;
      }
      this._toggleDrawer(!this._drawerOpen);
    });

    closeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._toggleDrawer(false);
    });

    backdrop.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._toggleDrawer(false);
    });

    this.shadowRoot.addEventListener("room-snap-request-build", (ev) => {
      ev.stopPropagation();
      this._toggleDrawer(false);
      this.enterBuildMode();
    });

    this.shadowRoot.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (this.shadowRoot?.querySelector("dialog.ha-modal[open]")) {
          return;
        }
        if (this._drawerOpen) {
          ev.preventDefault();
          ev.stopPropagation();
          this._toggleDrawer(false);
          const gearBtn = this.shadowRoot?.querySelector('[data-role="settings-gear"]');
          if (gearBtn && !gearBtn.hidden) {
            gearBtn.focus({ preventScroll: true });
          }
        } else if (this._activePlacement) {
          ev.preventDefault();
          ev.stopPropagation();
          this.cancelActivePlacement();
        }
      }
    });

    svg.addEventListener("contextmenu", (ev) => {
      if (this._buildMode && this._activePlacement) {
        ev.preventDefault();
        this.cancelActivePlacement();
      }
    });

    // Wheel zoom centered at cursor focal point
    svg.addEventListener(
      "wheel",
      (ev) => {
        ev.preventDefault();
        this._scheduleKioskIdleReset();
        const rect = svg.getBoundingClientRect();
        const fx = ev.clientX - rect.left;
        const fy = ev.clientY - rect.top;
        const factor = ev.deltaY < 0 ? 1.12 : 1 / 1.12;
        this._zoomAtPoint(this._zoom * factor, fx, fy);
      },
      { passive: false }
    );

    svg.addEventListener("pointerdown", (ev) => {
      this._scheduleKioskIdleReset();
      this._onSvgPointerDown(ev);
    });
    svg.addEventListener("pointermove", (ev) => this._onSvgPointerMove(ev));
    svg.addEventListener("pointerup", (ev) => {
      this._scheduleKioskIdleReset();
      this._onSvgPointerUp(ev);
    });
    svg.addEventListener("pointerleave", () => {
      if (this._pointers.size === 0 && this._tooltipState) {
        this._hideTooltip();
      }
    });
    svg.addEventListener("pointercancel", (ev) => this._onSvgPointerUp(ev));
  }

  _zoomAtPoint(targetZoom, focalX, focalY) {
    const nextZoom = cleanNumber(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, targetZoom)), 4);
    const prevZoom = this._zoom || 1;
    if (Math.abs(nextZoom - prevZoom) < 1e-5) return;

    const stageX = (focalX - this._panX) / prevZoom;
    const stageY = (focalY - this._panY) / prevZoom;
    this._zoom = nextZoom;
    this._panX = cleanNumber(focalX - stageX * nextZoom, 2);
    this._panY = cleanNumber(focalY - stageY * nextZoom, 2);
    if (this._buildMode && this._workingConfig?.lock_zoom) {
      this._captureLockedCameraIntoWorkingConfig();
    }
    this._renderScene();
  }

  _updateCameraTransformOnly() {
    const stage = this.shadowRoot?.querySelector('[data-role="camera-stage"]');
    if (stage) {
      stage.setAttribute(
        "transform",
        `translate(${cleanNumber(this._panX, 2)} ${cleanNumber(this._panY, 2)}) scale(${cleanNumber(
          this._zoom,
          4
        )})`
      );
    }
  }

  _resolveHitDescriptor(target) {
    let el = target;
    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    while (el && el !== svg) {
      if (el.dataset?.hitType) {
        return {
          type: el.dataset.hitType,
          roomId: el.dataset.roomId || null,
          entityId: el.dataset.entityId || null,
          handle: el.dataset.handle || null,
          doorwayKey: el.dataset.doorwayKey || null,
          windowKey: el.dataset.windowKey || null,
          lockEntityId: el.dataset.lockEntityId || null,
          doorEntityId: el.dataset.doorEntityId || null,
          windowEntityId: el.dataset.windowEntityId || null,
          shadeEntityId: el.dataset.shadeEntityId || null,
          connectsToFloor: el.dataset.connectsToFloor || null,
          wallId: el.dataset.wallId || null,
          wallKind: el.dataset.wallKind || null,
          isHidden: el.dataset.hiddenWall === "true",
          pairKey: el.dataset.pairKey || null,
          side: el.dataset.side || null,
          edgeIndex:
            el.dataset.edgeIndex !== undefined && el.dataset.edgeIndex !== ""
              ? Number(el.dataset.edgeIndex)
              : null,
          axis: el.dataset.axis || null,
          coord: el.dataset.coord !== undefined ? Number(el.dataset.coord) : null,
          segStart: el.dataset.segStart !== undefined ? Number(el.dataset.segStart) : null,
          segEnd: el.dataset.segEnd !== undefined ? Number(el.dataset.segEnd) : null,
          fullStart: el.dataset.fullStart !== undefined ? Number(el.dataset.fullStart) : null,
          fullEnd: el.dataset.fullEnd !== undefined ? Number(el.dataset.fullEnd) : null,
          partnerRoomId: el.dataset.partnerRoomId || null,
          floorId: el.dataset.floorId || null,
          moveTarget: el.dataset.moveTarget || null,
          moveKey: el.dataset.moveKey || null,
          tooltip: el.dataset.tooltip || null,
        };
      }
      el = el.parentElement;
    }
    return { type: "canvas" };
  }

  _isScreenPointOverBuildChrome(clientX, clientY) {
    if (!this._buildMode) return false;
    for (const sel of [
      '[data-role="parts-box"]',
      '[data-role="inspector-panel"]',
      '[data-role="build-toolbar"]',
      '[data-role="placement-banner"]',
      "dialog[open]",
    ]) {
      const el = this.shadowRoot?.querySelector(sel);
      if (!el || el.dataset.hidden === "true") continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return true;
      }
    }
    return false;
  }

  _updateActivePlacementAtScreen(localX, localY, overChrome = false) {
    if (!this._buildMode || !this._workingConfig || !this._activePlacement) return null;
    const floorId = this._activeFloorId || "__ground__";
    const roomsOnFloor = this._latestModel?.roomsByFloor?.get(floorId) || [];
    const wallHitboxes = this._latestWallHitboxes || [];

    const preserved = this._activePlacement.preservedProps;
    const shapeExtras =
      preserved && typeof preserved === "object"
        ? {
            cut_w: preserved.cut_w,
            cut_d: preserved.cut_d,
            cut_a: preserved.cut_a,
            cut_b: preserved.cut_b,
          }
        : null;

    const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
    const vpRect = vp?.getBoundingClientRect();
    const viewportSize = {
      width: Number(vpRect?.width) || this._lastViewportSize?.width || 640,
      height: Number(vpRect?.height) || this._lastViewportSize?.height || 480,
    };

    const prevSnapSig = this._activePlacement.lastSnapSig || "";
    const cand = computePlacementCandidate({
      partType: this._activePlacement.partType,
      width: this._activePlacement.width,
      depth: this._activePlacement.depth,
      shape: this._activePlacement.shape,
      shapeExtras,
      swing: this._activePlacement.swing || "left",
      preferredOpensInto: this._activePlacement.preferredOpensInto || null,
      movingKey: this._activePlacement.movingKey || null,
      screenPoint: { x: localX, y: localY },
      viewportSize,
      camera: {
        panX: this._panX,
        panY: this._panY,
        zoom: this._zoom,
        zBase: 0,
      },
      gridSnap: Number(this._workingConfig.grid_snap) || 0.5,
      roomsOnFloor,
      wallHitboxes,
      overUiChrome: overChrome,
    });

    const nextSnapSig = cand
      ? `${cand.category}:${cand.x ?? ""}:${cand.y ?? ""}:${cand.corner ?? ""}:${
          cand.wall?.wallId ?? ""
        }:${cand.offset ?? ""}:${Boolean(cand.valid)}`
      : "";
    if (prevSnapSig && nextSnapSig && nextSnapSig !== prevSnapSig) {
      this._haptic("selection");
    }
    this._activePlacement.lastSnapSig = nextSnapSig;
    this._activePlacement.candidate = cand;
    this._activePlacement.lastLocalX = localX;
    this._activePlacement.lastLocalY = localY;
    this._alignmentGuides = cand?.alignmentGuides || [];
    this._renderScene();
    return cand;
  }

  _onSvgPointerDown(ev) {
    if (ev.button !== undefined && ev.button !== 0) return;
    const svg = this.shadowRoot.querySelector('[data-role="iso-svg"]');
    const rect = svg.getBoundingClientRect();
    const localX = ev.clientX - rect.left;
    const localY = ev.clientY - rect.top;

    if (this._roomSummaryPopover) {
      this._roomSummaryPopover = null;
      this._renderRoomPopover();
    }
    if (this._confirmActionPopover) {
      this._confirmActionPopover = null;
      this._renderConfirmPopover();
    }

    try {
      svg.setPointerCapture(ev.pointerId);
    } catch (_) {
      // Ignore synthetic events lacking active pointer ID
    }

    const hit = this._resolveHitDescriptor(ev.target);
    this._pointers.set(ev.pointerId, { x: localX, y: localY, clientX: ev.clientX, clientY: ev.clientY });

    if (this._holdTimer) {
      clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }

    // Two-finger pinch-to-zoom initialization
    if (this._pointers.size === 2) {
      if (this._gesture?.preDragConfig && this._buildMode) {
        this._workingConfig = deepClone(this._gesture.preDragConfig);
        this._alignmentGuides = [];
        this._resizeInvalidReason = null;
        this._renderScene();
      }
      const pts = Array.from(this._pointers.values());
      const midX = (pts[0].x + pts[1].x) * 0.5;
      const midY = (pts[0].y + pts[1].y) * 0.5;
      const dist = Math.max(8, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      this._gesture = {
        mode: "pinch",
        hasDragged: true,
        startMidX: midX,
        startMidY: midY,
        startDist: dist,
        startZoom: this._zoom,
        startPanX: this._panX,
        startPanY: this._panY,
      };
      return;
    }

    if (this._pointers.size > 2) return;

    const resolvedBaseRoomId = hit.roomId?.startsWith("__upper__:")
      ? hit.roomId.slice("__upper__:".length)
      : hit.roomId;

    const gesture = {
      pointerId: ev.pointerId,
      hit: { ...hit, roomId: resolvedBaseRoomId || hit.roomId },
      startX: localX,
      startY: localY,
      startClientX: ev.clientX,
      startClientY: ev.clientY,
      startPanX: this._panX,
      startPanY: this._panY,
      hasDragged: false,
      holdFired: false,
      mode: "pending",
      preDragConfig: null,
      startRoom: null,
      startEntityWorld: null,
    };

    if (this._buildMode && this._workingConfig) {
      if (this._activePlacement) {
        // Update ghost position on pointerdown and allow touch/drag positioning before drop!
        this._updateActivePlacementAtScreen(localX, localY, false);
        gesture.dragAction = "move-placement-ghost";
      } else if (
        hit.type === "handle" &&
        resolvedBaseRoomId &&
        this._workingConfig.rooms?.[resolvedBaseRoomId]
      ) {
        gesture.dragAction = "resize-room";
        gesture.preDragConfig = deepClone(this._workingConfig);
        gesture.startRoom = deepClone(this._workingConfig.rooms[resolvedBaseRoomId]);
        this._resizeInvalidReason = null;
      } else if (
        hit.type === "entity" &&
        hit.entityId &&
        resolvedBaseRoomId &&
        this._selectedRoomId === resolvedBaseRoomId
      ) {
        // Entity pins are locked unless their parent room is currently selected!
        const roomModel = this._findRoomModel(resolvedBaseRoomId);
        const entModel = roomModel?.entities?.find((e) => e.entity_id === hit.entityId);
        if (roomModel && entModel) {
          gesture.dragAction = "move-entity";
          gesture.preDragConfig = deepClone(this._workingConfig);
          gesture.startRoom = deepClone(roomModel);
          gesture.startEntityWorld = { wx: entModel.wx, wy: entModel.wy };
          gesture.entitySurface = entModel.elevation || "floor";
        } else {
          gesture.dragAction = "pan";
        }
      } else {
        // Placed Rooms, Stairs, Doors & Windows stay LOCKED in place so dragging safely pans!
        gesture.dragAction = "pan";
      }
    } else {
      gesture.dragAction = "pan";
      const holdEntityId =
        hit.type === "entity"
          ? hit.entityId
          : hit.type === "door-lock"
            ? hit.lockEntityId
            : hit.type === "doorway"
              ? hit.doorEntityId || hit.lockEntityId
              : hit.type === "window"
                ? hit.shadeEntityId || hit.windowEntityId
                : null;

      if (hit.type === "entity" && hit.entityId && !hit.entityId.startsWith("demo.")) {
        this._holdTimer = setTimeout(() => {
          this._holdTimer = null;
          if (this._gesture === gesture && !gesture.hasDragged) {
            gesture.holdFired = true;
            this._haptic("medium");
            const holdAction = this._resolveEntityAction(hit.entityId, "hold");
            this._executeEntityAction(holdAction, hit.entityId, localX, localY, { fromHold: true });
          }
        }, HOLD_DURATION_MS);
      } else if (holdEntityId && !holdEntityId.startsWith("demo.")) {
        this._holdTimer = setTimeout(() => {
          this._holdTimer = null;
          if (this._gesture === gesture && !gesture.hasDragged) {
            gesture.holdFired = true;
            this._haptic("medium");
            if (this._config?.entity_hold_action !== "none") {
              this._fireMoreInfo(holdEntityId, { fromHold: true });
            }
          }
        }, HOLD_DURATION_MS);
      }
    }

    this._gesture = gesture;
  }

  _onSvgPointerMove(ev) {
    const svg = this.shadowRoot.querySelector('[data-role="iso-svg"]');
    const rect = svg.getBoundingClientRect();
    const localX = ev.clientX - rect.left;
    const localY = ev.clientY - rect.top;

    if (!this._pointers.has(ev.pointerId)) {
      if (this._buildMode && this._activePlacement && this._activePlacement.pointerMode !== "touch-floating") {
        const overChrome = this._isScreenPointOverBuildChrome(ev.clientX, ev.clientY);
        this._updateActivePlacementAtScreen(localX, localY, overChrome);
        return;
      }

      const hit = this._resolveHitDescriptor(ev.target);
      if (hit.tooltip && !this._buildMode) {
        this._showTooltip(hit.tooltip, localX, localY);
      } else {
        this._hideTooltip();
      }
      const nextHoverRoom = hit.roomId || null;
      if (nextHoverRoom !== this._hoveredRoomId) {
        this._hoveredRoomId = nextHoverRoom;
        this._syncHoverClassesOnly();
      }
      if (this._explodedMode && hit.floorId && hit.floorId !== this._focusedFloorId) {
        this._focusedFloorId = hit.floorId;
        this._syncExplodedFocusOnly();
      }
      return;
    }

    this._pointers.set(ev.pointerId, { x: localX, y: localY, clientX: ev.clientX, clientY: ev.clientY });

    if (!this._gesture) return;

    if (this._gesture.mode === "pinch" && this._pointers.size >= 2) {
      const pts = Array.from(this._pointers.values());
      const midX = (pts[0].x + pts[1].x) * 0.5;
      const midY = (pts[0].y + pts[1].y) * 0.5;
      const dist = Math.max(8, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const scaleRatio = dist / this._gesture.startDist;
      const nextZoom = cleanNumber(
        Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this._gesture.startZoom * scaleRatio)),
        4
      );
      const anchorStageX = (this._gesture.startMidX - this._gesture.startPanX) / this._gesture.startZoom;
      const anchorStageY = (this._gesture.startMidY - this._gesture.startPanY) / this._gesture.startZoom;

      this._zoom = nextZoom;
      this._panX = cleanNumber(midX - anchorStageX * nextZoom, 2);
      this._panY = cleanNumber(midY - anchorStageY * nextZoom, 2);
      this._updateCameraTransformOnly();
      return;
    }

    const g = this._gesture;
    if (g.pointerId !== ev.pointerId) return;

    const dpx = localX - g.startX;
    const dpy = localY - g.startY;
    const moveDist = Math.hypot(dpx, dpy);

    if (!g.hasDragged) {
      if (moveDist < TAP_JITTER_PX) {
        return;
      }
      g.hasDragged = true;
      if (this._holdTimer) {
        clearTimeout(this._holdTimer);
        this._holdTimer = null;
      }
      this._hideTooltip();
    }

    if (g.dragAction === "move-placement-ghost" && this._activePlacement) {
      const overChrome = this._isScreenPointOverBuildChrome(ev.clientX, ev.clientY);
      this._updateActivePlacementAtScreen(localX, localY, overChrome);
      return;
    }

    if (g.dragAction === "pan") {
      svg.dataset.panning = "true";
      this._panX = cleanNumber(g.startPanX + dpx, 2);
      this._panY = cleanNumber(g.startPanY + dpy, 2);
      this._updateCameraTransformOnly();
      return;
    }

    if (!this._buildMode || !this._workingConfig) return;

    const { dx: worldDx, dy: worldDy } = screenDeltaToWorldDelta(dpx, dpy, this._zoom);
    const snapStep = Number(this._workingConfig.grid_snap) || 0.5;

    if (g.dragAction === "resize-room" && g.startRoom) {
      const roomCfg = this._workingConfig.rooms[g.hit.roomId];
      if (!roomCfg) return;
      const resized = resizeRoomFromHandle(
        g.startRoom,
        g.hit.handle,
        worldDx,
        worldDy,
        snapStep,
        MIN_ROOM_SIZE
      );
      const nextResizeSig = `${resized.x}:${resized.y}:${resized.width}:${resized.depth}:${
        resized.cut_w ?? ""
      }:${resized.cut_d ?? ""}:${resized.cut_a ?? ""}:${resized.cut_b ?? ""}`;
      if (g.lastSnapSig && g.lastSnapSig !== nextResizeSig) {
        this._haptic("selection");
      }
      g.lastSnapSig = nextResizeSig;

      roomCfg.x = resized.x;
      roomCfg.y = resized.y;
      roomCfg.width = resized.width;
      roomCfg.depth = resized.depth;
      if (resized.cut_w !== undefined) roomCfg.cut_w = resized.cut_w;
      if (resized.cut_d !== undefined) roomCfg.cut_d = resized.cut_d;
      if (resized.cut_a !== undefined) roomCfg.cut_a = resized.cut_a;
      if (resized.cut_b !== undefined) roomCfg.cut_b = resized.cut_b;

      const preOverrides = g.preDragConfig?.entity_overrides || {};
      for (const [eKey, ov] of Object.entries(this._workingConfig.entity_overrides || {})) {
        const startOv = preOverrides[eKey] || ov;
        if (
          ov &&
          ov.area_id === g.hit.roomId &&
          Number.isFinite(startOv.rx) &&
          Number.isFinite(startOv.ry)
        ) {
          const startWX = (Number(g.startRoom.x) || 0) + startOv.rx * (Number(g.startRoom.width) || 1);
          const startWY = (Number(g.startRoom.y) || 0) + startOv.ry * (Number(g.startRoom.depth) || 1);
          const surf = normalizeEntitySurface(ov.elevation, eKey.split(".")[0]);
          const clamped = isWallSurface(surf)
            ? clampEntityToSurface({ id: g.hit.roomId, ...roomCfg }, surf, startWX, startWY)
            : worldToRoomRelative(roomCfg, startWX, startWY);
          ov.rx = clamped.rx;
          ov.ry = clamped.ry;
        }
      }
      const others = this._getOtherRoomsOnFloor(g.hit.roomId, roomCfg.floor_id);
      const colliding = others.find((other) =>
        doRoomFootprintsOverlap({ id: g.hit.roomId, ...roomCfg }, other)
      );
      this._resizeInvalidReason = colliding ? `Overlaps ${colliding.name || colliding.id}` : null;
      this._alignmentGuides = colliding ? [] : computeAlignmentGuides({ id: g.hit.roomId, ...roomCfg }, others);
      this._renderScene();
    } else if (g.dragAction === "move-entity" && g.startRoom && g.startEntityWorld) {
      const targetWX = g.startEntityWorld.wx + worldDx;
      const targetWY = g.startEntityWorld.wy + worldDy;
      const prev = this._workingConfig.entity_overrides?.[g.hit.entityId] || {};
      const surf = normalizeEntitySurface(
        prev.elevation || g.entitySurface,
        String(g.hit.entityId || "").split(".")[0]
      );
      const rel = clampEntityToSurface(g.startRoom, surf, targetWX, targetWY);
      const nextPinSig = `${cleanNumber(rel.rx, 2)}:${cleanNumber(rel.ry, 2)}`;
      if (g.lastSnapSig && g.lastSnapSig !== nextPinSig) {
        this._haptic("selection");
      }
      g.lastSnapSig = nextPinSig;
      if (!this._workingConfig.entity_overrides) {
        this._workingConfig.entity_overrides = {};
      }
      this._workingConfig.entity_overrides[g.hit.entityId] = {
        ...prev,
        visible: true,
        elevation: surf,
        rx: rel.rx,
        ry: rel.ry,
        area_id: g.hit.roomId,
      };
      this._renderScene();
    }
  }

  _onSvgPointerUp(ev) {
    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    if (svg) {
      svg.dataset.panning = "false";
      try {
        if (svg.hasPointerCapture?.(ev.pointerId)) {
          svg.releasePointerCapture(ev.pointerId);
        }
      } catch (_) {
        // Ignore
      }
    }

    if (this._holdTimer) {
      clearTimeout(this._holdTimer);
      this._holdTimer = null;
    }

    this._pointers.delete(ev.pointerId);

    if (this._gesture?.mode === "pinch") {
      if (this._pointers.size === 1) {
        const [remId, remPt] = Array.from(this._pointers.entries())[0];
        this._gesture = {
          pointerId: remId,
          hit: { type: "canvas" },
          startX: remPt.x,
          startY: remPt.y,
          startPanX: this._panX,
          startPanY: this._panY,
          hasDragged: true,
          holdFired: false,
          dragAction: "pan",
          mode: "post-pinch-pan",
        };
      } else if (this._pointers.size === 0) {
        this._gesture = null;
        if (this._buildMode && this._workingConfig?.lock_zoom) {
          this._captureLockedCameraIntoWorkingConfig();
        }
        this._renderScene();
      }
      return;
    }

    const g = this._gesture;
    this._gesture = null;
    if (!this._activePlacement) {
      this._alignmentGuides = [];
    }

    if (g) {
      if (g.dragAction === "move-placement-ghost" && this._activePlacement) {
        if (!g.hasDragged && this._activePlacement.pointerMode !== "touch-floating") {
          this.commitActivePlacement();
        } else if (g.hasDragged && ev.pointerType === "mouse") {
          // Allow single-motion drag-and-drop on mouse if valid!
          if (this._activePlacement.candidate?.valid) {
            this.commitActivePlacement();
          }
        }
      } else if (g.hasDragged) {
        if (this._buildMode && g.preDragConfig && g.dragAction === "resize-room") {
          if (this._resizeInvalidReason) {
            // Reject overlapping resize -> snap cleanly back to preDragConfig!
            this._haptic("warning");
            this._workingConfig = deepClone(g.preDragConfig);
            this._resizeInvalidReason = null;
          } else {
            const beforeStr = JSON.stringify(sanitizeConfigForSave(g.preDragConfig));
            const afterStr = JSON.stringify(sanitizeConfigForSave(this._workingConfig));
            if (beforeStr !== afterStr) {
              this._pushUndoSnapshot(g.preDragConfig);
            }
          }
          this._renderScene();
          this._renderBuildInspector();
        } else if (this._buildMode && g.preDragConfig && g.dragAction !== "pan") {
          const beforeStr = JSON.stringify(sanitizeConfigForSave(g.preDragConfig));
          const afterStr = JSON.stringify(sanitizeConfigForSave(this._workingConfig));
          if (beforeStr !== afterStr) {
            this._pushUndoSnapshot(g.preDragConfig);
          }
          this._renderScene();
          this._renderBuildInspector();
        } else if (this._buildMode && g.dragAction === "pan" && this._workingConfig?.lock_zoom) {
          this._captureLockedCameraIntoWorkingConfig();
          this._renderOverlayControls(this._latestModel);
        }
      } else if (!g.holdFired) {
        this._handleTap(g.hit, ev);
      }
    }

    if (this._pointers.size === 0 && this._pendingStateRender) {
      this._pendingStateRender = false;
      const nextInspSig = this._computeInspectorStructureSignature(this._hass);
      const inspStructChanged = nextInspSig !== this._lastInspectorStructureSignature;
      this._lastInspectorStructureSignature = nextInspSig;
      this._renderScene();
      if (this._buildMode) {
        if (inspStructChanged && !this._isInspectorControlFocused() && !this._inspectorPointerDown) {
          this._renderBuildInspector();
        } else {
          if (inspStructChanged) this._pendingInspectorHassSync = true;
          this._syncBuildInspectorLiveHints();
        }
      }
    }
  }

  _handleTap(hit, ev) {
    if (!hit) return;

    if (this._explodedMode && hit.floorId && !this._buildMode) {
      this._focusedFloorId = hit.floorId;
    }

    const baseRoomId = hit.roomId?.startsWith("__upper__:")
      ? hit.roomId.slice("__upper__:".length)
      : hit.roomId;

    if (this._buildMode) {
      if (this._activePlacement) {
        this.commitActivePlacement();
        return;
      }

      if (hit.type === "move-badge" && hit.moveTarget && hit.moveKey) {
        this._haptic("light");
        this.beginMovePart(hit.moveTarget, hit.moveKey, ev);
        return;
      }

      if (
        (hit.type === "handle" || hit.type === "entity") &&
        ev &&
        Number.isFinite(ev.clientX) &&
        typeof this.shadowRoot?.elementsFromPoint === "function"
      ) {
        const allowWallPassThrough = hit.type === "handle";
        const stack = this.shadowRoot.elementsFromPoint(ev.clientX, ev.clientY);
        for (const el of stack) {
          const candHit = this._resolveHitDescriptor(el);
          if (
            candHit.type === "doorway" ||
            candHit.type === "window" ||
            (allowWallPassThrough && candHit.type === "wall")
          ) {
            hit = candHit;
            break;
          }
        }
      }

      if ((hit.type === "doorway" && hit.doorwayKey) || (hit.type === "window" && hit.windowKey)) {
        const doorRoomId = hit.roomId?.startsWith("__upper__:")
          ? hit.roomId.slice("__upper__:".length)
          : hit.roomId;
        this._haptic("light");
        this._selectedControlPanel = false;
        this._selectedDoorwayKey = hit.doorwayKey || hit.windowKey;
        this._selectedWall = null;
        this._selectedRoomId = doorRoomId || null;
        this._renderScene();
        this._renderBuildInspector();
        return;
      }

      if (hit.type === "wall") {
        const matchedWh =
          (this._latestWallHitboxes || []).find((w) => w.wallId === hit.wallId) || hit;
        this._haptic("light");
        this._selectedControlPanel = false;
        this._selectedWall = matchedWh;
        this._selectedDoorwayKey = null;
        this._selectedRoomId = baseRoomId || null;
        this._renderScene();
        this._renderBuildInspector();
        return;
      }

      if ((hit.type === "room" || hit.type === "entity") && baseRoomId) {
        this._haptic("light");
        this._selectedControlPanel = false;
        this._selectedRoomId = baseRoomId;
        this._selectedDoorwayKey = null;
        this._selectedWall = null;
        this._renderScene();
        this._renderBuildInspector();
        return;
      }

      if (hit.type === "canvas") {
        this._selectedControlPanel = false;
        this._selectedRoomId = null;
        this._selectedDoorwayKey = null;
        this._selectedWall = null;
        this._renderScene();
        this._renderBuildInspector();
      }
      return;
    }

    // View Mode taps
    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    const rect = svg?.getBoundingClientRect() || { left: 0, top: 0, width: 480, height: 360 };
    const tapX = (ev?.clientX ?? rect.left + rect.width * 0.5) - rect.left;
    const tapY = (ev?.clientY ?? rect.top + rect.height * 0.5) - rect.top;

    if (hit.type === "entity" && hit.entityId) {
      const tapAction = this._resolveEntityAction(hit.entityId, "tap");
      this._executeEntityAction(tapAction, hit.entityId, tapX, tapY);
      return;
    }
    if (hit.type === "door-lock" && hit.lockEntityId) {
      this._triggerDoorLockToggle(hit.lockEntityId, tapX, tapY);
      return;
    }
    if (hit.type === "doorway") {
      if (hit.doorEntityId?.startsWith("cover.")) {
        this._triggerEntityPrimaryAction(hit.doorEntityId, tapX, tapY);
      } else if (hit.doorEntityId) {
        this._fireMoreInfo(hit.doorEntityId);
      } else if (hit.lockEntityId) {
        this._triggerDoorLockToggle(hit.lockEntityId, tapX, tapY);
      }
      return;
    }
    if (hit.type === "window") {
      if (hit.shadeEntityId) {
        this._triggerEntityPrimaryAction(hit.shadeEntityId, tapX, tapY);
      } else if (hit.windowEntityId) {
        this._fireMoreInfo(hit.windowEntityId);
      }
      return;
    }
    if (hit.type === "room" && hit.connectsToFloor) {
      if (!this._explodedMode && (this._config.target_floor || "all") === "all") {
        const valid = this._latestModel?.visibleFloors?.some(
          (f) => f.floor_id === hit.connectsToFloor
        );
        if (valid) {
          this._haptic("light");
          this._activeFloorId = hit.connectsToFloor;
          this._focusedFloorId = hit.connectsToFloor;
          this._renderScene();
          this.fitToScreen();
          return;
        }
      }
    }
    if (hit.type === "room" && baseRoomId) {
      this._triggerRoomTapAction(baseRoomId, tapX, tapY);
    }
  }

  _resolveEntityAction(entityId, interaction = "tap") {
    const activeCfg = this._getActiveConfig() || DEFAULT_CONFIG;
    const ov = activeCfg.entity_overrides?.[entityId];
    if (interaction === "hold") {
      if (VALID_ENTITY_ACTIONS.includes(ov?.hold_action)) {
        return ov.hold_action;
      }
      return VALID_ENTITY_ACTIONS.includes(activeCfg.entity_hold_action)
        ? activeCfg.entity_hold_action
        : DEFAULT_CONFIG.entity_hold_action;
    }
    if (VALID_ENTITY_ACTIONS.includes(ov?.tap_action)) {
      return ov.tap_action;
    }
    return VALID_ENTITY_ACTIONS.includes(activeCfg.entity_tap_action)
      ? activeCfg.entity_tap_action
      : DEFAULT_CONFIG.entity_tap_action;
  }

  _executeEntityAction(action, entityId, tapX = null, tapY = null, { fromHold = false } = {}) {
    if (!entityId || entityId.startsWith("demo.")) return;
    if (action === "none") return;
    if (action === "toggle") {
      this._triggerEntityPrimaryAction(entityId, tapX, tapY, { fromHold });
      return;
    }
    this._fireMoreInfo(entityId, { fromHold });
  }

  _fireMoreInfo(entityId, { fromHold = false } = {}) {
    if (!entityId || entityId.startsWith("demo.")) return;
    if (this._config?.allow_more_info === false) return;
    if (!fromHold) {
      this._haptic("light");
    }
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }

  _promptSensitiveActionConfirmation({
    entityId,
    title,
    subtitle,
    confirmLabel,
    danger = false,
    x,
    y,
    onConfirm,
  }) {
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    const vRect = viewport?.getBoundingClientRect() || { width: 480, height: 360 };
    this._haptic("warning");
    this._roomSummaryPopover = null;
    this._renderRoomPopover();
    this._confirmActionPopover = {
      entityId,
      title,
      subtitle,
      confirmLabel: confirmLabel || "Confirm",
      danger: Boolean(danger),
      x: Number.isFinite(x) ? x : vRect.width * 0.5,
      y: Number.isFinite(y) ? y : vRect.height * 0.5,
      onConfirm,
    };
    this._renderConfirmPopover();
  }

  _triggerActivationRipple(entityId) {
    if (!entityId) return;
    this._recentMotionRipples.set(entityId, Date.now() + 1400);
    if (this.isConnected && !this._pickerPreviewMode && !this._gesture) {
      this._renderScene();
    }
    if (!this._rippleCleanupTimer) {
      this._rippleCleanupTimer = setTimeout(() => {
        this._rippleCleanupTimer = null;
        const ts = Date.now();
        for (const [k, exp] of this._recentMotionRipples.entries()) {
          if (exp <= ts) this._recentMotionRipples.delete(k);
        }
        if (this.isConnected && !this._pickerPreviewMode && !this._gesture) {
          this._renderScene();
        }
      }, 1500);
    }
  }

  _triggerEntityPrimaryAction(entityId, tapX = null, tapY = null, { fromHold = false } = {}) {
    if (!entityId || entityId.startsWith("demo.")) return;
    if (!this._hass || typeof this._hass.callService !== "function") {
      this._fireMoreInfo(entityId, { fromHold });
      return;
    }

    const domain = entityId.split(".")[0];
    const st = this._hass.states?.[entityId];
    const rawState = String(st?.state || "").toLowerCase();
    if (rawState === "unavailable") {
      this._haptic("failure");
      return;
    }
    const friendlyName = st?.attributes?.friendly_name || entityId;
    const requireConfirm =
      this._config?.confirm_sensitive_actions !== false &&
      isSensitiveActionEntity(entityId, st);

    const invokeService = (svcDomain, svcName, svcData) => {
      try {
        const res = this._hass?.callService(svcDomain, svcName, svcData);
        if (res && typeof res.catch === "function") {
          res.catch(() => this._haptic("failure"));
        }
      } catch (_) {
        this._haptic("failure");
      }
    };

    if (
      domain === "light" ||
      domain === "switch" ||
      domain === "fan" ||
      domain === "humidifier" ||
      domain === "valve" ||
      domain === "siren" ||
      domain === "automation" ||
      domain === "input_boolean" ||
      domain === "schedule"
    ) {
      if (!fromHold) this._haptic("light");
      invokeService(domain, "toggle", { entity_id: entityId });
    } else if (domain === "group") {
      if (!fromHold) this._haptic("light");
      invokeService("homeassistant", "toggle", { entity_id: entityId });
    } else if (domain === "cover") {
      if (requireConfirm) {
        const isClosed = rawState === "closed" || rawState === "closing";
        const verb = isClosed ? "Open" : "Close";
        this._promptSensitiveActionConfirmation({
          entityId,
          title: `${verb} ${friendlyName}?`,
          subtitle: `Currently ${st?.state || "idle"}`,
          confirmLabel: verb,
          x: tapX,
          y: tapY,
          onConfirm: () => {
            this._expectHapticConfirmation(`entity:${entityId}`, (nextHass) => {
              const nextSt = String(nextHass?.states?.[entityId]?.state || "").toLowerCase();
              return Boolean(nextSt && nextSt !== "unavailable" && nextSt !== rawState);
            });
            invokeService("cover", "toggle", { entity_id: entityId });
          },
        });
        return;
      }
      if (!fromHold) this._haptic("light");
      invokeService("cover", "toggle", { entity_id: entityId });
    } else if (domain === "lock") {
      const svc = rawState === "locked" ? "unlock" : "lock";
      if (requireConfirm) {
        const verb = svc === "unlock" ? "Unlock" : "Lock";
        this._promptSensitiveActionConfirmation({
          entityId,
          title: `${verb} ${friendlyName}?`,
          subtitle: `Currently ${st?.state || "unknown"}`,
          confirmLabel: verb,
          x: tapX,
          y: tapY,
          onConfirm: () => {
            this._expectHapticConfirmation(`entity:${entityId}`, (nextHass) => {
              const nextSt = String(nextHass?.states?.[entityId]?.state || "").toLowerCase();
              return Boolean(nextSt && nextSt !== "unavailable" && nextSt !== rawState);
            });
            invokeService("lock", svc, { entity_id: entityId });
          },
        });
        return;
      }
      if (!fromHold) this._haptic("light");
      invokeService("lock", svc, { entity_id: entityId });
    } else if (domain === "media_player") {
      if (!fromHold) this._haptic("light");
      invokeService("media_player", "media_play_pause", { entity_id: entityId });
    } else if (domain === "button" || domain === "input_button") {
      if (!fromHold) this._haptic("light");
      invokeService(domain, "press", { entity_id: entityId });
      this._triggerActivationRipple(entityId);
    } else if (domain === "scene") {
      if (!fromHold) this._haptic("light");
      invokeService("scene", "turn_on", { entity_id: entityId });
      this._triggerActivationRipple(entityId);
    } else if (domain === "script") {
      if (!fromHold) this._haptic("light");
      invokeService("script", rawState === "on" ? "turn_off" : "turn_on", {
        entity_id: entityId,
      });
      this._triggerActivationRipple(entityId);
    } else if (domain === "input_select" || domain === "select") {
      if (!fromHold) this._haptic("light");
      invokeService(domain, "select_next", { entity_id: entityId });
    } else if (domain === "timer") {
      if (!fromHold) this._haptic("light");
      invokeService("timer", rawState === "active" ? "pause" : "start", {
        entity_id: entityId,
      });
    } else if (domain === "counter") {
      if (!fromHold) this._haptic("light");
      invokeService("counter", "increment", { entity_id: entityId });
    } else {
      this._fireMoreInfo(entityId, { fromHold });
    }
  }

  _triggerDoorLockToggle(lockEntityId, tapX = null, tapY = null) {
    if (!lockEntityId || lockEntityId.startsWith("demo.")) return;
    const domain = lockEntityId.split(".")[0];
    if (domain === "lock" && this._hass && typeof this._hass.callService === "function") {
      this._triggerEntityPrimaryAction(lockEntityId, tapX, tapY);
    } else {
      this._fireMoreInfo(lockEntityId);
    }
  }

  _triggerRoomTapAction(roomId, x, y) {
    const action = this._config.room_tap_action || "summary";
    if (action === "none") return;

    const room = this._findRoomModel(roomId);
    if (!room) return;

    if (action === "toggle_lights") {
      if (!this._hass || typeof this._hass.callService !== "function") return;
      const roomLights = (room.allEntities || [])
        .filter((e) => e.domain === "light" && !e.entity_id.startsWith("demo."))
        .map((e) => e.entity_id);
      if (roomLights.length === 0) return;
      this._haptic("light");
      const anyOn = roomLights.some((id) => this._hass.states?.[id]?.state === "on");
      try {
        const res = this._hass.callService("light", anyOn ? "turn_off" : "turn_on", {
          entity_id: roomLights,
        });
        if (res && typeof res.catch === "function") {
          res.catch(() => this._haptic("failure"));
        }
      } catch (_) {
        this._haptic("failure");
      }
      return;
    }

    this._haptic("light");
    this._confirmActionPopover = null;
    this._renderConfirmPopover();
    this._roomSummaryPopover = { roomId, x, y };
    this._renderRoomPopover();
  }

  /* -------- Build Mode Session, Parts Box Placement & Move Lifecycle -------- */

  _ensureEditableRoomsSeeded(cfg) {
    const model = reconcileFloorplanModel(cfg, this._hass, this._registryFallback);
    if (model.isDemoPreview) {
      if (!cfg.rooms || Object.keys(cfg.rooms).length === 0) {
        cfg.rooms = {};
        for (const r of model.roomsByFloor.get("__ground__") || []) {
          cfg.rooms[r.id] = {
            x: r.x,
            y: r.y,
            width: r.width,
            depth: r.depth,
            floor_id: r.floor_id,
            wall_height: r.wall_height,
            show_label: r.show_label,
            ...(r.show_temp_pill === false ? { show_temp_pill: false } : {}),
            ...(r.show_humidity_pill === false ? { show_humidity_pill: false } : {}),
            shape: r.shape,
            custom_label: r.name,
            doorways: deepClone(r.doorways || []),
            windows: deepClone(r.windows || []),
          };
        }
        cfg.shared_doorways = deepClone(model.sharedDoorways || {});
      }
      return;
    }

    if (!cfg.rooms || Object.keys(cfg.rooms).length === 0) {
      cfg.rooms = {};
      for (const [, list] of model.roomsByFloor.entries()) {
        for (const r of list) {
          if (r.isUpperVolume) continue;
          cfg.rooms[r.id] = {
            x: r.x,
            y: r.y,
            width: r.width,
            depth: r.depth,
            floor_id: r.floor_id,
            wall_height: r.wall_height,
            show_label: r.show_label,
            ...(r.show_temp_pill === false ? { show_temp_pill: false } : {}),
            ...(r.show_humidity_pill === false ? { show_humidity_pill: false } : {}),
            shape: r.shape,
            doorways: deepClone(r.doorways || []),
            windows: deepClone(r.windows || []),
          };
        }
      }
    } else if (model.targetRoomLocked && model.lockedRoomId && !cfg.rooms[model.lockedRoomId]) {
      // Seed an unplaced HA Area targeted by `target_room` so Single-Room Build Mode can edit & save it cleanly!
      for (const [, list] of model.roomsByFloor.entries()) {
        const r = list.find((item) => item.id === model.lockedRoomId && !item.isUpperVolume);
        if (r) {
          cfg.rooms[r.id] = {
            x: r.x,
            y: r.y,
            width: r.width,
            depth: r.depth,
            floor_id: r.floor_id,
            wall_height: r.wall_height,
            show_label: r.show_label,
            ...(r.show_temp_pill === false ? { show_temp_pill: false } : {}),
            ...(r.show_humidity_pill === false ? { show_humidity_pill: false } : {}),
            shape: r.shape,
            doorways: deepClone(r.doorways || []),
            windows: deepClone(r.windows || []),
          };
          break;
        }
      }
    }
  }

  _selectControlPanelInBuild() {
    if (!this._buildMode || !this._workingConfig?.control_panel) return;
    this._selectedControlPanel = true;
    this._selectedRoomId = null;
    this._selectedWall = null;
    this._selectedDoorwayKey = null;
    this._renderScene();
    this._renderBuildInspector();
  }

  addOrSelectControlPanel(corner = DEFAULT_CONTROL_PANEL_CORNER) {
    if (!this._buildMode || !this._workingConfig) return null;
    if (this._workingConfig.control_panel) {
      this._controlPanelMinimized = false;
      this._selectControlPanelInBuild();
      return this._workingConfig.control_panel;
    }
    const before = deepClone(this._workingConfig);
    this._workingConfig.control_panel = {
      corner: normalizeControlPanelCorner(corner),
    };
    this._controlPanelMinimized = false;
    this._pushUndoSnapshot(before);
    this._selectControlPanelInBuild();
    return this._workingConfig.control_panel;
  }

  enterBuildMode() {
    if (this._buildMode || !this._canEnterBuildMode()) return false;
    if (this._kioskIdleTimer) {
      clearTimeout(this._kioskIdleTimer);
      this._kioskIdleTimer = null;
    }
    this._savedSnapshotBeforeBuild = sanitizeConfigForSave(this._config);
    this._workingConfig = sanitizeConfigForSave(this._config);
    this._ensureEditableRoomsSeeded(this._workingConfig);
    this._undoStack = [];
    this._redoStack = [];
    this._activePlacement = null;
    this._selectedWall = null;
    this._selectedControlPanel = false;
    this._controlPanelFilterQuery = "";
    this._resizeInvalidReason = null;
    this._addEntityLookupQuery = "";
    this._buildMode = true;
    this.dataset.build = "true";

    const lockedId =
      this._latestModel?.targetRoomLocked && this._latestModel.lockedRoomId
        ? this._latestModel.lockedRoomId
        : null;
    const firstRoomId = lockedId || Object.keys(this._workingConfig.rooms || {})[0] || null;
    if (lockedId && this._latestModel?.visibleFloors?.[0]?.floor_id) {
      this._activeFloorId = this._latestModel.visibleFloors[0].floor_id;
    }
    this._selectedRoomId = firstRoomId;
    this._selectedDoorwayKey = null;
    this._roomSummaryPopover = null;
    this._confirmActionPopover = null;
    this._renderRoomPopover();
    this._renderConfirmPopover();
    this._hideTooltip();
    if (this._workingConfig.lock_zoom) {
      this._applyLockedCamera(this._workingConfig);
    } else {
      this.fitToScreen();
    }
    this._renderBuildInspector();
    return true;
  }

  cancelBuildMode() {
    if (!this._buildMode) return;
    this._config = sanitizeConfigForSave(this._savedSnapshotBeforeBuild || this._config);
    this._workingConfig = null;
    this._savedSnapshotBeforeBuild = null;
    this._undoStack = [];
    this._redoStack = [];
    this._activePlacement = null;
    this._selectedWall = null;
    this._selectedControlPanel = false;
    this._controlPanelFilterQuery = "";
    this._resizeInvalidReason = null;
    this._addEntityLookupQuery = "";
    this._confirmActionPopover = null;
    this._buildMode = false;
    this._selectedRoomId = null;
    this._selectedDoorwayKey = null;
    this._alignmentGuides = [];
    this._controlPanelLastStartMin = this._config.control_panel
      ? Boolean(this._config.control_panel.start_minimized)
      : null;
    this._controlPanelMinimized = Boolean(this._config.control_panel?.start_minimized);
    this.dataset.build = "false";
    this._renderConfirmPopover();
    this._applyInitialCamera();
    this._renderBuildInspector();
    this._scheduleKioskIdleReset();
  }

  saveBuildMode() {
    if (!this._buildMode || !this._workingConfig) return;
    this._activePlacement = null;
    this._selectedWall = null;
    this._selectedControlPanel = false;
    this._controlPanelFilterQuery = "";
    this._resizeInvalidReason = null;
    this._addEntityLookupQuery = "";
    this._confirmActionPopover = null;
    const clean = sanitizeConfigForSave(this._workingConfig);
    this._buildMode = false;
    this._workingConfig = null;
    this._savedSnapshotBeforeBuild = null;
    this._undoStack = [];
    this._redoStack = [];
    this._selectedRoomId = null;
    this._selectedDoorwayKey = null;
    this._alignmentGuides = [];
    this._controlPanelLastStartMin = clean.control_panel
      ? Boolean(clean.control_panel.start_minimized)
      : null;
    this._controlPanelMinimized = Boolean(clean.control_panel?.start_minimized);
    this.dataset.build = "false";
    this._commitAndPersistConfig(clean);
    this._renderConfirmPopover();
    this._applyInitialCamera();
    this._renderBuildInspector();
    this._scheduleKioskIdleReset();
  }

  saveAndLockBuildMode() {
    if (!this._buildMode || !this._workingConfig) return;
    this._workingConfig.enable_build_button = false;
    this.saveBuildMode();
  }

  _pushUndoSnapshot(snapshotConfig) {
    this._undoStack.push(sanitizeConfigForSave(snapshotConfig));
    if (this._undoStack.length > 50) {
      this._undoStack.shift();
    }
    this._redoStack = [];
  }

  undoBuild() {
    if (!this._buildMode || this._undoStack.length === 0) return;
    this._activePlacement = null;
    this._alignmentGuides = [];
    this._redoStack.push(sanitizeConfigForSave(this._workingConfig));
    this._workingConfig = this._undoStack.pop();
    if (this._selectedControlPanel && !this._workingConfig.control_panel) {
      this._selectedControlPanel = false;
    }
    if (this._workingConfig.lock_zoom) {
      this._applyLockedCamera(this._workingConfig);
    } else {
      this._renderScene();
    }
    this._renderBuildInspector();
  }

  redoBuild() {
    if (!this._buildMode || this._redoStack.length === 0) return;
    this._activePlacement = null;
    this._alignmentGuides = [];
    this._undoStack.push(sanitizeConfigForSave(this._workingConfig));
    this._workingConfig = this._redoStack.pop();
    if (this._selectedControlPanel && !this._workingConfig.control_panel) {
      this._selectedControlPanel = false;
    }
    if (this._workingConfig.lock_zoom) {
      this._applyLockedCamera(this._workingConfig);
    } else {
      this._renderScene();
    }
    this._renderBuildInspector();
  }

  /**
   * Starts an interactive Red/Green snap placement from the Left Parts Box
   * (`"rect-room" | "l-room" | "t-room" | "stairs" | "area-room" | "door" | "window" | "control-panel"`).
   */
  startPartPlacement(partType, options = {}, triggerEv = null) {
    if (!this._buildMode || !this._workingConfig) return null;
    if (partType === "control-panel" && this._workingConfig.control_panel) {
      return this.beginMovePart("control-panel", "control-panel", triggerEv);
    }

    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    const rect = svg?.getBoundingClientRect() || { left: 0, top: 0, width: 640, height: 480 };

    const isTouch = triggerEv && triggerEv.pointerType && triggerEv.pointerType !== "mouse";
    const pointerMode = options.pointerMode || (isTouch ? "touch-floating" : "hover");

    let width = 4;
    let depth = 3;
    let shape = "rect";
    if (partType === "l-room") {
      width = 4;
      depth = 4;
      shape = "l-ne";
    } else if (partType === "t-room") {
      width = 5;
      depth = 4;
      shape = "t-s";
    } else if (partType === "stairs") {
      width = 1.5;
      depth = 3;
    } else if (partType === "area-room") {
      width = 4;
      depth = 3.5;
    } else if (partType === "door") {
      width = 0.9;
      depth = 0;
    } else if (partType === "window") {
      width = 1.2;
      depth = 0;
    } else if (partType === "control-panel") {
      width = 0;
      depth = 0;
    }

    if (options.floorId && !this._latestModel?.targetFloorLocked) {
      this._activeFloorId = options.floorId;
    }

    this._selectedDoorwayKey = null;
    this._selectedWall = null;
    this._selectedControlPanel = false;

    this._activePlacement = {
      mode: "create",
      partType,
      width,
      depth,
      shape,
      swing: "left",
      areaId: options.areaId || null,
      areaName: options.areaName || null,
      movingKey: null,
      preMoveSnapshot: null,
      preservedProps: null,
      pointerMode,
      candidate: null,
      shakeUntil: 0,
    };

    const defaultInitX = partType === "control-panel" ? rect.width * 0.22 : rect.width * 0.5;
    const defaultInitY = partType === "control-panel" ? rect.height * 0.24 : rect.height * 0.48;
    const initX =
      !isTouch && triggerEv && Number.isFinite(triggerEv.clientX)
        ? triggerEv.clientX - rect.left
        : defaultInitX;
    const initY =
      !isTouch && triggerEv && Number.isFinite(triggerEv.clientY)
        ? triggerEv.clientY - rect.top
        : defaultInitY;
    const overChrome =
      !isTouch && triggerEv && Number.isFinite(triggerEv.clientX)
        ? this._isScreenPointOverBuildChrome(triggerEv.clientX, triggerEv.clientY)
        : false;

    this._updateActivePlacementAtScreen(initX, initY, overChrome);
    this._renderBuildInspector();
    return this._activePlacement;
  }

  /**
   * Lifts an already-placed Room, Staircase, Doorway, Window, or Control Panel back into
   * Red/Green snap-move mode (`Esc` or Cancel restores its exact prior state).
   */
  beginMovePart(targetKind, targetKey, triggerEv = null) {
    if (!this._buildMode || !this._workingConfig || !targetKey) return null;
    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    const rect = svg?.getBoundingClientRect() || { left: 0, top: 0, width: 640, height: 480 };
    const isTouch = triggerEv && triggerEv.pointerType && triggerEv.pointerType !== "mouse";
    const pointerMode = isTouch ? "touch-floating" : "hover";
    const preMoveSnapshot = deepClone(this._workingConfig);

    if (targetKind === "control-panel") {
      const cpCfg = this._workingConfig.control_panel;
      if (!cpCfg) return null;
      const curCorner = normalizeControlPanelCorner(cpCfg.corner);
      const startSX = curCorner.endsWith("right") ? rect.width * 0.78 : rect.width * 0.22;
      const startSY = curCorner.startsWith("bottom") ? rect.height * 0.76 : rect.height * 0.24;

      this._activePlacement = {
        mode: "move",
        partType: "control-panel",
        width: 0,
        depth: 0,
        shape: "rect",
        movingKey: "control-panel",
        preMoveSnapshot,
        preservedProps: deepClone(cpCfg),
        pointerMode,
        candidate: null,
        shakeUntil: 0,
      };
      this._updateActivePlacementAtScreen(startSX, startSY, false);
      this._renderBuildInspector();
      return this._activePlacement;
    }

    if (targetKind === "room") {
      const rCfg = this._workingConfig.rooms?.[targetKey];
      if (!rCfg) return null;
      const isStairs = rCfg.room_type === "stairs" || String(targetKey).startsWith("stairs_");
      const shape = !isStairs && rCfg.shape ? rCfg.shape : "rect";
      const partType = isStairs
        ? "stairs"
        : shape.startsWith("t-")
          ? "t-room"
          : shape !== "rect"
            ? "l-room"
            : "rect-room";

      const pCenter = projectIso(
        (Number(rCfg.x) || 0) + (Number(rCfg.width) || 4) * 0.5,
        (Number(rCfg.y) || 0) + (Number(rCfg.depth) || 3) * 0.5,
        0
      );
      const startSX = this._panX + pCenter.sx * this._zoom;
      const startSY = this._panY + pCenter.sy * this._zoom;

      this._activePlacement = {
        mode: "move",
        partType,
        width: Number(rCfg.width) || 4,
        depth: Number(rCfg.depth) || 3,
        shape,
        movingKey: targetKey,
        preMoveSnapshot,
        preservedProps: deepClone(rCfg),
        pointerMode,
        candidate: null,
        shakeUntil: 0,
      };
      this._updateActivePlacementAtScreen(startSX, startSY, false);
      this._renderBuildInspector();
      return this._activePlacement;
    }

    if (targetKind === "door" || targetKind === "window") {
      const resolved = this._lookupOpeningConfigByKey(targetKey);
      if (!resolved) return null;

      // Find current rendered visual center for initial ghost anchor
      const floorId = this._activeFloorId || "__ground__";
      const planEntry = this._latestFloorDoorways.get(floorId);
      const list = targetKind === "door" ? planEntry?.activeDoorways : planEntry?.activeWindows;
      const geom = (list || []).find((g) => g.key === targetKey);
      const midWorld = geom?.midPoint || { x: 0, y: 0 };
      const pMid = projectIso(midWorld.x, midWorld.y, (geom?.doorH || 1.2) * 0.45);
      const startSX = this._panX + pMid.sx * this._zoom;
      const startSY = this._panY + pMid.sy * this._zoom;

      this._activePlacement = {
        mode: "move",
        partType: targetKind,
        width: Number(resolved.obj.width) || (targetKind === "door" ? 0.9 : 1.2),
        depth: 0,
        shape: "rect",
        swing: resolved.obj.swing || "left",
        preferredOpensInto: resolved.obj.opens_into || null,
        movingKey: targetKey,
        preMoveSnapshot,
        preservedProps: deepClone(resolved.obj),
        pointerMode,
        candidate: null,
        shakeUntil: 0,
      };
      this._updateActivePlacementAtScreen(startSX, startSY, false);
      this._renderBuildInspector();
      return this._activePlacement;
    }

    return null;
  }

  _lookupOpeningConfigByKey(openingKey) {
    if (!openingKey || !this._workingConfig) return null;
    if (openingKey.startsWith("shared:")) {
      const rest = openingKey.slice("shared:".length);
      const colonIdx = rest.indexOf(":");
      const pairKey = colonIdx >= 0 ? rest.slice(0, colonIdx) : rest;
      const subId = colonIdx >= 0 ? rest.slice(colonIdx + 1) : null;
      const entry = this._workingConfig.shared_doorways?.[pairKey];
      if (!entry) return null;
      if (Array.isArray(entry.doors)) {
        const found = subId
          ? entry.doors.find((d) => String(d.id) === subId)
          : entry.doors[0];
        return found ? { kind: "shared-door", pairKey, subId: found.id, obj: found } : null;
      }
      return { kind: "shared-door", pairKey, subId: null, obj: entry };
    }
    const [prefix, roomId, itemId] = openingKey.split(":");
    const rCfg = this._workingConfig.rooms?.[roomId];
    if (!rCfg) return null;
    if (prefix === "ext") {
      const obj = (rCfg.doorways || []).find((d) => String(d.id) === itemId);
      return obj ? { kind: "ext-door", roomId, itemId, obj } : null;
    }
    if (prefix === "win" || prefix === "uwin") {
      const listKey = prefix === "uwin" ? "upper_windows" : "windows";
      const obj = (rCfg[listKey] || []).find((w) => String(w.id) === itemId);
      return obj ? { kind: prefix, roomId, itemId, listKey, obj } : null;
    }
    return null;
  }

  _removeOpeningByKey(cfg, openingKey) {
    if (!cfg || !openingKey) return;
    if (openingKey.startsWith("shared:")) {
      const rest = openingKey.slice("shared:".length);
      const colonIdx = rest.indexOf(":");
      const pairKey = colonIdx >= 0 ? rest.slice(0, colonIdx) : rest;
      const subId = colonIdx >= 0 ? rest.slice(colonIdx + 1) : null;
      const entry = cfg.shared_doorways?.[pairKey];
      if (!entry) return;
      if (Array.isArray(entry.doors)) {
        entry.doors = entry.doors.filter((d) => String(d.id) !== subId);
        if (entry.doors.length === 0) delete cfg.shared_doorways[pairKey];
      } else {
        delete cfg.shared_doorways[pairKey];
      }
      return;
    }
    const [prefix, roomId, itemId] = openingKey.split(":");
    const rCfg = cfg.rooms?.[roomId];
    if (!rCfg) return;
    if (prefix === "ext") {
      rCfg.doorways = (rCfg.doorways || []).filter((d) => String(d.id) !== itemId);
    } else if (prefix === "win" || prefix === "uwin") {
      const lk = prefix === "uwin" ? "upper_windows" : "windows";
      rCfg[lk] = (rCfg[lk] || []).filter((w) => String(w.id) !== itemId);
    }
  }

  cancelActivePlacement() {
    if (!this._activePlacement) return;
    if (this._activePlacement.mode === "move" && this._activePlacement.preMoveSnapshot) {
      this._workingConfig = deepClone(this._activePlacement.preMoveSnapshot);
    }
    this._activePlacement = null;
    this._alignmentGuides = [];
    this._renderScene();
    this._renderBuildInspector();
  }

  commitActivePlacement({ fromButton = false } = {}) {
    if (!this._buildMode || !this._workingConfig || !this._activePlacement) return false;
    const ap = this._activePlacement;
    const cand = ap.candidate;

    if (!cand || !cand.valid) {
      this._haptic("warning");
      ap.shakeUntil = Date.now() + 300;
      this._renderOverlayControls(this._latestModel);
      return false;
    }
    if (!fromButton) {
      this._haptic("light");
    }

    const beforeSnapshot = ap.preMoveSnapshot
      ? deepClone(ap.preMoveSnapshot)
      : deepClone(this._workingConfig);
    const floorId = this._activeFloorId || "__ground__";

    if (cand.category === "screen-corner" && ap.partType === "control-panel") {
      const preserved =
        (ap.preservedProps && typeof ap.preservedProps === "object" ? ap.preservedProps : null) ||
        (this._workingConfig.control_panel && typeof this._workingConfig.control_panel === "object"
          ? this._workingConfig.control_panel
          : {});
      this._workingConfig.control_panel = {
        ...deepClone(preserved),
        corner: normalizeControlPanelCorner(cand.corner),
      };
      this._controlPanelMinimized = false;
      this._selectedControlPanel = true;
      this._selectedRoomId = null;
      this._selectedDoorwayKey = null;
      this._selectedWall = null;
    } else if (cand.category === "footprint") {
      this._selectedControlPanel = false;
      if (!this._workingConfig.rooms) this._workingConfig.rooms = {};
      if (ap.mode === "move" && ap.movingKey && this._workingConfig.rooms[ap.movingKey]) {
        const r = this._workingConfig.rooms[ap.movingKey];
        r.x = cand.x;
        r.y = cand.y;
        this._selectedRoomId = ap.movingKey;
        this._selectedDoorwayKey = null;
        this._selectedWall = null;
      } else {
        const isStairs = ap.partType === "stairs";
        const isAreaRoom = ap.partType === "area-room" && ap.areaId;
        const existingCount = Object.keys(this._workingConfig.rooms).length + 1;
        const newId = isAreaRoom
          ? ap.areaId
          : isStairs
            ? `stairs_${Math.random().toString(36).slice(2, 7)}`
            : `room_${Math.random().toString(36).slice(2, 7)}`;

        const floors = this._latestModel?.floors || [];
        const curIdx = floors.findIndex((f) => f.floor_id === floorId);
        const defaultConnect =
          curIdx >= 0 && curIdx + 1 < floors.length
            ? floors[curIdx + 1].floor_id
            : curIdx > 0
              ? floors[curIdx - 1].floor_id
              : null;

        const roomEntry = {
          x: cand.x,
          y: cand.y,
          width: cand.width,
          depth: cand.depth,
          floor_id: floorId,
          wall_height: Number(this._workingConfig.wall_height) || DEFAULT_CONFIG.wall_height,
          show_label: true,
          shape: cand.shape || "rect",
          doorways: [],
          windows: [],
        };

        if (!isAreaRoom) {
          roomEntry.virtual = true;
          roomEntry.custom_label = isStairs
            ? "Stairs"
            : String(cand.shape || "").startsWith("t-")
              ? `T-Room ${existingCount}`
              : cand.shape && cand.shape !== "rect"
                ? `L-Room ${existingCount}`
                : `Room ${existingCount}`;
        }

        if (isStairs) {
          roomEntry.room_type = "stairs";
          roomEntry.stair_direction = "n";
          roomEntry.stair_slope = curIdx > 0 && curIdx === floors.length - 1 ? "down" : "up";
          roomEntry.stair_open_railing = false;
          roomEntry.connects_to_floor = defaultConnect;
        }

        this._workingConfig.rooms[newId] = roomEntry;
        this._selectedRoomId = newId;
        this._selectedDoorwayKey = null;
        this._selectedWall = null;
      }
    } else if (cand.category === "opening" && cand.wall) {
      this._selectedControlPanel = false;
      const wh = cand.wall;
      const preserved = ap.preservedProps || {};

      if (ap.mode === "move" && ap.movingKey) {
        this._removeOpeningByKey(this._workingConfig, ap.movingKey);
      }

      if (ap.partType === "door") {
        if (wh.kind === "shared" && wh.pairKey) {
          if (!this._workingConfig.shared_doorways) {
            this._workingConfig.shared_doorways = {};
          }
          const doorId = preserved.id || `sd_${Math.random().toString(36).slice(2, 7)}`;
          const newDoorObj = {
            id: doorId,
            coord: wh.coord,
            offset: cand.offset,
            width: cand.width,
            opens_into:
              cand.opensInto === wh.partnerRoomId ? wh.partnerRoomId : wh.roomId,
            swing: preserved.swing || cand.swing || "left",
            default_state: preserved.default_state === "closed" ? "closed" : "open",
          };
          if (preserved.door_entity) newDoorObj.door_entity = preserved.door_entity;
          if (preserved.lock_entity) newDoorObj.lock_entity = preserved.lock_entity;

          const existingShared = this._workingConfig.shared_doorways[wh.pairKey];
          if (!existingShared) {
            const single = { ...newDoorObj };
            delete single.id;
            delete single.coord;
            this._workingConfig.shared_doorways[wh.pairKey] = single;
            this._selectedDoorwayKey = `shared:${wh.pairKey}`;
          } else if (Array.isArray(existingShared.doors)) {
            existingShared.doors.push(newDoorObj);
            this._selectedDoorwayKey = `shared:${wh.pairKey}:${doorId}`;
          } else {
            const firstId = existingShared.id || "sd_0";
            this._workingConfig.shared_doorways[wh.pairKey] = {
              doors: [{ ...existingShared, id: firstId }, newDoorObj],
            };
            this._selectedDoorwayKey = `shared:${wh.pairKey}:${doorId}`;
          }
          this._selectedRoomId = wh.roomId;
          this._selectedWall = null;
        } else {
          const rCfg = this._workingConfig.rooms?.[wh.roomId];
          if (rCfg) {
            if (!Array.isArray(rCfg.doorways)) rCfg.doorways = [];
            const doorId = preserved.id || `d_${Math.random().toString(36).slice(2, 7)}`;
            const newExtDoor = {
              id: doorId,
              side: wh.side,
              edge_index: wh.edgeIndex,
              offset: cand.offset,
              width: cand.width,
              opens_into: cand.opensInto === "exterior" ? "exterior" : "interior",
              swing: preserved.swing || cand.swing || "left",
              default_state: preserved.default_state === "closed" ? "closed" : "open",
            };
            if (preserved.door_entity) newExtDoor.door_entity = preserved.door_entity;
            if (preserved.lock_entity) newExtDoor.lock_entity = preserved.lock_entity;
            rCfg.doorways.push(newExtDoor);
            this._selectedDoorwayKey = `ext:${wh.roomId}:${doorId}`;
            this._selectedRoomId = wh.roomId;
            this._selectedWall = null;
          }
        }
      } else if (ap.partType === "window") {
        const rCfg = this._workingConfig.rooms?.[wh.roomId];
        if (rCfg) {
          const isUpper = wh.kind === "upper-exterior";
          const listKey = isUpper ? "upper_windows" : "windows";
          if (!Array.isArray(rCfg[listKey])) rCfg[listKey] = [];
          const winId = preserved.id || `${isUpper ? "uw" : "w"}_${Math.random().toString(36).slice(2, 7)}`;
          const newWin = {
            id: winId,
            side: wh.side,
            edge_index: wh.edgeIndex,
            offset: cand.offset,
            width: cand.width,
            default_state: preserved.default_state === "open" ? "open" : "closed",
          };
          if (preserved.window_entity) newWin.window_entity = preserved.window_entity;
          if (preserved.shade_entity) newWin.shade_entity = preserved.shade_entity;
          rCfg[listKey].push(newWin);
          this._selectedDoorwayKey = `${isUpper ? "uwin" : "win"}:${wh.roomId}:${winId}`;
          this._selectedRoomId = wh.roomId;
          this._selectedWall = null;
        }
      }
    }

    this._pushUndoSnapshot(beforeSnapshot);
    this._activePlacement = null;
    this._alignmentGuides = [];
    this._renderScene();
    this._renderBuildInspector();
    return true;
  }

  /**
   * Non-overlapping instant staircase helper (preserved for programmatic & quick-action calls).
   */
  addVirtualStairs() {
    if (!this._buildMode || !this._workingConfig) return null;
    const before = deepClone(this._workingConfig);
    if (!this._workingConfig.rooms) this._workingConfig.rooms = {};

    const floorId = this._activeFloorId || "__ground__";
    let maxX = 0;
    let baseY = 0;
    let hasAny = false;
    for (const r of Object.values(this._workingConfig.rooms)) {
      if ((r.floor_id || "__ground__") === floorId) {
        maxX = Math.max(maxX, (Number(r.x) || 0) + (Number(r.width) || 4));
        if (!hasAny) baseY = Number(r.y) || 0;
        hasAny = true;
      }
    }

    const stairId = `stairs_${Math.random().toString(36).slice(2, 7)}`;
    const floors = this._latestModel?.floors || [];
    const curIdx = floors.findIndex((f) => f.floor_id === floorId);
    const defaultConnect =
      curIdx >= 0 && curIdx + 1 < floors.length
        ? floors[curIdx + 1].floor_id
        : curIdx > 0
          ? floors[curIdx - 1].floor_id
          : null;

    this._workingConfig.rooms[stairId] = {
      x: hasAny ? snapCoord(maxX, Number(this._workingConfig.grid_snap) || 0.5) : 0,
      y: snapCoord(baseY, Number(this._workingConfig.grid_snap) || 0.5),
      width: 1.5,
      depth: 3,
      floor_id: floorId,
      wall_height: Number(this._workingConfig.wall_height) || DEFAULT_CONFIG.wall_height,
      show_label: true,
      virtual: true,
      room_type: "stairs",
      custom_label: "Stairs",
      stair_direction: "n",
      stair_slope: curIdx > 0 && curIdx === floors.length - 1 ? "down" : "up",
      stair_open_railing: false,
      connects_to_floor: defaultConnect,
      doorways: [],
    };

    this._pushUndoSnapshot(before);
    this._selectedRoomId = stairId;
    this._selectedDoorwayKey = null;
    this._selectedWall = null;
    this._renderScene();
    this._renderBuildInspector();
    this.fitToScreen();
    return stairId;
  }

  fitToScreen({ syncLocked = false } = {}) {
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const vw = rect.width || 640;
    const vh = rect.height || this._getCardHeight();

    const pts = this._collectVisibleSceneScreenPoints();
    const leftInset = this._buildMode && !this._partsBoxCollapsed ? Math.min(138, vw * 0.28) : 28;
    const rightInset =
      this._buildMode && (this._selectedRoomId || this._selectedDoorwayKey || this._selectedWall)
        ? Math.min(326, vw * 0.42)
        : 28;
    const tf = computeFitToScreenTransform(pts, vw, vh, {
      top: 58,
      right: rightInset,
      bottom: 64,
      left: leftInset,
    });
    this._zoom = tf.zoom;
    this._panX = tf.panX;
    this._panY = tf.panY;
    if (syncLocked && this._buildMode && this._workingConfig?.lock_zoom) {
      this._captureLockedCameraIntoWorkingConfig();
    }
    this._renderScene();
  }

  _captureLockedCameraIntoWorkingConfig() {
    if (!this._workingConfig) return;
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    const rect = viewport?.getBoundingClientRect();
    const vw = rect?.width || 640;
    const vh = rect?.height || this._getCardHeight();
    const z = cleanNumber(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(this._zoom) || 1)), 4);
    this._workingConfig.locked_zoom = z;
    this._workingConfig.locked_center = {
      sx: cleanNumber((vw * 0.5 - (Number(this._panX) || 0)) / z, 4),
      sy: cleanNumber((vh * 0.5 - (Number(this._panY) || 0)) / z, 4),
    };
  }

  _applyLockedCamera(cfgOverride = null) {
    const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
    if (!viewport) return;
    const cfg = cfgOverride || this._getActiveConfig();
    const rect = viewport.getBoundingClientRect();
    const vw = rect.width || 640;
    const vh = rect.height || this._getCardHeight();
    const pts = this._collectVisibleSceneScreenPoints();
    const tf = computeLockedCameraTransform(
      pts,
      vw,
      vh,
      cfg?.locked_zoom ?? DEFAULT_CONFIG.locked_zoom,
      cfg?.locked_center ?? null
    );
    this._zoom = tf.zoom;
    this._panX = tf.panX;
    this._panY = tf.panY;
    this._renderScene();
  }

  _applyInitialCamera() {
    const activeCfg = this._getActiveConfig();
    if (activeCfg?.lock_zoom) {
      this._applyLockedCamera(activeCfg);
    } else {
      this.fitToScreen();
    }
  }

  /* -------- Safe Persistence (`config-changed` + Card-Owned HA State) ------- */

  _toggleDrawer(open) {
    const nextOpen = Boolean(open);
    if (nextOpen && !this._canShowSettingsGear()) {
      return;
    }
    this._drawerOpen = nextOpen;
    const drawer = this.shadowRoot.querySelector('[data-role="settings-drawer"]');
    const backdrop = this.shadowRoot.querySelector('[data-role="drawer-backdrop"]');
    const gearBtn = this.shadowRoot.querySelector('[data-role="settings-gear"]');
    const drawerBody = this.shadowRoot.querySelector('[data-role="drawer-body"]');
    const theme = this._syncSurfaceTheme();

    if (this._drawerOpen) {
      if (this._kioskIdleTimer) {
        clearTimeout(this._kioskIdleTimer);
        this._kioskIdleTimer = null;
      }
      let liveEditor = drawerBody.querySelector('[data-role="live-editor"]');
      if (!liveEditor) {
        liveEditor = document.createElement(EDITOR_TAG);
        liveEditor.dataset.role = "live-editor";
        liveEditor.dataset.liveDrawer = "true";
        liveEditor.hass = this._hass;
        liveEditor.addEventListener("config-changed", (ev) => {
          this._handleLiveEditorConfigChanged(ev);
        });
        drawerBody.appendChild(liveEditor);
      }
      liveEditor.dataset.liveDrawer = "true";
      liveEditor.dataset.forcedTheme = theme;
      liveEditor.hass = this._hass;
      liveEditor.setConfig(this._config);
      if (typeof liveEditor._syncSurfaceTheme === "function") {
        liveEditor._syncSurfaceTheme(theme);
      }
    } else {
      this._scheduleKioskIdleReset();
    }

    drawer.dataset.open = String(this._drawerOpen);
    backdrop.dataset.open = String(this._drawerOpen);
    gearBtn.dataset.active = String(this._drawerOpen);
    if (this._drawerOpen) {
      const closeDrawerBtn = drawer.querySelector('[data-role="settings-close"]');
      if (
        closeDrawerBtn &&
        typeof closeDrawerBtn.focus === "function" &&
        !(typeof drawer.matches === "function" && drawer.matches(":focus-within"))
      ) {
        closeDrawerBtn.focus({ preventScroll: true });
      }
    }
  }

  _handleLiveEditorConfigChanged(event) {
    event.stopPropagation();
    const updated = event.detail?.config;
    if (!updated || typeof updated !== "object") return;
    this._commitAndPersistConfig(updated);
  }

  _commitAndPersistConfig(updated) {
    const isKnownNonAdmin = Boolean(this._hass?.user && !isHassAdminUser(this._hass));
    const isLocked = Boolean(this._config?.admin_lock !== false);
    const currentGearVis = this._config?.gear_visibility || DEFAULT_CONFIG.gear_visibility;
    if (
      isKnownNonAdmin &&
      ((isLocked && !HAS_USER_SPECIFIC_SETTINGS) || currentGearVis !== "everyone")
    ) {
      return;
    }

    const insideEditDialog = this._isInsideEditDialog();
    const prevTargetRoom = this._config?.target_room || "all";
    const prevTargetFloor = this._config?.target_floor || "all";
    const prevLockZoom = Boolean(this._config?.lock_zoom);
    const prevLockedZoom = Number(this._config?.locked_zoom ?? DEFAULT_CONFIG.locked_zoom);
    const cardId =
      updated.card_id ||
      this._config?.card_id ||
      (insideEditDialog ? RoomSnapCard.generateCardId() : "default");

    this._config = sanitizeConfigForSave({
      ...deepClone(DEFAULT_CONFIG),
      ...deepClone(updated),
      type: `custom:${CARD_TAG}`,
      card_id: cardId,
      admin_lock: isKnownNonAdmin
        ? isLocked
        : Boolean(updated.admin_lock ?? this._config?.admin_lock ?? DEFAULT_CONFIG.admin_lock),
      gear_visibility: isKnownNonAdmin
        ? currentGearVis
        : updated.gear_visibility || this._config?.gear_visibility || DEFAULT_CONFIG.gear_visibility,
    });

    const scopeChanged =
      this._config.target_room !== prevTargetRoom ||
      this._config.target_floor !== prevTargetFloor;
    const zoomLockChanged =
      !this._buildMode &&
      (this._config.lock_zoom !== prevLockZoom ||
        (this._config.lock_zoom && Math.abs(this._config.locked_zoom - prevLockedZoom) > 1e-4));

    if (!this._userToggledViewMode) {
      this._explodedMode = this._config.default_view_mode === "exploded";
    }

    this._applyConfigToView();
    if (scopeChanged || zoomLockChanged) {
      this._applyInitialCamera();
    }

    const liveEditor = this.shadowRoot?.querySelector('[data-role="live-editor"]');
    if (liveEditor && typeof liveEditor.setConfig === "function") {
      liveEditor.setConfig(this._config);
    }

    if (insideEditDialog) {
      this._editDialogReceivedUpdate = true;
      clearLocalConfigOverride(cardId);
      clearLocalAdminLockOverride(cardId);
      recordPendingEditDialogConfig(cardId, this._config);
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          detail: { config: sanitizeConfigForSave(this._config) },
          bubbles: true,
          composed: true,
        })
      );
      return;
    }

    const normCardId = normalizeOwnedStorageId(cardId);
    const ownedPayload = buildOwnedStatePayload(
      this._config,
      this._rawIncomingConfig || this._lastIncomingServerConfig || {},
      cardId
    );
    if (!isKnownNonAdmin) {
      CARD_OWNED_STATE_CACHE.set(normCardId, ownedPayload);
      CARD_OWNED_FETCHED_SET.add(normCardId);
    } else {
      USER_OWNED_STATE_CACHE.set(getUserOwnedCacheKey(normCardId, this._hass), ownedPayload);
    }

    if ((this._config.gear_visibility || DEFAULT_CONFIG.gear_visibility) === "hidden") {
      clearLocalConfigOverride(cardId);
      clearLocalAdminLockOverride(cardId);
    } else {
      writeLocalConfigOverride(cardId, ownedPayload);
      if (!isKnownNonAdmin) {
        writeLocalAdminLockOverride(cardId, Boolean(this._config.admin_lock));
      }
    }

    this._pendingOwnedPayload = {
      cardId,
      payload: ownedPayload,
      useUserScope: isKnownNonAdmin,
    };

    if (this._saveDebounceTimer) {
      clearTimeout(this._saveDebounceTimer);
      this._saveDebounceTimer = null;
    }
    this._saveDebounceTimer = setTimeout(() => {
      this._saveDebounceTimer = null;
      this._persistCardOwnedState();
    }, SAVE_DEBOUNCE_MS);
  }

  async _persistCardOwnedState() {
    const pending = this._pendingOwnedPayload;
    this._pendingOwnedPayload = null;
    if (!pending || !this._hass || typeof this._hass.callWS !== "function") return;
    await saveOwnedCardStateToHass(
      this._hass,
      pending.cardId,
      pending.payload,
      pending.useUserScope
    );
  }

  /* ---------------- 2.5D Pure SVG Isometric Scene Renderer ----------------- */

  _applyConfigToView() {
    if (!this._domBuilt) return;
    if (this._pickerPreviewMode) {
      this._applyPickerPreviewMode();
      return;
    }

    this._syncAccessControls();

    const viewport = this.shadowRoot.querySelector('[data-role="viewport"]');
    this._applyFullscreenHeight(viewport);

    this._renderScene();

    const activeCfg = this._getActiveConfig();
    const titleOverlay = this.shadowRoot.querySelector('[data-role="title-overlay"]');
    const titleText = this.shadowRoot.querySelector('[data-role="title-text"]');
    const effectiveTitle =
      this._latestModel?.targetRoomLocked &&
      this._latestModel.lockedRoomName &&
      activeCfg.title === DEFAULT_CONFIG.title
        ? this._latestModel.lockedRoomName
        : activeCfg.title || "";

    if (titleText) {
      titleText.textContent = effectiveTitle;
    }
    if (titleOverlay) {
      titleOverlay.dataset.hidden = String(!activeCfg.show_header || !effectiveTitle);
    }

    if (this._buildMode) {
      this._renderBuildInspector();
    } else {
      this._scheduleKioskIdleReset();
    }
  }

  _findRoomModel(roomId) {
    if (!this._latestModel) return null;
    for (const [, list] of this._latestModel.roomsByFloor.entries()) {
      const found = list.find((r) => r.id === roomId);
      if (found) return found;
    }
    return null;
  }

  _getOtherRoomsOnFloor(excludeRoomId, floorId) {
    const activeCfg = this._getActiveConfig();
    const list = [];
    for (const [rId, r] of Object.entries(activeCfg.rooms || {})) {
      if (rId === excludeRoomId) continue;
      if ((r.floor_id || "__ground__") === (floorId || "__ground__")) {
        list.push({ id: rId, ...r });
      }
    }
    return list;
  }

  _getFloorsToRender(model) {
    const roomSource = model.targetRoomLocked
      ? model.visibleRoomsByFloor
      : model.roomsByFloor;
    const candidates =
      this._buildMode && !model.targetFloorLocked && !model.targetRoomLocked
        ? model.floors
        : model.visibleFloors;
    if (!candidates || candidates.length === 0) return [];

    if (!this._activeFloorId || !candidates.some((f) => f.floor_id === this._activeFloorId)) {
      this._activeFloorId = candidates[0].floor_id;
    }

    const canExplode =
      candidates.length > 1 &&
      (!model.targetFloorLocked || model.targetRoomLocked) &&
      !this._buildMode;
    if (canExplode && this._explodedMode) {
      let curZ = 0;
      return candidates.map((fl) => {
        const rooms = roomSource.get(fl.floor_id) || [];
        const maxWall = rooms.reduce((m, r) => Math.max(m, Number(r.wall_height) || 1.4), 1.4);
        const entry = { floor: fl, zBase: cleanNumber(curZ, 2), rooms };
        curZ += maxWall + 2.5;
        return entry;
      });
    }

    const activeFloor =
      candidates.find((f) => f.floor_id === this._activeFloorId) || candidates[0];
    return [
      {
        floor: activeFloor,
        zBase: 0,
        rooms: roomSource.get(activeFloor.floor_id) || [],
      },
    ];
  }

  _computeStoryGridBounds(rooms) {
    let gxMin = -2;
    let gxMax = 8;
    let gyMin = -2;
    let gyMax = 8;
    if (rooms && rooms.length > 0) {
      gxMin = Infinity;
      gxMax = -Infinity;
      gyMin = Infinity;
      gyMax = -Infinity;
      for (const r of rooms) {
        gxMin = Math.min(gxMin, Math.floor(r.x) - 2);
        gxMax = Math.max(gxMax, Math.ceil(r.x + r.width) + 2);
        gyMin = Math.min(gyMin, Math.floor(r.y) - 2);
        gyMax = Math.max(gyMax, Math.ceil(r.y + r.depth) + 2);
      }
    }
    return {
      gxMin,
      gxMax,
      gyMin,
      gyMax,
      gxMid: (gxMin + gxMax) * 0.5,
      gyMid: (gyMin + gyMax) * 0.5,
    };
  }

  _renderGridCompassSvg(bounds, zBase) {
    const { gxMin, gxMax, gyMin, gyMax, gxMid, gyMid } = bounds;
    const badgeOffset = 0.96;
    const badgeR = 19;
    const dirs = [
      {
        dir: "N",
        edgeX: gxMid,
        edgeY: gyMin,
        badgeX: gxMid,
        badgeY: gyMin - badgeOffset,
        accent: true,
      },
      {
        dir: "E",
        edgeX: gxMax,
        edgeY: gyMid,
        badgeX: gxMax + badgeOffset,
        badgeY: gyMid,
        accent: false,
      },
      {
        dir: "S",
        edgeX: gxMid,
        edgeY: gyMax,
        badgeX: gxMid,
        badgeY: gyMax + badgeOffset,
        accent: false,
      },
      {
        dir: "W",
        edgeX: gxMin,
        edgeY: gyMid,
        badgeX: gxMin - badgeOffset,
        badgeY: gyMid,
        accent: false,
      },
    ];

    const parts = dirs.map((item) => {
      const ePt = projectIso(item.edgeX, item.edgeY, zBase);
      const bPt = projectIso(item.badgeX, item.badgeY, zBase);
      const dx = bPt.sx - ePt.sx;
      const dy = bPt.sy - ePt.sy;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const px = -uy;
      const py = ux;

      // Leader line stops cleanly at the badge perimeter
      const lineEndX = bPt.sx - ux * (badgeR + 2);
      const lineEndY = bPt.sy - uy * (badgeR + 2);

      // Outward directional pointer triangle on the outer rim of the North badge
      const northTipHtml = item.accent
        ? `<polygon
            points="${cleanNumber(bPt.sx + ux * (badgeR + 7), 1)},${cleanNumber(
              bPt.sy + uy * (badgeR + 7),
              1
            )} ${cleanNumber(bPt.sx + ux * (badgeR - 0.5) + px * 5, 1)},${cleanNumber(
              bPt.sy + uy * (badgeR - 0.5) + py * 5,
              1
            )} ${cleanNumber(bPt.sx + ux * (badgeR - 0.5) - px * 5, 1)},${cleanNumber(
              bPt.sy + uy * (badgeR - 0.5) - py * 5,
              1
            )}"
            fill="var(--fs-accent)"
          />`
        : "";

      const strokeCol = item.accent ? "var(--fs-accent)" : "var(--fs-wall-stroke)";
      const fillCol = item.accent
        ? "color-mix(in srgb, var(--fs-accent) 18%, var(--fs-pin-bg))"
        : "var(--fs-pin-bg)";
      const textCol = item.accent ? "var(--fs-accent)" : "var(--fs-text)";

      return `<g class="grid-compass-marker" data-compass-dir="${item.dir}">
        <line
          x1="${cleanNumber(ePt.sx, 1)}"
          y1="${cleanNumber(ePt.sy, 1)}"
          x2="${cleanNumber(lineEndX, 1)}"
          y2="${cleanNumber(lineEndY, 1)}"
          stroke="${strokeCol}"
          stroke-width="${item.accent ? 1.8 : 1.4}"
          stroke-dasharray="${item.accent ? "none" : "3 3"}"
          opacity="${item.accent ? 0.85 : 0.6}"
        />
        ${northTipHtml}
        <circle
          cx="${cleanNumber(bPt.sx, 1)}"
          cy="${cleanNumber(bPt.sy, 1)}"
          r="${badgeR}"
          fill="${fillCol}"
          stroke="${strokeCol}"
          stroke-width="${item.accent ? 2.2 : 1.7}"
        />
        <text
          x="${cleanNumber(bPt.sx, 1)}"
          y="${cleanNumber(bPt.sy + 0.8, 1)}"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="19"
          font-weight="800"
          letter-spacing="0.03em"
          fill="${textCol}"
        >${item.dir}</text>
      </g>`;
    });

    return `<g class="grid-compass" data-role="grid-compass" pointer-events="none">${parts.join(
      ""
    )}</g>`;
  }

  _collectVisibleSceneScreenPoints() {
    const activeCfg = this._getActiveConfig();
    const model = reconcileFloorplanModel(activeCfg, this._hass, this._registryFallback);
    const stories = this._getFloorsToRender(model);
    const pts = [];

    if (this._buildMode && stories.length > 0) {
      const allStoryRooms = stories.flatMap((s) => s.rooms || []);
      if (activeCfg.show_compass !== false) {
        const compassBounds = this._computeStoryGridBounds(allStoryRooms);
        const baseZ = stories[0].zBase;
        const padOff = 1.42;
        pts.push(projectIso(compassBounds.gxMid, compassBounds.gyMin - padOff, baseZ));
        pts.push(projectIso(compassBounds.gxMax + padOff, compassBounds.gyMid, baseZ));
        pts.push(projectIso(compassBounds.gxMid, compassBounds.gyMax + padOff, baseZ));
        pts.push(projectIso(compassBounds.gxMin - padOff, compassBounds.gyMid, baseZ));
      } else if (activeCfg.show_grid !== false) {
        for (const story of stories) {
          const gb = this._computeStoryGridBounds(story.rooms || []);
          pts.push(projectIso(gb.gxMin, gb.gyMin, story.zBase));
          pts.push(projectIso(gb.gxMax, gb.gyMin, story.zBase));
          pts.push(projectIso(gb.gxMax, gb.gyMax, story.zBase));
          pts.push(projectIso(gb.gxMin, gb.gyMax, story.zBase));
        }
      }
    }

    for (const story of stories) {
      const { zBase, rooms } = story;
      const { activeDoorways, activeWindows } = computeFloorWallsAndDoorways(
        rooms,
        model.sharedDoorways,
        this._hass?.states || {}
      );
      for (const room of rooms) {
        const wh = Number(room.wall_height) || 1.4;
        for (const p of getRoomPolygonPoints(room)) {
          pts.push(projectIso(p.x, p.y, zBase));
          pts.push(projectIso(p.x, p.y, zBase + wh));
        }
      }
      for (const dw of activeDoorways) {
        for (const bp of dw.boundsPoints || []) {
          pts.push(projectIso(bp.x, bp.y, zBase));
          pts.push(projectIso(bp.x, bp.y, zBase + dw.doorH));
        }
      }
      for (const wn of activeWindows || []) {
        for (const bp of wn.boundsPoints || []) {
          pts.push(projectIso(bp.x, bp.y, zBase + wn.sillZ));
          pts.push(projectIso(bp.x, bp.y, zBase + wn.headZ));
        }
      }
    }
    return pts;
  }

  _renderWallSegmentSvg(seg, zBase, isFront, frontOpacity) {
    const p0 =
      seg.axis === "x"
        ? { x: seg.start, y: seg.coord }
        : { x: seg.coord, y: seg.start };
    const p1 =
      seg.axis === "x"
        ? { x: seg.end, y: seg.coord }
        : { x: seg.coord, y: seg.end };

    const z0 = zBase + (Number(seg.zOffset) || 0);
    const z1 = z0 + seg.height;

    const b0 = projectIso(p0.x, p0.y, z0);
    const b1 = projectIso(p1.x, p1.y, z0);
    const t1 = projectIso(p1.x, p1.y, z1);
    const t0 = projectIso(p0.x, p0.y, z1);

    const ptsStr = `${cleanNumber(b0.sx, 1)},${cleanNumber(b0.sy, 1)} ${cleanNumber(
      b1.sx,
      1
    )},${cleanNumber(b1.sy, 1)} ${cleanNumber(t1.sx, 1)},${cleanNumber(t1.sy, 1)} ${cleanNumber(
      t0.sx,
      1
    )},${cleanNumber(t0.sy, 1)}`;

    if (isFront) {
      return `
        <g class="front-wall" opacity="${cleanNumber(frontOpacity, 2)}">
          <polygon points="${ptsStr}" fill="var(--fs-wall-back)" fill-opacity="0.32" stroke="none"/>
          <line x1="${cleanNumber(t0.sx, 1)}" y1="${cleanNumber(t0.sy, 1)}" x2="${cleanNumber(
            t1.sx,
            1
          )}" y2="${cleanNumber(t1.sy, 1)}" stroke="var(--fs-wall-stroke)" stroke-width="1.15" stroke-dasharray="4 2"/>
          <line x1="${cleanNumber(b0.sx, 1)}" y1="${cleanNumber(b0.sy, 1)}" x2="${cleanNumber(
            t0.sx,
            1
          )}" y2="${cleanNumber(t0.sy, 1)}" stroke="var(--fs-wall-stroke)" stroke-width="0.9"/>
          <line x1="${cleanNumber(b1.sx, 1)}" y1="${cleanNumber(b1.sy, 1)}" x2="${cleanNumber(
            t1.sx,
            1
          )}" y2="${cleanNumber(t1.sy, 1)}" stroke="var(--fs-wall-stroke)" stroke-width="0.9"/>
        </g>
      `;
    }

    const strokeVar = seg.shared ? "var(--fs-wall-shared)" : "var(--fs-wall-stroke)";
    const strokeW = seg.shared ? "1.35" : "1.65";
    const fillOp = seg.shared ? "0.42" : "0.84";
    return `
      <polygon
        points="${ptsStr}"
        fill="var(--fs-wall-back)"
        fill-opacity="${fillOp}"
        stroke="${strokeVar}"
        stroke-width="${strokeW}"
        stroke-linejoin="round"
        pointer-events="none"
      />
    `;
  }

  _renderWindowVisualSvg(wn, zBase, frontOpacity, isMoving = false) {
    const isSelected = this._buildMode && this._selectedDoorwayKey === wn.key;
    const isOpen = wn.sashState === "open";
    const baseOpacity =
      wn.isFront && !isSelected && !isOpen ? Math.max(0.52, frontOpacity + 0.25) : 0.94;
    const frameOpacity = isMoving ? 0.24 : baseOpacity;

    const strokeCol = isSelected
      ? "var(--fs-accent)"
      : wn.windowUnavailable
        ? "var(--fs-muted)"
        : isOpen
          ? "#f59e0b"
          : "#38bdf8";

    const glassFill = isOpen
      ? "rgba(245, 158, 11, 0.16)"
      : "rgba(56, 189, 248, 0.14)";

    const bA = projectIso(wn.pStart.x, wn.pStart.y, zBase + wn.sillZ);
    const bB = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + wn.sillZ);
    const tB = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + wn.headZ);
    const tA = projectIso(wn.pStart.x, wn.pStart.y, zBase + wn.headZ);
    const framePts = `${cleanNumber(bA.sx, 1)},${cleanNumber(bA.sy, 1)} ${cleanNumber(
      bB.sx,
      1
    )},${cleanNumber(bB.sy, 1)} ${cleanNumber(tB.sx, 1)},${cleanNumber(tB.sy, 1)} ${cleanNumber(
      tA.sx,
      1
    )},${cleanNumber(tA.sy, 1)}`;

    // Center mullion bar
    const mBot = projectIso(wn.midPoint.x, wn.midPoint.y, zBase + wn.sillZ);
    const mTop = projectIso(wn.midPoint.x, wn.midPoint.y, zBase + wn.headZ);

    // Outward tilted sash when open
    let openSashHtml = "";
    if (wn.openSashQuad) {
      const q = wn.openSashQuad;
      const qa = projectIso(q.topA.x, q.topA.y, zBase + q.topA.z);
      const qb = projectIso(q.topB.x, q.topB.y, zBase + q.topB.z);
      const qc = projectIso(q.botB.x, q.botB.y, zBase + q.botB.z);
      const qd = projectIso(q.botA.x, q.botA.y, zBase + q.botA.z);
      openSashHtml = `<polygon points="${cleanNumber(qa.sx, 1)},${cleanNumber(
        qa.sy,
        1
      )} ${cleanNumber(qb.sx, 1)},${cleanNumber(qb.sy, 1)} ${cleanNumber(
        qc.sx,
        1
      )},${cleanNumber(qc.sy, 1)} ${cleanNumber(qd.sx, 1)},${cleanNumber(
        qd.sy,
        1
      )}" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" stroke-width="1.4"/>`;
    }

    // Motorized shade/blind fabric & louver lines
    let shadeHtml = "";
    if (wn.shadeState && wn.louverZs.length > 0) {
      const sbA = projectIso(wn.pStart.x, wn.pStart.y, zBase + wn.shadeBottomZ);
      const sbB = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + wn.shadeBottomZ);
      const shadeQuad = `${cleanNumber(tA.sx, 1)},${cleanNumber(tA.sy, 1)} ${cleanNumber(
        tB.sx,
        1
      )},${cleanNumber(tB.sy, 1)} ${cleanNumber(sbB.sx, 1)},${cleanNumber(
        sbB.sy,
        1
      )} ${cleanNumber(sbA.sx, 1)},${cleanNumber(sbA.sy, 1)}`;
      const louvers = wn.louverZs
        .map((lz) => {
          const la = projectIso(wn.pStart.x, wn.pStart.y, zBase + lz);
          const lb = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + lz);
          return `<line x1="${cleanNumber(la.sx, 1)}" y1="${cleanNumber(
            la.sy,
            1
          )}" x2="${cleanNumber(lb.sx, 1)}" y2="${cleanNumber(
            lb.sy,
            1
          )}" stroke="var(--fs-text)" stroke-opacity="0.55" stroke-width="1"/>`;
        })
        .join("");
      shadeHtml = `
        <g>
          <polygon points="${shadeQuad}" fill="color-mix(in srgb, var(--fs-text) 22%, var(--fs-bg))" fill-opacity="0.76"/>
          ${louvers}
        </g>
      `;
    }

    return `
      <g class="window-group" data-window-id="${escapeHtml(wn.key)}" opacity="${cleanNumber(
        frameOpacity,
        2
      )}" pointer-events="none">
        <polygon
          points="${framePts}"
          fill="${glassFill}"
          stroke="${strokeCol}"
          stroke-width="${isSelected ? "2.1" : "1.45"}"
          ${wn.windowUnavailable ? 'stroke-dasharray="3 2"' : ""}
        />
        <line
          x1="${cleanNumber(mBot.sx, 1)}"
          y1="${cleanNumber(mBot.sy, 1)}"
          x2="${cleanNumber(mTop.sx, 1)}"
          y2="${cleanNumber(mTop.sy, 1)}"
          stroke="${strokeCol}"
          stroke-opacity="0.55"
          stroke-width="1"
        />
        ${shadeHtml}
        ${openSashHtml}
      </g>
    `;
  }

  _renderWindowHitSvg(wn, zBase, hitRadius, isMoving = false) {
    if (isMoving) return "";
    const showWinHit = this._buildMode || Boolean(wn.windowEntityId || wn.shadeEntityId);
    if (!showWinHit) return "";

    const bA = projectIso(wn.pStart.x, wn.pStart.y, zBase + wn.sillZ);
    const bB = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + wn.sillZ);
    const tB = projectIso(wn.pEnd.x, wn.pEnd.y, zBase + wn.headZ);
    const tA = projectIso(wn.pStart.x, wn.pStart.y, zBase + wn.headZ);
    const framePts = `${cleanNumber(bA.sx, 1)},${cleanNumber(bA.sy, 1)} ${cleanNumber(
      bB.sx,
      1
    )},${cleanNumber(bB.sy, 1)} ${cleanNumber(tB.sx, 1)},${cleanNumber(tB.sy, 1)} ${cleanNumber(
      tA.sx,
      1
    )},${cleanNumber(tA.sy, 1)}`;

    let openSashHit = "";
    if (wn.openSashQuad) {
      const q = wn.openSashQuad;
      const qa = projectIso(q.topA.x, q.topA.y, zBase + q.topA.z);
      const qb = projectIso(q.topB.x, q.topB.y, zBase + q.topB.z);
      const qc = projectIso(q.botB.x, q.botB.y, zBase + q.botB.z);
      const qd = projectIso(q.botA.x, q.botA.y, zBase + q.botA.z);
      openSashHit = `<polygon points="${cleanNumber(qa.sx, 1)},${cleanNumber(
        qa.sy,
        1
      )} ${cleanNumber(qb.sx, 1)},${cleanNumber(qb.sy, 1)} ${cleanNumber(
        qc.sx,
        1
      )},${cleanNumber(qc.sy, 1)} ${cleanNumber(qd.sx, 1)},${cleanNumber(
        qd.sy,
        1
      )}" fill="transparent"/>`;
    }

    const midCenter = projectIso(
      wn.midPoint.x,
      wn.midPoint.y,
      zBase + (wn.sillZ + wn.headZ) * 0.5
    );

    return `
      <g
        class="window-hit-group"
        data-hit-type="window"
        data-window-key="${escapeHtml(wn.key)}"
        data-room-id="${escapeHtml(wn.parentRoomId || wn.roomId)}"
        data-window-entity-id="${escapeHtml(wn.windowEntityId || "")}"
        data-shade-entity-id="${escapeHtml(wn.shadeEntityId || "")}"
        data-tooltip="${escapeHtml(wn.tooltip)}"
        style="cursor:pointer;"
      >
        <polygon points="${framePts}" fill="transparent"/>
        ${openSashHit}
        <circle
          cx="${cleanNumber(midCenter.sx, 1)}"
          cy="${cleanNumber(midCenter.sy, 1)}"
          r="${cleanNumber(hitRadius * 0.9, 1)}"
          fill="transparent"
        />
      </g>
    `;
  }

  _renderStairsSvg(room, zBase) {
    const geom = buildStairGeometry(room);
    const treadPolys = geom.treads
      .map((tr) => {
        const pts = tr.poly
          .map((p) => {
            const s = projectIso(p.x, p.y, zBase + p.z);
            return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
          })
          .join(" ");
        return `<polygon points="${pts}" fill="color-mix(in srgb, var(--fs-text) 9%, var(--fs-bg))" stroke="var(--fs-wall-stroke)" stroke-width="1.15" pointer-events="none"/>`;
      })
      .join("");

    const a0 = projectIso(geom.arrowStart.x, geom.arrowStart.y, zBase + geom.arrowStart.z);
    const a1 = projectIso(geom.arrowEnd.x, geom.arrowEnd.y, zBase + geom.arrowEnd.z);
    const angle = Math.atan2(a1.sy - a0.sy, a1.sx - a0.sx);
    const headLen = 6;
    const hL = {
      x: a1.sx - headLen * Math.cos(angle - Math.PI / 6),
      y: a1.sy - headLen * Math.sin(angle - Math.PI / 6),
    };
    const hR = {
      x: a1.sx - headLen * Math.cos(angle + Math.PI / 6),
      y: a1.sy - headLen * Math.sin(angle + Math.PI / 6),
    };

    return `
      <g class="stairs-treads" pointer-events="none">
        ${treadPolys}
        <line x1="${cleanNumber(a0.sx, 1)}" y1="${cleanNumber(a0.sy, 1)}" x2="${cleanNumber(
          a1.sx,
          1
        )}" y2="${cleanNumber(a1.sy, 1)}" stroke="var(--fs-accent)" stroke-width="1.6"/>
        <polyline points="${cleanNumber(hL.x, 1)},${cleanNumber(hL.y, 1)} ${cleanNumber(
          a1.sx,
          1
        )},${cleanNumber(a1.sy, 1)} ${cleanNumber(hR.x, 1)},${cleanNumber(
          hR.y,
          1
        )}" fill="none" stroke="var(--fs-accent)" stroke-width="1.6" stroke-linejoin="round"/>
        <text x="${cleanNumber(a0.sx, 1)}" y="${cleanNumber(
          a0.sy + 3,
          1
        )}" text-anchor="middle" fill="var(--fs-accent)" font-size="9.5" font-weight="800" style="paint-order:stroke;stroke:var(--fs-bg);stroke-width:2.6px;">${
          geom.callout
        }</text>
      </g>
    `;
  }

  _renderDoorwayVisualSvg(dw, zBase, isMoving = false) {
    const isSelected = this._buildMode && this._selectedDoorwayKey === dw.key;
    const isOpen = dw.leafState === "open";
    const sensorOpenHighlight = dw.doorSensorActive && isOpen;

    const strokeColor = isSelected
      ? "var(--fs-accent)"
      : dw.doorUnavailable
        ? "var(--fs-muted)"
        : sensorOpenHighlight
          ? "#f59e0b"
          : "var(--fs-wall-stroke)";

    const leafFill = isSelected
      ? "rgba(56, 189, 248, 0.24)"
      : sensorOpenHighlight
        ? "rgba(245, 158, 11, 0.2)"
        : "color-mix(in srgb, var(--fs-text) 14%, var(--fs-bg))";

    let arcMarkup = "";
    if (dw.swing !== "sliding" && dw.arcPoints.length > 1 && (isOpen || isSelected)) {
      const arcPoly = dw.arcPoints
        .map((p) => {
          const s = projectIso(p.x, p.y, zBase + 0.01);
          return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
        })
        .join(" ");
      arcMarkup = `<polyline points="${arcPoly}" fill="none" stroke="${strokeColor}" stroke-width="1.3" stroke-dasharray="3 3" opacity="${
        isOpen ? "0.85" : "0.42"
      }"/>`;
    } else if (dw.swing === "sliding" && dw.trackLine) {
      const tr0 = projectIso(dw.trackLine[0].x, dw.trackLine[0].y, zBase + 0.01);
      const tr1 = projectIso(dw.trackLine[1].x, dw.trackLine[1].y, zBase + 0.01);
      arcMarkup = `<line x1="${cleanNumber(tr0.sx, 1)}" y1="${cleanNumber(
        tr0.sy,
        1
      )}" x2="${cleanNumber(tr1.sx, 1)}" y2="${cleanNumber(
        tr1.sy,
        1
      )}" stroke="${strokeColor}" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.7"/>`;
    }

    const bA = projectIso(dw.leafBaseA.x, dw.leafBaseA.y, zBase);
    const bB = projectIso(dw.leafBaseB.x, dw.leafBaseB.y, zBase);
    const tB = projectIso(dw.leafBaseB.x, dw.leafBaseB.y, zBase + dw.doorH);
    const tA = projectIso(dw.leafBaseA.x, dw.leafBaseA.y, zBase + dw.doorH);
    const leafPts = `${cleanNumber(bA.sx, 1)},${cleanNumber(bA.sy, 1)} ${cleanNumber(
      bB.sx,
      1
    )},${cleanNumber(bB.sy, 1)} ${cleanNumber(tB.sx, 1)},${cleanNumber(tB.sy, 1)} ${cleanNumber(
      tA.sx,
      1
    )},${cleanNumber(tA.sy, 1)}`;

    return `
      <g class="doorway-group" data-doorway-id="${escapeHtml(dw.key)}" opacity="${
        isMoving ? "0.24" : "1"
      }" pointer-events="none">
        ${arcMarkup}
        <polygon
          points="${leafPts}"
          fill="${leafFill}"
          stroke="${strokeColor}"
          stroke-width="${isSelected ? "2.1" : "1.5"}"
          ${dw.doorUnavailable ? 'stroke-dasharray="3 2"' : ""}
        />
      </g>
    `;
  }

  _renderDoorwayHitSvg(dw, zBase, hitRadius, isMoving = false) {
    if (isMoving) return "";
    const isSelected = this._buildMode && this._selectedDoorwayKey === dw.key;
    const interactiveInView = Boolean(dw.doorEntityId || dw.lockEntityId);
    const showDoorHit = this._buildMode || interactiveInView;

    // 1. Full 2.5D threshold opening quad (jamb-to-jamb across 0..doorH)
    const jbA0 = projectIso(dw.hingePt.x, dw.hingePt.y, zBase);
    const jbB0 = projectIso(dw.latchJambPt.x, dw.latchJambPt.y, zBase);
    const jbB1 = projectIso(dw.latchJambPt.x, dw.latchJambPt.y, zBase + dw.doorH);
    const jbA1 = projectIso(dw.hingePt.x, dw.hingePt.y, zBase + dw.doorH);
    const thresholdQuadPts = `${cleanNumber(jbA0.sx, 1)},${cleanNumber(jbA0.sy, 1)} ${cleanNumber(
      jbB0.sx,
      1
    )},${cleanNumber(jbB0.sy, 1)} ${cleanNumber(jbB1.sx, 1)},${cleanNumber(
      jbB1.sy,
      1
    )} ${cleanNumber(jbA1.sx, 1)},${cleanNumber(jbA1.sy, 1)}`;

    // 2. Full 2.5D door leaf polygon (covers protruding swung leaf on West/North/East/South walls!)
    const bA = projectIso(dw.leafBaseA.x, dw.leafBaseA.y, zBase);
    const bB = projectIso(dw.leafBaseB.x, dw.leafBaseB.y, zBase);
    const tB = projectIso(dw.leafBaseB.x, dw.leafBaseB.y, zBase + dw.doorH);
    const tA = projectIso(dw.leafBaseA.x, dw.leafBaseA.y, zBase + dw.doorH);
    const leafPts = `${cleanNumber(bA.sx, 1)},${cleanNumber(bA.sy, 1)} ${cleanNumber(
      bB.sx,
      1
    )},${cleanNumber(bB.sy, 1)} ${cleanNumber(tB.sx, 1)},${cleanNumber(tB.sy, 1)} ${cleanNumber(
      tA.sx,
      1
    )},${cleanNumber(tA.sy, 1)}`;

    const midScreen = projectIso(dw.midPoint.x, dw.midPoint.y, zBase + dw.doorH * 0.45);

    const selectedBehindOutline =
      isSelected && dw.layerPlacement === "behind-back"
        ? `<polygon points="${leafPts}" fill="rgba(56, 189, 248, 0.12)" stroke="var(--fs-accent)" stroke-width="1.9" stroke-dasharray="4 2" pointer-events="none"/>`
        : "";

    let lockMarkup = "";
    if (dw.lockState) {
      const lkPos = projectIso(dw.lockAnchor.x, dw.lockAnchor.y, zBase + dw.lockAnchor.z);
      const isUnlocked = dw.lockState === "unlocked";
      const isJammed = dw.lockState === "jammed";
      const badgeBg = isJammed
        ? "#ef4444"
        : isUnlocked
          ? "#f59e0b"
          : dw.lockState === "unavailable"
            ? "#64748b"
            : "#10b981";
      const iconPath = isJammed
        ? MDI_PATHS.lockAlert
        : isUnlocked
          ? MDI_PATHS.lockOpen
          : MDI_PATHS.lock;

      lockMarkup = `
        <g
          class="door-lock-badge"
          transform="translate(${cleanNumber(lkPos.sx, 1)} ${cleanNumber(lkPos.sy, 1)})"
          data-hit-type="${this._buildMode ? "doorway" : "door-lock"}"
          data-doorway-key="${escapeHtml(dw.key)}"
          data-room-id="${escapeHtml(dw.roomId)}"
          data-lock-entity-id="${escapeHtml(dw.lockEntityId || "")}"
          data-tooltip="${escapeHtml(dw.tooltip)}"
          style="cursor:pointer;"
        >
          <circle r="${cleanNumber(hitRadius * 0.85, 1)}" fill="transparent"/>
          ${
            isUnlocked || isJammed
              ? `<circle r="13" fill="${badgeBg}" opacity="0.24" pointer-events="none"/>`
              : ""
          }
          <circle r="9.5" fill="var(--fs-pin-bg)" stroke="${badgeBg}" stroke-width="1.7" ${
            dw.lockState === "unavailable" ? 'stroke-dasharray="2 2"' : ""
          }/>
          <g transform="translate(-5.5 -5.5) scale(0.46)" pointer-events="none">
            <path d="${iconPath}" fill="${badgeBg}"/>
          </g>
        </g>
      `;
    }

    if (!showDoorHit && !lockMarkup) return "";

    return `
      ${selectedBehindOutline}
      ${
        showDoorHit
          ? `<g
              class="doorway-hit-group"
              data-hit-type="doorway"
              data-doorway-key="${escapeHtml(dw.key)}"
              data-room-id="${escapeHtml(dw.roomId)}"
              data-door-entity-id="${escapeHtml(dw.doorEntityId || "")}"
              data-lock-entity-id="${escapeHtml(dw.lockEntityId || "")}"
              data-tooltip="${escapeHtml(dw.tooltip)}"
              style="cursor:pointer;"
            >
              <polygon points="${thresholdQuadPts}" fill="transparent"/>
              <polygon points="${leafPts}" fill="transparent"/>
              <circle
                cx="${cleanNumber(midScreen.sx, 1)}"
                cy="${cleanNumber(midScreen.sy, 1)}"
                r="${cleanNumber(hitRadius, 1)}"
                fill="transparent"
              />
            </g>`
          : ""
      }
      ${lockMarkup}
    `;
  }

  _renderEntityPinSvg(ent, zBase, floorId, hitRadius) {
    const pos = projectIso(ent.wx, ent.wy, zBase + ent.z);
    const floorDrop = projectIso(ent.wx, ent.wy, zBase + 0.02);
    const wallMountPt = ent.wallAnchor
      ? projectIso(ent.wallAnchor.x, ent.wallAnchor.y, zBase + ent.z)
      : null;
    const hasRipple = this._recentMotionRipples.has(ent.entity_id) || (ent.deviceClass === "motion" && ent.isActive);
    const strokeCol = ent.unavailable
      ? "var(--fs-muted)"
      : ent.isActive
        ? ent.domain === "light"
          ? "#fbbf24"
          : ent.domain === "lock" || ent.deviceClass === "door" || ent.deviceClass === "window"
            ? "#f59e0b"
            : "var(--fs-accent)"
        : "var(--fs-divider)";
    const iconFill = ent.unavailable
      ? "var(--fs-muted)"
      : ent.isActive
        ? strokeCol
        : "var(--fs-text)";
    const iconSpec = this._resolveEntityPinIconSpec(ent);
    const vbParts = String(iconSpec.viewBox || "0 0 24 24")
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    const vbMinX = Number.isFinite(vbParts[0]) ? vbParts[0] : 0;
    const vbMinY = Number.isFinite(vbParts[1]) ? vbParts[1] : 0;
    const vbW = Number.isFinite(vbParts[2]) && vbParts[2] > 0 ? vbParts[2] : 24;
    const vbH = Number.isFinite(vbParts[3]) && vbParts[3] > 0 ? vbParts[3] : 24;
    const iconScale = cleanNumber(14.4 / Math.max(vbW, vbH), 4);
    const iconTx = cleanNumber(-(vbMinX + vbW * 0.5) * iconScale, 2);
    const iconTy = cleanNumber(-(vbMinY + vbH * 0.5) * iconScale, 2);
    const surfMeta = ENTITY_SURFACE_META[ent.elevation];
    const stateDesc = ent.displayState || ent.state;
    const tooltip = surfMeta
      ? `${ent.name} — ${stateDesc} (${surfMeta.shortLabel})`
      : `${ent.name} — ${stateDesc}`;

    const isPinDraggable = this._buildMode && this._selectedRoomId === ent.area_id;
    const pinHitR = this._buildMode
      ? cleanNumber(Math.min(14, hitRadius * 0.62), 1)
      : cleanNumber(hitRadius, 1);
    const effectiveTapAction = this._resolveEntityAction(ent.entity_id, "tap");
    return `
      <g
        class="entity-pin"
        data-hit-type="entity"
        data-surface="${escapeHtml(ent.elevation || "floor")}"
        data-draggable="${String(isPinDraggable)}"
        data-entity-id="${escapeHtml(ent.entity_id)}"
        data-room-id="${escapeHtml(ent.area_id || "")}"
        data-floor-id="${escapeHtml(floorId)}"
        data-icon-key="${escapeHtml(ent.icon || ent.iconKey || "")}"
        data-tap-action="${escapeHtml(effectiveTapAction)}"
        data-tooltip="${escapeHtml(tooltip)}"
      >
        ${
          wallMountPt
            ? `<line class="wall-mount-stem" x1="${cleanNumber(wallMountPt.sx, 1)}" y1="${cleanNumber(
                wallMountPt.sy,
                1
              )}" x2="${cleanNumber(pos.sx, 1)}" y2="${cleanNumber(
                pos.sy,
                1
              )}" stroke="var(--fs-wall-stroke)" stroke-width="1.5" pointer-events="none"/>
              <circle cx="${cleanNumber(wallMountPt.sx, 1)}" cy="${cleanNumber(
                wallMountPt.sy,
                1
              )}" r="2.5" fill="var(--fs-accent)" opacity="0.82" pointer-events="none"/>`
            : ent.z > 0.2
              ? `<line x1="${cleanNumber(floorDrop.sx, 1)}" y1="${cleanNumber(
                  floorDrop.sy,
                  1
                )}" x2="${cleanNumber(pos.sx, 1)}" y2="${cleanNumber(
                  pos.sy + 11,
                  1
                )}" stroke="var(--fs-divider)" stroke-width="1" stroke-dasharray="2 2" pointer-events="none"/>
                <circle cx="${cleanNumber(floorDrop.sx, 1)}" cy="${cleanNumber(
                  floorDrop.sy,
                  1
                )}" r="2.2" fill="var(--fs-muted)" opacity="0.55" pointer-events="none"/>`
              : ""
        }
        <g transform="translate(${cleanNumber(pos.sx, 1)} ${cleanNumber(pos.sy, 1)})">
          <circle class="hit-target" r="${pinHitR}" fill="transparent"/>
          ${
            ent.glowColor
              ? `<circle r="19" fill="${ent.glowColor}" pointer-events="none"/>`
              : ""
          }
          ${
            hasRipple
              ? `<circle class="motion-ripple" r="14" fill="none" stroke="var(--fs-accent)" stroke-width="1.8"/>`
              : ""
          }
          ${
            ent.domain === "media_player" && ent.isActive
              ? `<circle class="media-ring" r="16" fill="none" stroke="var(--fs-accent)" stroke-width="1.5"/>`
              : ""
          }
          <circle
            r="12"
            fill="var(--fs-pin-bg)"
            stroke="${strokeCol}"
            stroke-width="${ent.isActive ? "1.9" : "1.3"}"
            ${ent.unavailable ? 'stroke-dasharray="2.5 2" opacity="0.62"' : ""}
          />
          <g transform="translate(${iconTx} ${iconTy}) scale(${iconScale})" pointer-events="none" opacity="${
            ent.unavailable ? "0.55" : "1"
          }">
            ${
              iconSpec.secondaryPath
                ? `<path d="${escapeHtml(iconSpec.secondaryPath)}" fill="${iconFill}" opacity="0.45"/>`
                : ""
            }
            <path d="${escapeHtml(iconSpec.path)}" fill="${iconFill}"/>
          </g>
        </g>
      </g>
    `;
  }

  _renderRoomResizeHandlesSvg(room, zBase, hitRadius) {
    const handles = getRoomResizeHandles(room);
    const strokeCol = this._resizeInvalidReason ? "#ef4444" : "var(--fs-accent)";
    return handles
      .map((h) => {
        const p = projectIso(h.x, h.y, zBase + 0.03);
        const isCorner = Boolean(h.isCorner);
        const isInner = Boolean(h.isInner);
        const grabR = cleanNumber(
          Math.min(isCorner ? 16 : 12.5, hitRadius * (isCorner ? 0.76 : 0.58)),
          1
        );
        const markerSvg =
          isCorner && isInner
            ? `<polygon
                 points="0,-6.5 6.5,0 0,6.5 -6.5,0"
                 fill="var(--fs-accent)"
                 stroke="var(--fs-bg)"
                 stroke-width="1.8"
               />`
            : `<circle
                 r="${isCorner ? "5.6" : "4.4"}"
                 fill="${isInner ? "rgba(56, 189, 248, 0.25)" : "var(--fs-bg)"}"
                 stroke="${strokeCol}"
                 stroke-width="2"
               />`;
        return `
          <g
            class="resize-handle"
            transform="translate(${cleanNumber(p.sx, 1)} ${cleanNumber(p.sy, 1)})"
            data-hit-type="handle"
            data-room-id="${escapeHtml(room.parentRoomId || room.id)}"
            data-handle="${escapeHtml(h.key)}"
            data-inner-handle="${String(isInner)}"
            data-tooltip="${escapeHtml(h.tooltip || "")}"
          >
            <circle r="${grabR}" fill="transparent"/>
            ${markerSvg}
          </g>
        `;
      })
      .join("");
  }

  _renderMoveBadgeSvg(screenPt, moveTarget, moveKey) {
    if (!screenPt || this._activePlacement) return "";
    const invScale = cleanNumber(1 / Math.max(0.45, this._zoom || 1), 3);
    return `
      <g
        class="move-badge-svg"
        transform="translate(${cleanNumber(screenPt.sx, 1)} ${cleanNumber(
          screenPt.sy - 20 * invScale,
          1
        )}) scale(${invScale})"
        data-hit-type="move-badge"
        data-move-target="${escapeHtml(moveTarget)}"
        data-move-key="${escapeHtml(moveKey)}"
      >
        <rect x="-32" y="-12" width="64" height="22" rx="11" fill="var(--fs-panel-bg)" stroke="#10b981" stroke-width="1.5"/>
        <text x="0" y="2.5" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="800">✥ Move</text>
      </g>
    `;
  }

  _renderActivePlacementGhostSvg(zBase = 0) {
    if (!this._buildMode || !this._activePlacement?.candidate) return "";
    const cand = this._activePlacement.candidate;
    if (cand.category === "screen-corner") return "";
    const isValid = Boolean(cand.valid);
    const stroke = isValid ? "#10b981" : "#ef4444";
    const fill = isValid ? "rgba(16, 185, 129, 0.22)" : "rgba(239, 68, 68, 0.22)";
    const wallFill = isValid ? "rgba(16, 185, 129, 0.14)" : "rgba(239, 68, 68, 0.14)";
    const dash = isValid ? "" : 'stroke-dasharray="5 3"';
    const wallH = Number(this._workingConfig?.wall_height) || DEFAULT_CONFIG.wall_height;
    const preserved = this._activePlacement.preservedProps;

    if (cand.category === "footprint") {
      const ghostRoom = {
        id: "__ghost__",
        x: cand.x,
        y: cand.y,
        width: cand.width,
        depth: cand.depth,
        shape: cand.shape || "rect",
        cut_w: preserved?.cut_w,
        cut_d: preserved?.cut_d,
        cut_a: preserved?.cut_a,
        cut_b: preserved?.cut_b,
        wall_height: wallH,
        room_type: cand.partType === "stairs" ? "stairs" : "room",
        stair_direction: preserved?.stair_direction || "n",
        stair_slope: preserved?.stair_slope || "up",
      };
      const polyPts = getRoomPolygonPoints(ghostRoom)
        .map((p) => {
          const s = projectIso(p.x, p.y, zBase + 0.02);
          return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
        })
        .join(" ");

      const wallPolys = getRoomRawWalls(ghostRoom)
        .map((seg) => {
          const a0 =
            seg.axis === "x"
              ? projectIso(seg.start, seg.coord, zBase)
              : projectIso(seg.coord, seg.start, zBase);
          const b0 =
            seg.axis === "x"
              ? projectIso(seg.end, seg.coord, zBase)
              : projectIso(seg.coord, seg.end, zBase);
          const b1 =
            seg.axis === "x"
              ? projectIso(seg.end, seg.coord, zBase + wallH)
              : projectIso(seg.coord, seg.end, zBase + wallH);
          const a1 =
            seg.axis === "x"
              ? projectIso(seg.start, seg.coord, zBase + wallH)
              : projectIso(seg.coord, seg.start, zBase + wallH);
          return `<polygon points="${cleanNumber(a0.sx, 1)},${cleanNumber(a0.sy, 1)} ${cleanNumber(
            b0.sx,
            1
          )},${cleanNumber(b0.sy, 1)} ${cleanNumber(b1.sx, 1)},${cleanNumber(
            b1.sy,
            1
          )} ${cleanNumber(a1.sx, 1)},${cleanNumber(
            a1.sy,
            1
          )}" fill="${wallFill}" stroke="${stroke}" stroke-width="1.8" ${dash}/>`;
        })
        .join("");

      let treadsHtml = "";
      if (cand.partType === "stairs") {
        const stGeom = buildStairGeometry(ghostRoom);
        treadsHtml = stGeom.treads
          .map((tr) => {
            const pts = tr.poly
              .map((p) => {
                const s = projectIso(p.x, p.y, zBase + p.z);
                return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
              })
              .join(" ");
            return `<polygon points="${pts}" fill="none" stroke="${stroke}" stroke-width="1.2"/>`;
          })
          .join("");
      }

      return `
        <g class="placement-ghost" data-valid="${String(isValid)}" pointer-events="none">
          <polygon points="${polyPts}" fill="${fill}" stroke="${stroke}" stroke-width="2.4" ${dash}/>
          ${treadsHtml}
          ${wallPolys}
        </g>
      `;
    }

    // Door or Window Ghost
    if (cand.wall && Number.isFinite(cand.center)) {
      const wh = cand.wall;
      const halfW = (cand.width || 0.9) * 0.5;
      const g0 = Math.max(wh.start, cand.center - halfW);
      const g1 = Math.min(wh.end, cand.center + halfW);

      if (cand.partType === "door") {
        const isShared = wh.kind === "shared";
        const normalSign = isShared
          ? cand.opensInto === wh.partnerRoomId
            ? -1
            : 1
          : cand.opensInto === "exterior"
            ? wh.side === "n" || wh.side === "w"
              ? -1
              : 1
            : wh.side === "n" || wh.side === "w"
              ? 1
              : -1;
        const previewGeom = buildDoorwayVisualGeometry({
          key: "__ghost_door__",
          kind: isShared ? "shared" : "exterior",
          axis: wh.axis,
          coord: wh.coord,
          segStart: wh.start,
          segEnd: wh.end,
          doorway: {
            offset: 0.5,
            width: cand.width || 0.9,
            swing: cand.swing || "left",
            default_state: "open",
          },
          normalSign,
          wallHeight: wh.height || wallH,
          layerPlacement: "front",
          roomId: wh.roomId,
          partnerRoomId: wh.partnerRoomId,
          isExteriorWall: !isShared,
          opensExterior: cand.opensInto === "exterior",
          overrideCenter: cand.center,
          states: {},
        });

        const jbA0 = projectIso(previewGeom.hingePt.x, previewGeom.hingePt.y, zBase);
        const jbB0 = projectIso(previewGeom.latchJambPt.x, previewGeom.latchJambPt.y, zBase);
        const jbB1 = projectIso(
          previewGeom.latchJambPt.x,
          previewGeom.latchJambPt.y,
          zBase + previewGeom.doorH
        );
        const jbA1 = projectIso(
          previewGeom.hingePt.x,
          previewGeom.hingePt.y,
          zBase + previewGeom.doorH
        );
        const frameQuad = `${cleanNumber(jbA0.sx, 1)},${cleanNumber(jbA0.sy, 1)} ${cleanNumber(
          jbB0.sx,
          1
        )},${cleanNumber(jbB0.sy, 1)} ${cleanNumber(jbB1.sx, 1)},${cleanNumber(
          jbB1.sy,
          1
        )} ${cleanNumber(jbA1.sx, 1)},${cleanNumber(jbA1.sy, 1)}`;

        const lA0 = projectIso(previewGeom.leafBaseA.x, previewGeom.leafBaseA.y, zBase);
        const lB0 = projectIso(previewGeom.leafBaseB.x, previewGeom.leafBaseB.y, zBase);
        const lB1 = projectIso(
          previewGeom.leafBaseB.x,
          previewGeom.leafBaseB.y,
          zBase + previewGeom.doorH
        );
        const lA1 = projectIso(
          previewGeom.leafBaseA.x,
          previewGeom.leafBaseA.y,
          zBase + previewGeom.doorH
        );
        const leafQuad = `${cleanNumber(lA0.sx, 1)},${cleanNumber(lA0.sy, 1)} ${cleanNumber(
          lB0.sx,
          1
        )},${cleanNumber(lB0.sy, 1)} ${cleanNumber(lB1.sx, 1)},${cleanNumber(
          lB1.sy,
          1
        )} ${cleanNumber(lA1.sx, 1)},${cleanNumber(lA1.sy, 1)}`;

        const arcPts = (previewGeom.arcPoints || [])
          .map((p) => {
            const s = projectIso(p.x, p.y, zBase + 0.02);
            return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
          })
          .join(" ");

        return `
          <g class="placement-ghost" data-valid="${String(isValid)}" pointer-events="none">
            <polygon points="${frameQuad}" fill="${wallFill}" stroke="${stroke}" stroke-width="2.2" ${dash}/>
            <polygon points="${leafQuad}" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
            ${
              arcPts
                ? `<polyline points="${arcPts}" fill="none" stroke="${stroke}" stroke-width="1.7" stroke-dasharray="3 2"/>`
                : ""
            }
          </g>
        `;
      }

      // Window snapped to wall
      const sillZ = (wh.height || wallH) * 0.32;
      const headZ = (wh.height || wallH) * 0.88;
      const p0s =
        wh.axis === "x"
          ? projectIso(g0, wh.coord, zBase + sillZ)
          : projectIso(wh.coord, g0, zBase + sillZ);
      const p1s =
        wh.axis === "x"
          ? projectIso(g1, wh.coord, zBase + sillZ)
          : projectIso(wh.coord, g1, zBase + sillZ);
      const p1h =
        wh.axis === "x"
          ? projectIso(g1, wh.coord, zBase + headZ)
          : projectIso(wh.coord, g1, zBase + headZ);
      const p0h =
        wh.axis === "x"
          ? projectIso(g0, wh.coord, zBase + headZ)
          : projectIso(wh.coord, g0, zBase + headZ);
      const wQuad = `${cleanNumber(p0s.sx, 1)},${cleanNumber(p0s.sy, 1)} ${cleanNumber(
        p1s.sx,
        1
      )},${cleanNumber(p1s.sy, 1)} ${cleanNumber(p1h.sx, 1)},${cleanNumber(
        p1h.sy,
        1
      )} ${cleanNumber(p0h.sx, 1)},${cleanNumber(p0h.sy, 1)}`;

      return `
        <g class="placement-ghost" data-valid="${String(isValid)}" pointer-events="none">
          <polygon points="${wQuad}" fill="${fill}" stroke="${stroke}" stroke-width="2.4" ${dash}/>
        </g>
      `;
    }

    // Off-wall floating Red ghost for Door / Window
    const pFloat = projectIso(cand.worldX || 0, cand.worldY || 0, zBase + 0.5);
    return `
      <g class="placement-ghost" data-valid="false" transform="translate(${cleanNumber(
        pFloat.sx,
        1
      )} ${cleanNumber(pFloat.sy, 1)})" pointer-events="none">
        <rect x="-18" y="-14" width="36" height="28" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="-8" y1="-8" x2="8" y2="8" stroke="${stroke}" stroke-width="2"/>
        <line x1="8" y1="-8" x2="-8" y2="8" stroke="${stroke}" stroke-width="2"/>
      </g>
    `;
  }

  _renderScene() {
    if (!this._domBuilt || this._pickerPreviewMode) return;
    const stage = this.shadowRoot?.querySelector('[data-role="camera-stage"]');
    const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
    if (!stage) return;

    if (svg) {
      svg.dataset.placing = String(Boolean(this._buildMode && this._activePlacement));
    }

    const activeCfg = this._getActiveConfig();
    const model = reconcileFloorplanModel(activeCfg, this._hass, this._registryFallback);
    this._latestModel = model;
    this._latestFloorDoorways.clear();
    this._latestWallHitboxes = [];

    const demoBadge = this.shadowRoot.querySelector('[data-role="demo-badge"]');
    if (demoBadge) {
      demoBadge.hidden = !model.isDemoPreview;
    }

    const stories = this._getFloorsToRender(model);
    const storyZMap = new Map(stories.map((s) => [s.floor.floor_id, s.zBase]));
    const showExplodedFocus = stories.length > 1;
    if (showExplodedFocus && !this._focusedFloorId) {
      this._focusedFloorId = this._activeFloorId || stories[0]?.floor.floor_id;
    }

    const effectiveHitRadius = Math.min(44, Math.max(20, 21 / Math.max(0.25, this._zoom || 1)));
    const frontOpacity = Number(activeCfg.front_wall_opacity ?? DEFAULT_CONFIG.front_wall_opacity);

    const floorGroupsHtml = [];
    const stairLinksHtml = [];
    const movingKey = this._activePlacement?.mode === "move" ? this._activePlacement.movingKey : null;

    const allStoryRooms = stories.flatMap((s) => s.rooms || []);

    for (let storyIdx = 0; storyIdx < stories.length; storyIdx += 1) {
      const story = stories[storyIdx];
      const { floor, zBase, rooms } = story;
      const floorPlan = computeFloorWallsAndDoorways(
        rooms,
        model.sharedDoorways,
        this._hass?.states || {}
      );
      this._latestFloorDoorways.set(floor.floor_id, floorPlan);
      if (floor.floor_id === (this._activeFloorId || stories[0]?.floor.floor_id)) {
        this._latestWallHitboxes = floorPlan.allWallHitboxes || [];
      }

      const isDimmedStory =
        showExplodedFocus && this._focusedFloorId && this._focusedFloorId !== floor.floor_id;

      let storyMarkup = "";

      if (this._buildMode && activeCfg.show_grid !== false) {
        const { gxMin, gxMax, gyMin, gyMax } = this._computeStoryGridBounds(rooms);
        const gridLines = [];
        for (let gx = gxMin; gx <= gxMax; gx += 1) {
          const a = projectIso(gx, gyMin, zBase);
          const b = projectIso(gx, gyMax, zBase);
          gridLines.push(
            `<line x1="${cleanNumber(a.sx, 1)}" y1="${cleanNumber(a.sy, 1)}" x2="${cleanNumber(
              b.sx,
              1
            )}" y2="${cleanNumber(b.sy, 1)}"/>`
          );
        }
        for (let gy = gyMin; gy <= gyMax; gy += 1) {
          const a = projectIso(gxMin, gy, zBase);
          const b = projectIso(gxMax, gy, zBase);
          gridLines.push(
            `<line x1="${cleanNumber(a.sx, 1)}" y1="${cleanNumber(a.sy, 1)}" x2="${cleanNumber(
              b.sx,
              1
            )}" y2="${cleanNumber(b.sy, 1)}"/>`
          );
        }
        storyMarkup += `<g class="grid-lines" data-role="grid-lines" stroke="var(--fs-grid-line)" stroke-width="1" pointer-events="none">${gridLines.join(
          ""
        )}</g>`;
      }

      if (this._buildMode && storyIdx === 0 && activeCfg.show_compass !== false) {
        const compassBounds = this._computeStoryGridBounds(
          stories.length > 1 ? allStoryRooms : rooms
        );
        storyMarkup += this._renderGridCompassSvg(compassBounds, zBase);
      }

      const storyLabelsList = [];
      const storyWallHitQuadsList = [];
      const storyOpeningAndPinHitsList = [];
      const storyHandlesAndBadgesList = [];

      // Dedicated Build Mode 2.5D Wall Hit Quads (rendered ABOVE .room-floor so front rooms never block interior walls!)
      if (this._buildMode) {
        for (const wh of floorPlan.allWallHitboxes || []) {
          const a0 =
            wh.axis === "x"
              ? projectIso(wh.start, wh.coord, zBase + (wh.isHidden ? 0.02 : 0))
              : projectIso(wh.coord, wh.start, zBase + (wh.isHidden ? 0.02 : 0));
          const b0 =
            wh.axis === "x"
              ? projectIso(wh.end, wh.coord, zBase + (wh.isHidden ? 0.02 : 0))
              : projectIso(wh.coord, wh.end, zBase + (wh.isHidden ? 0.02 : 0));
          const isSelWall = Boolean(this._selectedWall && this._selectedWall.wallId === wh.wallId);

          if (wh.isHidden) {
            storyWallHitQuadsList.push(`<line
              class="wall-hit-quad"
              x1="${cleanNumber(a0.sx, 1)}"
              y1="${cleanNumber(a0.sy, 1)}"
              x2="${cleanNumber(b0.sx, 1)}"
              y2="${cleanNumber(b0.sy, 1)}"
              data-hidden-wall="true"
              data-selected="${String(isSelWall)}"
              data-hit-type="wall"
              data-wall-id="${escapeHtml(wh.wallId)}"
              data-wall-kind="${wh.kind}"
              data-room-id="${escapeHtml(wh.roomId)}"
              data-partner-room-id="${escapeHtml(wh.partnerRoomId || "")}"
              data-pair-key="${escapeHtml(wh.pairKey || "")}"
              data-side="${wh.side}"
              data-edge-index="${wh.edgeIndex ?? ""}"
              data-axis="${wh.axis}"
              data-coord="${wh.coord}"
              data-seg-start="${wh.start}"
              data-seg-end="${wh.end}"
              data-full-start="${wh.fullStart ?? wh.start}"
              data-full-end="${wh.fullEnd ?? wh.end}"
            />`);
            continue;
          }

          const b1 =
            wh.axis === "x"
              ? projectIso(wh.end, wh.coord, zBase + wh.height)
              : projectIso(wh.coord, wh.end, zBase + wh.height);
          const a1 =
            wh.axis === "x"
              ? projectIso(wh.start, wh.coord, zBase + wh.height)
              : projectIso(wh.coord, wh.start, zBase + wh.height);
          const qPts = `${cleanNumber(a0.sx, 1)},${cleanNumber(a0.sy, 1)} ${cleanNumber(
            b0.sx,
            1
          )},${cleanNumber(b0.sy, 1)} ${cleanNumber(b1.sx, 1)},${cleanNumber(
            b1.sy,
            1
          )} ${cleanNumber(a1.sx, 1)},${cleanNumber(a1.sy, 1)}`;

          storyWallHitQuadsList.push(`<polygon
            class="wall-hit-quad"
            points="${qPts}"
            data-selected="${String(isSelWall)}"
            data-hit-type="wall"
            data-wall-id="${escapeHtml(wh.wallId)}"
            data-wall-kind="${wh.kind}"
            data-room-id="${escapeHtml(wh.roomId)}"
            data-partner-room-id="${escapeHtml(wh.partnerRoomId || "")}"
            data-pair-key="${escapeHtml(wh.pairKey || "")}"
            data-side="${wh.side}"
            data-edge-index="${wh.edgeIndex ?? ""}"
            data-axis="${wh.axis}"
            data-coord="${wh.coord}"
            data-seg-start="${wh.start}"
            data-seg-end="${wh.end}"
            data-full-start="${wh.fullStart ?? wh.start}"
            data-full-end="${wh.fullEnd ?? wh.end}"
          />`);
        }
      }

      const storyHiddenSeamsHtml = [];

      for (const room of rooms) {
        const rPlan = floorPlan.roomRenderPlans.get(room.id);
        const polyPts = getRoomPolygonPoints(room)
          .map((p) => {
            const s = projectIso(p.x, p.y, zBase);
            return `${cleanNumber(s.sx, 1)},${cleanNumber(s.sy, 1)}`;
          })
          .join(" ");

        const baseId = room.parentRoomId || room.id;
        const isMovingThisRoom = movingKey === baseId;
        const isSelectedRoom =
          this._buildMode &&
          this._selectedRoomId === baseId &&
          !this._selectedDoorwayKey &&
          !this._selectedWall;
        const isHoveredRoom = this._hoveredRoomId === room.id || this._hoveredRoomId === baseId;

        const hvacStroke =
          isSelectedRoom && this._resizeInvalidReason
            ? "#ef4444"
            : room.hvacAction === "heating"
              ? "rgba(249, 115, 22, 0.72)"
              : room.hvacAction === "cooling"
                ? "rgba(56, 189, 248, 0.72)"
                : isSelectedRoom
                  ? "var(--fs-accent)"
                  : "var(--fs-wall-stroke)";

        const labelAnchor = clampEntityToRoom(room, 0.48, 0.45, 0.32);
        const centerScreen = projectIso(
          labelAnchor.wx,
          labelAnchor.wy,
          zBase + 0.06
        );

        const behindBackVisualsHtml = (rPlan?.behindBackDoors || [])
          .map((dw) => this._renderDoorwayVisualSvg(dw, zBase, movingKey === dw.key))
          .join("");
        const behindBackHitsHtml = (rPlan?.behindBackDoors || [])
          .map((dw) =>
            this._renderDoorwayHitSvg(dw, zBase, effectiveHitRadius, movingKey === dw.key)
          )
          .join("");

        const floorFill = room.openBelow
          ? this._buildMode
            ? "rgba(56, 189, 248, 0.05)"
            : "transparent"
          : isSelectedRoom && this._resizeInvalidReason
            ? "rgba(239, 68, 68, 0.18)"
            : isHoveredRoom
              ? "var(--fs-floor-hover)"
              : "var(--fs-floor-fill)";

        const ambientOverlay =
          !room.openBelow && room.ambient?.rgbaFill
            ? `<polygon points="${polyPts}" fill="${room.ambient.rgbaFill}" pointer-events="none"/>`
            : "";

        const stairsHtml =
          room.room_type === "stairs" ? this._renderStairsSvg(room, zBase) : "";

        if (
          showExplodedFocus &&
          room.room_type === "stairs" &&
          room.connects_to_floor &&
          storyZMap.has(room.connects_to_floor)
        ) {
          const targetZ = storyZMap.get(room.connects_to_floor);
          if (targetZ > zBase) {
            const pLow = projectIso(room.x + room.width * 0.5, room.y + room.depth * 0.5, zBase + 0.4);
            const pHigh = projectIso(room.x + room.width * 0.5, room.y + room.depth * 0.5, targetZ);
            stairLinksHtml.push(
              `<line x1="${cleanNumber(pLow.sx, 1)}" y1="${cleanNumber(
                pLow.sy,
                1
              )}" x2="${cleanNumber(pHigh.sx, 1)}" y2="${cleanNumber(
                pHigh.sy,
                1
              )}" stroke="var(--fs-accent)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.5" pointer-events="none"/>`
            );
          }
        }

        const showLabel = activeCfg.show_room_labels && room.show_label !== false;
        const resolvedTempStr =
          room.tempSummary ?? (!room.humiditySummary ? room.climateSummary : null);
        const showTempPill = Boolean(
          activeCfg.show_climate_pills &&
            !room.openBelow &&
            room.room_type !== "stairs" &&
            room.show_temp_pill !== false &&
            resolvedTempStr
        );
        const showHumPill = Boolean(
          activeCfg.show_climate_pills &&
            !room.openBelow &&
            room.room_type !== "stairs" &&
            room.show_humidity_pill !== false &&
            room.humiditySummary
        );
        const showClim = showTempPill || showHumPill;

        if (showLabel || showClim) {
          let climatePillsSvg = "";
          if (showTempPill && showHumPill) {
            const tempW = Math.max(42, Math.round(String(resolvedTempStr).length * 6.0 + 14));
            const humW = Math.max(36, Math.round(String(room.humiditySummary).length * 6.0 + 14));
            const gap = 4;
            const totalW = tempW + gap + humW;
            const tempX = cleanNumber(-totalW * 0.5, 1);
            const humX = cleanNumber(-totalW * 0.5 + tempW + gap, 1);
            climatePillsSvg = `
              <g class="room-climate-pills" data-room-id="${escapeHtml(baseId)}" transform="translate(0 ${
                showLabel ? "14" : "0"
              })">
                <g data-climate-pill="temp">
                  <rect x="${tempX}" y="-8" width="${tempW}" height="15" rx="7.5" fill="var(--fs-pill-bg)" stroke="${hvacStroke}" stroke-width="1"/>
                  <text x="${cleanNumber(
                    tempX + tempW * 0.5,
                    1
                  )}" y="2.5" text-anchor="middle" fill="var(--fs-muted)" font-size="9.5" font-weight="600">${escapeHtml(
                    resolvedTempStr
                  )}</text>
                </g>
                <g data-climate-pill="humidity">
                  <rect x="${humX}" y="-8" width="${humW}" height="15" rx="7.5" fill="var(--fs-pill-bg)" stroke="var(--fs-wall-stroke)" stroke-width="1"/>
                  <text x="${cleanNumber(
                    humX + humW * 0.5,
                    1
                  )}" y="2.5" text-anchor="middle" fill="var(--fs-muted)" font-size="9.5" font-weight="600">${escapeHtml(
                    room.humiditySummary
                  )}</text>
                </g>
              </g>`;
          } else if (showTempPill) {
            const tempW = Math.max(44, Math.round(String(resolvedTempStr).length * 6.0 + 14));
            climatePillsSvg = `
              <g class="room-climate-pills" data-room-id="${escapeHtml(baseId)}" transform="translate(0 ${
                showLabel ? "14" : "0"
              })">
                <g data-climate-pill="temp">
                  <rect x="${cleanNumber(
                    -tempW * 0.5,
                    1
                  )}" y="-8" width="${tempW}" height="15" rx="7.5" fill="var(--fs-pill-bg)" stroke="${hvacStroke}" stroke-width="1"/>
                  <text x="0" y="2.5" text-anchor="middle" fill="var(--fs-muted)" font-size="9.5" font-weight="600">${escapeHtml(
                    resolvedTempStr
                  )}</text>
                </g>
              </g>`;
          } else if (showHumPill) {
            const humW = Math.max(38, Math.round(String(room.humiditySummary).length * 6.0 + 14));
            climatePillsSvg = `
              <g class="room-climate-pills" data-room-id="${escapeHtml(baseId)}" transform="translate(0 ${
                showLabel ? "14" : "0"
              })">
                <g data-climate-pill="humidity">
                  <rect x="${cleanNumber(
                    -humW * 0.5,
                    1
                  )}" y="-8" width="${humW}" height="15" rx="7.5" fill="var(--fs-pill-bg)" stroke="var(--fs-wall-stroke)" stroke-width="1"/>
                  <text x="0" y="2.5" text-anchor="middle" fill="var(--fs-muted)" font-size="9.5" font-weight="600">${escapeHtml(
                    room.humiditySummary
                  )}</text>
                </g>
              </g>`;
          }

          storyLabelsList.push(`
            <g transform="translate(${cleanNumber(centerScreen.sx, 1)} ${cleanNumber(
              centerScreen.sy,
              1
            )})" pointer-events="none">
              ${
                showLabel
                  ? `<text x="0" y="0" text-anchor="middle" fill="${
                      room.openBelow ? "var(--fs-muted)" : "var(--fs-text)"
                    }" opacity="${room.openBelow ? "0.78" : "0.92"}" font-size="${
                      room.openBelow ? "10.5" : "11.5"
                    }" font-weight="700" letter-spacing="0.02em" style="paint-order:stroke;stroke:var(--fs-bg);stroke-width:3.2px;stroke-linejoin:round;">${escapeHtml(
                      room.name
                    )}</text>`
                  : ""
              }
              ${climatePillsSvg}
            </g>
          `);
        }

        const backWallsHtml = (rPlan?.backWalls || [])
          .map((w) => this._renderWallSegmentSvg(w, zBase, false, frontOpacity))
          .join("");
        const backDoorsVisualsHtml = (rPlan?.backDoors || [])
          .map((dw) => this._renderDoorwayVisualSvg(dw, zBase, movingKey === dw.key))
          .join("");
        const backDoorsHitsHtml = (rPlan?.backDoors || [])
          .map((dw) =>
            this._renderDoorwayHitSvg(dw, zBase, effectiveHitRadius, movingKey === dw.key)
          )
          .join("");
        const backWindowsVisualsHtml = (rPlan?.backWindows || [])
          .map((wn) => this._renderWindowVisualSvg(wn, zBase, frontOpacity, movingKey === wn.key))
          .join("");
        const backWindowsHitsHtml = (rPlan?.backWindows || [])
          .map((wn) =>
            this._renderWindowHitSvg(wn, zBase, effectiveHitRadius, movingKey === wn.key)
          )
          .join("");

        const pinsHtml = (room.entities || [])
          .map((ent) => this._renderEntityPinSvg(ent, zBase, floor.floor_id, effectiveHitRadius))
          .join("");

        const frontWallsHtml = (rPlan?.frontWalls || [])
          .map((w) => this._renderWallSegmentSvg(w, zBase, true, frontOpacity))
          .join("");
        const frontDoorsVisualsHtml = (rPlan?.frontDoors || [])
          .map((dw) => this._renderDoorwayVisualSvg(dw, zBase, movingKey === dw.key))
          .join("");
        const frontDoorsHitsHtml = (rPlan?.frontDoors || [])
          .map((dw) =>
            this._renderDoorwayHitSvg(dw, zBase, effectiveHitRadius, movingKey === dw.key)
          )
          .join("");
        const frontWindowsVisualsHtml = (rPlan?.frontWindows || [])
          .map((wn) => this._renderWindowVisualSvg(wn, zBase, frontOpacity, movingKey === wn.key))
          .join("");
        const frontWindowsHitsHtml = (rPlan?.frontWindows || [])
          .map((wn) =>
            this._renderWindowHitSvg(wn, zBase, effectiveHitRadius, movingKey === wn.key)
          )
          .join("");

        for (const hs of rPlan?.hiddenSeams || []) {
          const sa =
            hs.axis === "x"
              ? projectIso(hs.start, hs.coord, zBase + 0.015)
              : projectIso(hs.coord, hs.start, zBase + 0.015);
          const sb =
            hs.axis === "x"
              ? projectIso(hs.end, hs.coord, zBase + 0.015)
              : projectIso(hs.coord, hs.end, zBase + 0.015);
          const isSelHidden = Boolean(
            this._buildMode && this._selectedWall && this._selectedWall.wallId === hs.wallId
          );
          if (this._buildMode) {
            storyHiddenSeamsHtml.push(
              `<line class="hidden-wall-seam" data-mode="build" x1="${cleanNumber(
                sa.sx,
                1
              )}" y1="${cleanNumber(sa.sy, 1)}" x2="${cleanNumber(sb.sx, 1)}" y2="${cleanNumber(
                sb.sy,
                1
              )}" stroke="${
                isSelHidden ? "var(--fs-accent)" : "var(--fs-wall-stroke)"
              }" stroke-width="${
                isSelHidden ? "3.2" : "2.5"
              }" stroke-dasharray="6 4" stroke-linecap="round" opacity="0.92" pointer-events="none"/>`
            );
          } else {
            storyHiddenSeamsHtml.push(
              `<g class="hidden-wall-seam" data-mode="view" pointer-events="none">
                <line x1="${cleanNumber(sa.sx, 1)}" y1="${cleanNumber(
                  sa.sy,
                  1
                )}" x2="${cleanNumber(sb.sx, 1)}" y2="${cleanNumber(
                  sb.sy,
                  1
                )}" stroke="var(--fs-bg)" stroke-width="2.4" opacity="0.72"/>
                <line x1="${cleanNumber(sa.sx, 1)}" y1="${cleanNumber(
                  sa.sy,
                  1
                )}" x2="${cleanNumber(sb.sx, 1)}" y2="${cleanNumber(
                  sb.sy,
                  1
                )}" stroke="var(--fs-divider)" stroke-width="1.1" stroke-dasharray="2.5 3.5" opacity="0.65"/>
              </g>`
            );
          }
        }

        if (isSelectedRoom && !room.openBelow) {
          storyHandlesAndBadgesList.push(
            this._renderRoomResizeHandlesSvg(room, zBase, effectiveHitRadius)
          );
          const topBadgeAnchor = projectIso(
            room.x + room.width * 0.5,
            room.y + room.depth * 0.5,
            zBase + (room.wall_height || 1.4) * 0.55
          );
          storyHandlesAndBadgesList.push(this._renderMoveBadgeSvg(topBadgeAnchor, "room", baseId));
        } else if (
          this._buildMode &&
          !room.openBelow &&
          !isMovingThisRoom &&
          !this._activePlacement &&
          (room.width <= 2.2 || room.depth <= 2.2 || room.width * room.depth <= 4.0)
        ) {
          // Elevated center target above `.wall-hit-quad` so compact closets (`1x1`) are always 1-click selectable!
          const compactAnchor = projectIso(
            room.x + room.width * 0.5,
            room.y + room.depth * 0.5,
            zBase + 0.08
          );
          storyHandlesAndBadgesList.push(`
            <g
              class="small-room-select-hit"
              transform="translate(${cleanNumber(compactAnchor.sx, 1)} ${cleanNumber(
                compactAnchor.sy,
                1
              )})"
              data-hit-type="room"
              data-room-id="${escapeHtml(baseId)}"
              data-floor-id="${escapeHtml(floor.floor_id)}"
              data-tooltip="${escapeHtml(`Select ${room.name}`)}"
            >
              <circle r="13" fill="transparent"/>
              <circle class="small-room-ring" r="6.5" fill="var(--fs-pill-bg)" stroke="var(--fs-accent)" stroke-width="1.4" stroke-dasharray="2.5 1.8"/>
              <circle r="2.2" fill="var(--fs-accent)"/>
            </g>
          `);
        }

        storyMarkup += `
          <g class="room-group" data-room-group="${escapeHtml(room.id)}" opacity="${
            isMovingThisRoom ? "0.24" : "1"
          }">
            ${behindBackVisualsHtml}
            <polygon
              class="room-floor"
              points="${polyPts}"
              fill="${floorFill}"
              stroke="${hvacStroke}"
              stroke-width="${isSelectedRoom ? "2.3" : "1.2"}"
              ${room.openBelow ? 'stroke-dasharray="5 3"' : ""}
              ${room.openBelow && !this._buildMode ? 'pointer-events="none"' : ""}
              data-hit-type="room"
              data-room-id="${escapeHtml(room.id)}"
              data-floor-id="${escapeHtml(floor.floor_id)}"
              data-connects-to-floor="${escapeHtml(room.connects_to_floor || "")}"
              ${
                room.room_type === "stairs" && room.connects_to_floor
                  ? `data-tooltip="${escapeHtml(
                      `${room.name} — Tap to view ${
                        model.floors.find((f) => f.floor_id === room.connects_to_floor)?.name ||
                        room.connects_to_floor
                      }`
                    )}"`
                  : ""
              }
            />
            ${ambientOverlay}
            ${stairsHtml}
            ${backWallsHtml}
            ${backDoorsVisualsHtml}
            ${backWindowsVisualsHtml}
            ${frontWallsHtml}
            ${frontDoorsVisualsHtml}
            ${frontWindowsVisualsHtml}
          </g>
        `;

        // Elevate ALL opening & pin hit targets (including West/North behindBackDoors!) strictly above .wall-hit-quad & .room-floor!
        storyOpeningAndPinHitsList.push(
          behindBackHitsHtml +
            backDoorsHitsHtml +
            backWindowsHitsHtml +
            pinsHtml +
            frontDoorsHitsHtml +
            frontWindowsHitsHtml
        );
      }

      // Floating on-canvas `✥ Move` badge for selected Doorway or Window!
      if (this._buildMode && this._selectedDoorwayKey && !this._activePlacement) {
        const isWin =
          this._selectedDoorwayKey.startsWith("win:") ||
          this._selectedDoorwayKey.startsWith("uwin:");
        const list = isWin ? floorPlan.activeWindows : floorPlan.activeDoorways;
        const selOpening = (list || []).find((o) => o.key === this._selectedDoorwayKey);
        if (selOpening) {
          const topZ = isWin ? selOpening.headZ : selOpening.doorH;
          const badgePt = projectIso(selOpening.midPoint.x, selOpening.midPoint.y, zBase + topZ);
          storyHandlesAndBadgesList.push(
            this._renderMoveBadgeSvg(badgePt, isWin ? "window" : "door", this._selectedDoorwayKey)
          );
        }
      }

      storyMarkup += storyHiddenSeamsHtml.join("");
      storyMarkup += storyWallHitQuadsList.join("");
      storyMarkup += storyLabelsList.join("");
      storyMarkup += storyOpeningAndPinHitsList.join("");
      storyMarkup += storyHandlesAndBadgesList.join("");

      if (showExplodedFocus && rooms.length > 0) {
        const anchorRoom = rooms[0];
        const tagPt = projectIso(anchorRoom.x - 0.4, anchorRoom.y + anchorRoom.depth * 0.5, zBase);
        storyMarkup += `
          <g transform="translate(${cleanNumber(tagPt.sx - 44, 1)} ${cleanNumber(
            tagPt.sy,
            1
          )})" data-hit-type="room" data-floor-id="${escapeHtml(floor.floor_id)}" style="cursor:pointer;">
            <rect x="-42" y="-11" width="84" height="22" rx="11" fill="var(--fs-pill-bg)" stroke="var(--fs-divider)"/>
            <text x="0" y="4" text-anchor="middle" fill="var(--fs-text)" font-size="10.5" font-weight="700">${escapeHtml(
              floor.name
            )}</text>
          </g>
        `;
      }

      floorGroupsHtml.push(`
        <g
          class="story-layer"
          data-story-id="${escapeHtml(floor.floor_id)}"
          opacity="${isDimmedStory ? "0.42" : "1"}"
          style="transition: opacity 0.2s ease;"
        >
          ${storyMarkup}
        </g>
      `);
    }

    let guidesHtml = "";
    if (this._buildMode && this._alignmentGuides.length > 0) {
      guidesHtml = this._alignmentGuides
        .map((g) => {
          const a =
            g.axis === "x" ? projectIso(g.start, g.coord, 0.04) : projectIso(g.coord, g.start, 0.04);
          const b =
            g.axis === "x" ? projectIso(g.end, g.coord, 0.04) : projectIso(g.coord, g.end, 0.04);
          return `<line x1="${cleanNumber(a.sx, 1)}" y1="${cleanNumber(a.sy, 1)}" x2="${cleanNumber(
            b.sx,
            1
          )}" y2="${cleanNumber(
            b.sy,
            1
          )}" stroke="var(--fs-accent)" stroke-width="1.5" stroke-dasharray="5 3" pointer-events="none"/>`;
        })
        .join("");
    }

    const ghostHtml = this._renderActivePlacementGhostSvg(0);

    stage.setAttribute(
      "transform",
      `translate(${cleanNumber(this._panX, 2)} ${cleanNumber(this._panY, 2)}) scale(${cleanNumber(
        this._zoom,
        4
      )})`
    );
    stage.innerHTML = floorGroupsHtml.join("") + stairLinksHtml.join("") + guidesHtml + ghostHtml;

    this._renderOverlayControls(model);
  }

  _syncHoverClassesOnly() {
    const stage = this.shadowRoot?.querySelector('[data-role="camera-stage"]');
    if (!stage) return;
    for (const poly of stage.querySelectorAll(".room-floor")) {
      const isHov = poly.dataset.roomId === this._hoveredRoomId;
      if (!poly.getAttribute("fill")?.startsWith("rgba(239")) {
        poly.setAttribute("fill", isHov ? "var(--fs-floor-hover)" : "var(--fs-floor-fill)");
      }
    }
  }

  _syncExplodedFocusOnly() {
    const stage = this.shadowRoot?.querySelector('[data-role="camera-stage"]');
    if (!stage) return;
    for (const layer of stage.querySelectorAll(".story-layer")) {
      const match = !this._focusedFloorId || layer.dataset.storyId === this._focusedFloorId;
      layer.setAttribute("opacity", match ? "1" : "0.42");
    }
  }

  /* -------- Overlay Controls, Parts Box & Build Detail Inspector ------------ */

  _renderOverlayControls(model) {
    const utilBar = this.shadowRoot?.querySelector('[data-role="utility-bar"]');
    const buildBar = this.shadowRoot?.querySelector('[data-role="build-toolbar"]');
    const partsBox = this.shadowRoot?.querySelector('[data-role="parts-box"]');
    const banner = this.shadowRoot?.querySelector('[data-role="placement-banner"]');
    if (!utilBar || !buildBar || !partsBox || !banner) return;

    const activeCfg = this._getActiveConfig();
    const candidateFloors =
      this._buildMode && !model.targetFloorLocked && !model.targetRoomLocked
        ? model.floors
        : model.visibleFloors;
    const showMultiFloorControls =
      candidateFloors.length > 1 && (!model.targetFloorLocked || model.targetRoomLocked);

    // 1. Utility Pill (Fit to Screen + Floor Switcher + Exploded Stack Toggle)
    const floorOptionsHtml = showMultiFloorControls
      ? `<select class="floor-select" data-action="switch-floor" aria-label="Select Floor" title="Select Floor" ${
          this._explodedMode && !this._buildMode ? "disabled" : ""
        }>
          ${candidateFloors
            .map(
              (f) =>
                `<option value="${escapeHtml(f.floor_id)}" ${
                  f.floor_id === this._activeFloorId ? "selected" : ""
                }>${escapeHtml(f.name)}</option>`
            )
            .join("")}
        </select>`
      : "";

    const explodeBtnHtml =
      showMultiFloorControls && !this._buildMode
        ? `<button
            type="button"
            class="pill-btn"
            data-action="toggle-exploded"
            data-haptic="light"
            data-active="${String(this._explodedMode)}"
            aria-pressed="${String(this._explodedMode)}"
            aria-label="Exploded Isometric Stack"
            title="Exploded Isometric Stack"
          >
            <ha-icon icon="mdi:layers-triple-outline" aria-hidden="true"></ha-icon>
          </button>`
        : "";

    const isZoomLocked = Boolean(activeCfg.lock_zoom);
    const lockedZoomPct = Math.round(
      (Number(isZoomLocked ? activeCfg.locked_zoom : this._zoom) || 1) * 100
    );
    const lockZoomTitle = isZoomLocked
      ? `Zoom locked at ${lockedZoomPct}% when card opens (click to unlock and default to Fit)`
      : "Lock current zoom level for when exiting Build Mode and opening card";
    const lockZoomBtnHtml = this._buildMode
      ? `<button
          type="button"
          class="pill-btn"
          data-action="toggle-lock-zoom"
          data-haptic="light"
          data-active="${String(isZoomLocked)}"
          aria-pressed="${String(isZoomLocked)}"
          aria-label="${escapeHtml(lockZoomTitle)}"
          title="${escapeHtml(lockZoomTitle)}"
        >
          <ha-icon icon="${
            isZoomLocked ? "mdi:lock-outline" : "mdi:lock-open-variant-outline"
          }" aria-hidden="true"></ha-icon>
          ${isZoomLocked ? `<span>${lockedZoomPct}%</span>` : ""}
        </button>`
      : "";

    const existingFloorSelect = utilBar.querySelector('[data-action="switch-floor"]');
    if (!existingFloorSelect || this.shadowRoot?.activeElement !== existingFloorSelect) {
      utilBar.innerHTML = `
        <button
          type="button"
          class="pill-btn"
          data-action="fit-screen"
          data-haptic="light"
          aria-label="Fit to Screen"
          title="Fit to Screen"
        >
          <ha-icon icon="mdi:fit-to-screen-outline" aria-hidden="true"></ha-icon>
        </button>
        ${lockZoomBtnHtml}
        ${floorOptionsHtml}
        ${explodeBtnHtml}
      `;

      utilBar.querySelector('[data-action="fit-screen"]')?.addEventListener("click", () => {
        this._scheduleKioskIdleReset();
        this.fitToScreen({ syncLocked: true });
      });
      utilBar.querySelector('[data-action="toggle-lock-zoom"]')?.addEventListener("click", () => {
        if (!this._buildMode || !this._workingConfig) return;
        const before = deepClone(this._workingConfig);
        if (this._workingConfig.lock_zoom) {
          this._workingConfig.lock_zoom = false;
          this._workingConfig.locked_center = null;
        } else {
          this._workingConfig.lock_zoom = true;
          this._captureLockedCameraIntoWorkingConfig();
        }
        this._pushUndoSnapshot(before);
        this._renderScene();
      });
      utilBar.querySelector('[data-action="switch-floor"]')?.addEventListener("change", (ev) => {
        this._haptic("selection");
        this._scheduleKioskIdleReset();
        this._activeFloorId = ev.target.value;
        this._focusedFloorId = this._activeFloorId;
        this._selectedWall = null;
        this._renderScene();
        this.fitToScreen();
      });
      utilBar.querySelector('[data-action="toggle-exploded"]')?.addEventListener("click", () => {
        this._scheduleKioskIdleReset();
        this._userToggledViewMode = true;
        this._explodedMode = !this._explodedMode;
        this._renderScene();
        this.fitToScreen();
      });
    }

    this._syncAccessControls();

    // 2. Top-Right Build Mode Action Bar
    if (this._buildMode) {
      const existingJumpSelect = buildBar.querySelector('[data-action="toolbar-select-room"]');
      if (existingJumpSelect && this.shadowRoot?.activeElement === existingJumpSelect) {
        const undoBtn = buildBar.querySelector('[data-action="undo"]');
        const redoBtn = buildBar.querySelector('[data-action="redo"]');
        if (undoBtn) undoBtn.disabled = this._undoStack.length === 0;
        if (redoBtn) redoBtn.disabled = this._redoStack.length === 0;
      } else {
        const showSaveLock = activeCfg.enable_build_button !== false;
        const placedRoomsForJump = [];
        if (!model.targetRoomLocked) {
          for (const fl of model.floors || []) {
            const list = model.roomsByFloor?.get(fl.floor_id) || [];
            for (const r of list) {
              if (r.isUpperVolume) continue;
              placedRoomsForJump.push({
                id: r.id,
                name: r.name,
                floorId: fl.floor_id,
                floorName: fl.name,
                isStairs: r.room_type === "stairs",
              });
            }
          }
        }
        const isActivelyInspectingRoom = Boolean(
          this._selectedRoomId &&
            !this._selectedWall &&
            !this._selectedDoorwayKey &&
            !this._selectedControlPanel
        );
        const hasControlPanelInBuild = Boolean(activeCfg.control_panel);
        const roomJumpSelectHtml =
          placedRoomsForJump.length > 0 || hasControlPanelInBuild
            ? `<select class="floor-select" data-action="toolbar-select-room" aria-label="Select Room" title="Select any room, closet, or Control Panel">
                 <option value="" ${
                   !isActivelyInspectingRoom && !this._selectedControlPanel ? "selected" : ""
                 }>Select Room…</option>
                 ${
                   hasControlPanelInBuild
                     ? `<option value="__control_panel__" ${
                         this._selectedControlPanel ? "selected" : ""
                       }>Control Panel</option>`
                     : ""
                 }
                 ${placedRoomsForJump
                   .map(
                     (pr) =>
                       `<option value="${escapeHtml(pr.id)}" ${
                         isActivelyInspectingRoom && pr.id === this._selectedRoomId
                           ? "selected"
                           : ""
                       }>${escapeHtml(pr.name)}${
                         (model.floors?.length || 0) > 1 ? ` (${escapeHtml(pr.floorName)})` : ""
                       }</option>`
                   )
                   .join("")}
               </select>`
            : "";

        buildBar.innerHTML = `
          <div class="build-chip-bar">
            ${roomJumpSelectHtml}
            <button
              type="button"
              class="pill-btn"
              data-action="undo"
              data-haptic="light"
              aria-label="Undo"
              title="Undo"
              ${this._undoStack.length === 0 ? "disabled" : ""}
            >
              <ha-icon icon="mdi:undo" aria-hidden="true"></ha-icon>
            </button>
            <button
              type="button"
              class="pill-btn"
              data-action="redo"
              data-haptic="light"
              aria-label="Redo"
              title="Redo"
              ${this._redoStack.length === 0 ? "disabled" : ""}
            >
              <ha-icon icon="mdi:redo" aria-hidden="true"></ha-icon>
            </button>
            <button
              type="button"
              class="pill-btn"
              data-action="cancel-build"
              data-haptic="light"
              aria-label="Cancel Build Mode"
              title="Cancel Build Mode"
            >
              <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
            </button>
            ${
              showSaveLock
                ? `<button
                     type="button"
                     class="pill-btn btn-save-lock"
                     data-action="save-lock-build"
                     data-haptic="light"
                     aria-label="Save and Lock Layout"
                     title="Save layout and hide the on-canvas Build button"
                   >
                     <ha-icon icon="mdi:lock-check-outline" aria-hidden="true"></ha-icon>
                   </button>`
                : ""
            }
            <button
              type="button"
              class="pill-btn btn-save"
              data-action="save-build"
              data-haptic="light"
              aria-label="Save Layout"
              title="Save Layout"
            >
              <ha-icon icon="mdi:check" aria-hidden="true"></ha-icon>
            </button>
          </div>
        `;
        buildBar
          .querySelector('[data-action="toolbar-select-room"]')
          ?.addEventListener("change", (ev) => {
            const targetId = ev.target.value;
            if (!targetId) return;
            this._haptic("selection");
            if (targetId === "__control_panel__") {
              this._selectControlPanelInBuild();
              return;
            }
            const chosen = placedRoomsForJump.find((pr) => pr.id === targetId);
            if (chosen && chosen.floorId && !model.targetFloorLocked) {
              this._activeFloorId = chosen.floorId;
              this._focusedFloorId = chosen.floorId;
            }
            this._selectedControlPanel = false;
            this._selectedRoomId = targetId;
            this._selectedWall = null;
            this._selectedDoorwayKey = null;
            this._renderScene();
            this._renderBuildInspector();
          });
        buildBar
          .querySelector('[data-action="undo"]')
          ?.addEventListener("click", () => this.undoBuild());
        buildBar
          .querySelector('[data-action="redo"]')
          ?.addEventListener("click", () => this.redoBuild());
        buildBar
          .querySelector('[data-action="cancel-build"]')
          ?.addEventListener("click", () => this.cancelBuildMode());
        buildBar
          .querySelector('[data-action="save-lock-build"]')
          ?.addEventListener("click", () => this.saveAndLockBuildMode());
        buildBar
          .querySelector('[data-action="save-build"]')
          ?.addEventListener("click", () => this.saveBuildMode());
      }
    } else if (this._canShowBuildButton()) {
      buildBar.innerHTML = `
        <div class="build-chip-bar">
          <button
            type="button"
            class="pill-btn"
            data-action="enter-build"
            data-haptic="light"
            aria-label="Edit Spatial Layout"
            title="Edit Spatial Layout"
          >
            <ha-icon icon="mdi:pencil-outline" aria-hidden="true"></ha-icon>
          </button>
        </div>
      `;
      buildBar
        .querySelector('[data-action="enter-build"]')
        ?.addEventListener("click", () => this.enterBuildMode());
    } else {
      buildBar.innerHTML = "";
    }

    // 3. Left-Side Parts Box Dock
    this._renderPartsBox(partsBox, model, activeCfg);

    // 4. Floating Red / Green Placement Status Banner & 4-Corner Screen Snap Overlay
    this._renderPlacementBanner(banner);
    this._renderCornerSnapOverlay(activeCfg);

    // 5. Floating Quick Access Control Panel HUD
    this._renderControlPanel(model, activeCfg);
  }

  _renderCornerSnapOverlay(activeCfg = this._getActiveConfig()) {
    const overlay = this.shadowRoot?.querySelector('[data-role="corner-snap-overlay"]');
    if (!overlay) return;
    if (!this._buildMode || this._activePlacement?.partType !== "control-panel") {
      overlay.dataset.hidden = "true";
      overlay.dataset.activeCorner = "";
      overlay.innerHTML = "";
      return;
    }
    overlay.dataset.hidden = "false";
    const snappedCorner = this._activePlacement.candidate?.valid
      ? this._activePlacement.candidate.corner
      : null;
    overlay.dataset.activeCorner = snappedCorner || "";
    const headerShown = Boolean(activeCfg?.show_header);
    const topLeftY = headerShown ? 50 : 14;
    const topRightY = 52;
    const zones = [
      { key: "top-left", style: `top:${topLeftY}px;left:138px;` },
      { key: "top-right", style: `top:${topRightY}px;right:14px;` },
      { key: "bottom-left", style: `bottom:62px;left:138px;` },
      { key: "bottom-right", style: `bottom:14px;right:14px;` },
    ];
    const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
    const vpW = Number(vp?.getBoundingClientRect()?.width) || this._lastViewportSize?.width || 640;
    const leftEdgePx = vpW < 520 ? (this._partsBoxCollapsed ? 14 : 112) : this._partsBoxCollapsed ? 96 : 138;

    overlay.innerHTML = zones
      .map((z) => {
        const posStyle = z.key.endsWith("-left")
          ? z.style.replace(/left:\d+px;/, `left:${leftEdgePx}px;`)
          : z.style;
        const meta = CONTROL_PANEL_CORNER_META[z.key];
        return `<div
          class="corner-snap-zone"
          data-snap-corner="${z.key}"
          data-active="${String(snappedCorner === z.key)}"
          style="${posStyle}"
        ><ha-icon icon="${escapeHtml(meta.icon)}" aria-hidden="true"></ha-icon><span>${escapeHtml(
          meta.shortLabel
        )}</span></div>`;
      })
      .join("");
  }

  _syncControlPanelPlacementStyles(activeCfg = this._getActiveConfig()) {
    const hud = this.shadowRoot?.querySelector('[data-role="control-panel"]');
    if (!hud || !activeCfg?.control_panel) return;
    const corner = normalizeControlPanelCorner(activeCfg.control_panel.corner);
    const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
    const vpRect = vp?.getBoundingClientRect();
    const vpW = Number(vpRect?.width) || this._lastViewportSize?.width || 640;
    const vpH = Number(vpRect?.height) || this._lastViewportSize?.height || 520;
    const isShort = vpH > 0 && vpH <= 430;
    const isMobile = vpW <= 520;

    const headerShown = Boolean(activeCfg.show_header);
    const hasTopRightBar =
      this._buildMode || this._canShowBuildButton() || this._canShowSettingsGear();
    const inspPanel = this.shadowRoot?.querySelector('[data-role="inspector-panel"]');
    const inspOpen = Boolean(this._buildMode && inspPanel && inspPanel.dataset.hidden !== "true");

    let topPx = null;
    let bottomPx = null;
    let leftPx = null;
    let rightPx = null;

    if (corner.startsWith("top-")) {
      topPx = corner === "top-left" ? (headerShown ? 50 : 12) : hasTopRightBar ? 52 : 12;
    } else if (corner === "bottom-left") {
      bottomPx = 62;
    } else {
      bottomPx = 14;
    }

    if (corner.endsWith("-left")) {
      if (this._buildMode && vpW >= 520) {
        leftPx = this._partsBoxCollapsed ? 96 : 140;
      } else if (this._buildMode && corner === "top-left" && !this._partsBoxCollapsed) {
        leftPx = 114;
      } else {
        leftPx = 14;
      }
    } else if (inspOpen && vpW >= 620) {
      rightPx = 334;
    } else {
      rightPx = 14;
    }

    const oppositeClearance =
      corner === "top-left"
        ? 64
        : corner === "bottom-left"
          ? headerShown
            ? 52
            : 14
          : corner === "top-right"
            ? 16
            : hasTopRightBar
              ? 54
              : 14;
    const anchorOffset = topPx !== null ? topPx : bottomPx || 14;
    const totalClearance = anchorOffset + oppositeClearance;
    const capPx = isShort ? 9999 : isMobile ? 256 : 356;

    hud.dataset.corner = corner;
    hud.style.setProperty("--cp-top", topPx !== null ? `${topPx}px` : "auto");
    hud.style.setProperty("--cp-bottom", bottomPx !== null ? `${bottomPx}px` : "auto");
    hud.style.setProperty("--cp-left", leftPx !== null ? `${leftPx}px` : "auto");
    hud.style.setProperty("--cp-right", rightPx !== null ? `${rightPx}px` : "auto");
    hud.style.setProperty(
      "--cp-max-h",
      isShort
        ? `max(88px, calc(100% - ${totalClearance}px))`
        : `min(${capPx}px, max(88px, calc(100% - ${totalClearance}px)))`
    );
  }

  _resolveActiveControlPanelRoom(cpInfo, panelConfig) {
    if (!cpInfo || cpInfo.rooms.length === 0) return null;
    if (cpInfo.isSingleRoom) {
      const only = cpInfo.rooms[0];
      this._controlPanelRoomId = only.id;
      return only;
    }
    const validIds = new Set(cpInfo.rooms.map((r) => r.id));
    let resolvedId = null;
    if (this._controlPanelRoomId && validIds.has(this._controlPanelRoomId)) {
      resolvedId = this._controlPanelRoomId;
    } else if (panelConfig?.default_room && validIds.has(panelConfig.default_room)) {
      resolvedId = panelConfig.default_room;
    } else {
      const onActiveFloor = cpInfo.rooms.find((r) => r.floorId === this._activeFloorId);
      resolvedId = onActiveFloor ? onActiveFloor.id : cpInfo.rooms[0].id;
    }
    this._controlPanelRoomId = resolvedId;
    return cpInfo.rooms.find((r) => r.id === resolvedId) || cpInfo.rooms[0];
  }

  _renderControlPanel(model, activeCfg = this._getActiveConfig()) {
    const hud = this.shadowRoot?.querySelector('[data-role="control-panel"]');
    if (!hud) return;
    const cpCfg = activeCfg?.control_panel;
    if (!cpCfg || typeof cpCfg !== "object") {
      hud.dataset.hidden = "true";
      hud.innerHTML = "";
      return;
    }

    const cpInfo = collectControllableRoomsForPanel(model);
    const activeRoomEntry = this._resolveActiveControlPanelRoom(cpInfo, cpCfg);
    const panelEnts = activeRoomEntry
      ? resolveControlPanelEntitiesForRoom(activeRoomEntry.room, cpCfg)
      : { visibleEntities: [], hiddenEntities: [], allEntities: [] };

    const prevBodyScroll = hud.querySelector('[data-role="control-panel-body"]')?.scrollTop || 0;
    const isMovingPanel = Boolean(
      this._buildMode &&
        this._activePlacement?.mode === "move" &&
        this._activePlacement?.partType === "control-panel"
    );

    hud.dataset.hidden = "false";
    hud.dataset.minimized = String(Boolean(this._controlPanelMinimized));
    hud.dataset.selected = String(Boolean(this._buildMode && this._selectedControlPanel));
    hud.dataset.moving = String(isMovingPanel);
    hud.dataset.singleRoom = String(Boolean(cpInfo.isSingleRoom));
    this._syncControlPanelPlacementStyles(activeCfg);

    const buildBodyItemsHtml = (visList) => {
      if (visList.length === 0) {
        return `<div class="cp-empty">${
          this._buildMode
            ? "No visible controls — unhide in Inspector"
            : "No visible controls"
        }</div>`;
      }
      return visList
        .map((ent) => {
          const mdiIconName = resolveEntityMdiIcon(ent);
          const itemAccent =
            ent.domain === "light"
              ? "#fbbf24"
              : ent.domain === "lock" || ent.deviceClass === "door" || ent.deviceClass === "window"
                ? "#f59e0b"
                : "var(--fs-accent)";
          const hasRipple = this._recentMotionRipples.has(ent.entity_id);
          const stateLabel = ent.displayState || ent.state;
          const btnTitle = `${ent.name} — ${stateLabel}`;
          return `
            <button
              type="button"
              class="cp-entity-btn"
              data-cp-entity="${escapeHtml(ent.entity_id)}"
              data-active="${String(Boolean(ent.isActive))}"
              data-unavailable="${String(Boolean(ent.unavailable))}"
              data-rippling="${String(Boolean(hasRipple))}"
              style="--cp-item-accent:${itemAccent};"
              title="${escapeHtml(btnTitle)}"
              aria-label="${escapeHtml(btnTitle)}"
            >
              <span class="cp-icon-medallion" aria-hidden="true">
                <ha-icon icon="${escapeHtml(mdiIconName)}" aria-hidden="true"></ha-icon>
              </span>
              <span class="cp-short-name">${escapeHtml(ent.shortName)}</span>
            </button>
          `;
        })
        .join("");
    };

    const bindControlPanelEntityButtons = (bodyContainer) => {
      if (!bodyContainer) return;
      for (const btn of bodyContainer.querySelectorAll("[data-cp-entity]")) {
        const eId = btn.dataset.cpEntity;
        if (!eId) continue;
        let pointerHandled = false;

        const computeBtnAnchor = () => {
          const vp = this.shadowRoot?.querySelector('[data-role="viewport"]');
          const vRect = vp?.getBoundingClientRect() || { left: 0, top: 0, width: 480, height: 360 };
          const bRect = btn.getBoundingClientRect();
          return {
            x: bRect.width > 0 ? bRect.left - vRect.left + bRect.width * 0.5 : vRect.width * 0.5,
            y: bRect.height > 0 ? bRect.bottom - vRect.top + 8 : vRect.height * 0.5,
          };
        };

        btn.addEventListener("pointerdown", (downEv) => {
          if (downEv.button !== undefined && downEv.button !== 0) return;
          downEv.stopPropagation();
          const startX = downEv.clientX;
          const startY = downEv.clientY;
          let moved = false;
          let holdFired = false;

          if (this._controlPanelHoldTimer) {
            clearTimeout(this._controlPanelHoldTimer);
            this._controlPanelHoldTimer = null;
          }

          if (!this._buildMode) {
            this._controlPanelHoldTimer = setTimeout(() => {
              this._controlPanelHoldTimer = null;
              if (moved) return;
              holdFired = true;
              pointerHandled = true;
              this._haptic("medium");
              const anchor = computeBtnAnchor();
              const holdAction = this._resolveEntityAction(eId, "hold");
              this._executeEntityAction(holdAction, eId, anchor.x, anchor.y, { fromHold: true });
            }, HOLD_DURATION_MS);
          }

          const onMove = (moveEv) => {
            if (moveEv.pointerId !== downEv.pointerId) return;
            if (Math.hypot(moveEv.clientX - startX, moveEv.clientY - startY) > TAP_JITTER_PX) {
              moved = true;
              if (this._controlPanelHoldTimer) {
                clearTimeout(this._controlPanelHoldTimer);
                this._controlPanelHoldTimer = null;
              }
            }
          };

          const onEnd = (endEv) => {
            if (endEv.pointerId !== downEv.pointerId) return;
            window.removeEventListener("pointermove", onMove, true);
            window.removeEventListener("pointerup", onEnd, true);
            window.removeEventListener("pointercancel", onEnd, true);
            if (this._controlPanelHoldTimer) {
              clearTimeout(this._controlPanelHoldTimer);
              this._controlPanelHoldTimer = null;
            }
            if (endEv.type === "pointerup" && !moved && !holdFired) {
              pointerHandled = true;
              if (this._buildMode) {
                this._haptic("light");
                this._selectControlPanelInBuild();
              } else {
                const anchor = computeBtnAnchor();
                const tapAction = this._resolveEntityAction(eId, "tap");
                this._executeEntityAction(tapAction, eId, anchor.x, anchor.y);
              }
            } else if (moved || holdFired) {
              pointerHandled = true;
            }
            setTimeout(() => {
              pointerHandled = false;
            }, 80);
          };

          if (typeof window !== "undefined") {
            window.addEventListener("pointermove", onMove, true);
            window.addEventListener("pointerup", onEnd, true);
            window.addEventListener("pointercancel", onEnd, true);
          }
        });

        btn.addEventListener("click", (clickEv) => {
          clickEv.stopPropagation();
          if (pointerHandled) return;
          if (this._buildMode) {
            this._haptic("light");
            this._selectControlPanelInBuild();
            return;
          }
          const anchor = computeBtnAnchor();
          const tapAction = this._resolveEntityAction(eId, "tap");
          this._executeEntityAction(tapAction, eId, anchor.x, anchor.y);
        });
      }
    };

    if (this._controlPanelMinimized) {
      const anyActive = panelEnts.visibleEntities.some((e) => e.isActive);
      const expandTitle = this._buildMode
        ? "Open & Inspect Control Panel"
        : activeRoomEntry
          ? `Open Control Panel (${activeRoomEntry.name})`
          : "Open Control Panel";
      hud.innerHTML = `
        <button
          type="button"
          class="cp-expand-btn"
          data-action="expand-control-panel"
          data-haptic="light"
          aria-label="Open Control Panel"
          title="${escapeHtml(expandTitle)}"
        >
          <ha-icon icon="mdi:view-dashboard-outline" aria-hidden="true"></ha-icon>
          ${anyActive ? `<span class="cp-active-dot" aria-hidden="true"></span>` : ""}
        </button>
      `;
      hud.querySelector('[data-action="expand-control-panel"]')?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._controlPanelMinimized = false;
        this._scheduleKioskIdleReset();
        if (this._buildMode) {
          this._selectControlPanelInBuild();
        } else {
          this._renderControlPanel(model, activeCfg);
        }
      });
      return;
    }

    // Preserve active room <select> focus if user is currently interacting with dropdown during a background state tick
    const existingRoomSelect = hud.querySelector('[data-role="control-panel-room-select"]');
    const existingBody = hud.querySelector('[data-role="control-panel-body"]');
    const roomIdsSig = cpInfo.rooms.map((r) => `${r.id}:${r.name}:${r.floorId}`).join("|");
    if (
      existingRoomSelect &&
      existingBody &&
      this.shadowRoot?.activeElement === existingRoomSelect &&
      hud.dataset.roomsSig === roomIdsSig &&
      !cpInfo.isSingleRoom
    ) {
      existingBody.dataset.singleItem = String(panelEnts.visibleEntities.length === 1);
      existingBody.innerHTML = buildBodyItemsHtml(panelEnts.visibleEntities);
      if (prevBodyScroll > 0) existingBody.scrollTop = prevBodyScroll;
      bindControlPanelEntityButtons(existingBody);
      return;
    }

    hud.dataset.roomsSig = roomIdsSig;
    const multiFloor = cpInfo.byFloor.length > 1;
    const headerSelectOrTitleHtml = cpInfo.isSingleRoom
      ? `<span class="cp-room-title" data-role="control-panel-room-title" title="${escapeHtml(
          activeRoomEntry?.name || "Controls"
        )}">${escapeHtml(activeRoomEntry?.name || "Controls")}</span>`
      : `<select
           class="cp-room-select"
           data-role="control-panel-room-select"
           aria-label="Choose Room Controls"
           title="Choose which room's controls to show"
         >
           ${
             multiFloor
               ? cpInfo.byFloor
                   .map(
                     (fg) =>
                       `<optgroup label="${escapeHtml(fg.floorName)}">${fg.rooms
                         .map(
                           (rm) =>
                             `<option value="${escapeHtml(rm.id)}" ${
                               rm.id === activeRoomEntry?.id ? "selected" : ""
                             }>${escapeHtml(rm.name)}</option>`
                         )
                         .join("")}</optgroup>`
                   )
                   .join("")
               : cpInfo.rooms
                   .map(
                     (rm) =>
                       `<option value="${escapeHtml(rm.id)}" ${
                         rm.id === activeRoomEntry?.id ? "selected" : ""
                       }>${escapeHtml(rm.name)}</option>`
                   )
                   .join("")
           }
         </select>`;

    hud.innerHTML = `
      <div class="cp-header" data-role="control-panel-header">
        ${headerSelectOrTitleHtml}
        <button
          type="button"
          class="cp-min-btn"
          data-action="minimize-control-panel"
          data-haptic="light"
          aria-label="Hide Control Panel"
          title="Shrink Control Panel to corner icon"
        >
          <ha-icon icon="mdi:arrow-collapse" aria-hidden="true"></ha-icon>
        </button>
      </div>
      <div
        class="cp-body"
        data-role="control-panel-body"
        data-single-item="${String(panelEnts.visibleEntities.length === 1)}"
      >
        ${buildBodyItemsHtml(panelEnts.visibleEntities)}
      </div>
    `;

    const nextBodyEl = hud.querySelector('[data-role="control-panel-body"]');
    if (nextBodyEl && prevBodyScroll > 0) {
      nextBodyEl.scrollTop = prevBodyScroll;
    }

    hud.querySelector('[data-action="minimize-control-panel"]')?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._controlPanelMinimized = true;
      this._scheduleKioskIdleReset();
      this._renderControlPanel(model, activeCfg);
    });

    const roomSel = hud.querySelector('[data-role="control-panel-room-select"]');
    roomSel?.addEventListener("click", (ev) => {
      ev.stopPropagation();
    });
    roomSel?.addEventListener("change", (ev) => {
      ev.stopPropagation();
      this._haptic("selection");
      this._controlPanelRoomId = ev.target.value;
      this._scheduleKioskIdleReset();
      this._renderControlPanel(model, activeCfg);
      if (this._buildMode && this._selectedControlPanel) {
        this._renderBuildInspector();
      }
    });

    hud.querySelector('[data-role="control-panel-header"]')?.addEventListener("click", (ev) => {
      if (!this._buildMode) return;
      if (
        ev.target?.closest?.('[data-role="control-panel-room-select"]') ||
        ev.target?.closest?.('[data-action="minimize-control-panel"]')
      ) {
        return;
      }
      ev.stopPropagation();
      this._haptic("light");
      this._selectControlPanelInBuild();
    });

    nextBodyEl?.addEventListener("click", (ev) => {
      if (!this._buildMode) return;
      if (ev.target?.closest?.("[data-cp-entity]")) return;
      ev.stopPropagation();
      this._haptic("light");
      this._selectControlPanelInBuild();
    });

    bindControlPanelEntityButtons(nextBodyEl);
  }

  _renderPartsBox(partsBox, model, activeCfg) {
    if (!this._buildMode) {
      partsBox.dataset.hidden = "true";
      partsBox.innerHTML = "";
      return;
    }

    const prevScrollTop = partsBox.querySelector(".parts-body")?.scrollTop || 0;
    partsBox.dataset.hidden = "false";
    partsBox.dataset.collapsed = String(Boolean(this._partsBoxCollapsed));

    const apType = this._activePlacement?.partType || null;
    const isSingleRoomFocus = Boolean(model.targetRoomLocked);
    const unplaced = isSingleRoomFocus ? [] : model.unplacedAreas || [];
    const missingCount = (model.deletedAreaIds?.length || 0) + (model.deletedEntityIds?.length || 0);
    const hasControlPanel = Boolean(activeCfg?.control_panel);

    const fullCatalog = [
      {
        id: "rect-room",
        label: "Room (Rect)",
        svg: `<polygon points="34,5 61,18 34,31 7,18" fill="rgba(56,189,248,0.14)" stroke="currentColor" stroke-width="1.5"/>`,
      },
      {
        id: "l-room",
        label: 'Room ("L")',
        svg: `<polygon points="26,5 44,14 33,19 46,25 34,31 7,18" fill="rgba(56,189,248,0.14)" stroke="currentColor" stroke-width="1.5"/>`,
      },
      {
        id: "t-room",
        label: 'Room ("T")',
        svg: `<polygon points="27,7 55,21 45,26 36,21.5 24,27.5 14,22.5 26,16.5 17,12" fill="rgba(56,189,248,0.14)" stroke="currentColor" stroke-width="1.5"/>`,
      },
      {
        id: "stairs",
        label: "Stairs",
        svg: `<polygon points="30,6 54,18 38,26 14,14" fill="rgba(56,189,248,0.12)" stroke="currentColor" stroke-width="1.4"/>
              <line x1="20" y1="17" x2="36" y2="9" stroke="currentColor" stroke-width="1.2"/>
              <line x1="26" y1="20" x2="42" y2="12" stroke="currentColor" stroke-width="1.2"/>
              <line x1="32" y1="23" x2="48" y2="15" stroke="currentColor" stroke-width="1.2"/>`,
      },
      {
        id: "door",
        label: "Door",
        svg: `<line x1="10" y1="26" x2="25" y2="19" stroke="currentColor" stroke-width="1.8"/>
              <line x1="43" y1="11" x2="58" y2="4" stroke="currentColor" stroke-width="1.8"/>
              <polygon points="25,19 39,26 39,13 25,6" fill="rgba(56,189,248,0.22)" stroke="currentColor" stroke-width="1.4"/>
              <path d="M43,11 Q44,22 39,26" fill="none" stroke="currentColor" stroke-dasharray="2 2" stroke-width="1.2"/>`,
      },
      {
        id: "window",
        label: "Window",
        svg: `<polygon points="16,25 52,9 52,22 16,35" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/>
              <polygon points="22,19 46,8 46,18 22,29" fill="rgba(56,189,248,0.24)" stroke="currentColor" stroke-width="1.5"/>
              <line x1="34" y1="13.5" x2="34" y2="23.5" stroke="currentColor" stroke-width="1.2"/>`,
      },
      {
        id: "control-panel",
        label: "Control Panel",
        placed: hasControlPanel,
        svg: `<rect x="13" y="4" width="42" height="28" rx="5" fill="rgba(56,189,248,0.14)" stroke="currentColor" stroke-width="1.5"/>
              <line x1="13" y1="11" x2="55" y2="11" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.1"/>
              <circle cx="24" cy="19" r="3.6" fill="rgba(251,191,36,0.35)" stroke="currentColor" stroke-width="1.1"/>
              <circle cx="44" cy="19" r="3.6" fill="rgba(56,189,248,0.28)" stroke="currentColor" stroke-width="1.1"/>
              <line x1="20" y1="26.5" x2="28" y2="26.5" stroke="currentColor" stroke-width="1.2"/>
              <line x1="40" y1="26.5" x2="48" y2="26.5" stroke="currentColor" stroke-width="1.2"/>`,
      },
    ];

    const partsCatalog = isSingleRoomFocus
      ? fullCatalog.filter(
          (p) => p.id === "door" || p.id === "window" || p.id === "control-panel"
        )
      : fullCatalog;
    const collapseLabel = this._partsBoxCollapsed ? "Expand Parts Box" : "Collapse Parts Box";

    partsBox.innerHTML = `
      <div class="parts-header">
        <span class="parts-title">${
          this._partsBoxCollapsed ? "Parts" : isSingleRoomFocus ? "Room Parts" : "Parts Box"
        }</span>
        <button
          type="button"
          class="icon-btn"
          data-action="toggle-parts-collapse"
          data-haptic="light"
          aria-label="${collapseLabel}"
          title="${collapseLabel}"
          style="width:22px;height:22px;"
        >
          <ha-icon icon="${
            this._partsBoxCollapsed ? "mdi:chevron-right" : "mdi:chevron-left"
          }" aria-hidden="true"></ha-icon>
        </button>
      </div>
      <div class="parts-body">
        ${partsCatalog
          .map(
            (p) => `
          <button
            type="button"
            class="part-card"
            data-part-type="${p.id}"
            data-placed="${String(Boolean(p.placed))}"
            data-active="${String(
              apType === p.id || (p.id === "control-panel" && Boolean(this._selectedControlPanel))
            )}"
            aria-label="${escapeHtml(p.label)}"
            title="${
              p.id === "control-panel"
                ? p.placed
                  ? "Control Panel placed (click to inspect, or drag to another screen corner)"
                  : "Click + to add Control Panel (top-left default) or drag to any screen corner"
                : "Click + or drag onto floorplan"
            }"
          >
            <div class="part-glyph">
              <svg viewBox="0 0 68 36" aria-hidden="true">${p.svg}</svg>
              <span class="part-plus" data-placed="${String(Boolean(p.placed))}" aria-hidden="true">
                <ha-icon icon="${p.placed ? "mdi:check" : "mdi:plus"}" aria-hidden="true"></ha-icon>
              </span>
            </div>
            <span class="part-label">${p.label}</span>
          </button>
        `
          )
          .join("")}

        ${
          unplaced.length > 0
            ? `<div class="parts-subhead">HA Areas (${unplaced.length})</div>
               ${unplaced
                 .map(
                   (a) => `
                 <button
                   type="button"
                   class="area-part-chip"
                   data-part-area="${escapeHtml(a.area_id)}"
                   data-part-area-name="${escapeHtml(a.name)}"
                   data-part-floor="${escapeHtml(a.floor_id)}"
                   aria-label="Place ${escapeHtml(a.name)} onto floorplan"
                   title="Place ${escapeHtml(a.name)} onto floorplan"
                 >
                   <span>${escapeHtml(a.name)}</span>
                   <ha-icon icon="mdi:plus" aria-hidden="true"></ha-icon>
                 </button>
               `
                 )
                 .join("")}`
            : ""
        }

        ${
          missingCount > 0
            ? `<div class="parts-subhead">Cleanup</div>
               <button
                 type="button"
                 class="area-part-chip"
                 data-action="cleanup-missing"
                 data-haptic="heavy"
                 aria-label="Remove ${missingCount} deleted registry items"
                 title="Remove ${missingCount} deleted registry items"
               >
                 <span>${missingCount} deleted</span>
                 <ha-icon icon="mdi:delete-sweep-outline" aria-hidden="true"></ha-icon>
               </button>`
            : ""
        }
      </div>
      <div class="parts-toggles" data-role="parts-view-toggles">
        <label class="parts-toggle-row" title="Show or hide isometric grid lines in Build Mode">
          <input
            type="checkbox"
            data-build-toggle="show_grid"
            data-haptic="light"
            aria-label="Show grid lines"
            ${activeCfg.show_grid !== false ? "checked" : ""}
          />
          <ha-icon icon="mdi:grid" aria-hidden="true"></ha-icon>
          <span>Grid lines</span>
        </label>
        <label class="parts-toggle-row" title="Show or hide N / S / E / W compass markers in Build Mode">
          <input
            type="checkbox"
            data-build-toggle="show_compass"
            data-haptic="light"
            aria-label="Show compass"
            ${activeCfg.show_compass !== false ? "checked" : ""}
          />
          <ha-icon icon="mdi:compass-outline" aria-hidden="true"></ha-icon>
          <span>Compass</span>
        </label>
      </div>
    `;

    const bodyEl = partsBox.querySelector(".parts-body");
    if (bodyEl && prevScrollTop > 0) {
      bodyEl.scrollTop = prevScrollTop;
    }

    partsBox
      .querySelector('[data-action="toggle-parts-collapse"]')
      ?.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._partsBoxCollapsed = !this._partsBoxCollapsed;
        this._renderPartsBox(partsBox, model, activeCfg);
        this._syncControlPanelPlacementStyles(activeCfg);
        this._renderCornerSnapOverlay(activeCfg);
      });

    for (const cb of partsBox.querySelectorAll("[data-build-toggle]")) {
      cb.addEventListener("change", (ev) => {
        ev.stopPropagation();
        if (!this._buildMode || !this._workingConfig) return;
        const field = cb.dataset.buildToggle;
        if (field !== "show_grid" && field !== "show_compass") return;
        const before = deepClone(this._workingConfig);
        this._workingConfig[field] = Boolean(cb.checked);
        this._pushUndoSnapshot(before);
        this._renderScene();
      });
    }

    partsBox.querySelector('[data-action="cleanup-missing"]')?.addEventListener("click", () => {
      this._cleanupDeletedRegistryItems(model);
    });

    const bindPartSpawner = (btn, partType, extraOpts = {}) => {
      let pointerHandled = false;
      btn.addEventListener("pointerdown", (downEv) => {
        if (downEv.button !== undefined && downEv.button !== 0) return;
        downEv.preventDefault();
        pointerHandled = true;
        const startX = downEv.clientX;
        const startY = downEv.clientY;
        let startedDrag = false;

        const onWinMove = (moveEv) => {
          if (moveEv.pointerId !== downEv.pointerId) return;
          const dist = Math.hypot(moveEv.clientX - startX, moveEv.clientY - startY);
          if (!startedDrag && dist >= 6) {
            startedDrag = true;
            this._haptic("light");
            this.startPartPlacement(partType, { ...extraOpts, pointerMode: "drag" }, moveEv);
          }
          if (startedDrag && this._activePlacement) {
            const svg = this.shadowRoot?.querySelector('[data-role="iso-svg"]');
            if (svg) {
              const r = svg.getBoundingClientRect();
              const overChrome = this._isScreenPointOverBuildChrome(moveEv.clientX, moveEv.clientY);
              this._updateActivePlacementAtScreen(
                moveEv.clientX - r.left,
                moveEv.clientY - r.top,
                overChrome
              );
            }
          }
        };

        const onWinUp = (upEv) => {
          if (upEv.pointerId !== downEv.pointerId) return;
          window.removeEventListener("pointermove", onWinMove);
          window.removeEventListener("pointerup", onWinUp);
          window.removeEventListener("pointercancel", onWinUp);

          if (startedDrag) {
            const overChrome = this._isScreenPointOverBuildChrome(upEv.clientX, upEv.clientY);
            if (!overChrome && this._activePlacement?.candidate?.valid) {
              this.commitActivePlacement();
            } else if (this._activePlacement) {
              this._activePlacement.pointerMode =
                upEv.pointerType && upEv.pointerType !== "mouse" ? "touch-floating" : "hover";
              this._renderOverlayControls(this._latestModel);
            }
          } else if (partType === "control-panel") {
            this._haptic("light");
            if (this._activePlacement) {
              this.cancelActivePlacement();
            }
            this.addOrSelectControlPanel(DEFAULT_CONTROL_PANEL_CORNER);
          } else {
            this._haptic("light");
            // Simple click/tap on `+`: toggle off if clicking the same active part, else spawn at cursor!
            if (
              this._activePlacement?.mode === "create" &&
              this._activePlacement.partType === partType &&
              this._activePlacement.areaId === (extraOpts.areaId || null)
            ) {
              this.cancelActivePlacement();
            } else {
              this.startPartPlacement(partType, extraOpts, upEv);
            }
          }
          setTimeout(() => {
            pointerHandled = false;
          }, 60);
        };

        if (typeof window !== "undefined") {
          window.addEventListener("pointermove", onWinMove);
          window.addEventListener("pointerup", onWinUp);
          window.addEventListener("pointercancel", onWinUp);
        }
      });

      // Keyboard / synthetic `.click()` accessibility fallback
      btn.addEventListener("click", (clickEv) => {
        if (pointerHandled) return;
        this._haptic("light");
        if (partType === "control-panel") {
          if (this._activePlacement) {
            this.cancelActivePlacement();
          }
          this.addOrSelectControlPanel(DEFAULT_CONTROL_PANEL_CORNER);
          return;
        }
        this.startPartPlacement(partType, extraOpts, clickEv);
      });
    };

    for (const btn of partsBox.querySelectorAll("[data-part-type]")) {
      bindPartSpawner(btn, btn.dataset.partType);
    }

    for (const btn of partsBox.querySelectorAll("[data-part-area]")) {
      const targetFloor = model.targetFloorLocked
        ? activeCfg.target_floor
        : btn.dataset.partFloor || this._activeFloorId || "__ground__";
      bindPartSpawner(btn, "area-room", {
        areaId: btn.dataset.partArea,
        areaName: btn.dataset.partAreaName,
        floorId: targetFloor,
      });
    }
  }

  _renderPlacementBanner(banner) {
    if (!this._buildMode || (!this._activePlacement && !this._resizeInvalidReason)) {
      banner.dataset.hidden = "true";
      banner.innerHTML = "";
      return;
    }

    banner.dataset.hidden = "false";

    if (this._resizeInvalidReason && !this._activePlacement) {
      banner.dataset.valid = "false";
      banner.dataset.shake = "false";
      banner.innerHTML = `
        <span class="status-dot" data-valid="false"></span>
        <span>${escapeHtml(this._resizeInvalidReason)} — release to revert</span>
      `;
      return;
    }

    const ap = this._activePlacement;
    const cand = ap.candidate;
    const isValid = Boolean(cand?.valid);
    const reasonText = cand?.reason || "Move onto floorplan";
    const showDropBtn = ap.pointerMode === "touch-floating" || isValid;

    banner.dataset.valid = String(isValid);
    banner.dataset.shake = String(Boolean(ap.shakeUntil && ap.shakeUntil > Date.now()));

    banner.innerHTML = `
      <span class="status-dot" data-valid="${String(isValid)}"></span>
      <span>${escapeHtml(reasonText)}</span>
      ${
        showDropBtn
          ? `<button
               type="button"
               class="banner-btn confirm"
               data-action="confirm-drop"
               data-haptic="light"
               aria-label="Drop Here"
               title="Drop Here"
               ${isValid ? "" : "disabled"}
             >
               <ha-icon icon="mdi:check" aria-hidden="true"></ha-icon>
             </button>`
          : ""
      }
      <button
        type="button"
        class="banner-btn"
        data-action="cancel-drop"
        data-haptic="light"
        aria-label="Cancel Placement"
        title="Cancel Placement"
      >
        <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
      </button>
    `;

    banner.querySelector('[data-action="confirm-drop"]')?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this.commitActivePlacement({ fromButton: true });
    });
    banner.querySelector('[data-action="cancel-drop"]')?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this.cancelActivePlacement();
    });
  }

  _collectCandidateDoorEntities(adjacentRoomIds = []) {
    const states = this._hass?.states || {};
    const entitiesReg = this._hass?.entities || this._registryFallback?.entities || {};
    const devicesReg = this._hass?.devices || this._registryFallback?.devices || {};
    const adjSet = new Set(adjacentRoomIds.filter(Boolean));

    const doorContacts = [];
    const lockEntities = [];

    for (const [eId, st] of Object.entries(states)) {
      const domain = eId.split(".")[0];
      const dc = String(st?.attributes?.device_class || "").toLowerCase();
      const reg = entitiesReg[eId];
      const areaId =
        reg?.area_id || (reg?.device_id && devicesReg[reg.device_id]?.area_id) || st?.attributes?.area_id || "";
      const inAdj = adjSet.has(areaId);
      const label = `${st?.attributes?.friendly_name || eId}${inAdj ? " ★" : ""}`;

      if (
        domain === "cover" ||
        (domain === "binary_sensor" &&
          ["door", "garage_door", "opening", "window"].includes(dc))
      ) {
        doorContacts.push({ id: eId, label, priority: inAdj ? 0 : 1 });
      }
      if (domain === "lock" || (domain === "binary_sensor" && dc === "lock")) {
        lockEntities.push({ id: eId, label, priority: inAdj ? 0 : 1 });
      }
    }

    doorContacts.sort((a, b) => a.priority - b.priority || a.label.localeCompare(b.label));
    lockEntities.sort((a, b) => a.priority - b.priority || a.label.localeCompare(b.label));
    return { doorContacts, lockEntities };
  }

  /**
   * Resolves candidate `window_entity` (`binary_sensor` window/opening/door) and
   * `shade_entity` (`cover.*`) for BOTH 1st-floor windows AND 2nd-floor `upper_windows`
   * by looking up the parent 1st-floor `parentRoomId` Area (even when editing on Floor 2!),
   * deprioritizing entities already bound to sibling windows on that room.
   */
  _collectCandidateWindowEntities(parentRoomId, currentWinId = null) {
    const states = this._hass?.states || {};
    const entitiesReg = this._hass?.entities || this._registryFallback?.entities || {};
    const devicesReg = this._hass?.devices || this._registryFallback?.devices || {};
    const roomCfg = this._workingConfig?.rooms?.[parentRoomId] || {};
    const parentName = this._latestModel?.areaNameMap?.get(parentRoomId) || parentRoomId || "Room";

    const alreadyUsed = new Set();
    for (const w of [...(roomCfg.windows || []), ...(roomCfg.upper_windows || [])]) {
      if (!w || String(w.id) === String(currentWinId)) continue;
      if (w.window_entity) alreadyUsed.add(w.window_entity);
      if (w.shade_entity) alreadyUsed.add(w.shade_entity);
    }

    const windowSensors = [];
    const shadeEntities = [];

    for (const [eId, st] of Object.entries(states)) {
      const domain = eId.split(".")[0];
      const dc = String(st?.attributes?.device_class || "").toLowerCase();
      const reg = entitiesReg[eId];
      const areaId =
        reg?.area_id ||
        (reg?.device_id && devicesReg[reg.device_id]?.area_id) ||
        st?.attributes?.area_id ||
        "";
      const inParentRoom = areaId === parentRoomId;
      const usedElsewhere = alreadyUsed.has(eId);
      const priority = inParentRoom ? (usedElsewhere ? 1 : 0) : 2;
      const suffix = inParentRoom ? ` ★ (${parentName})` : "";
      const label = `${st?.attributes?.friendly_name || eId}${suffix}`;

      if (domain === "binary_sensor" && ["window", "opening", "door"].includes(dc)) {
        windowSensors.push({ id: eId, label, priority });
      }
      if (domain === "cover") {
        shadeEntities.push({ id: eId, label, priority });
      }
    }

    windowSensors.sort((a, b) => a.priority - b.priority || a.label.localeCompare(b.label));
    shadeEntities.sort((a, b) => a.priority - b.priority || a.label.localeCompare(b.label));
    return { windowSensors, shadeEntities };
  }

  _cleanupDeletedRegistryItems(model) {
    if (!this._buildMode || !this._workingConfig) return;
    const before = deepClone(this._workingConfig);
    for (const aId of model.deletedAreaIds || []) {
      delete this._workingConfig.rooms?.[aId];
      if (this._workingConfig.control_panel?.default_room === aId) {
        delete this._workingConfig.control_panel.default_room;
      }
    }
    for (const eId of model.deletedEntityIds || []) {
      delete this._workingConfig.entity_overrides?.[eId];
      delete this._workingConfig.control_panel?.entity_overrides?.[eId];
    }
    this._pushUndoSnapshot(before);
    this._renderScene();
    this._renderBuildInspector();
  }

  _placeOpeningDirectlyOnWall(wh, partType) {
    if (!this._buildMode || !this._workingConfig || !wh) return;
    const midCoord = ((wh.start ?? 0) + (wh.end ?? 2)) * 0.5;
    const worldPt =
      wh.axis === "x"
        ? { x: midCoord, y: wh.coord }
        : { x: wh.coord, y: midCoord };

    // Try center first, then scan along wall for an open non-overlapping slot!
    const offsetsToTry = [0.5, 0.28, 0.72, 0.18, 0.82];
    let validCand = null;
    for (const frac of offsetsToTry) {
      const testAlong = wh.start + (wh.end - wh.start) * frac;
      const testWorld =
        wh.axis === "x" ? { x: testAlong, y: wh.coord } : { x: wh.coord, y: testAlong };
      const pScreen = projectIso(testWorld.x, testWorld.y, (wh.height || 1.4) * 0.38);
      const cand = computePlacementCandidate({
        partType,
        width: partType === "door" ? 0.9 : 1.2,
        screenPoint: {
          x: this._panX + pScreen.sx * this._zoom,
          y: this._panY + pScreen.sy * this._zoom,
        },
        worldPoint: testWorld,
        camera: { panX: this._panX, panY: this._panY, zoom: this._zoom, zBase: 0 },
        gridSnap: Number(this._workingConfig.grid_snap) || 0.5,
        wallHitboxes: [wh],
      });
      if (cand?.valid) {
        validCand = cand;
        break;
      }
    }

    if (validCand) {
      this._activePlacement = {
        mode: "create",
        partType,
        width: validCand.width,
        depth: 0,
        shape: "rect",
        swing: "left",
        candidate: validCand,
      };
      this.commitActivePlacement();
    } else {
      // Enter interactive Red/Green wall-snap placement at wall midpoint
      const pMid = projectIso(worldPt.x, worldPt.y, (wh.height || 1.4) * 0.4);
      this.startPartPlacement(partType, {}, {
        pointerType: "mouse",
        clientX:
          (this.shadowRoot?.querySelector('[data-role="iso-svg"]')?.getBoundingClientRect().left || 0) +
          this._panX +
          pMid.sx * this._zoom,
        clientY:
          (this.shadowRoot?.querySelector('[data-role="iso-svg"]')?.getBoundingClientRect().top || 0) +
          this._panY +
          pMid.sy * this._zoom,
      });
    }
  }

  _setWallHiddenState(wh, shouldHide) {
    if (!this._buildMode || !this._workingConfig || !wh) return;
    const before = deepClone(this._workingConfig);

    if (wh.kind === "shared" && wh.pairKey) {
      if (!this._workingConfig.shared_doorways) {
        this._workingConfig.shared_doorways = {};
      }
      const samePairSegs = (this._latestWallHitboxes || []).filter(
        (w) => w.kind === "shared" && w.pairKey === wh.pairKey
      );
      const existing = this._workingConfig.shared_doorways[wh.pairKey];

      if (samePairSegs.length > 1) {
        const entry =
          existing && typeof existing === "object" ? existing : {};
        const segList = Array.isArray(entry.hidden_segments)
          ? entry.hidden_segments.filter(
              (hs) =>
                !(
                  Math.abs(Number(hs.coord) - wh.coord) < 1e-3 &&
                  Math.min(wh.end, Number(hs.end ?? wh.end)) -
                    Math.max(wh.start, Number(hs.start ?? wh.start)) >
                    0.05
                )
            )
          : [];
        if (shouldHide) {
          segList.push({
            coord: cleanNumber(wh.coord, 3),
            start: cleanNumber(wh.start, 3),
            end: cleanNumber(wh.end, 3),
          });
        }
        delete entry.hidden;
        if (segList.length > 0) {
          entry.hidden_segments = segList;
          this._workingConfig.shared_doorways[wh.pairKey] = entry;
        } else {
          delete entry.hidden_segments;
          const hasDoors =
            (Array.isArray(entry.doors) && entry.doors.length > 0) ||
            entry.offset !== undefined ||
            entry.width !== undefined ||
            Boolean(entry.door_entity) ||
            Boolean(entry.lock_entity) ||
            Boolean(entry.opens_into);
          if (hasDoors) {
            this._workingConfig.shared_doorways[wh.pairKey] = entry;
          } else {
            delete this._workingConfig.shared_doorways[wh.pairKey];
          }
        }
      } else if (shouldHide) {
        if (existing && typeof existing === "object") {
          existing.hidden = true;
          delete existing.hidden_segments;
        } else {
          this._workingConfig.shared_doorways[wh.pairKey] = { hidden: true };
        }
      } else if (existing && typeof existing === "object") {
        delete existing.hidden;
        delete existing.hidden_segments;
        const hasDoors =
          (Array.isArray(existing.doors) && existing.doors.length > 0) ||
          existing.offset !== undefined ||
          existing.width !== undefined ||
          Boolean(existing.door_entity) ||
          Boolean(existing.lock_entity) ||
          Boolean(existing.opens_into);
        if (!hasDoors) {
          delete this._workingConfig.shared_doorways[wh.pairKey];
        }
      }
    } else {
      const rCfg = this._workingConfig.rooms?.[wh.roomId];
      if (!rCfg) return;
      const list = Array.isArray(rCfg.hidden_walls) ? [...rCfg.hidden_walls] : [];
      const filtered = list.filter((hw) => {
        if (!hw || hw.side !== wh.side) return true;
        if (
          hw.edge_index !== undefined &&
          wh.edgeIndex !== undefined &&
          wh.edgeIndex !== null &&
          Number(hw.edge_index) !== Number(wh.edgeIndex)
        ) {
          return true;
        }
        if (Number.isFinite(Number(hw.start)) && Number.isFinite(Number(hw.end))) {
          return Math.min(wh.end, Number(hw.end)) - Math.max(wh.start, Number(hw.start)) <= 0.05;
        }
        return false;
      });

      if (shouldHide) {
        const entry = { side: wh.side };
        if (wh.edgeIndex !== undefined && wh.edgeIndex !== null) {
          entry.edge_index = Number(wh.edgeIndex);
        }
        const coversWholeEdge =
          Math.abs(wh.start - (wh.fullStart ?? wh.start)) < 0.05 &&
          Math.abs(wh.end - (wh.fullEnd ?? wh.end)) < 0.05;
        if (!coversWholeEdge) {
          entry.start = cleanNumber(wh.start, 3);
          entry.end = cleanNumber(wh.end, 3);
        }
        filtered.push(entry);
      }

      if (filtered.length > 0) {
        rCfg.hidden_walls = filtered;
      } else {
        delete rCfg.hidden_walls;
      }
    }

    this._pushUndoSnapshot(before);
    this._renderScene();
    const updatedWh = (this._latestWallHitboxes || []).find((w) => w.wallId === wh.wallId);
    if (updatedWh) {
      this._selectedWall = updatedWh;
    } else if (this._selectedWall) {
      this._selectedWall = { ...this._selectedWall, isHidden: Boolean(shouldHide) };
    }
    this._renderBuildInspector();
  }

  _renderBuildInspector() {
    const panel = this.shadowRoot?.querySelector('[data-role="inspector-panel"]');
    if (!panel) return;

    this._pendingInspectorHassSync = false;
    this._lastInspectorStructureSignature = this._computeInspectorStructureSignature(this._hass);
    const prevBody = panel.querySelector(".insp-body");
    const prevScrollTop = prevBody ? prevBody.scrollTop : 0;
    const prevContextKey = panel.dataset.inspContext || "";
    const keepEntityId = this._pendingKeepEntityInView || null;
    this._pendingKeepEntityInView = null;

    const activeEl = this.shadowRoot?.activeElement;
    let prevFocusedSpec = null;
    if (
      activeEl &&
      panel.contains(activeEl) &&
      ["INPUT", "SELECT", "TEXTAREA"].includes(String(activeEl.tagName || "").toUpperCase())
    ) {
      const findAttr = (attrName) =>
        activeEl.hasAttribute(attrName) ? [attrName, activeEl.getAttribute(attrName)] : null;
      const matchAttr =
        findAttr("data-role") ||
        findAttr("data-cp-field") ||
        findAttr("data-room-field") ||
        findAttr("data-room-notch") ||
        findAttr("data-elev-entity") ||
        findAttr("data-surface-layout") ||
        findAttr("data-win-field") ||
        findAttr("data-door-field") ||
        findAttr("data-action");
      if (matchAttr) {
        let selStart = null;
        let selEnd = null;
        try {
          if (typeof activeEl.selectionStart === "number") selStart = activeEl.selectionStart;
          if (typeof activeEl.selectionEnd === "number") selEnd = activeEl.selectionEnd;
        } catch (_) {
          // Ignore non-text input types
        }
        prevFocusedSpec = { attr: matchAttr[0], val: matchAttr[1], selStart, selEnd };
      }
    }

    const setInspectorHidden = (hidden) => {
      panel.dataset.hidden = String(Boolean(hidden));
      this._syncControlPanelPlacementStyles();
    };

    if (!this._buildMode || !this._workingConfig || this._activePlacement) {
      setInspectorHidden(true);
      panel.dataset.inspContext = "";
      panel.innerHTML = "";
      return;
    }

    const restoreInspectorScroll = (nextContextKey) => {
      panel.dataset.inspContext = nextContextKey;
      const nextBody = panel.querySelector(".insp-body");
      if (!nextBody) return;
      if (prevContextKey && prevContextKey === nextContextKey) {
        nextBody.scrollTop = prevScrollTop;
        if (prevFocusedSpec) {
          const escVal =
            typeof CSS !== "undefined" && typeof CSS.escape === "function"
              ? CSS.escape(prevFocusedSpec.val)
              : String(prevFocusedSpec.val).replace(/["\\]/g, "\\$&");
          const nextFocusEl = panel.querySelector(`[${prevFocusedSpec.attr}="${escVal}"]`);
          if (nextFocusEl) {
            nextFocusEl.focus({ preventScroll: true });
            if (prevFocusedSpec.selStart !== null && prevFocusedSpec.selEnd !== null) {
              try {
                nextFocusEl.setSelectionRange(prevFocusedSpec.selStart, prevFocusedSpec.selEnd);
              } catch (_) {
                // Ignore
              }
            }
          }
        }
      }
      if (keepEntityId) {
        const escapedId =
          typeof CSS !== "undefined" && typeof CSS.escape === "function"
            ? CSS.escape(keepEntityId)
            : String(keepEntityId).replace(/["\\]/g, "\\$&");
        const rowEl = nextBody.querySelector(`[data-entity-row="${escapedId}"]`);
        if (rowEl) {
          const bodyRect = nextBody.getBoundingClientRect();
          const rowRect = rowEl.getBoundingClientRect();
          if (bodyRect.height > 0 && rowRect.height > 0) {
            const margin = 8;
            if (rowRect.top < bodyRect.top + margin) {
              nextBody.scrollTop = Math.max(
                0,
                nextBody.scrollTop - (bodyRect.top + margin - rowRect.top)
              );
            } else if (rowRect.bottom > bodyRect.bottom - margin) {
              nextBody.scrollTop += rowRect.bottom - (bodyRect.bottom - margin);
            }
          }
        }
      }
    };

    const model =
      this._latestModel ||
      reconcileFloorplanModel(this._workingConfig, this._hass, this._registryFallback);

    // A-CP. Quick-Access Control Panel Detail Inspector (`this._selectedControlPanel`)
    if (this._selectedControlPanel && this._workingConfig?.control_panel) {
      const cpCfg = this._workingConfig.control_panel;
      const curCorner = normalizeControlPanelCorner(cpCfg.corner);
      const cpInfo = collectControllableRoomsForPanel(model);
      const activeRoomEntry = this._resolveActiveControlPanelRoom(cpInfo, cpCfg);
      const panelEnts = activeRoomEntry
        ? resolveControlPanelEntitiesForRoom(activeRoomEntry.room, cpCfg)
        : { visibleEntities: [], hiddenEntities: [], allEntities: [] };
      const fullVis = panelEnts.visibleEntities;
      const multiFloor = cpInfo.byFloor.length > 1;
      const curDefaultRoom = cpCfg.default_room || "auto";

      const buildRoomSelectOptions = (selectedId) =>
        multiFloor
          ? cpInfo.byFloor
              .map(
                (fg) =>
                  `<optgroup label="${escapeHtml(fg.floorName)}">${fg.rooms
                    .map(
                      (rm) =>
                        `<option value="${escapeHtml(rm.id)}" ${
                          rm.id === selectedId ? "selected" : ""
                        }>${escapeHtml(rm.name)}</option>`
                    )
                    .join("")}</optgroup>`
              )
              .join("")
          : cpInfo.rooms
              .map(
                (rm) =>
                  `<option value="${escapeHtml(rm.id)}" ${
                    rm.id === selectedId ? "selected" : ""
                  }>${escapeHtml(rm.name)}</option>`
              )
              .join("");

      const multiRoomControlsHtml = !cpInfo.isSingleRoom
        ? `
          <div class="insp-field">
            <label for="insp-cp-default-room">Default Room on Open</label>
            <select id="insp-cp-default-room" data-cp-field="default_room">
              <option value="auto" ${curDefaultRoom === "auto" ? "selected" : ""}>Active Floor First Room (Auto)</option>
              ${buildRoomSelectOptions(curDefaultRoom)}
            </select>
          </div>
          <div class="insp-field">
            <label for="insp-cp-configure-room">Configure Room Controls</label>
            <select id="insp-cp-configure-room" data-action="cp-switch-inspected-room">
              ${buildRoomSelectOptions(activeRoomEntry?.id || "")}
            </select>
          </div>
        `
        : "";

      const renderCpFilteredListsHtml = (rawQuery) => {
        const fq = String(rawQuery || "").trim().toLowerCase();
        const matchesFilter = (e) =>
          !fq ||
          e.shortName.toLowerCase().includes(fq) ||
          e.name.toLowerCase().includes(fq) ||
          e.entity_id.toLowerCase().includes(fq) ||
          (e.kindBadge && e.kindBadge.toLowerCase().includes(fq));

        const visFiltered = panelEnts.visibleEntities.filter(matchesFilter);
        const hidFiltered = panelEnts.hiddenEntities.filter(matchesFilter);

        return `
          <div class="entity-group-title">Visible on Panel (${visFiltered.length})</div>
          ${
            visFiltered.length === 0
              ? `<div style="font-size:11.5px;color:var(--fs-muted-text);">None visible on panel</div>`
              : visFiltered
                  .map((e) => {
                    const fullIdx = fullVis.findIndex((item) => item.entity_id === e.entity_id);
                    const disableUp = fullIdx <= 0;
                    const disableDown = fullIdx < 0 || fullIdx >= fullVis.length - 1;
                    const rowTooltip =
                      e.shortName !== e.name
                        ? `${e.name} (${e.entity_id})`
                        : e.entity_id;
                    return `
                      <div class="entity-row" data-entity-row="${escapeHtml(e.entity_id)}">
                        <span class="entity-row-name" title="${escapeHtml(rowTooltip)}">${escapeHtml(
                          e.shortName
                        )}</span>
                        ${
                          e.kindBadge
                            ? `<span class="entity-kind-badge">${escapeHtml(e.kindBadge)}</span>`
                            : ""
                        }
                        <div class="order-btn-group">
                          <button
                            type="button"
                            class="order-btn"
                            data-cp-move-order="${escapeHtml(e.entity_id)}"
                            data-cp-move-dir="-1"
                            data-haptic="light"
                            aria-label="Move ${escapeHtml(e.shortName)} up on Control Panel"
                            title="Move up on Control Panel"
                            ${disableUp ? "disabled" : ""}
                          >
                            <ha-icon icon="mdi:arrow-up" aria-hidden="true"></ha-icon>
                          </button>
                          <button
                            type="button"
                            class="order-btn"
                            data-cp-move-order="${escapeHtml(e.entity_id)}"
                            data-cp-move-dir="1"
                            data-haptic="light"
                            aria-label="Move ${escapeHtml(e.shortName)} down on Control Panel"
                            title="Move down on Control Panel"
                            ${disableDown ? "disabled" : ""}
                          >
                            <ha-icon icon="mdi:arrow-down" aria-hidden="true"></ha-icon>
                          </button>
                        </div>
                        <button
                          type="button"
                          class="icon-btn"
                          data-cp-toggle-entity="${escapeHtml(e.entity_id)}"
                          data-next-vis="false"
                          data-haptic="light"
                          title="Hide from Control Panel"
                          aria-label="Hide ${escapeHtml(e.shortName)} from Control Panel"
                        >
                          <ha-icon icon="mdi:eye-outline" aria-hidden="true"></ha-icon>
                        </button>
                      </div>`;
                  })
                  .join("")
          }
          <div class="entity-group-title" style="margin-top:6px;">Hidden on Panel (${
            hidFiltered.length
          })</div>
          ${
            hidFiltered.length === 0
              ? `<div style="font-size:11.5px;color:var(--fs-muted-text);">None hidden on panel</div>`
              : hidFiltered
                  .map((e) => {
                    const rowTooltip =
                      e.shortName !== e.name
                        ? `${e.name} (${e.entity_id})`
                        : e.entity_id;
                    return `
                      <div class="entity-row" data-entity-row="${escapeHtml(e.entity_id)}">
                        <span class="entity-row-name" title="${escapeHtml(rowTooltip)}">${escapeHtml(
                          e.shortName
                        )}</span>
                        ${
                          e.kindBadge
                            ? `<span class="entity-kind-badge">${escapeHtml(e.kindBadge)}</span>`
                            : ""
                        }
                        <button
                          type="button"
                          class="icon-btn"
                          data-cp-toggle-entity="${escapeHtml(e.entity_id)}"
                          data-next-vis="true"
                          data-haptic="light"
                          title="Show on Control Panel"
                          aria-label="Show ${escapeHtml(e.shortName)} on Control Panel"
                        >
                          <ha-icon icon="mdi:eye-off-outline" aria-hidden="true"></ha-icon>
                        </button>
                      </div>`;
                  })
                  .join("")
          }
        `;
      };

      setInspectorHidden(false);
      panel.innerHTML = `
        <div class="insp-header">
          <span class="insp-title">Control Panel</span>
          <div style="display:flex;align-items:center;gap:4px;">
            <button
              type="button"
              class="move-trigger-btn"
              data-action="move-control-panel"
              data-haptic="light"
              aria-label="Move Control Panel to another screen corner"
              title="Drag Control Panel to another screen corner"
            >
              <ha-icon icon="mdi:cursor-move" aria-hidden="true"></ha-icon>
            </button>
            <button
              type="button"
              class="icon-btn"
              data-action="close-insp"
              data-haptic="light"
              aria-label="Close Inspector"
              title="Close Inspector"
            >
              <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
            </button>
          </div>
        </div>
        <div class="insp-body">
          <div class="insp-field">
            <span>Screen Corner</span>
            <div class="insp-grid">
              ${CONTROL_PANEL_CORNERS.map(
                (cKey) =>
                  `<button
                     type="button"
                     class="seg-btn"
                     data-cp-corner="${cKey}"
                     data-haptic="light"
                     data-active="${String(cKey === curCorner)}"
                     title="${escapeHtml(CONTROL_PANEL_CORNER_META[cKey].label)}"
                   ><ha-icon icon="${escapeHtml(
                     CONTROL_PANEL_CORNER_META[cKey].icon
                   )}" aria-hidden="true"></ha-icon><span>${escapeHtml(
                    CONTROL_PANEL_CORNER_META[cKey].shortLabel
                  )}</span></button>`
              ).join("")}
            </div>
          </div>

          <div class="insp-toggles-box">
            <label class="insp-toggle-row">
              <span>Start Minimized to Icon</span>
              <input
                type="checkbox"
                data-cp-field="start_minimized"
                data-haptic="light"
                aria-label="Start Minimized to Icon"
                ${cpCfg.start_minimized ? "checked" : ""}
              />
            </label>
          </div>

          ${multiRoomControlsHtml}

          ${
            activeRoomEntry
              ? `
                <div style="border-top:1px solid var(--fs-divider);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                    <span class="entity-group-title" style="margin-top:0;">${escapeHtml(
                      activeRoomEntry.name
                    )} Panel Controls</span>
                    <button
                      type="button"
                      class="seg-btn"
                      data-inspect-room="${escapeHtml(activeRoomEntry.id)}"
                      data-haptic="light"
                      style="flex:0 0 auto;padding:4px 8px;"
                      aria-label="Edit ${escapeHtml(activeRoomEntry.name)}"
                      title="Open ${escapeHtml(activeRoomEntry.name)} Inspector to add or remove room entities"
                    ><span>Edit ${escapeHtml(
                      activeRoomEntry.name
                    )}</span><ha-icon icon="mdi:arrow-right" aria-hidden="true"></ha-icon></button>
                  </div>
                  <div style="font-size:11px;color:var(--fs-muted-text);line-height:1.38;">
                    Order and hide/unhide below apply only to this Control Panel (2.5D room pins stay unchanged). Add or remove entities in the room itself.
                  </div>
                  ${
                    panelEnts.allEntities.length === 0
                      ? `<div style="font-size:12px;color:var(--fs-muted-text);padding:4px 2px;">
                           No entities in ${escapeHtml(
                             activeRoomEntry.name
                           )} yet. Click <strong>Edit ${escapeHtml(
                             activeRoomEntry.name
                           )}</strong> above to add entities to the room.
                         </div>`
                      : `
                        <div class="insp-field">
                          <input
                            type="text"
                            placeholder="Filter panel entities…"
                            aria-label="Filter panel entities"
                            value="${escapeHtml(this._controlPanelFilterQuery || "")}"
                            data-role="cp-entity-search"
                            autocomplete="off"
                          />
                        </div>
                        <div data-role="cp-entity-lists-slot" style="display:flex;flex-direction:column;gap:6px;">
                          ${renderCpFilteredListsHtml(this._controlPanelFilterQuery)}
                        </div>
                      `
                  }
                </div>
              `
              : `<div style="font-size:12px;color:var(--fs-muted-text);">Place a room on the floorplan to populate Control Panel entities.</div>`
          }

          <button
            type="button"
            class="danger-btn"
            data-action="remove-control-panel"
            data-haptic="heavy"
            aria-label="Remove Control Panel"
            title="Remove Control Panel"
          >
            <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
            <span>Remove Control Panel</span>
          </button>
        </div>
      `;
      restoreInspectorScroll(`control-panel:${activeRoomEntry?.id || "none"}`);

      panel.querySelector('[data-action="move-control-panel"]')?.addEventListener("click", (ev) => {
        this.beginMovePart("control-panel", "control-panel", ev);
      });
      panel.querySelector('[data-action="close-insp"]')?.addEventListener("click", () => {
        this._selectedControlPanel = false;
        this._renderScene();
        this._renderBuildInspector();
      });

      for (const cBtn of panel.querySelectorAll("[data-cp-corner]")) {
        cBtn.addEventListener("click", () => {
          const nextCorner = normalizeControlPanelCorner(cBtn.dataset.cpCorner);
          if (nextCorner === curCorner) return;
          const before = deepClone(this._workingConfig);
          this._workingConfig.control_panel.corner = nextCorner;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      panel.querySelector('[data-cp-field="start_minimized"]')?.addEventListener("change", (ev) => {
        const before = deepClone(this._workingConfig);
        this._workingConfig.control_panel.start_minimized = Boolean(ev.target.checked);
        this._pushUndoSnapshot(before);
        this._renderScene();
        this._renderBuildInspector();
      });

      panel.querySelector('[data-cp-field="default_room"]')?.addEventListener("change", (ev) => {
        this._haptic("selection");
        const before = deepClone(this._workingConfig);
        const val = ev.target.value;
        if (!val || val === "auto") {
          delete this._workingConfig.control_panel.default_room;
        } else {
          this._workingConfig.control_panel.default_room = val;
          this._controlPanelRoomId = val;
        }
        this._pushUndoSnapshot(before);
        this._renderScene();
        this._renderBuildInspector();
      });

      panel
        .querySelector('[data-action="cp-switch-inspected-room"]')
        ?.addEventListener("change", (ev) => {
          const nextRId = ev.target.value;
          if (!nextRId) return;
          this._haptic("selection");
          this._controlPanelRoomId = nextRId;
          this._renderControlPanel(model, this._workingConfig);
          this._renderBuildInspector();
        });

      for (const b of panel.querySelectorAll("[data-inspect-room]")) {
        b.addEventListener("click", () => {
          const rId = b.dataset.inspectRoom;
          if (!rId) return;
          const targetRoomEntry = cpInfo.rooms.find((r) => r.id === rId);
          if (targetRoomEntry?.floorId && !model.targetFloorLocked) {
            this._activeFloorId = targetRoomEntry.floorId;
            this._focusedFloorId = targetRoomEntry.floorId;
          }
          this._selectedControlPanel = false;
          this._selectedRoomId = rId;
          this._selectedWall = null;
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      const bindCpEntitySlotControls = (rootEl) => {
        if (!rootEl) return;
        for (const orderBtn of rootEl.querySelectorAll("[data-cp-move-order]")) {
          orderBtn.addEventListener("click", () => {
            const eId = orderBtn.dataset.cpMoveOrder;
            const dir = Number(orderBtn.dataset.cpMoveDir) || 0;
            const list = [...fullVis];
            const idx = list.findIndex((item) => item.entity_id === eId);
            const swapIdx = idx + dir;
            if (idx < 0 || swapIdx < 0 || swapIdx >= list.length) return;

            const before = deepClone(this._workingConfig);
            if (!this._workingConfig.control_panel.entity_overrides) {
              this._workingConfig.control_panel.entity_overrides = {};
            }
            const tmp = list[idx];
            list[idx] = list[swapIdx];
            list[swapIdx] = tmp;

            list.forEach((item, nextOrder) => {
              const prev = this._workingConfig.control_panel.entity_overrides[item.entity_id] || {};
              this._workingConfig.control_panel.entity_overrides[item.entity_id] = {
                ...prev,
                visible: true,
                order: nextOrder,
              };
            });

            this._pendingKeepEntityInView = eId;
            this._pushUndoSnapshot(before);
            this._renderScene();
            this._renderBuildInspector();
          });
        }

        for (const visBtn of rootEl.querySelectorAll("[data-cp-toggle-entity]")) {
          visBtn.addEventListener("click", () => {
            const eId = visBtn.dataset.cpToggleEntity;
            if (!eId) return;
            const nextVis = visBtn.dataset.nextVis === "true";
            const before = deepClone(this._workingConfig);
            if (!this._workingConfig.control_panel.entity_overrides) {
              this._workingConfig.control_panel.entity_overrides = {};
            }
            const ovMap = this._workingConfig.control_panel.entity_overrides;
            if (nextVis) {
              fullVis.forEach((item, idx) => {
                ovMap[item.entity_id] = {
                  ...(ovMap[item.entity_id] || {}),
                  visible: true,
                  order: idx,
                };
              });
              ovMap[eId] = {
                ...(ovMap[eId] || {}),
                visible: true,
                order: fullVis.length,
              };
            } else {
              ovMap[eId] = {
                ...(ovMap[eId] || {}),
                visible: false,
              };
            }
            this._pendingKeepEntityInView = eId;
            this._pushUndoSnapshot(before);
            this._renderScene();
            this._renderBuildInspector();
          });
        }
      };

      const cpListsSlot = panel.querySelector('[data-role="cp-entity-lists-slot"]');
      bindCpEntitySlotControls(cpListsSlot);

      const cpSearchInput = panel.querySelector('[data-role="cp-entity-search"]');
      cpSearchInput?.addEventListener("input", (ev) => {
        this._controlPanelFilterQuery = ev.target.value;
        if (cpListsSlot) {
          cpListsSlot.innerHTML = renderCpFilteredListsHtml(this._controlPanelFilterQuery);
          bindCpEntitySlotControls(cpListsSlot);
        }
      });

      panel.querySelector('[data-action="remove-control-panel"]')?.addEventListener("click", () => {
        const before = deepClone(this._workingConfig);
        this._workingConfig.control_panel = null;
        this._selectedControlPanel = false;
        this._pushUndoSnapshot(before);
        this._renderScene();
        this._renderBuildInspector();
      });
      return;
    }

    // A0. Selected Wall Detail Inspector (`this._selectedWall`)
    if (this._selectedWall) {
      const liveWh =
        (this._latestWallHitboxes || []).find((w) => w.wallId === this._selectedWall.wallId) ||
        this._selectedWall;
      const isShared = liveWh.kind === "shared";
      const isUpper = liveWh.kind === "upper-exterior";
      const isHiddenWall = Boolean(liveWh.isHidden);
      const roomAName = model.areaNameMap.get(liveWh.roomId) || liveWh.roomId || "Room";
      const roomBName = liveWh.partnerRoomId
        ? model.areaNameMap.get(liveWh.partnerRoomId) || liveWh.partnerRoomId
        : null;
      const sideNames = { n: "North", s: "South", e: "East", w: "West" };
      const wallTitle = isShared
        ? "Interior Shared Wall"
        : isUpper
          ? "2nd-Floor Upper Wall"
          : `${sideNames[liveWh.side] || "Exterior"} Wall`;
      const spanLen = cleanNumber(Math.max(0, (liveWh.end ?? 0) - (liveWh.start ?? 0)), 2);
      const displayHeight = cleanNumber(liveWh.fullHeight || liveWh.height || 1.4, 2);
      const openings = liveWh.occupiedSpans || [];

      setInspectorHidden(false);
      panel.innerHTML = `
        <div class="insp-header">
          <span class="insp-title">${escapeHtml(wallTitle)}</span>
          <button
            type="button"
            class="icon-btn"
            data-action="close-insp"
            data-haptic="light"
            aria-label="Close Inspector"
            title="Close Inspector"
          >
            <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
          </button>
        </div>
        <div class="insp-body">
          <div style="font-size:12px;color:var(--fs-label-text);line-height:1.45;">
            ${
              isShared
                ? `Between <strong>${escapeHtml(roomAName)}</strong> &amp; <strong>${escapeHtml(
                    roomBName
                  )}</strong>`
                : `Belongs to <strong>${escapeHtml(roomAName)}</strong>`
            }
            <br/>Length: <strong>${spanLen} units</strong> · Height: <strong>${displayHeight}u</strong>
          </div>

          ${
            !model.targetRoomLocked
              ? `<div style="display:flex;gap:5px;flex-wrap:wrap;">
                   <button
                     type="button"
                     class="seg-btn"
                     data-inspect-room="${escapeHtml(liveWh.roomId)}"
                     data-haptic="light"
                     style="padding:5px 8px;"
                     title="Inspect ${escapeHtml(roomAName)}"
                   >
                     <span>Inspect ${escapeHtml(roomAName)}</span>
                     <ha-icon icon="mdi:arrow-right" aria-hidden="true"></ha-icon>
                   </button>
                   ${
                     isShared && liveWh.partnerRoomId
                       ? `<button
                            type="button"
                            class="seg-btn"
                            data-inspect-room="${escapeHtml(liveWh.partnerRoomId)}"
                            data-haptic="light"
                            style="padding:5px 8px;"
                            title="Inspect ${escapeHtml(roomBName)}"
                          >
                            <span>Inspect ${escapeHtml(roomBName)}</span>
                            <ha-icon icon="mdi:arrow-right" aria-hidden="true"></ha-icon>
                          </button>`
                       : ""
                   }
                 </div>`
              : ""
          }

          ${
            !isUpper
              ? `<div class="insp-field">
                   <span>Wall Visibility</span>
                   <div class="seg-group">
                     <button type="button" class="seg-btn" data-wall-hidden="false" data-haptic="light" data-active="${String(
                       !isHiddenWall
                     )}">Solid Wall</button>
                     <button type="button" class="seg-btn" data-wall-hidden="true" data-haptic="light" data-active="${String(
                       isHiddenWall
                     )}">Hidden (Open Passage)</button>
                   </div>
                 </div>`
              : ""
          }

          ${
            isHiddenWall
              ? `<div style="font-size:11.5px;color:var(--fs-accent);padding:7px 9px;border-radius:8px;background:rgba(56,189,248,0.12);line-height:1.4;">
                   <strong>Open Passage Active:</strong> This wall is hidden on ${
                     isShared ? "both adjacent rooms" : "the floorplan"
                   } in View Mode. Click the dashed floor border anytime in Build Mode to select or restore it.
                 </div>`
              : `
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${
                    !isUpper
                      ? `<button type="button" class="seg-btn" data-action="wall-add-door" data-haptic="light" style="padding:7px 8px;">
                           <ha-icon icon="mdi:door-open" aria-hidden="true"></ha-icon>
                           <span>Add Door</span>
                         </button>`
                      : ""
                  }
                  ${
                    !isShared
                      ? `<button type="button" class="seg-btn" data-action="wall-add-window" data-haptic="light" style="padding:7px 8px;">
                           <ha-icon icon="mdi:window-closed-variant" aria-hidden="true"></ha-icon>
                           <span>Add Window</span>
                         </button>`
                      : ""
                  }
                </div>

                <div class="entity-group-title">Openings on This Wall (${openings.length})</div>
                ${
                  openings.length === 0
                    ? `<div style="font-size:11.5px;color:var(--fs-muted-text);">
                         No doors or windows on this wall segment yet. Drag one from the Parts Box or click a button above.
                       </div>`
                    : openings
                        .map(
                          (op, idx) => `
                        <div class="entity-row">
                          <span class="entity-row-name">${
                            op.kind === "window" ? `Window #${idx + 1}` : `Doorway #${idx + 1}`
                          } (${cleanNumber(op.end - op.start, 2)}u)</span>
                          <button type="button" class="seg-btn" data-haptic="light" style="flex:0 0 auto;padding:3px 8px;" data-select-opening="${escapeHtml(
                            op.key
                          )}">Inspect</button>
                        </div>`
                        )
                        .join("")
                }
              `
          }
        </div>
      `;
      restoreInspectorScroll(`wall:${liveWh.wallId}`);

      panel.querySelector('[data-action="close-insp"]')?.addEventListener("click", () => {
        this._selectedWall = null;
        this._renderScene();
        this._renderBuildInspector();
      });
      for (const b of panel.querySelectorAll("[data-inspect-room]")) {
        b.addEventListener("click", () => {
          const rId = b.dataset.inspectRoom;
          if (!rId) return;
          this._selectedControlPanel = false;
          this._selectedRoomId = rId;
          this._selectedWall = null;
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
      }
      for (const b of panel.querySelectorAll("[data-wall-hidden]")) {
        b.addEventListener("click", () => {
          this._setWallHiddenState(liveWh, b.dataset.wallHidden === "true");
        });
      }
      panel.querySelector('[data-action="wall-add-door"]')?.addEventListener("click", () => {
        this._placeOpeningDirectlyOnWall(liveWh, "door");
      });
      panel.querySelector('[data-action="wall-add-window"]')?.addEventListener("click", () => {
        this._placeOpeningDirectlyOnWall(liveWh, "window");
      });
      for (const b of panel.querySelectorAll("[data-select-opening]")) {
        b.addEventListener("click", () => {
          this._selectedControlPanel = false;
          this._selectedDoorwayKey = b.dataset.selectOpening;
          this._selectedWall = null;
          this._renderScene();
          this._renderBuildInspector();
        });
      }
      return;
    }

    // A1. Window Inspector (`win:<roomId>:<winId>` or `uwin:<roomId>:<winId>`)
    if (
      this._selectedDoorwayKey &&
      (this._selectedDoorwayKey.startsWith("win:") ||
        this._selectedDoorwayKey.startsWith("uwin:"))
    ) {
      const curKey = this._selectedDoorwayKey;
      const isUpper = curKey.startsWith("uwin:");
      const [, rId, wId] = curKey.split(":");
      const rCfg = this._workingConfig.rooms?.[rId];
      const listKey = isUpper ? "upper_windows" : "windows";
      const winObj = (rCfg?.[listKey] || []).find((w) => String(w.id) === wId);

      if (rCfg && winObj) {
        setInspectorHidden(false);
        const parentName = model.areaNameMap.get(rId) || rId;
        const { windowSensors, shadeEntities } = this._collectCandidateWindowEntities(rId, wId);
        const curWinEnt = winObj.window_entity || "";
        const curShadeEnt = winObj.shade_entity || "";
        if (curWinEnt && !windowSensors.some((c) => c.id === curWinEnt)) {
          windowSensors.unshift({ id: curWinEnt, label: curWinEnt, priority: -1 });
        }
        if (curShadeEnt && !shadeEntities.some((c) => c.id === curShadeEnt)) {
          shadeEntities.unshift({ id: curShadeEnt, label: curShadeEnt, priority: -1 });
        }
        const defaultSash = winObj.default_state === "open" ? "open" : "closed";

        const switchToDoorHtml = !isUpper
          ? `<div class="insp-field">
               <span>Wall Opening Type</span>
               <div class="seg-group">
                 <button type="button" class="seg-btn" data-convert-to="door" data-haptic="light" data-active="false">Doorway</button>
                 <button type="button" class="seg-btn" data-haptic="light" data-active="true">Window</button>
               </div>
             </div>`
          : `<div style="font-size:11.5px;color:var(--fs-accent);padding:6px 8px;border-radius:7px;background:rgba(56,189,248,0.12);">
               2nd-Floor Upper Wall of <strong>${escapeHtml(parentName)}</strong> — showing sensors &amp; shades from ${escapeHtml(parentName)}.
             </div>`;

        const promoteBtnHtml = !isUpper
          ? `<button type="button" class="seg-btn" data-action="promote-upper-win" data-haptic="light" style="padding:7px 8px;border-color:color-mix(in srgb,var(--fs-accent) 45%,transparent);">
               <ha-icon icon="mdi:arrow-up" aria-hidden="true"></ha-icon>
               <span>Move to 2nd-Floor Upper Wall</span>
             </button>`
          : "";

        panel.innerHTML = `
          <div class="insp-header">
            <span class="insp-title">${isUpper ? "2nd-Floor Window" : "Exterior Window"}</span>
            <div style="display:flex;align-items:center;gap:4px;">
              <button
                type="button"
                class="move-trigger-btn"
                data-action="move-opening"
                data-haptic="light"
                aria-label="Slide or move window along exterior walls"
                title="Slide or move window along exterior walls"
              >
                <ha-icon icon="mdi:cursor-move" aria-hidden="true"></ha-icon>
              </button>
              <button
                type="button"
                class="icon-btn"
                data-action="close-insp"
                data-haptic="light"
                aria-label="Close Inspector"
                title="Close Inspector"
              >
                <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
              </button>
            </div>
          </div>
          <div class="insp-body">
            ${switchToDoorHtml}

            <div class="insp-field">
              <label for="insp-win-sensor">Window Open / Closed Sensor (Optional)</label>
              <select id="insp-win-sensor" data-win-field="window_entity">
                <option value="">None (Use Default State)</option>
                ${windowSensors
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${
                        c.id === curWinEnt ? "selected" : ""
                      }>${escapeHtml(c.label)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="insp-field">
              <span>Default Window State (When No Sensor)</span>
              <div class="seg-group">
                <button type="button" class="seg-btn" data-win-default="closed" data-haptic="light" data-active="${String(
                  defaultSash === "closed"
                )}">Closed</button>
                <button type="button" class="seg-btn" data-win-default="open" data-haptic="light" data-active="${String(
                  defaultSash === "open"
                )}">Open</button>
              </div>
            </div>

            <div class="insp-field">
              <label for="insp-win-shade">Shades / Blinds Entity (Optional)</label>
              <select id="insp-win-shade" data-win-field="shade_entity">
                <option value="">None</option>
                ${shadeEntities
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${
                        c.id === curShadeEnt ? "selected" : ""
                      }>${escapeHtml(c.label)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="insp-grid">
              <div class="insp-field">
                <label for="insp-win-width">Width (${cleanNumber(winObj.width ?? 1.2, 1)}u)</label>
                <input id="insp-win-width" type="range" min="0.6" max="2.8" step="0.2" value="${cleanNumber(
                  winObj.width ?? 1.2,
                  2
                )}" data-win-field="width"/>
              </div>
              <div class="insp-field">
                <label for="insp-win-offset">Wall Offset (${Math.round(Number(winObj.offset ?? 0.5) * 100)}%)</label>
                <input id="insp-win-offset" type="range" min="0.08" max="0.92" step="0.04" value="${cleanNumber(
                  winObj.offset ?? 0.5,
                  2
                )}" data-win-field="offset"/>
              </div>
            </div>

            ${promoteBtnHtml}

            <button
              type="button"
              class="danger-btn"
              data-action="remove-window"
              data-haptic="heavy"
              aria-label="Remove Window"
              title="Remove Window"
            >
              <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
              <span>Remove Window</span>
            </button>
          </div>
        `;
        restoreInspectorScroll(`opening:${curKey}`);

        const mutateWin = (fn) => {
          const before = deepClone(this._workingConfig);
          fn(winObj);
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        };

        panel.querySelector('[data-action="move-opening"]')?.addEventListener("click", (ev) => {
          this.beginMovePart("window", curKey, ev);
        });
        panel.querySelector('[data-action="close-insp"]')?.addEventListener("click", () => {
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
        panel.querySelector('[data-convert-to="door"]')?.addEventListener("click", () => {
          const before = deepClone(this._workingConfig);
          rCfg.windows = (rCfg.windows || []).filter((w) => String(w.id) !== wId);
          if (!Array.isArray(rCfg.doorways)) rCfg.doorways = [];
          const doorId = `d_${Math.random().toString(36).slice(2, 7)}`;
          const newDoor = {
            id: doorId,
            side: winObj.side,
            offset: winObj.offset,
            width: 0.9,
            opens_into: "interior",
            swing: "left",
            default_state: "open",
          };
          if (winObj.edge_index !== undefined) newDoor.edge_index = winObj.edge_index;
          rCfg.doorways.push(newDoor);
          this._pushUndoSnapshot(before);
          this._selectedDoorwayKey = `ext:${rId}:${doorId}`;
          this._renderScene();
          this._renderBuildInspector();
        });
        for (const b of panel.querySelectorAll("[data-win-default]")) {
          b.addEventListener("click", () =>
            mutateWin((w) => {
              w.default_state = b.dataset.winDefault;
            })
          );
        }
        panel.querySelector('[data-win-field="window_entity"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateWin((w) => {
            w.window_entity = ev.target.value || null;
          });
        });
        panel.querySelector('[data-win-field="shade_entity"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateWin((w) => {
            w.shade_entity = ev.target.value || null;
          });
        });
        panel.querySelector('[data-win-field="width"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateWin((w) => {
            w.width = cleanNumber(Number(ev.target.value), 2);
          });
        });
        panel.querySelector('[data-win-field="offset"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateWin((w) => {
            w.offset = cleanNumber(Number(ev.target.value), 2);
          });
        });
        panel.querySelector('[data-action="promote-upper-win"]')?.addEventListener("click", () => {
          const before = deepClone(this._workingConfig);
          const promoted = promoteWindowToUpperWall(this._workingConfig, rId, wId, model.floors);
          if (promoted) {
            this._pushUndoSnapshot(before);
            this._activeFloorId = promoted.targetFloorId;
            this._selectedDoorwayKey = promoted.upperWindowKey;
            this._renderScene();
            this._renderBuildInspector();
            this.fitToScreen();
          }
        });
        panel.querySelector('[data-action="remove-window"]')?.addEventListener("click", () => {
          const before = deepClone(this._workingConfig);
          this._removeOpeningByKey(this._workingConfig, curKey);
          this._pushUndoSnapshot(before);
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
        return;
      }
    }

    // A2. Doorway Inspector (`shared:...` or `ext:...`)
    if (this._selectedDoorwayKey) {
      const curKey = this._selectedDoorwayKey;
      const lookedUp = this._lookupOpeningConfigByKey(curKey);
      const isShared = lookedUp?.kind === "shared-door";
      const doorObj = lookedUp?.obj || null;
      let roomAId = null;
      let roomBId = null;
      let extDoorId = null;

      if (isShared) {
        const parts = lookedUp.pairKey.split("|");
        roomAId = parts[0];
        roomBId = parts[1];
      } else if (lookedUp) {
        roomAId = lookedUp.roomId;
        extDoorId = lookedUp.itemId;
      }

      if (doorObj) {
        setInspectorHidden(false);
        const roomAName = model.areaNameMap.get(roomAId) || roomAId || "Room A";
        const roomBName = roomBId ? model.areaNameMap.get(roomBId) || roomBId : null;
        const { doorContacts, lockEntities } = this._collectCandidateDoorEntities([
          roomAId,
          roomBId,
        ]);

        const curDoorEnt = doorObj.door_entity || "";
        const curLockEnt = doorObj.lock_entity || "";
        if (curDoorEnt && !doorContacts.some((c) => c.id === curDoorEnt)) {
          doorContacts.unshift({ id: curDoorEnt, label: curDoorEnt, priority: -1 });
        }
        if (curLockEnt && !lockEntities.some((c) => c.id === curLockEnt)) {
          lockEntities.unshift({ id: curLockEnt, label: curLockEnt, priority: -1 });
        }

        const swing = doorObj.swing || "left";
        const defaultState = doorObj.default_state === "closed" ? "closed" : "open";
        const openingTypeSwitcherHtml = !isShared
          ? `<div class="insp-field">
               <span>Wall Opening Type</span>
               <div class="seg-group">
                 <button type="button" class="seg-btn" data-haptic="light" data-active="true">Doorway</button>
                 <button type="button" class="seg-btn" data-convert-to="window" data-haptic="light" data-active="false">Window</button>
               </div>
             </div>`
          : "";

        const opensIntoHtml =
          swing === "sliding"
            ? ""
            : isShared
              ? `<div class="insp-field">
                   <span>Opens Into Room</span>
                   <div class="seg-group">
                     <button type="button" class="seg-btn" data-door-opens="${escapeHtml(
                       roomAId
                     )}" data-haptic="light" data-active="${String(doorObj.opens_into === roomAId)}">${escapeHtml(
                  roomAName
                )}</button>
                     <button type="button" class="seg-btn" data-door-opens="${escapeHtml(
                       roomBId
                     )}" data-haptic="light" data-active="${String(doorObj.opens_into !== roomAId)}">${escapeHtml(
                  roomBName
                )}</button>
                   </div>
                 </div>`
              : `<div class="insp-field">
                   <span>Opens Into</span>
                   <div class="seg-group">
                     <button type="button" class="seg-btn" data-door-opens="interior" data-haptic="light" data-active="${String(
                       doorObj.opens_into !== "exterior"
                     )}">${escapeHtml(roomAName)} (Interior)</button>
                     <button type="button" class="seg-btn" data-door-opens="exterior" data-haptic="light" data-active="${String(
                       doorObj.opens_into === "exterior"
                     )}">Exterior (Outside)</button>
                   </div>
                 </div>`;

        panel.innerHTML = `
          <div class="insp-header">
            <span class="insp-title">${isShared ? "Shared Doorway" : "Exterior Doorway"}</span>
            <div style="display:flex;align-items:center;gap:4px;">
              <button
                type="button"
                class="move-trigger-btn"
                data-action="move-opening"
                data-haptic="light"
                aria-label="Slide or move doorway along walls"
                title="Slide or move doorway along walls"
              >
                <ha-icon icon="mdi:cursor-move" aria-hidden="true"></ha-icon>
              </button>
              <button
                type="button"
                class="icon-btn"
                data-action="close-insp"
                data-haptic="light"
                aria-label="Close Inspector"
                title="Close Inspector"
              >
                <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
              </button>
            </div>
          </div>
          <div class="insp-body">
            ${openingTypeSwitcherHtml}

            <div class="insp-field">
              <span>Door Style &amp; Hinge</span>
              <div class="seg-group">
                <button type="button" class="seg-btn" data-door-swing="left" data-haptic="light" data-active="${String(
                  swing === "left"
                )}">Left Hinge</button>
                <button type="button" class="seg-btn" data-door-swing="right" data-haptic="light" data-active="${String(
                  swing === "right"
                )}">Right Hinge</button>
                <button type="button" class="seg-btn" data-door-swing="sliding" data-haptic="light" data-active="${String(
                  swing === "sliding"
                )}">Sliding</button>
              </div>
            </div>

            ${opensIntoHtml}

            <div class="insp-field">
              <label for="insp-door-sensor">Open / Closed Sensor (Optional)</label>
              <select id="insp-door-sensor" data-door-field="door_entity">
                <option value="">None (Use Default State)</option>
                ${doorContacts
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${
                        c.id === curDoorEnt ? "selected" : ""
                      }>${escapeHtml(c.label)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="insp-field">
              <span>Default Leaf State (When No Sensor)</span>
              <div class="seg-group">
                <button type="button" class="seg-btn" data-door-default="open" data-haptic="light" data-active="${String(
                  defaultState === "open"
                )}">Open</button>
                <button type="button" class="seg-btn" data-door-default="closed" data-haptic="light" data-active="${String(
                  defaultState === "closed"
                )}">Closed</button>
              </div>
            </div>

            <div class="insp-field">
              <label for="insp-door-lock">Door Lock Entity (Optional)</label>
              <select id="insp-door-lock" data-door-field="lock_entity">
                <option value="">None</option>
                ${lockEntities
                  .map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${
                        c.id === curLockEnt ? "selected" : ""
                      }>${escapeHtml(c.label)}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="insp-grid">
              <div class="insp-field">
                <label for="insp-door-width">Width (${cleanNumber(doorObj.width ?? 0.9, 2)}u)</label>
                <input id="insp-door-width" type="range" min="0.55" max="1.6" step="0.05" value="${cleanNumber(
                  doorObj.width ?? 0.9,
                  2
                )}" data-door-field="width"/>
              </div>
              <div class="insp-field">
                <label for="insp-door-offset">Wall Offset (${Math.round(Number(doorObj.offset ?? 0.5) * 100)}%)</label>
                <input id="insp-door-offset" type="range" min="0.08" max="0.92" step="0.04" value="${cleanNumber(
                  doorObj.offset ?? 0.5,
                  2
                )}" data-door-field="offset"/>
              </div>
            </div>

            <button
              type="button"
              class="danger-btn"
              data-action="remove-doorway"
              data-haptic="heavy"
              aria-label="Remove Doorway"
              title="Remove Doorway"
            >
              <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
              <span>Remove Doorway</span>
            </button>
          </div>
        `;
        restoreInspectorScroll(`opening:${curKey}`);

        const mutateDoor = (fn) => {
          const before = deepClone(this._workingConfig);
          fn(doorObj);
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        };

        panel.querySelector('[data-action="move-opening"]')?.addEventListener("click", (ev) => {
          this.beginMovePart("door", curKey, ev);
        });
        panel.querySelector('[data-action="close-insp"]')?.addEventListener("click", () => {
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
        panel.querySelector('[data-convert-to="window"]')?.addEventListener("click", () => {
          const rCfg = this._workingConfig.rooms?.[roomAId];
          if (!rCfg) return;
          const before = deepClone(this._workingConfig);
          rCfg.doorways = (rCfg.doorways || []).filter((d) => String(d.id) !== extDoorId);
          if (!Array.isArray(rCfg.windows)) rCfg.windows = [];
          const winId = `w_${Math.random().toString(36).slice(2, 7)}`;
          const newWin = {
            id: winId,
            side: doorObj.side,
            offset: doorObj.offset,
            width: 1.2,
            default_state: "closed",
          };
          if (doorObj.edge_index !== undefined) newWin.edge_index = doorObj.edge_index;
          rCfg.windows.push(newWin);
          this._pushUndoSnapshot(before);
          this._selectedDoorwayKey = `win:${roomAId}:${winId}`;
          this._renderScene();
          this._renderBuildInspector();
        });
        for (const b of panel.querySelectorAll("[data-door-swing]")) {
          b.addEventListener("click", () => mutateDoor((d) => { d.swing = b.dataset.doorSwing; }));
        }
        for (const b of panel.querySelectorAll("[data-door-opens]")) {
          b.addEventListener("click", () => mutateDoor((d) => { d.opens_into = b.dataset.doorOpens; }));
        }
        for (const b of panel.querySelectorAll("[data-door-default]")) {
          b.addEventListener("click", () =>
            mutateDoor((d) => { d.default_state = b.dataset.doorDefault; })
          );
        }
        panel.querySelector('[data-door-field="door_entity"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateDoor((d) => { d.door_entity = ev.target.value || null; });
        });
        panel.querySelector('[data-door-field="lock_entity"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateDoor((d) => { d.lock_entity = ev.target.value || null; });
        });
        panel.querySelector('[data-door-field="width"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateDoor((d) => { d.width = cleanNumber(Number(ev.target.value), 2); });
        });
        panel.querySelector('[data-door-field="offset"]')?.addEventListener("change", (ev) => {
          this._haptic("selection");
          mutateDoor((d) => { d.offset = cleanNumber(Number(ev.target.value), 2); });
        });
        panel.querySelector('[data-action="remove-doorway"]')?.addEventListener("click", () => {
          const before = deepClone(this._workingConfig);
          this._removeOpeningByKey(this._workingConfig, curKey);
          this._pushUndoSnapshot(before);
          this._selectedDoorwayKey = null;
          this._renderScene();
          this._renderBuildInspector();
        });
        return;
      }
    }

    // B. Room / Stairs Inspector & Collapsible Entity Drawer
    const roomId = this._selectedRoomId;
    const roomCfg = roomId ? this._workingConfig.rooms?.[roomId] : null;
    const roomModel = roomId ? this._findRoomModel(roomId) : null;

    if (!roomCfg || !roomModel) {
      setInspectorHidden(true);
      panel.dataset.inspContext = "";
      panel.innerHTML = "";
      return;
    }

    setInspectorHidden(false);
    const isStairs = roomModel.room_type === "stairs";
    const isVirtualRoom =
      String(roomId).startsWith("stairs_") ||
      String(roomId).startsWith("room_") ||
      Boolean(roomCfg.virtual);
    const isVirtualStairs = isStairs && isVirtualRoom;
    const otherFloors = model.floors.filter((f) => f.floor_id !== roomModel.floor_id);
    const totalRoomsCount = Object.keys(this._workingConfig.rooms || {}).length;

    // Collect HA Areas for Linked HA Area dropdown on rooms
    const areasReg = this._hass?.areas || this._registryFallback?.areas || {};
    const availableUnplacedAreas = (model.unplacedAreas || []).slice();
    const isLinkedHaArea = !isVirtualRoom && Boolean(areasReg[roomId]);
    const linkedAreaSelectHtml =
      !isStairs &&
      !model.targetRoomLocked &&
      (availableUnplacedAreas.length > 0 || isLinkedHaArea || isVirtualRoom)
        ? `<div class="insp-field">
             <label for="insp-relink-area">Linked Home Assistant Area</label>
             <select id="insp-relink-area" data-action="relink-area">
               <option value="__custom__" ${!isLinkedHaArea ? "selected" : ""}>Custom / Unlinked Room</option>
               ${
                 isLinkedHaArea
                   ? `<option value="${escapeHtml(roomId)}" selected>${escapeHtml(
                       areasReg[roomId]?.name || roomModel.name
                     )} (Linked)</option>`
                   : ""
               }
               ${availableUnplacedAreas
                 .map(
                   (ua) =>
                     `<option value="${escapeHtml(ua.area_id)}">${escapeHtml(
                       ua.name
                     )} (Unplaced HA Area)</option>`
                 )
                 .join("")}
             </select>
           </div>`
        : "";

    const customRoomLabelHtml =
      !isStairs && !isLinkedHaArea
        ? `<div class="insp-field">
             <label for="insp-custom-label">Room Label</label>
             <input id="insp-custom-label" type="text" value="${escapeHtml(
               roomCfg.custom_label || roomModel.name || "Room"
             )}" data-room-field="custom_label"/>
           </div>`
        : "";

    const floorSelectHtml =
      model.floors.length > 1 && !model.targetRoomLocked
        ? `<div class="insp-field">
             <label for="insp-room-floor">Floor</label>
             <select id="insp-room-floor" data-room-field="floor_id">
               ${model.floors
                 .map(
                   (fl) =>
                     `<option value="${escapeHtml(fl.floor_id)}" ${
                       fl.floor_id === roomModel.floor_id ? "selected" : ""
                     }>${escapeHtml(fl.name)}</option>`
                 )
                 .join("")}
             </select>
           </div>`
        : "";

    const stairsSpecificHtml = isStairs
      ? `
        <div class="insp-field">
          <label for="insp-stair-label">Staircase Label</label>
          <input id="insp-stair-label" type="text" value="${escapeHtml(
            roomCfg.custom_label || roomModel.name || "Stairs"
          )}" data-room-field="custom_label"/>
        </div>
        <div class="insp-field">
          <span>Climb / Travel Direction (No Spiral Stairs)</span>
          <div class="seg-group">
            ${[
              ["n", "mdi:arrow-up", "N", "Climb North"],
              ["e", "mdi:arrow-right", "E", "Climb East"],
              ["s", "mdi:arrow-down", "S", "Climb South"],
              ["w", "mdi:arrow-left", "W", "Climb West"],
            ]
              .map(
                ([val, ic, lbl, ttl]) =>
                  `<button
                     type="button"
                     class="seg-btn"
                     data-stair-dir="${val}"
                     data-haptic="light"
                     data-active="${String((roomCfg.stair_direction || "n") === val)}"
                     aria-label="${ttl}"
                     title="${ttl}"
                   ><ha-icon icon="${ic}" aria-hidden="true"></ha-icon><span>${lbl}</span></button>`
              )
              .join("")}
          </div>
        </div>
        <div class="insp-field">
          <span>Callout &amp; Enclosure</span>
          <div class="seg-group">
            <button type="button" class="seg-btn" data-stair-slope="up" data-haptic="light" data-active="${String(
              (roomCfg.stair_slope || "up") !== "down"
            )}">UP</button>
            <button type="button" class="seg-btn" data-stair-slope="down" data-haptic="light" data-active="${String(
              roomCfg.stair_slope === "down"
            )}">DN</button>
            <button type="button" class="seg-btn" data-stair-rail="toggle" data-haptic="light" data-active="${String(
              Boolean(roomCfg.stair_open_railing)
            )}">Open Rail</button>
          </div>
        </div>
        ${
          otherFloors.length > 0
            ? `<div class="insp-field">
                 <label for="insp-connects-floor">Connects To Floor</label>
                 <select id="insp-connects-floor" data-room-field="connects_to_floor">
                   <option value="">None</option>
                   ${otherFloors
                     .map(
                       (fl) =>
                         `<option value="${escapeHtml(fl.floor_id)}" ${
                           fl.floor_id === (roomCfg.connects_to_floor || "") ? "selected" : ""
                         }>${escapeHtml(fl.name)}</option>`
                     )
                     .join("")}
                 </select>
               </div>
               ${
                 roomCfg.connects_to_floor
                   ? `<button type="button" class="seg-btn" data-action="mirror-stairs" data-haptic="light" style="padding:6px 8px;">
                        <ha-icon icon="mdi:stairs" aria-hidden="true"></ha-icon>
                        <span>Mirror Landing on ${escapeHtml(
                          model.floors.find((f) => f.floor_id === roomCfg.connects_to_floor)
                            ?.name || roomCfg.connects_to_floor
                        )}</span>
                      </button>`
                   : ""
               }`
            : ""
        }
      `
      : `
        <div style="display:flex;gap:6px;">
          <button type="button" class="seg-btn" data-action="quick-add-window" data-haptic="light" style="padding:6px 8px;">
            <ha-icon icon="mdi:window-closed-variant" aria-hidden="true"></ha-icon>
            <span>Add Window</span>
          </button>
          ${
            roomCfg.spans_two_floors && roomModel.resolved_upper_floor_id
              ? `<button type="button" class="seg-btn" data-action="jump-upper-floor" data-haptic="light" style="padding:6px 8px;">
                   <span>Edit 2nd-Floor Upper Wall</span>
                   <ha-icon icon="mdi:arrow-right" aria-hidden="true"></ha-icon>
                 </button>`
              : ""
          }
        </div>
        <label style="display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--fs-label-text);cursor:pointer;">
          <span>Double-Height Ceiling (2x Floors)</span>
          <input
            type="checkbox"
            data-room-field="spans_two_floors"
            data-haptic="light"
            aria-label="Double-Height Ceiling (2x Floors)"
            ${roomCfg.spans_two_floors ? "checked" : ""}
          />
        </label>
      `;

    const deleteRoomLabel = isVirtualRoom
      ? isStairs
        ? "Remove Stairs Block"
        : "Delete Custom Room"
      : "Unplace Area (Return to Parts Box)";
    const deleteRoomBtnHtml = model.targetRoomLocked
      ? ""
      : isVirtualRoom || totalRoomsCount > 1
        ? `<button
             type="button"
             class="danger-btn"
             data-action="delete-virtual-room"
             data-haptic="heavy"
             aria-label="${deleteRoomLabel}"
             title="${deleteRoomLabel}"
           >
             <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
             <span>${deleteRoomLabel}</span>
           </button>`
        : "";

    // Room Switcher dropdown in Inspector Header (solves compact closet selection!)
    const multiFloor = (model.floors?.length || 0) > 1;
    const roomFloorLookup = new Map();
    let roomSwitcherOptionsHtml = "";
    if (!model.targetRoomLocked) {
      for (const fl of model.floors || []) {
        const flRooms = (model.roomsByFloor?.get(fl.floor_id) || []).filter(
          (r) => !r.isUpperVolume
        );
        if (flRooms.length === 0) continue;
        const opts = flRooms
          .map((r) => {
            roomFloorLookup.set(r.id, fl.floor_id);
            return `<option value="${escapeHtml(r.id)}" ${
              r.id === roomId ? "selected" : ""
            }>${escapeHtml(r.name)}${r.room_type === "stairs" ? " (Stairs)" : ""}</option>`;
          })
          .join("");
        roomSwitcherOptionsHtml += multiFloor
          ? `<optgroup label="${escapeHtml(fl.name)}">${opts}</optgroup>`
          : opts;
      }
    }

    const headerTitleOrSwitcherHtml =
      !model.targetRoomLocked && roomFloorLookup.size > 0
        ? `<select class="insp-room-switcher" data-action="switch-inspector-room" aria-label="Switch Room" title="Switch selected room">
             ${roomSwitcherOptionsHtml}
           </select>`
        : `<span class="insp-title">${escapeHtml(roomModel.name)}</span>`;

    // Hidden / Open-Passage walls attached to this room (for 1-click inspection or restore)
    const sideLabels = { n: "North", s: "South", e: "East", w: "West" };
    const roomHiddenWalls = (this._latestWallHitboxes || []).filter(
      (w) => w.isHidden && (w.roomId === roomId || w.partnerRoomId === roomId)
    );
    const hiddenWallsSectionHtml =
      roomHiddenWalls.length > 0
        ? `<div class="insp-field">
             <span>Hidden / Open-Passage Walls (${roomHiddenWalls.length})</span>
             <div style="display:flex;flex-direction:column;gap:4px;">
               ${roomHiddenWalls
                 .map((hw) => {
                   const otherId = hw.roomId === roomId ? hw.partnerRoomId : hw.roomId;
                   const otherName = otherId ? model.areaNameMap.get(otherId) || otherId : null;
                   const desc =
                     hw.kind === "shared" && otherName
                       ? `Shared w/ ${otherName}`
                       : `${sideLabels[hw.side] || "Exterior"} Wall`;
                   return `<div class="entity-row">
                     <span class="entity-row-name">${escapeHtml(desc)}</span>
                     <button type="button" class="seg-btn" data-haptic="light" style="flex:0 0 auto;padding:3px 7px;" data-restore-hidden-wall="${escapeHtml(
                       hw.wallId
                     )}">Restore Solid</button>
                   </div>`;
                 })
                 .join("")}
             </div>
           </div>`
        : "";

    const fullRoomEntities = roomModel.allEntities || [];
    const currentRoomEntityIds = new Set(fullRoomEntities.map((e) => e.entity_id));
    const fullVisBySurface = new Map(ENTITY_SURFACES.map((s) => [s, []]));
    for (const ent of fullRoomEntities) {
      if (ent.visible) {
        const sk = normalizeEntitySurface(ent.elevation, ent.domain);
        fullVisBySurface.get(sk)?.push(ent);
      }
    }

    const globalTapAction = VALID_ENTITY_ACTIONS.includes(this._workingConfig.entity_tap_action)
      ? this._workingConfig.entity_tap_action
      : DEFAULT_CONFIG.entity_tap_action;
    const actionMetaFor = (mode) => {
      if (mode === "toggle") return { label: "Toggle", icon: "mdi:power" };
      if (mode === "none") return { label: "Do Nothing", icon: "mdi:cancel" };
      return { label: "More Info", icon: "mdi:information-outline" };
    };

    const topDisplayTogglesHtml = `
      <div class="insp-toggles-box" data-role="room-display-toggles">
        <label class="insp-toggle-row">
          <span>Show Room Label</span>
          <input
            type="checkbox"
            data-room-field="show_label"
            data-haptic="light"
            aria-label="Show Room Label"
            ${roomCfg.show_label !== false ? "checked" : ""}
          />
        </label>
        ${
          !isStairs && roomModel.hasTempSensor
            ? `<label class="insp-toggle-row" data-role="room-temp-pill-toggle">
                 <span>Show Temp Pill<span class="insp-toggle-hint" data-role="room-temp-pill-hint">${
                   roomModel.tempSummary ? `(${escapeHtml(roomModel.tempSummary)})` : ""
                 }</span></span>
                 <input
                   type="checkbox"
                   data-room-field="show_temp_pill"
                   data-haptic="light"
                   aria-label="Show Temp Pill"
                   ${roomCfg.show_temp_pill !== false ? "checked" : ""}
                 />
               </label>`
            : ""
        }
        ${
          !isStairs && roomModel.hasHumiditySensor
            ? `<label class="insp-toggle-row" data-role="room-humidity-pill-toggle">
                 <span>Show Humidity Pill<span class="insp-toggle-hint" data-role="room-humidity-pill-hint">${
                   roomModel.humiditySummary ? `(${escapeHtml(roomModel.humiditySummary)})` : ""
                 }</span></span>
                 <input
                   type="checkbox"
                   data-room-field="show_humidity_pill"
                   data-haptic="light"
                   aria-label="Show Humidity Pill"
                   ${roomCfg.show_humidity_pill !== false ? "checked" : ""}
                 />
               </label>`
            : ""
        }
      </div>`;

    const renderSurfaceSectionsHtml = (visEnts) => {
      if (visEnts.length === 0) {
        return `<div class="entity-group-title">Visible Pins (0)</div>
                <div style="font-size:11.5px;color:var(--fs-muted-text);">None visible</div>`;
      }

      const blocks = [];
      for (const surfKey of ENTITY_SURFACES) {
        const surfMeta = ENTITY_SURFACE_META[surfKey];
        const filteredItems = visEnts.filter(
          (e) => normalizeEntitySurface(e.elevation, e.domain) === surfKey
        );
        if (filteredItems.length === 0) continue;

        const fullList = fullVisBySurface.get(surfKey) || [];
        const layoutModes = getLayoutModesForSurface(surfKey);
        const curSurfaceLayout = resolveRoomSurfaceLayout(roomCfg, surfKey);
        const surfaceLayoutSelect = `<select
          class="ceiling-layout-select"
          data-surface-layout="${surfKey}"
          ${surfKey === "ceiling" ? 'data-room-field="ceiling_layout"' : ""}
          aria-label="${escapeHtml(surfMeta.label)} Layout"
          title="${escapeHtml(surfMeta.label)} Entity Alignment &amp; Layout"
        >
          ${layoutModes
            .map(
              (m) =>
                `<option value="${m.value}" ${
                  m.value === curSurfaceLayout ? "selected" : ""
                }>${escapeHtml(m.label)}</option>`
            )
            .join("")}
        </select>`;

        blocks.push(`
          <div class="section-header-row" data-surface-section="${surfKey}">
            <span class="entity-group-title">${escapeHtml(surfMeta.label)} (${
              filteredItems.length
            })</span>
            ${surfaceLayoutSelect}
          </div>
          ${filteredItems
            .map((e) => {
              const fullIdx = fullList.findIndex((item) => item.entity_id === e.entity_id);
              const disableUp = fullIdx <= 0;
              const disableDown = fullIdx < 0 || fullIdx >= fullList.length - 1;
              const rawTapOv = this._workingConfig.entity_overrides?.[e.entity_id]?.tap_action;
              const isTapOverridden = VALID_ENTITY_ACTIONS.includes(rawTapOv);
              const effectiveTapMode = isTapOverridden ? rawTapOv : globalTapAction;
              const curMeta = actionMetaFor(effectiveTapMode);
              const nextMode = nextEntityActionOverride(
                isTapOverridden ? rawTapOv : null,
                globalTapAction
              );
              const nextDesc = nextMode
                ? actionMetaFor(nextMode).label
                : `Global Default (${actionMetaFor(globalTapAction).label})`;
              const actionBtnTitle = isTapOverridden
                ? `Tap Override: ${curMeta.label} (click for ${nextDesc})`
                : `Tap Action: Default (${curMeta.label}) — click to override (${nextDesc})`;
              return `
                <div class="entity-row" data-entity-row="${escapeHtml(e.entity_id)}">
                  <span class="entity-row-name" title="${escapeHtml(e.entity_id)}">${escapeHtml(
                    e.name
                  )}</span>
                  ${
                    e.kindBadge
                      ? `<span class="entity-kind-badge">${escapeHtml(e.kindBadge)}</span>`
                      : ""
                  }
                  <div class="order-btn-group">
                    <button
                      type="button"
                      class="order-btn"
                      data-move-entity-order="${escapeHtml(e.entity_id)}"
                      data-move-surface="${surfKey}"
                      data-move-dir="-1"
                      data-haptic="light"
                      aria-label="Move ${escapeHtml(e.name)} earlier on ${escapeHtml(surfMeta.label)}"
                      title="Move earlier on ${escapeHtml(surfMeta.label)}"
                      ${disableUp ? "disabled" : ""}
                    >
                      <ha-icon icon="mdi:arrow-up" aria-hidden="true"></ha-icon>
                    </button>
                    <button
                      type="button"
                      class="order-btn"
                      data-move-entity-order="${escapeHtml(e.entity_id)}"
                      data-move-surface="${surfKey}"
                      data-move-dir="1"
                      data-haptic="light"
                      aria-label="Move ${escapeHtml(e.name)} later on ${escapeHtml(surfMeta.label)}"
                      title="Move later on ${escapeHtml(surfMeta.label)}"
                      ${disableDown ? "disabled" : ""}
                    >
                      <ha-icon icon="mdi:arrow-down" aria-hidden="true"></ha-icon>
                    </button>
                  </div>
                  <select
                    class="elev-select"
                    data-elev-entity="${escapeHtml(e.entity_id)}"
                    aria-label="Surface for ${escapeHtml(e.name)}"
                    title="Attach to Wall, Ceiling, or Floor"
                  >
                    ${ENTITY_SURFACES.map(
                      (sk) =>
                        `<option value="${sk}" ${
                          normalizeEntitySurface(e.elevation, e.domain) === sk ? "selected" : ""
                        }>${escapeHtml(ENTITY_SURFACE_META[sk].shortLabel)}</option>`
                    ).join("")}
                  </select>
                  <button
                    type="button"
                    class="icon-btn action-cycle-btn"
                    data-cycle-entity-action="${escapeHtml(e.entity_id)}"
                    data-haptic="light"
                    data-overridden="${String(isTapOverridden)}"
                    data-action-mode="${effectiveTapMode}"
                    title="${escapeHtml(actionBtnTitle)}"
                    aria-label="${escapeHtml(actionBtnTitle)}"
                  >
                    <ha-icon icon="${curMeta.icon}" aria-hidden="true"></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="icon-btn"
                    data-toggle-entity="${escapeHtml(e.entity_id)}"
                    data-next-vis="false"
                    data-haptic="light"
                    aria-label="Hide ${escapeHtml(e.name)} Pin"
                    title="Hide Pin"
                  >
                    <ha-icon icon="mdi:eye-outline" aria-hidden="true"></ha-icon>
                  </button>
                </div>`;
            })
            .join("")}
        `);
      }
      return blocks.join("");
    };

    const renderAddLookupResultsHtml = (rawLookupQuery) => {
      const trimmed = String(rawLookupQuery || "").trim();
      if (!trimmed) return "";
      const lookupMatches = searchAddableEntitiesForRoom(
        this._hass,
        this._registryFallback,
        roomId,
        currentRoomEntityIds,
        rawLookupQuery,
        10
      );
      return `<div class="lookup-results" data-role="add-entity-results">
        ${
          lookupMatches.length === 0
            ? `<div class="lookup-empty">No matching entities found</div>`
            : lookupMatches
                .map(
                  (m) => `
                  <div class="lookup-item" data-lookup-entity="${escapeHtml(m.entity_id)}">
                    <div class="lookup-item-meta">
                      <div class="lookup-item-title-row">
                        <span class="lookup-item-name" title="${escapeHtml(m.name)}">${escapeHtml(
                          m.name
                        )}</span>
                        ${
                          m.inCurrentArea
                            ? `<span class="entity-kind-badge lookup-area-badge">In Area</span>`
                            : ""
                        }
                        ${
                          m.kindBadge
                            ? `<span class="entity-kind-badge">${escapeHtml(m.kindBadge)}</span>`
                            : ""
                        }
                      </div>
                      <span class="lookup-item-id">${escapeHtml(m.entity_id)}</span>
                    </div>
                    <button
                      type="button"
                      class="lookup-add-btn"
                      data-add-manual-entity="${escapeHtml(m.entity_id)}"
                      data-haptic="light"
                      aria-label="Add ${escapeHtml(m.name)} to ${escapeHtml(roomModel.name)}"
                      title="Add ${escapeHtml(m.name)} to ${escapeHtml(roomModel.name)}"
                    >
                      <ha-icon icon="mdi:plus" aria-hidden="true"></ha-icon>
                    </button>
                  </div>`
                )
                .join("")
        }
      </div>`;
    };

    const renderFilteredEntityListsHtml = (rawFilterQuery) => {
      const fq = String(rawFilterQuery || "").trim().toLowerCase();
      const allEnts = fullRoomEntities.filter(
        (e) =>
          !fq ||
          e.name.toLowerCase().includes(fq) ||
          e.entity_id.toLowerCase().includes(fq) ||
          (e.kindBadge && e.kindBadge.toLowerCase().includes(fq))
      );
      const visEnts = allEnts.filter((e) => e.visible);
      const hidEnts = allEnts.filter((e) => !e.visible);
      return `
        ${renderSurfaceSectionsHtml(visEnts)}
        <div class="entity-group-title" style="margin-top:6px;">Hidden (${hidEnts.length})</div>
        ${
          hidEnts.length === 0
            ? `<div style="font-size:11.5px;color:var(--fs-muted-text);">None hidden</div>`
            : hidEnts
                .map(
                  (e) => `
                  <div class="entity-row" data-entity-row="${escapeHtml(
                    e.entity_id
                  )}" data-entity-kind="${escapeHtml(
                    e.kindBadge || ""
                  )}" data-entity-manual="${String(Boolean(e.isManual))}">
                    <span class="entity-row-name" title="${escapeHtml(e.entity_id)}">${escapeHtml(
                      e.name
                    )}</span>
                    ${
                      e.kindBadge
                        ? `<span class="entity-kind-badge">${escapeHtml(e.kindBadge)}</span>`
                        : ""
                    }
                    <button
                      type="button"
                      class="icon-btn"
                      data-toggle-entity="${escapeHtml(e.entity_id)}"
                      data-next-vis="true"
                      data-haptic="light"
                      aria-label="Show ${escapeHtml(e.name)} Pin"
                      title="Show Pin"
                    >
                      <ha-icon icon="mdi:eye-off-outline" aria-hidden="true"></ha-icon>
                    </button>
                    <button
                      type="button"
                      class="icon-btn delete-entity-btn"
                      data-delete-hidden-entity="${escapeHtml(e.entity_id)}"
                      title="Remove from Room"
                      aria-label="Remove ${escapeHtml(e.name)} from Room"
                    >
                      <ha-icon icon="mdi:delete-outline" aria-hidden="true"></ha-icon>
                    </button>
                  </div>`
                )
                .join("")
        }
      `;
    };

    const lookupRawQuery = String(this._addEntityLookupQuery || "");

    panel.innerHTML = `
      <div class="insp-header">
        ${headerTitleOrSwitcherHtml}
        <div style="display:flex;align-items:center;gap:4px;">
          <button
            type="button"
            class="move-trigger-btn"
            data-action="move-room"
            data-haptic="light"
            aria-label="Move room on grid"
            title="Move on grid"
          >
            <ha-icon icon="mdi:cursor-move" aria-hidden="true"></ha-icon>
          </button>
          <button
            type="button"
            class="icon-btn"
            data-action="close-insp"
            data-haptic="light"
            aria-label="Close Room Drawer"
            title="Close Room Drawer"
          >
            <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
          </button>
        </div>
      </div>
      <div class="insp-body">
        ${topDisplayTogglesHtml}
        ${linkedAreaSelectHtml}
        ${customRoomLabelHtml}

        ${
          !isVirtualStairs
            ? `<div class="insp-field">
                 <span>Space Type</span>
                 <div class="seg-group">
                   <button type="button" class="seg-btn" data-room-type="room" data-haptic="light" data-active="${String(
                     !isStairs
                   )}">Standard Room</button>
                   <button type="button" class="seg-btn" data-room-type="stairs" data-haptic="light" data-active="${String(
                     isStairs
                   )}">Stairs</button>
                 </div>
               </div>`
            : ""
        }

        <div class="insp-grid">
          <div class="insp-field">
            <label for="insp-room-width">Width (units)</label>
            <input id="insp-room-width" type="number" min="1" max="30" step="${
              Number(this._workingConfig.grid_snap) || 0.5
            }" value="${roomCfg.width}" data-room-field="width"/>
          </div>
          <div class="insp-field">
            <label for="insp-room-depth">Depth (units)</label>
            <input id="insp-room-depth" type="number" min="1" max="30" step="${
              Number(this._workingConfig.grid_snap) || 0.5
            }" value="${roomCfg.depth}" data-room-field="depth"/>
          </div>
        </div>

        <div class="insp-grid">
          <div class="insp-field">
            <label for="insp-room-wall-height">Wall Height</label>
            <input id="insp-room-wall-height" type="number" min="0.6" max="3.0" step="0.1" value="${
              roomCfg.wall_height ?? this._workingConfig.wall_height ?? 1.4
            }" data-room-field="wall_height"/>
          </div>
          ${
            !isStairs
              ? `<div class="insp-field">
                   <label for="insp-room-shape">Shape Preset</label>
                   <select id="insp-room-shape" data-room-field="shape">
                     <option value="rect" ${(roomCfg.shape || "rect") === "rect" ? "selected" : ""}>Rectangle</option>
                     <option value="l-ne" ${roomCfg.shape === "l-ne" ? "selected" : ""}>L-Shape (NE Notch)</option>
                     <option value="l-nw" ${roomCfg.shape === "l-nw" ? "selected" : ""}>L-Shape (NW Notch)</option>
                     <option value="l-se" ${roomCfg.shape === "l-se" ? "selected" : ""}>L-Shape (SE Notch)</option>
                     <option value="l-sw" ${roomCfg.shape === "l-sw" ? "selected" : ""}>L-Shape (SW Notch)</option>
                     <option value="t-s" ${roomCfg.shape === "t-s" ? "selected" : ""}>T-Shape (South Stem)</option>
                     <option value="t-n" ${roomCfg.shape === "t-n" ? "selected" : ""}>T-Shape (North Stem)</option>
                     <option value="t-e" ${roomCfg.shape === "t-e" ? "selected" : ""}>T-Shape (East Stem)</option>
                     <option value="t-w" ${roomCfg.shape === "t-w" ? "selected" : ""}>T-Shape (West Stem)</option>
                   </select>
                 </div>`
              : `<div></div>`
          }
        </div>

        ${(() => {
          if (isStairs) return "";
          const sp = resolveRoomShapePlanes({ id: roomId, ...roomCfg });
          const stepVal = Number(this._workingConfig.grid_snap) || 0.5;
          if (sp.kind === "l") {
            return `
              <div class="insp-grid">
                <div class="insp-field">
                  <label for="insp-notch-l-w">Notch Width (u)</label>
                  <input id="insp-notch-l-w" type="number" min="0.5" max="${cleanNumber(sp.w - 0.5)}" step="${stepVal}" value="${sp.cutW}" data-room-notch="l_cut_w"/>
                </div>
                <div class="insp-field">
                  <label for="insp-notch-l-d">Notch Depth (u)</label>
                  <input id="insp-notch-l-d" type="number" min="0.5" max="${cleanNumber(sp.d - 0.5)}" step="${stepVal}" value="${sp.cutD}" data-room-notch="l_cut_d"/>
                </div>
              </div>`;
          }
          if (sp.kind === "t-y" || sp.kind === "t-x") {
            const isTY = sp.kind === "t-y";
            const stemLen = isTY ? sp.cutD : sp.cutW;
            const stemWid = isTY ? sp.stemW : sp.stemD;
            const armALabel = isTY ? "West Arm (u)" : "North Arm (u)";
            const armBLabel = isTY ? "East Arm (u)" : "South Arm (u)";
            return `
              <div class="insp-grid">
                <div class="insp-field">
                  <label for="insp-notch-t-len">Stem Length (u)</label>
                  <input id="insp-notch-t-len" type="number" min="0.5" max="28" step="${stepVal}" value="${stemLen}" data-room-notch="t_stem_len"/>
                </div>
                <div class="insp-field">
                  <label for="insp-notch-t-wid">Stem Width (u)</label>
                  <input id="insp-notch-t-wid" type="number" min="0.5" max="28" step="${stepVal}" value="${stemWid}" data-room-notch="t_stem_width"/>
                </div>
              </div>
              <div class="insp-grid">
                <div class="insp-field">
                  <label for="insp-notch-t-arma">${armALabel}</label>
                  <input id="insp-notch-t-arma" type="number" min="0.5" max="28" step="${stepVal}" value="${sp.cutA}" data-room-notch="t_arm_a"/>
                </div>
                <div class="insp-field">
                  <label for="insp-notch-t-armb">${armBLabel}</label>
                  <input id="insp-notch-t-armb" type="number" min="0.5" max="28" step="${stepVal}" value="${sp.cutB}" data-room-notch="t_arm_b"/>
                </div>
              </div>`;
          }
          return "";
        })()}

        ${floorSelectHtml}

        ${stairsSpecificHtml}
        ${hiddenWallsSectionHtml}
        ${deleteRoomBtnHtml}

        ${
          !isStairs
            ? `<div style="border-top:1px solid var(--fs-divider);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
                 <div class="lookup-box" data-role="add-entity-box">
                   <div class="insp-field">
                     <label for="insp-add-entity-search">Add Entity to Room</label>
                     <div class="lookup-input-wrap">
                       <input
                         id="insp-add-entity-search"
                         type="text"
                         placeholder="Search entity, scene, script, or helper…"
                         value="${escapeHtml(lookupRawQuery)}"
                         data-role="add-entity-search"
                         autocomplete="off"
                       />
                       <button
                         type="button"
                         class="icon-btn lookup-clear-btn"
                         data-action="clear-add-entity-search"
                         data-haptic="light"
                         title="Clear search"
                         aria-label="Clear search"
                         style="${lookupRawQuery ? "" : "display:none;"}"
                       >
                         <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
                       </button>
                     </div>
                   </div>
                   <div data-role="add-entity-results-slot">${renderAddLookupResultsHtml(
                     lookupRawQuery
                   )}</div>
                 </div>
                 ${
                   fullRoomEntities.length === 0
                     ? `<div style="font-size:12px;color:var(--fs-muted-text);padding:6px 2px;">
                          ${
                            isLinkedHaArea
                              ? "No simple room controls assigned to this Area yet. Search above to add any entity, scene, script, or helper."
                              : "No entities pinned to this custom room yet. Search above to add any entity, scene, script, or helper."
                          }
                        </div>`
                     : `
                       <div class="insp-field">
                         <input
                           type="text"
                           placeholder="Filter room entities…"
                           aria-label="Filter room entities"
                           value="${escapeHtml(this._entitySearchQuery)}"
                           data-role="entity-search"
                           autocomplete="off"
                         />
                       </div>
                       <div data-role="room-entity-lists-slot" style="display:flex;flex-direction:column;gap:6px;">
                         ${renderFilteredEntityListsHtml(this._entitySearchQuery)}
                       </div>
                     `
                 }
               </div>`
            : ""
        }
      </div>
    `;
    restoreInspectorScroll(`room:${roomId}`);

    panel
      .querySelector('[data-action="switch-inspector-room"]')
      ?.addEventListener("change", (ev) => {
        const nextRoomId = ev.target.value;
        if (!nextRoomId || nextRoomId === roomId) return;
        this._haptic("selection");
        const targetFl = roomFloorLookup.get(nextRoomId);
        if (targetFl && !model.targetFloorLocked) {
          this._activeFloorId = targetFl;
          this._focusedFloorId = targetFl;
        }
        this._selectedControlPanel = false;
        this._selectedRoomId = nextRoomId;
        this._selectedWall = null;
        this._selectedDoorwayKey = null;
        this._addEntityLookupQuery = "";
        this._confirmActionPopover = null;
        this._renderConfirmPopover();
        this._renderScene();
        this._renderBuildInspector();
      });

    for (const rb of panel.querySelectorAll("[data-restore-hidden-wall]")) {
      rb.addEventListener("click", () => {
        const wId = rb.dataset.restoreHiddenWall;
        const targetWh = (this._latestWallHitboxes || []).find((w) => w.wallId === wId);
        if (targetWh) {
          this._setWallHiddenState(targetWh, false);
          this._selectedWall = null;
          this._renderScene();
          this._renderBuildInspector();
        }
      });
    }

    panel.querySelector('[data-action="move-room"]')?.addEventListener("click", (ev) => {
      this.beginMovePart("room", roomId, ev);
    });
    panel.querySelector('[data-action="close-insp"]')?.addEventListener("click", () => {
      this._selectedRoomId = null;
      this._addEntityLookupQuery = "";
      this._confirmActionPopover = null;
      this._renderConfirmPopover();
      this._renderScene();
      this._renderBuildInspector();
    });

    panel.querySelector('[data-action="relink-area"]')?.addEventListener("change", (ev) => {
      this._haptic("selection");
      const targetVal = ev.target.value;
      const before = deepClone(this._workingConfig);
      let nextId = null;
      if (targetVal === "__custom__") {
        const customId = `room_${Math.random().toString(36).slice(2, 7)}`;
        nextId = rekeyRoomIdInConfig(this._workingConfig, roomId, customId, true);
        if (nextId && this._workingConfig.rooms[nextId]) {
          this._workingConfig.rooms[nextId].custom_label = roomModel.name || "Custom Room";
        }
      } else if (targetVal && targetVal !== roomId) {
        nextId = rekeyRoomIdInConfig(this._workingConfig, roomId, targetVal, false);
      }
      if (nextId) {
        this._pushUndoSnapshot(before);
        this._selectedRoomId = nextId;
        this._renderScene();
        this._renderBuildInspector();
      }
    });

    const mutateRoom = (fn) => {
      const before = deepClone(this._workingConfig);
      fn(roomCfg);
      this._pushUndoSnapshot(before);
      this._renderScene();
      this._renderBuildInspector();
    };

    for (const b of panel.querySelectorAll("[data-room-type]")) {
      b.addEventListener("click", () =>
        mutateRoom((r) => {
          r.room_type = b.dataset.roomType;
        })
      );
    }
    for (const b of panel.querySelectorAll("[data-stair-dir]")) {
      b.addEventListener("click", () =>
        mutateRoom((r) => {
          r.stair_direction = b.dataset.stairDir;
        })
      );
    }
    for (const b of panel.querySelectorAll("[data-stair-slope]")) {
      b.addEventListener("click", () =>
        mutateRoom((r) => {
          r.stair_slope = b.dataset.stairSlope;
        })
      );
    }
    panel.querySelector('[data-stair-rail="toggle"]')?.addEventListener("click", () =>
      mutateRoom((r) => {
        r.stair_open_railing = !r.stair_open_railing;
      })
    );
    panel.querySelector('[data-room-field="custom_label"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => {
        r.custom_label = ev.target.value;
      });
    });
    panel.querySelector('[data-room-field="connects_to_floor"]')?.addEventListener("change", (ev) => {
      this._haptic("selection");
      mutateRoom((r) => {
        r.connects_to_floor = ev.target.value || null;
      });
    });
    panel.querySelector('[data-action="mirror-stairs"]')?.addEventListener("click", () => {
      if (!roomCfg.connects_to_floor) return;
      const before = deepClone(this._workingConfig);
      const mirrorId = mirrorStairLandingOnFloor(
        this._workingConfig,
        roomId,
        roomCfg.connects_to_floor
      );
      if (mirrorId) {
        this._pushUndoSnapshot(before);
        this._activeFloorId = roomCfg.connects_to_floor;
        this._selectedControlPanel = false;
        this._selectedRoomId = mirrorId;
        this._renderScene();
        this._renderBuildInspector();
        this.fitToScreen();
      }
    });
    panel.querySelector('[data-action="delete-virtual-room"]')?.addEventListener("click", () => {
      const before = deepClone(this._workingConfig);
      delete this._workingConfig.rooms?.[roomId];
      this._pushUndoSnapshot(before);
      this._selectedRoomId = Object.keys(this._workingConfig.rooms || {})[0] || null;
      this._renderScene();
      this._renderBuildInspector();
    });
    panel.querySelector('[data-action="quick-add-window"]')?.addEventListener("click", () => {
      const before = deepClone(this._workingConfig);
      if (!Array.isArray(roomCfg.windows)) roomCfg.windows = [];
      const winId = `w_${Math.random().toString(36).slice(2, 7)}`;
      const candidateSides = ["n", "w", "s", "e"];
      const pickedSide =
        candidateSides.find((s) => !(roomCfg.windows || []).some((w) => w.side === s)) || "n";
      roomCfg.windows.push({
        id: winId,
        side: pickedSide,
        offset: 0.5,
        width: 1.2,
        default_state: "closed",
      });
      this._pushUndoSnapshot(before);
      this._selectedControlPanel = false;
      this._selectedDoorwayKey = `win:${roomId}:${winId}`;
      this._renderScene();
      this._renderBuildInspector();
    });
    panel.querySelector('[data-action="jump-upper-floor"]')?.addEventListener("click", () => {
      if (roomModel.resolved_upper_floor_id) {
        this._activeFloorId = roomModel.resolved_upper_floor_id;
        this._renderScene();
        this._renderBuildInspector();
        this.fitToScreen();
      }
    });
    panel.querySelector('[data-room-field="spans_two_floors"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => {
        r.spans_two_floors = Boolean(ev.target.checked);
      });
    });

    panel.querySelector('[data-room-field="width"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => {
        const nextW = Math.max(MIN_ROOM_SIZE, cleanNumber(ev.target.value));
        const others = this._getOtherRoomsOnFloor(roomId, r.floor_id);
        if (!others.some((o) => doRoomFootprintsOverlap({ id: roomId, ...r, width: nextW }, o))) {
          r.width = nextW;
        }
      });
    });
    panel.querySelector('[data-room-field="depth"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => {
        const nextD = Math.max(MIN_ROOM_SIZE, cleanNumber(ev.target.value));
        const others = this._getOtherRoomsOnFloor(roomId, r.floor_id);
        if (!others.some((o) => doRoomFootprintsOverlap({ id: roomId, ...r, depth: nextD }, o))) {
          r.depth = nextD;
        }
      });
    });
    panel.querySelector('[data-room-field="wall_height"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => { r.wall_height = Math.min(3, Math.max(0.6, cleanNumber(ev.target.value, 2))); });
    });
    panel.querySelector('[data-room-field="shape"]')?.addEventListener("change", (ev) => {
      this._haptic("selection");
      const nextShape = ROOM_SHAPES.includes(ev.target.value) ? ev.target.value : "rect";
      mutateRoom((r) => {
        const prevFamily = String(r.shape || "rect").split("-")[0];
        const nextFamily = nextShape.split("-")[0];
        const cand = { ...r, shape: nextShape };
        if (prevFamily !== nextFamily || nextShape === "rect") {
          delete cand.cut_w;
          delete cand.cut_d;
          delete cand.cut_a;
          delete cand.cut_b;
        } else if (nextFamily === "t") {
          const prevVertical = r.shape === "t-s" || r.shape === "t-n";
          const nextVertical = nextShape === "t-s" || nextShape === "t-n";
          if (prevVertical !== nextVertical) {
            const oldStem = prevVertical ? cand.cut_d : cand.cut_w;
            delete cand.cut_w;
            delete cand.cut_d;
            if (Number(oldStem) > 0) {
              if (nextVertical) cand.cut_d = oldStem;
              else cand.cut_w = oldStem;
            }
          }
        }
        let nextW = Number(cand.width) || 4;
        let nextD = Number(cand.depth) || 3;
        if (nextShape === "t-s" || nextShape === "t-n") {
          nextW = Math.max(2.5, nextW);
          nextD = Math.max(2, nextD);
        } else if (nextShape === "t-e" || nextShape === "t-w") {
          nextW = Math.max(2, nextW);
          nextD = Math.max(2.5, nextD);
        } else if (nextShape !== "rect") {
          nextW = Math.max(2, nextW);
          nextD = Math.max(2, nextD);
        }
        const others = this._getOtherRoomsOnFloor(roomId, r.floor_id);
        const applyCand = (wVal, dVal) => {
          r.width = wVal;
          r.depth = dVal;
          r.shape = nextShape;
          if (cand.cut_w !== undefined) r.cut_w = cand.cut_w;
          else delete r.cut_w;
          if (cand.cut_d !== undefined) r.cut_d = cand.cut_d;
          else delete r.cut_d;
          if (cand.cut_a !== undefined) r.cut_a = cand.cut_a;
          else delete r.cut_a;
          if (cand.cut_b !== undefined) r.cut_b = cand.cut_b;
          else delete r.cut_b;
        };
        if (
          !others.some((o) =>
            doRoomFootprintsOverlap({ id: roomId, ...cand, width: nextW, depth: nextD }, o)
          )
        ) {
          applyCand(nextW, nextD);
        } else if (!others.some((o) => doRoomFootprintsOverlap({ id: roomId, ...cand }, o))) {
          applyCand(Number(r.width) || 4, Number(r.depth) || 3);
        }
      });
    });

    for (const notchInput of panel.querySelectorAll("[data-room-notch]")) {
      notchInput.addEventListener("change", (ev) => {
        const kind = notchInput.dataset.roomNotch;
        const stepVal = Number(this._workingConfig.grid_snap) || 0.5;
        const val = Math.max(0.5, snapCoord(Number(ev.target.value) || 0.5, stepVal));
        mutateRoom((r) => {
          const sp = resolveRoomShapePlanes({ id: roomId, ...r });
          let nextPatch = null;
          if (sp.kind === "l") {
            if (kind === "l_cut_w") {
              nextPatch = { ...r, cut_w: Math.min(cleanNumber(sp.w - 0.5), val), cut_d: sp.cutD };
            } else if (kind === "l_cut_d") {
              nextPatch = { ...r, cut_w: sp.cutW, cut_d: Math.min(cleanNumber(sp.d - 0.5), val) };
            }
          } else if (sp.kind === "t-y") {
            if (kind === "t_stem_len") {
              const delta = val - sp.cutD;
              nextPatch = {
                ...r,
                ...resizeRoomFromHandle(
                  r,
                  sp.shape === "t-s" ? "plane::y1" : "plane::y0",
                  0,
                  sp.shape === "t-s" ? delta : -delta,
                  stepVal
                ),
              };
            } else if (kind === "t_arm_a") {
              const delta = val - sp.cutA;
              nextPatch = { ...r, ...resizeRoomFromHandle(r, "plane:x0:", -delta, 0, stepVal) };
            } else if (kind === "t_arm_b") {
              const delta = val - sp.cutB;
              nextPatch = { ...r, ...resizeRoomFromHandle(r, "plane:x1:", delta, 0, stepVal) };
            } else if (kind === "t_stem_width") {
              nextPatch = {
                ...r,
                width: cleanNumber(sp.cutA + val + sp.cutB),
                cut_a: sp.cutA,
                cut_b: sp.cutB,
                cut_d: sp.cutD,
              };
            }
          } else if (sp.kind === "t-x") {
            if (kind === "t_stem_len") {
              const delta = val - sp.cutW;
              nextPatch = {
                ...r,
                ...resizeRoomFromHandle(
                  r,
                  sp.shape === "t-e" ? "plane:x1:" : "plane:x0:",
                  sp.shape === "t-e" ? delta : -delta,
                  0,
                  stepVal
                ),
              };
            } else if (kind === "t_arm_a") {
              const delta = val - sp.cutA;
              nextPatch = { ...r, ...resizeRoomFromHandle(r, "plane::y0", 0, -delta, stepVal) };
            } else if (kind === "t_arm_b") {
              const delta = val - sp.cutB;
              nextPatch = { ...r, ...resizeRoomFromHandle(r, "plane::y1", 0, delta, stepVal) };
            } else if (kind === "t_stem_width") {
              nextPatch = {
                ...r,
                depth: cleanNumber(sp.cutA + val + sp.cutB),
                cut_a: sp.cutA,
                cut_b: sp.cutB,
                cut_w: sp.cutW,
              };
            }
          }
          if (!nextPatch) return;
          const others = this._getOtherRoomsOnFloor(roomId, r.floor_id);
          if (!others.some((o) => doRoomFootprintsOverlap({ id: roomId, ...nextPatch }, o))) {
            Object.assign(r, nextPatch);
          }
        });
      });
    }
    panel.querySelector('[data-room-field="floor_id"]')?.addEventListener("change", (ev) => {
      this._haptic("selection");
      mutateRoom((r) => {
        r.floor_id = ev.target.value;
        this._activeFloorId = ev.target.value;
      });
    });
    panel.querySelector('[data-room-field="show_label"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => { r.show_label = Boolean(ev.target.checked); });
    });
    panel.querySelector('[data-room-field="show_temp_pill"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => { r.show_temp_pill = Boolean(ev.target.checked); });
    });
    panel.querySelector('[data-room-field="show_humidity_pill"]')?.addEventListener("change", (ev) => {
      mutateRoom((r) => { r.show_humidity_pill = Boolean(ev.target.checked); });
    });

    const addSearchInput = panel.querySelector('[data-role="add-entity-search"]');
    const addClearBtn = panel.querySelector('[data-action="clear-add-entity-search"]');
    const addResultsSlot = panel.querySelector('[data-role="add-entity-results-slot"]');

    const bindAddLookupResults = (rootEl) => {
      if (!rootEl) return;
      for (const addBtn of rootEl.querySelectorAll("[data-add-manual-entity]")) {
        addBtn.addEventListener("click", () => {
          const eId = addBtn.dataset.addManualEntity;
          if (!eId) return;
          const before = deepClone(this._workingConfig);
          if (!this._workingConfig.entity_overrides) this._workingConfig.entity_overrides = {};
          const domain = eId.split(".")[0];
          const surfKey = normalizeEntitySurface(null, domain);
          const isAutoSimple = isAutoDiscoveredSimpleRoomEntity(
            eId,
            roomId,
            this._hass,
            this._registryFallback
          );
          const nextOv = {
            visible: true,
            elevation: surfKey,
            order: (fullVisBySurface.get(surfKey) || []).length,
            area_id: roomId,
          };
          if (!isAutoSimple) {
            nextOv.manual = true;
          }
          this._workingConfig.entity_overrides[eId] = nextOv;
          this._addEntityLookupQuery = "";
          this._pendingKeepEntityInView = eId;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }
    };

    bindAddLookupResults(addResultsSlot);

    addSearchInput?.addEventListener("input", (ev) => {
      this._addEntityLookupQuery = ev.target.value;
      if (addClearBtn) {
        addClearBtn.style.display = this._addEntityLookupQuery ? "" : "none";
      }
      if (addResultsSlot) {
        addResultsSlot.innerHTML = renderAddLookupResultsHtml(this._addEntityLookupQuery);
        bindAddLookupResults(addResultsSlot);
      }
      const resultsBox = addResultsSlot?.querySelector('[data-role="add-entity-results"]');
      const bodyEl = panel.querySelector(".insp-body");
      if (resultsBox && bodyEl) {
        const bodyRect = bodyEl.getBoundingClientRect();
        const resRect = resultsBox.getBoundingClientRect();
        if (resRect.bottom > bodyRect.bottom - 8) {
          bodyEl.scrollTop += resRect.bottom - bodyRect.bottom + 12;
        }
      }
    });

    addClearBtn?.addEventListener("click", () => {
      this._addEntityLookupQuery = "";
      if (addSearchInput) {
        addSearchInput.value = "";
        addSearchInput.focus({ preventScroll: true });
      }
      addClearBtn.style.display = "none";
      if (addResultsSlot) {
        addResultsSlot.innerHTML = "";
      }
    });

    const bindEntityListSlotControls = (rootEl) => {
      if (!rootEl) return;

      for (const layoutSel of rootEl.querySelectorAll("[data-surface-layout]")) {
        layoutSel.addEventListener("change", (ev) => {
          const surfKey = layoutSel.dataset.surfaceLayout;
          if (!surfKey) return;
          this._haptic("selection");
          const modes = getLayoutModesForSurface(surfKey);
          const fallback = isWallSurface(surfKey) ? "spread" : "auto";
          const nextMode = modes.some((m) => m.value === ev.target.value)
            ? ev.target.value
            : fallback;
          const before = deepClone(this._workingConfig);
          if (!roomCfg.surface_layouts || typeof roomCfg.surface_layouts !== "object") {
            roomCfg.surface_layouts = {};
          }
          roomCfg.surface_layouts[surfKey] = nextMode;
          if (surfKey === "ceiling") {
            roomCfg.ceiling_layout = nextMode;
          }
          if (this._workingConfig.entity_overrides) {
            for (const se of fullVisBySurface.get(surfKey) || []) {
              const ov = this._workingConfig.entity_overrides[se.entity_id];
              if (ov) {
                delete ov.rx;
                delete ov.ry;
              }
            }
          }
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      for (const orderBtn of rootEl.querySelectorAll("[data-move-entity-order]")) {
        orderBtn.addEventListener("click", () => {
          const eId = orderBtn.dataset.moveEntityOrder;
          const surfKey = orderBtn.dataset.moveSurface;
          const dir = Number(orderBtn.dataset.moveDir) || 0;
          const list = [...(fullVisBySurface.get(surfKey) || [])];
          const idx = list.findIndex((item) => item.entity_id === eId);
          const swapIdx = idx + dir;
          if (idx < 0 || swapIdx < 0 || swapIdx >= list.length) return;

          const before = deepClone(this._workingConfig);
          if (!this._workingConfig.entity_overrides) this._workingConfig.entity_overrides = {};
          const tmp = list[idx];
          list[idx] = list[swapIdx];
          list[swapIdx] = tmp;

          list.forEach((item, nextOrder) => {
            const prev = this._workingConfig.entity_overrides[item.entity_id] || {};
            const nextOv = {
              ...prev,
              visible: true,
              elevation: surfKey,
              order: nextOrder,
              area_id: roomId,
            };
            delete nextOv.rx;
            delete nextOv.ry;
            this._workingConfig.entity_overrides[item.entity_id] = nextOv;
          });

          this._pendingKeepEntityInView = eId;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      for (const actBtn of rootEl.querySelectorAll("[data-cycle-entity-action]")) {
        actBtn.addEventListener("click", () => {
          const eId = actBtn.dataset.cycleEntityAction;
          if (!eId) return;
          const globalTap = VALID_ENTITY_ACTIONS.includes(this._workingConfig.entity_tap_action)
            ? this._workingConfig.entity_tap_action
            : DEFAULT_CONFIG.entity_tap_action;
          const before = deepClone(this._workingConfig);
          if (!this._workingConfig.entity_overrides) this._workingConfig.entity_overrides = {};
          const prev = this._workingConfig.entity_overrides[eId] || {};
          const curOv = VALID_ENTITY_ACTIONS.includes(prev.tap_action) ? prev.tap_action : null;
          const nextOvMode = nextEntityActionOverride(curOv, globalTap);
          const entObj = fullRoomEntities.find((x) => x.entity_id === eId);
          const surfKey = normalizeEntitySurface(
            prev.elevation || entObj?.elevation,
            eId.split(".")[0]
          );
          const nextOv = {
            ...prev,
            visible: true,
            elevation: surfKey,
            area_id: roomId,
          };
          if (nextOvMode) {
            nextOv.tap_action = nextOvMode;
          } else {
            delete nextOv.tap_action;
          }
          this._workingConfig.entity_overrides[eId] = nextOv;
          this._pendingKeepEntityInView = eId;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      for (const btn of rootEl.querySelectorAll("[data-toggle-entity]")) {
        btn.addEventListener("click", () => {
          const eId = btn.dataset.toggleEntity;
          const nextVis = btn.dataset.nextVis === "true";
          const before = deepClone(this._workingConfig);
          if (!this._workingConfig.entity_overrides) this._workingConfig.entity_overrides = {};
          const prev = this._workingConfig.entity_overrides[eId] || {};
          const entObj = fullRoomEntities.find((x) => x.entity_id === eId);
          const surfKey = normalizeEntitySurface(
            prev.elevation || entObj?.elevation,
            eId.split(".")[0]
          );
          const isAutoSimple = isAutoDiscoveredSimpleRoomEntity(
            eId,
            roomId,
            this._hass,
            this._registryFallback
          );
          const nextOv = {
            ...prev,
            visible: nextVis,
            elevation: surfKey,
            area_id: roomId,
          };
          delete nextOv.excluded;
          if (prev.manual === true || entObj?.isManual || !isAutoSimple) {
            nextOv.manual = true;
          }
          if (nextVis) {
            delete nextOv.rx;
            delete nextOv.ry;
            nextOv.order = (fullVisBySurface.get(surfKey) || []).length;
          }
          this._workingConfig.entity_overrides[eId] = nextOv;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }

      for (const delBtn of rootEl.querySelectorAll("[data-delete-hidden-entity]")) {
        delBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const eId = delBtn.dataset.deleteHiddenEntity;
          if (!eId) return;
          const entObj = fullRoomEntities.find((x) => x.entity_id === eId);
          const entName = entObj?.name || eId;
          const viewport = this.shadowRoot?.querySelector('[data-role="viewport"]');
          const vRect = viewport?.getBoundingClientRect() || {
            left: 0,
            top: 0,
            width: 480,
            height: 360,
          };
          const bRect = delBtn.getBoundingClientRect();
          const anchorX = bRect.width > 0 ? bRect.left - vRect.left - 40 : vRect.width - 180;
          const anchorY = bRect.height > 0 ? bRect.top - vRect.top : vRect.height * 0.5;
          this._promptSensitiveActionConfirmation({
            entityId: eId,
            title: `Remove ${entName}?`,
            subtitle: `Remove "${eId}" from ${roomModel.name}? You can re-add it anytime via Add Entity.`,
            confirmLabel: "Remove",
            danger: true,
            x: anchorX,
            y: anchorY,
            onConfirm: () => {
              if (!this._buildMode || !this._workingConfig) return;
              const before = deepClone(this._workingConfig);
              if (!this._workingConfig.entity_overrides) {
                this._workingConfig.entity_overrides = {};
              }
              if (
                isAutoDiscoveredSimpleRoomEntity(
                  eId,
                  roomId,
                  this._hass,
                  this._registryFallback
                )
              ) {
                this._workingConfig.entity_overrides[eId] = {
                  excluded: true,
                  area_id: roomId,
                };
              } else {
                delete this._workingConfig.entity_overrides[eId];
              }
              delete this._workingConfig.control_panel?.entity_overrides?.[eId];
              this._pushUndoSnapshot(before);
              this._renderScene();
              this._renderBuildInspector();
            },
          });
        });
      }

      for (const sel of rootEl.querySelectorAll("[data-elev-entity]")) {
        sel.addEventListener("change", (ev) => {
          this._haptic("selection");
          const eId = sel.dataset.elevEntity;
          const nextSurf = normalizeEntitySurface(ev.target.value, eId.split(".")[0]);
          const before = deepClone(this._workingConfig);
          if (!this._workingConfig.entity_overrides) this._workingConfig.entity_overrides = {};
          const prev = this._workingConfig.entity_overrides[eId] || {};
          const targetList = (fullVisBySurface.get(nextSurf) || []).filter(
            (x) => x.entity_id !== eId
          );
          const nextOv = {
            ...prev,
            visible: true,
            elevation: nextSurf,
            order: targetList.length,
            area_id: roomId,
          };
          delete nextOv.rx;
          delete nextOv.ry;
          this._workingConfig.entity_overrides[eId] = nextOv;
          this._pushUndoSnapshot(before);
          this._renderScene();
          this._renderBuildInspector();
        });
      }
    };

    const entityListsSlot = panel.querySelector('[data-role="room-entity-lists-slot"]');
    bindEntityListSlotControls(entityListsSlot);

    const searchInput = panel.querySelector('[data-role="entity-search"]');
    searchInput?.addEventListener("input", (ev) => {
      this._entitySearchQuery = ev.target.value;
      if (entityListsSlot) {
        entityListsSlot.innerHTML = renderFilteredEntityListsHtml(this._entitySearchQuery);
        bindEntityListSlotControls(entityListsSlot);
      }
    });
  }

  _renderRoomPopover() {
    const dlg = this.shadowRoot?.querySelector('[data-role="room-modal"]');
    if (!dlg) return;

    const titleEl = dlg.querySelector('[data-role="room-modal-title"]');
    const bodyEl = dlg.querySelector('[data-role="room-modal-body"]');
    const toggleBtn = dlg.querySelector('[data-modal-action="toggle-lights"]');

    const closeRoomModal = () => {
      if (dlg.open) {
        try {
          dlg.close();
        } catch (_) {
          dlg.removeAttribute("open");
        }
      }
      if (titleEl) titleEl.textContent = "";
      if (bodyEl) bodyEl.replaceChildren();
      if (toggleBtn) toggleBtn.hidden = true;
    };

    if (!this._roomSummaryPopover || this._buildMode) {
      closeRoomModal();
      return;
    }

    const room = this._findRoomModel(this._roomSummaryPopover.roomId);
    if (!room) {
      closeRoomModal();
      return;
    }

    const lights = (room.allEntities || []).filter(
      (e) => e.domain === "light" && !e.entity_id.startsWith("demo.")
    );
    const lightsOn = lights.filter((e) => e.isActive).length;

    if (titleEl) {
      titleEl.textContent = room.name || "Room";
    }

    if (toggleBtn) {
      if (lights.length > 0) {
        const toggleLabel = lightsOn > 0 ? "Turn Off Room Lights" : "Turn On Room Lights";
        toggleBtn.hidden = false;
        toggleBtn.setAttribute("aria-label", toggleLabel);
        toggleBtn.setAttribute("title", toggleLabel);
        const iconEl = toggleBtn.querySelector("ha-icon");
        if (iconEl) {
          iconEl.setAttribute(
            "icon",
            lightsOn > 0 ? "mdi:lightbulb-group-off-outline" : "mdi:lightbulb-group-outline"
          );
        }
      } else {
        toggleBtn.hidden = true;
      }
    }

    if (bodyEl) {
      bodyEl.replaceChildren();
      const statsWrap = document.createElement("div");
      statsWrap.className = "room-modal-stats";

      const appendChip = (iconName, labelText) => {
        const chip = document.createElement("div");
        chip.className = "room-modal-stat-chip";
        const ic = document.createElement("ha-icon");
        ic.setAttribute("icon", iconName);
        ic.setAttribute("aria-hidden", "true");
        const txt = document.createElement("span");
        txt.textContent = labelText;
        chip.append(ic, txt);
        statsWrap.appendChild(chip);
      };

      if (room.climateSummary) {
        appendChip("mdi:thermometer", room.climateSummary);
      }
      const pinCount = room.entities?.length || 0;
      appendChip("mdi:map-marker-radius-outline", `${pinCount} ${pinCount === 1 ? "Pin" : "Pins"}`);
      if (lights.length > 0) {
        appendChip(
          lightsOn > 0 ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline",
          `${lightsOn}/${lights.length} Lights`
        );
      }
      bodyEl.appendChild(statsWrap);
    }

    if (!dlg.open) {
      try {
        if (typeof dlg.showModal === "function") {
          dlg.showModal();
        } else {
          dlg.setAttribute("open", "");
        }
      } catch (_) {
        dlg.setAttribute("open", "");
      }
    }
  }

  _renderConfirmPopover() {
    const dlg = this.shadowRoot?.querySelector('[data-role="confirm-modal"]');
    if (!dlg) return;

    const titleEl = dlg.querySelector('[data-role="confirm-modal-title"]');
    const bodyEl = dlg.querySelector('[data-role="confirm-modal-body"]');
    const confirmBtn = dlg.querySelector('[data-modal-action="confirm"]');

    if (!this._confirmActionPopover) {
      if (dlg.open) {
        try {
          dlg.close();
        } catch (_) {
          dlg.removeAttribute("open");
        }
      }
      dlg.dataset.danger = "false";
      if (titleEl) titleEl.textContent = "";
      if (bodyEl) bodyEl.replaceChildren();
      return;
    }

    const state = this._confirmActionPopover;
    dlg.dataset.danger = state.danger ? "true" : "false";
    if (titleEl) {
      titleEl.textContent = state.title || "Confirm";
    }
    if (confirmBtn) {
      const lbl = state.confirmLabel || "Confirm";
      confirmBtn.setAttribute("aria-label", lbl);
      confirmBtn.setAttribute("title", lbl);
    }
    if (bodyEl) {
      bodyEl.replaceChildren();
      if (state.subtitle) {
        const sub = document.createElement("p");
        sub.className = "confirm-modal-subtitle";
        sub.textContent = state.subtitle;
        bodyEl.appendChild(sub);
      }
    }

    if (!dlg.open) {
      try {
        if (typeof dlg.showModal === "function") {
          dlg.showModal();
        } else {
          dlg.setAttribute("open", "");
        }
      } catch (_) {
        dlg.setAttribute("open", "");
      }
    }
  }

  _scheduleKioskIdleReset() {
    if (this._kioskIdleTimer) {
      clearTimeout(this._kioskIdleTimer);
      this._kioskIdleTimer = null;
    }
    if (!this.isConnected || this._pickerPreviewMode || this._buildMode || this._drawerOpen) {
      return;
    }
    const seconds = Number(this._config?.kiosk_reset_seconds || 0);
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return;
    }
    this._kioskIdleTimer = setTimeout(() => {
      this._kioskIdleTimer = null;
      this._runKioskIdleReset();
    }, seconds * 1000);
  }

  _runKioskIdleReset() {
    if (!this.isConnected || this._pickerPreviewMode || this._buildMode || this._drawerOpen) {
      return;
    }
    if (this._pointers.size > 0 || this._gesture) {
      this._scheduleKioskIdleReset();
      return;
    }
    this._roomSummaryPopover = null;
    this._confirmActionPopover = null;
    this._renderRoomPopover();
    this._renderConfirmPopover();
    this._hideTooltip();
    this._userToggledViewMode = false;
    this._explodedMode = this._config.default_view_mode === "exploded";
    this._controlPanelMinimized = Boolean(this._config?.control_panel?.start_minimized);
    this._controlPanelRoomId = null;

    const visibleFloors = this._latestModel?.visibleFloors || [];
    if (visibleFloors.length > 0) {
      this._activeFloorId = visibleFloors[0].floor_id;
      this._focusedFloorId = this._activeFloorId;
    }
    this._applyInitialCamera();
    if (this._latestModel) {
      this._renderControlPanel(this._latestModel, this._config);
    }
  }

  _showTooltip(text, x, y) {
    const tip = this.shadowRoot?.querySelector('[data-role="tooltip"]');
    if (!tip) return;
    tip.textContent = text;
    tip.style.left = `${Math.round(x)}px`;
    tip.style.top = `${Math.round(y)}px`;
    tip.dataset.hidden = "false";
    this._tooltipState = { text, x, y };
  }

  _hideTooltip() {
    const tip = this.shadowRoot?.querySelector('[data-role="tooltip"]');
    if (tip) tip.dataset.hidden = "true";
    this._tooltipState = null;
  }
}

/* -------------------------------------------------------------------------- */
/* Custom Element & Home Assistant Card Picker Registration                   */
/* -------------------------------------------------------------------------- */

if (typeof customElements !== "undefined") {
  if (!customElements.get(EDITOR_TAG)) {
    customElements.define(EDITOR_TAG, RoomSnapCardEditor);
  }
  if (!customElements.get(CARD_TAG)) {
    customElements.define(CARD_TAG, RoomSnapCard);
  }
}

if (typeof window !== "undefined") {
  window.customCards = window.customCards || [];
  if (!window.customCards.some((card) => card.type === CARD_TAG)) {
    window.customCards.push({
      type: CARD_TAG,
      name: CARD_TITLE,
      description: CARD_DESCRIPTION,
      preview: true,
    });
  }
  window.__forgeHaLoggedCards = window.__forgeHaLoggedCards || new Set();
  if (!window.__forgeHaLoggedCards.has(CARD_TAG)) {
    window.__forgeHaLoggedCards.add(CARD_TAG);
    console.info(
      `%c ${CARD_TITLE} %c v${CARD_VERSION} `,
      "background:#0ea5e9;color:#082f49;font-weight:700;padding:2px 6px;border-radius:4px 0 0 4px;",
      "background:#1e293b;color:#f8fafc;font-weight:600;padding:2px 6px;border-radius:0 4px 4px 0;"
    );
  }
}
