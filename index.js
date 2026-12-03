// Spicetify 3D Visualizer — custom app
// Plain script (no import/export): Spicetify inlines this file and calls render().
// 3D is a small software engine on Canvas 2D (Spotify's CSP blocks CDN libraries).
// Every scene orbits its subject: drag = rotate around it, wheel = zoom, R = reset.

const SPV = (function () {
  "use strict";

  const STORE_KEY = "spv3d-settings-v2";
  const TAU = Math.PI * 2;

  const DEFAULTS = {
    scene: "galaxy",
    follow: "lows",
    focus: 0.6,
    sensitivity: 1.2,
    attack: 0.6,
    decay: 0.12,
    beatPulse: 0.8,
    speed: 1,
    amp: 1,
    bands: 64,
    density: 50,
    slateShape: "ring",
    wobble: 1,
    arms: 4,
    ferro: 0.8,
    reflect: 1,
    slateAlbum: false,
    cityTheme: "day",
    smooth: 0.5,
    keepLook: false,
    brutalAccent: "orange",
    brutalMode: "canyon",
    surfWeather: "sunset",
    drumMode: "single",
    bubbleStyle: "soap",
    gradMode: "mesh",
    showControls: true,
    volCurve: "linear",
    lockScene: false, lockColors: false, lockMotion: false, favs: [], menuDeep: false,
    director: false,
    directorEvery: "4",
    djMode: "auto",
    brutalWeather: "both",
    bandStyle: "stadium",
    bandCam: "iso",
    bandShape: "auto",
    tilt: 0.7,
    fov: 60,
    zoom: 1,
    orbit: 0.1,
    camShake: 0.3,
    colorMode: "palette",
    color1: "#5a7cff",
    color2: "#c86bff",
    color3: "#ffd9a0",
    hueSpeed: 40,
    lineWidth: 1.5,
    glow: 10,
    bgColor: "#02030a",
    trail: 0.25,
    albumBg: false,
    albumBgOpacity: 0.4,
    albumBgBlur: 40,
    bgTextMode: "off",
    bgTextCustom: "",
    bgTextSize: 0.22,
    bgTextOpacity: 0.18,
    textFront: false,
    audioSource: "analysis",
    audioDevice: "",
    liveGain: 1,
    lyrics: "off",
    lyricsSize: 0.085,
    lyricsOpacity: 0.9,
    lyricsOffset: 0,
    gfx: "smooth",
    pixelSize: 4,
    windowShape: "fill",
    showInfo: true,
    fps: 60,
  };

  const PRESETS = {
    "Galaxy": { scene: "galaxy", follow: "lows", color1: "#5a7cff", color2: "#c86bff", color3: "#ffd9a0", bgColor: "#02030a", trail: 0.3, glow: 10, orbit: 0.08, density: 60, arms: 4, fov: 60 },
    "Rubix Cube": { scene: "rubix", follow: "tempo", color1: "#8fd3ff", color2: "#ffffff", color3: "#ff9ad5", bgColor: "#0b0b14", trail: 0, glow: 8, orbit: 0.15, fov: 55 },
    "Black Hole": { scene: "blackhole", follow: "lows", color1: "#ff5a1f", color2: "#ffa347", color3: "#fff3dc", bgColor: "#000000", trail: 0.18, glow: 6, density: 55, orbit: 0, fov: 60, beatPulse: 1, lineWidth: 1.3, camShake: 0.3 },
    "Sun Rays": { scene: "sunrays", follow: "lows", color1: "#ff4d00", color2: "#ffb300", color3: "#fff4d0", bgColor: "#05010a", trail: 0.3, glow: 14, orbit: 0.05, density: 60, fov: 58, amp: 1.1 },
    "Bubble": { scene: "bubble", follow: "lows", color1: "#ff3ec9", color2: "#35f0e0", color3: "#ffe65a", bgColor: "#020208", trail: 0.1, glow: 0, orbit: 0.04, density: 60, wobble: 1, fov: 55, beatPulse: 1 },
    "Liquid Metal": { scene: "liquidmetal", follow: "lows", color1: "#0b0b10", color2: "#f4f4f8", color3: "#ff3fd0", bgColor: "#040408", trail: 0, glow: 0, orbit: 0.1, density: 50, wobble: 1, fov: 50, ferro: 0.8, beatPulse: 1 },
    "Blank Slate": { scene: "slate", follow: "overall", color1: "#ffffff", color2: "#ffffff", color3: "#ffffff", bgColor: "#000000", trail: 0, glow: 0, slateShape: "ring", orbit: 0.2, fov: 60 },
    "City": { scene: "city", cityTheme: "day", follow: "lows", color1: "#ff8f7a", color2: "#ffd86b", color3: "#6fc8ff", bgColor: "#cfe6f2", trail: 0, glow: 0, orbit: 0.06, density: 50, fov: 34, tilt: 0.7, amp: 1, camShake: 0.15 },
    "BRUTALIST": { scene: "brutalist", brutalMode: "canyon", brutalWeather: "both", brutalAccent: "orange", follow: "lows", color1: "#0e0f11", color2: "#9a9da3", color3: "#ff6200", bgColor: "#0a0b0e", trail: 0, glow: 0, density: 50, orbit: 0.05, fov: 72, lineWidth: 1.5, wobble: 1, amp: 1.1, camShake: 0.5, beatPulse: 1 },
    "Surf": { scene: "surf", follow: "lows", surfWeather: "sunset", colorMode: "palette", color1: "#0f4a6a", color2: "#ffb15a", color3: "#fff1c9", bgColor: "#3a2a5e", trail: 0, glow: 0, density: 50, orbit: 0.06, fov: 58, amp: 1.1, beatPulse: 1, camShake: 0.4 },
    "Gradient": { scene: "gradient", follow: "overall", gradMode: "mesh", colorMode: "palette", color1: "#ff3d81", color2: "#7a5cff", color3: "#00e0ff", bgColor: "#0b0620", trail: 0, glow: 0, amp: 1.1, beatPulse: 1 },
    "Web Swing": { scene: "webswing", follow: "lows", colorMode: "palette", color1: "#0b1f4d", color2: "#e0242c", color3: "#ffffff", bgColor: "#0a0d24", trail: 0, glow: 2, fov: 78, amp: 1.1, beatPulse: 1, camShake: 0.7, speed: 1 },
    "Drum & Brass": { scene: "drumbrass", follow: "lows", colorMode: "palette", color1: "#0b1a3d", color2: "#e8b64a", color3: "#ffe9a8", bgColor: "#02040c", trail: 0.1, glow: 6, orbit: 0.03, fov: 50, amp: 1.1, beatPulse: 1, camShake: 0.5 },
  };

  const sc = (...names) => (c) => names.includes(c.scene);

  // Each item lives on a tab (look / motion / extras). `group` is the heading inside the tab; `adv` puts it in the Advanced fold.
  const SCENE_NAMES = { galaxy: "Galaxy", rubix: "Rubix cube", blackhole: "Black hole", sunrays: "Sun rays", slate: "Blank slate", city: "Miniature city", brutalist: "BRUTALIST", bubble: "Bubble", liquidmetal: "Liquid metal", drumbrass: "Drum & Brass", surf: "Surf", gradient: "Gradient", webswing: "Web Swing" };
  const SCENE_PRESET = { galaxy: "Galaxy", rubix: "Rubix Cube", blackhole: "Black Hole", sunrays: "Sun Rays", slate: "Blank Slate", city: "City", brutalist: "BRUTALIST", bubble: "Bubble", liquidmetal: "Liquid Metal", drumbrass: "Drum & Brass", surf: "Surf", gradient: "Gradient", webswing: "Web Swing" };
  const SCHEMA = [
    // ---- Look: scene-specific first ----
    { tab: "look", group: "This scene", key: "cityTheme", label: "Theme", type: "select", options: { day: "Day", dusk: "Dusk", night: "Night", nightclub: "Nightclub", stormy: "Stormy", snow: "Snow" }, showIf: sc("city") },
    { tab: "look", group: "This scene", key: "gradMode", label: "Gradient style", type: "select", options: { mesh: "Mesh blobs", bands: "Aurora bands", radial: "Radial tunnel" }, showIf: sc("gradient") },
    { tab: "look", group: "This scene", key: "bubbleStyle", label: "Bubble", type: "select", options: { soap: "Soap bubble", gum: "Bubble gum" }, showIf: sc("bubble") },
    { tab: "look", group: "This scene", key: "drumMode", label: "Drums", type: "select", options: { single: "One central drum", kit: "Full drum kit" }, showIf: sc("drumbrass") },
    { tab: "look", group: "This scene", key: "surfWeather", label: "Weather", type: "select", options: { sunny: "Sunny day", sunset: "Golden hour", storm: "Storm", night: "Moonlit night" }, showIf: sc("surf") },
    { tab: "look", group: "This scene", key: "brutalWeather", label: "Air", type: "select", options: { both: "Dust + rain", dust: "Dust motes only", rain: "Rain streaks only" }, showIf: (c) => c.scene === "brutalist" && c.brutalMode === "canyon" },
    { tab: "look", group: "This scene", key: "brutalAccent", label: "Accent light", type: "select", options: { orange: "Hazard orange", red: "Red", acid: "Acid green", palette: "Colour 3" }, showIf: sc("brutalist") },
    { tab: "look", group: "This scene", key: "slateShape", label: "Shape", type: "select", options: { ring: "Ring", line: "Line", grid: "Grid" }, showIf: sc("slate") },
    { tab: "look", group: "This scene", key: "slateAlbum", label: "Grid shows album art", type: "check", showIf: (c) => c.scene === "slate" && c.slateShape === "grid" },
    { tab: "look", group: "This scene", key: "ferro", label: "Ferrofluid spikes", type: "range", min: 0, max: 1.5, step: 0.05, showIf: sc("liquidmetal") },
    { tab: "look", group: "This scene", key: "reflect", label: "Shininess", type: "range", min: 0, max: 1.5, step: 0.05, showIf: sc("liquidmetal") },
    { tab: "look", group: "This scene", key: "tilt", label: "Miniature blur", type: "range", min: 0, max: 1, step: 0.05, showIf: (c) => c.scene === "city" },
    { tab: "look", group: "This scene", key: "wobble", label: "Warp / spikiness / rumble", type: "range", min: 0, max: 2.5, step: 0.1, showIf: sc("bubble", "brutalist", "liquidmetal") },
    { tab: "look", group: "This scene", key: "arms", label: "Spiral arms", type: "range", min: 2, max: 6, step: 1, showIf: sc("galaxy") },
    { tab: "look", group: "This scene", key: "density", label: "Detail", type: "range", min: 10, max: 100, step: 5, showIf: sc("galaxy", "blackhole", "sunrays", "slate", "city", "brutalist", "bubble", "liquidmetal", "surf", "drumbrass") },
    // ---- Look: colours + background ----
    { tab: "look", group: "Colours", key: "colorMode", label: "Colours from", type: "select", options: { palette: "My palette", rainbow: "Rainbow", album: "Album art" } },
    { tab: "look", group: "Colours", key: "color1", label: "Colour 1", type: "color", showIf: (c) => c.colorMode === "palette" },
    { tab: "look", group: "Colours", key: "color2", label: "Colour 2", type: "color", showIf: (c) => c.colorMode === "palette" },
    { tab: "look", group: "Colours", key: "color3", label: "Colour 3", type: "color", showIf: (c) => c.colorMode === "palette" },
    { tab: "look", group: "Colours", key: "hueSpeed", label: "Rainbow speed", type: "range", min: 0, max: 200, step: 5, showIf: (c) => c.colorMode === "rainbow" },
    { tab: "look", group: "Colours", key: "glow", label: "Glow", type: "range", min: 0, max: 40, step: 1 },
    { tab: "look", group: "Background", key: "bgColor", label: "Colour", type: "color" },
    { tab: "look", group: "Background", key: "trail", label: "Motion trails", type: "range", min: 0, max: 0.92, step: 0.02 },
    { tab: "look", group: "Background", key: "albumBg", label: "Album art behind", type: "check" },
    { tab: "look", group: "Background", key: "albumBgOpacity", label: "Album art strength", type: "range", min: 0, max: 1, step: 0.05, showIf: (c) => c.albumBg },
    { tab: "look", adv: true, key: "lineWidth", label: "Line thickness", type: "range", min: 0.5, max: 6, step: 0.1 },
    { tab: "look", adv: true, key: "albumBgBlur", label: "Album art blur", type: "range", min: 0, max: 100, step: 2, showIf: (c) => c.albumBg },
    { tab: "look", adv: true, key: "gfx", label: "Graphics style", type: "select", options: { smooth: "Smooth (HD)", pixel: "Pixel art", posterize: "Posterized pixels", gameboy: "Handheld (4-tone)", crt: "Retro CRT" } },
    { tab: "look", adv: true, key: "pixelSize", label: "Pixel size", type: "range", min: 2, max: 16, step: 1, showIf: (c) => c.gfx !== "smooth" },
    // ---- Motion ----
    { tab: "motion", group: "Reacts to", key: "follow", label: "Reacts to", type: "select", options: { tempo: "The beat (tempo)", highs: "Highs (hats, vocals)", lows: "Lows (808s / bass)", overall: "Overall loudness" } },
    { tab: "motion", group: "Reacts to", key: "focus", label: "How picky", type: "range", min: 0, max: 1, step: 0.05 },
    { tab: "motion", group: "Reacts to", key: "sensitivity", label: "Sensitivity", type: "range", min: 0.3, max: 3, step: 0.05 },
    { tab: "motion", group: "Feel", key: "amp", label: "Intensity", type: "range", min: 0.2, max: 2.5, step: 0.05 },
    { tab: "motion", group: "Feel", key: "beatPulse", label: "Beat punch", type: "range", min: 0, max: 2, step: 0.05 },
    { tab: "motion", group: "Feel", key: "smooth", label: "Snappy ↔ Smooth", type: "range", min: 0, max: 1, step: 0.05 },
    { tab: "motion", group: "Feel", key: "speed", label: "Speed", type: "range", min: 0.1, max: 3, step: 0.05 },
    { tab: "motion", group: "Camera (drag = orbit, wheel = zoom)", key: "orbit", label: "Auto spin", type: "range", min: -1, max: 1, step: 0.02 },
    { tab: "motion", group: "Camera (drag = orbit, wheel = zoom)", key: "zoom", label: "Zoom", type: "range", min: 0.5, max: 2.5, step: 0.05 },
    { tab: "motion", group: "Camera (drag = orbit, wheel = zoom)", key: "camShake", label: "Beat shake", type: "range", min: 0, max: 2, step: 0.05 },
    { tab: "motion", adv: true, key: "fov", label: "Lens (field of view)", type: "range", min: 30, max: 120, step: 1 },
    { tab: "motion", adv: true, key: "bands", label: "Frequency bands", type: "range", min: 16, max: 128, step: 8 },
    { tab: "motion", adv: true, key: "fps", label: "Frame-rate cap", type: "select", options: { 30: "30", 60: "60", 120: "120" } },
    // ---- Extras ----
    { tab: "extras", group: "Text", key: "bgTextMode", label: "Show text", type: "select", options: { off: "Off", title: "Track title", artist: "Artist", custom: "Custom" } },
    { tab: "extras", group: "Text", key: "bgTextCustom", label: "Your text", type: "text", showIf: (c) => c.bgTextMode === "custom" },
    { tab: "extras", group: "Text", key: "bgTextSize", label: "Size", type: "range", min: 0.05, max: 0.6, step: 0.01, showIf: (c) => c.bgTextMode !== "off" },
    { tab: "extras", group: "Text", key: "bgTextOpacity", label: "Opacity", type: "range", min: 0.02, max: 1, step: 0.02, showIf: (c) => c.bgTextMode !== "off" },
    { tab: "extras", group: "Text", key: "textFront", label: "In front of the scene", type: "check", showIf: (c) => c.bgTextMode !== "off" || c.lyrics !== "off" },
    { tab: "extras", group: "Lyrics", key: "lyrics", label: "Synced lyrics", type: "select", options: { off: "Off", on: "On (from Spotify)" } },
    { tab: "extras", group: "Lyrics", key: "lyricsSize", label: "Size", type: "range", min: 0.04, max: 0.2, step: 0.005, showIf: (c) => c.lyrics !== "off" },
    { tab: "extras", group: "Lyrics", key: "lyricsOpacity", label: "Opacity", type: "range", min: 0.1, max: 1, step: 0.05, showIf: (c) => c.lyrics !== "off" },
    { tab: "extras", group: "Lyrics", key: "lyricsOffset", label: "Timing nudge (s)", type: "range", min: -2, max: 2, step: 0.05, showIf: (c) => c.lyrics !== "off" },
    { tab: "extras", group: "Audio", key: "audioSource", label: "Listen to", type: "select", options: { analysis: "Spotify analysis (default)", live: "Live input (real FFT + beat tracking)" } },
    { tab: "extras", group: "Audio", key: "liveGain", label: "Live gain", type: "range", min: 0.3, max: 3, step: 0.05, showIf: (c) => c.audioSource === "live" },
    { tab: "extras", group: "Audio", type: "live", showIf: (c) => c.audioSource === "live" },
    { tab: "extras", group: "Display", key: "windowShape", label: "Window shape", type: "select", options: { fill: "Fill page", "16/9": "16:9", "21/9": "21:9", "1/1": "Square" } },
    { tab: "extras", group: "Display", key: "showInfo", label: "Show track info", type: "check" },
    { tab: "extras", group: "Display", key: "showControls", label: "Show player controls", type: "check" },
    { tab: "extras", group: "Display", key: "volCurve", label: "Volume slider curve", type: "select", options: { linear: "Linear", gentle: "Louder low end", fine: "Finer low end" } },
    { tab: "extras", group: "Director", key: "director", label: "Director mode (random on the beat)", type: "check" },
    { tab: "extras", group: "Director", key: "directorEvery", label: "Cut every", type: "select", options: { 2: "2 bars", 4: "4 bars", 8: "8 bars", 16: "16 bars" }, showIf: (c) => c.director },
    { tab: "extras", group: "DJ mode", key: "djMode", label: "Spotify DJ head", type: "select", options: { auto: "Little DJ in the corner, big when he talks", always: "Always big", off: "Off" } },
  ];
  // switching a View/Style re-themes the scene (colours, background, lens) unless "keep my colours" is on
  const VIEW_LOOK = {
    bubbleStyle: {
      soap: { color1: "#ff3ec9", color2: "#35f0e0", color3: "#ffe65a", bgColor: "#020208" },
      gum: { color1: "#ff4fa3", color2: "#ffb0d8", color3: "#ffffff", bgColor: "#2a0f2e" },
    },
    surfWeather: {
      sunny: { color1: "#0b6e8f", color2: "#bfeff0", color3: "#ffffff", bgColor: "#2b8fd6", glow: 0, trail: 0, fov: 58 },
      sunset: { color1: "#0f4a6a", color2: "#ffb15a", color3: "#fff1c9", bgColor: "#3a2a5e", glow: 0, trail: 0, fov: 58 },
      storm: { color1: "#16323a", color2: "#8a9aa0", color3: "#dfe9ee", bgColor: "#1b2127", glow: 0, trail: 0, fov: 58 },
      night: { color1: "#05203a", color2: "#1d3b6b", color3: "#7ff3ff", bgColor: "#02040f", glow: 4, trail: 0, fov: 58 },
    },
    brutalMode: {
      canyon: { brutalAccent: "orange", color1: "#0e0f11", color2: "#9a9da3", color3: "#ff6200", bgColor: "#0a0b0e", glow: 0, trail: 0, fov: 72 },
      fracture: { brutalAccent: "orange", color1: "#0e0f11", color2: "#9a9da3", color3: "#ff6200", bgColor: "#0a0b0e", glow: 0, trail: 0, fov: 60 },
      complex: { brutalAccent: "red", color1: "#101012", color2: "#8c8f94", color3: "#ff2a1a", bgColor: "#07080a", glow: 0, trail: 0, fov: 48 },
    },
    bandStyle: {
      stadium: { colorMode: "palette", color1: "#e0183c", color2: "#ffc23a", color3: "#22e6ff", bgColor: "#04050c", glow: 8, trail: 0.18, fov: 42, bandCam: "top" },
      drum: { colorMode: "palette", color1: "#0b1a3d", color2: "#e8b64a", color3: "#ffe9a8", bgColor: "#02040c", glow: 6, trail: 0.1, fov: 46 },
      toy: { colorMode: "palette", color1: "#ff6b5a", color2: "#ffd24a", color3: "#5ac8ff", bgColor: "#bfe3c4", glow: 0, trail: 0, fov: 36, tilt: 0.5, bandCam: "iso" },
    },
  };
  // choices that survive a scene/preset switch: your text, lyrics, audio and display setup
  const KEEP_KEYS = ["director", "directorEvery", "showControls", "djMode", "bgTextMode", "bgTextCustom", "bgTextSize", "bgTextOpacity", "textFront", "lyrics", "lyricsSize", "lyricsOpacity", "lyricsOffset", "audioSource", "audioDevice", "liveGain", "gfx", "pixelSize", "windowShape", "showInfo", "fps", "bands", "smooth", "keepLook", "volCurve", "lockScene", "lockColors", "lockMotion", "favs", "menuDeep"];
  const LOOK_KEYS = ["color1", "color2", "color3", "colorMode", "bgColor", "glow", "trail", "lineWidth", "hueSpeed", "albumBg", "albumBgOpacity", "albumBgBlur"];

  // little SVG pictures for the scene cards (viewBox 120x58, drawn on a dark oversized background)
  const bgR = (c) => `<rect x="-90" y="-40" width="300" height="140" fill="${c}"/>`;
  const THUMBS = {
    galaxy: bgR("#070a1c") + '<g fill="none" stroke="#c86bff" stroke-width="1.3" opacity=".9"><path d="M60 29c10-14 32-8 30 6s-24 18-36 8-8-26 10-32"/><path d="M60 29c-10 14-32 8-30-6s24-18 36-8 8 26-10 32" stroke="#5a7cff"/></g><circle cx="60" cy="29" r="4" fill="#ffd9a0"/>',
    rubix: bgR("#0b0b14") + '<g stroke="#0b0b14" stroke-width="1.2"><path d="M60 10l22 10-22 10-22-10z" fill="#ffffff"/><path d="M38 20l22 10v22L38 42z" fill="#8fd3ff"/><path d="M82 20L60 30v22l22-10z" fill="#ff9ad5"/></g>',
    blackhole: bgR("#000") + '<ellipse cx="60" cy="29" rx="42" ry="9" fill="none" stroke="#ff8a3a" stroke-width="3" opacity=".9"/><ellipse cx="60" cy="29" rx="28" ry="5" fill="none" stroke="#fff3dc" stroke-width="1.5"/><circle cx="60" cy="29" r="11" fill="#000" stroke="#ff5a1f" stroke-width=".8"/>',
    sunrays: bgR("#05010a") + '<g stroke="#ffb300" stroke-width="1.4" opacity=".8"><path d="M60 29L20 6M60 29l44-18M60 29L14 40M60 29l50 14M60 29L48 2M60 29l22 30"/></g><circle cx="60" cy="29" r="12" fill="#ff7a00"/><circle cx="60" cy="29" r="7" fill="#fff4d0"/>',
    slate: bgR("#000") + '<circle cx="60" cy="29" r="18" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2.6"/><circle cx="60" cy="29" r="11" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>',
    city: bgR("#cfe6f2") + '<path d="M10 44l50-18 50 18-50 12z" fill="#f4f0e8"/><g stroke="#0002" stroke-width=".6"><path d="M38 40v-14l10-3v15z" fill="#ff8f7a"/><path d="M50 43v-22l11-3v23z" fill="#6fc8ff"/><path d="M64 44v-12l10-3v14z" fill="#ffd86b"/><path d="M78 40v-8l9-2v9z" fill="#ff8f7a"/></g>',
    brutalist: bgR("#b9bbc0") + '<path d="M0 58V0h34l-8 58z" fill="#17181b"/><path d="M120 58V0H88l8 58z" fill="#0d0e10"/><path d="M34 0l-8 58h10l6-58z" fill="#7e8187"/><path d="M52 0h16l6 58H46z" fill="#c9c7c0" opacity=".55"/><path d="M0 52h120v6H0z" fill="#26272b"/><path d="M26 56L40 4" stroke="#ff6200" stroke-width="1.3"/><path d="M96 56L82 8" stroke="#ff6200" stroke-width="1" opacity=".7"/><path d="M60 58L60 30" stroke="#ff6200" stroke-width=".8" opacity=".5"/>',
    bubble: bgR("#020208") + '<circle cx="60" cy="29" r="22" fill="none" stroke="#35f0e0" stroke-width="2" opacity=".85"/><circle cx="60" cy="29" r="22" fill="none" stroke="#ff3ec9" stroke-width="1" stroke-dasharray="14 40" stroke-linecap="round"/><ellipse cx="52" cy="20" rx="6" ry="3" fill="#fff" opacity=".6"/>',
    liquidmetal: bgR("#040408") + '<path d="M60 8l4 14 8-4-1 11 11 2-10 6 6 9-11-3-2 11-5-9-6 8-1-11-10 3 5-9-10-4 11-3-5-9 9 3 2-8z" fill="#d8d8e4" stroke="#fff" stroke-width=".6"/>',
    gradient: bgR("#0b0620") + '<defs><radialGradient id="ga"><stop offset="0" stop-color="#ff3d81"/><stop offset="1" stop-color="#ff3d81" stop-opacity="0"/></radialGradient><radialGradient id="gb"><stop offset="0" stop-color="#00e0ff"/><stop offset="1" stop-color="#00e0ff" stop-opacity="0"/></radialGradient><radialGradient id="gc"><stop offset="0" stop-color="#7a5cff"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></radialGradient></defs><circle cx="38" cy="22" r="34" fill="url(#ga)"/><circle cx="86" cy="40" r="34" fill="url(#gb)"/><circle cx="64" cy="14" r="30" fill="url(#gc)"/>',
    webswing: bgR("#1c2250") + '<rect y="30" width="120" height="30" fill="#e0242c" fill-opacity=".35"/><path d="M0 58V20H18V58ZM102 58V14H120V58Z" fill="#0b1f4d" stroke="#e0242c" stroke-width=".6"/><path d="M0 14L72 4L96 20" stroke="#fff" stroke-width="1.4" fill="none"/><path d="M0 22L34 10M0 30L26 14" stroke="#fff" stroke-opacity=".5" stroke-width=".6" fill="none"/><path d="M86 -2V0" stroke="#fff"/>',
    surf: bgR("#3a2a5e") + '<rect y="30" width="120" height="30" fill="#0f4a6a"/><circle cx="84" cy="22" r="8" fill="#ffb15a"/><path d="M0 52C30 52 40 22 70 20C58 30 62 44 120 46V60H0Z" fill="#14708f"/><path d="M70 20C60 22 54 30 52 38C58 28 64 24 72 24Z" fill="#eefafc"/><path d="M42 40L52 33L62 40Z" fill="#f6f4e8"/><circle cx="52" cy="26" r="2.6" fill="#e0a880"/><rect x="50" y="28" width="4" height="7" fill="#1e3270"/>',
    drumbrass: bgR("#02040c") + '<path d="M60 0L38 30H82Z" fill="#ffe9a8" fill-opacity=".12"/><ellipse cx="60" cy="38" rx="34" ry="12" fill="#0b1a3d" stroke="#e8b64a" stroke-width="2"/><ellipse cx="60" cy="38" rx="22" ry="7" fill="none" stroke="#e8b64a" stroke-opacity=".6"/><ellipse cx="60" cy="38" rx="10" ry="3" fill="none" stroke="#ffe9a8"/><path d="M12 12Q22 6 28 14Q22 22 14 18Z" fill="#e8b64a"/><path d="M100 14Q110 8 114 16Q108 24 100 20Z" fill="#e8b64a"/>',
  };

  // ---------- helpers ----------
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ss = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const pingpong = (u) => { const f = u - Math.floor(u); return 1 - Math.abs(2 * f - 1); };

  function hexToRgb(h) {
    const m = /^#?([0-9a-f]{6})$/i.exec(h || "");
    const n = m ? parseInt(m[1], 16) : 0x888888;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function hslToRgb(h, s, l) {
    h /= 360;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h * 12) % 12;
      return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
    };
    return [f(0), f(8), f(4)];
  }
  const rgbStr = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  const mixArr = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

  function loadSettings() {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }; }
    catch (e) { return { ...DEFAULTS }; }
  }
  function saveSettings(cfg) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }
  function currentItem() {
    const d = Spicetify.Player.data || {};
    return d.item || d.track || null;
  }
  function itemTitle(item) {
    return item ? item.name || (item.metadata && item.metadata.title) || "" : "";
  }
  function itemArtists(item) {
    const a = item && (item.artists ? item.artists.map((x) => x.name).join(", ") : item.metadata && item.metadata.artist_name);
    return a || "";
  }
  function coverUrl(item) {
    const md = (item && item.metadata) || {};
    const u = md.image_xlarge_url || md.image_large_url || md.image_url || "";
    const m = /spotify:image:(\w+)/.exec(u);
    return m ? `https://i.scdn.co/image/${m[1]}` : u.startsWith("http") ? u : "";
  }
  function safeAudioData(uri) {
    try {
      if (typeof Spicetify.getAudioData !== "function") return Promise.reject(new Error("getAudioData unavailable"));
      return Promise.resolve(Spicetify.getAudioData(uri));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  function findIndex(arr, t) {
    let lo = 0, hi = arr.length - 1, r = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid].start <= t) { r = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return r;
  }
  function bgStars(n) {
    const a = [];
    for (let i = 0; i < n; i++) {
      const th = Math.random() * TAU, z = Math.random() * 2 - 1, s = Math.sqrt(1 - z * z);
      a.push({ x: s * Math.cos(th) * 80, y: z * 80, z: s * Math.sin(th) * 80, p: Math.random() * 6 });
    }
    return a;
  }

  // Pull a 3-color palette (vibrant / prominent / light) straight out of the cover image.
  // Throws if the canvas is tainted (cover loaded without CORS); callers catch.
  const toHex = (r, g, b) => "#" + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  function extractPalette(img) {
    const S = 32;
    const c = document.createElement("canvas");
    c.width = S; c.height = S;
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0, S, S);
    const d = g.getImageData(0, 0, S, S).data;
    const bins = new Map();
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 200) continue;
      const key = ((d[i] >> 5) << 6) | ((d[i + 1] >> 5) << 3) | (d[i + 2] >> 5);
      let e = bins.get(key);
      if (!e) { e = { n: 0, r: 0, g: 0, b: 0 }; bins.set(key, e); }
      e.n++; e.r += d[i]; e.g += d[i + 1]; e.b += d[i + 2];
    }
    const list = [];
    bins.forEach((e) => {
      const r = e.r / e.n, gg = e.g / e.n, b = e.b / e.n;
      const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
      list.push({ r, g: gg, b, n: e.n, sat: mx ? (mx - mn) / mx : 0, val: mx / 255 });
    });
    if (!list.length) return null;
    const best = (arr, score) => arr.reduce((a, b) => (score(b) > score(a) ? b : a), arr[0]);
    const dist = (p, q) => Math.hypot(p.r - q.r, p.g - q.g, p.b - q.b);
    const vib = best(list, (e) => (0.15 + e.sat) * (0.3 + e.val) * Math.sqrt(e.n));
    let rest = list.filter((e) => dist(e, vib) > 60);
    const prom = rest.length ? best(rest, (e) => e.n * (0.4 + e.sat)) : vib;
    rest = list.filter((e) => dist(e, vib) > 40 && dist(e, prom) > 40 && e.val > 0.5);
    const light = rest.length ? best(rest, (e) => (0.1 + e.sat) * Math.sqrt(e.n)) : { r: lerp(vib.r, 255, 0.5), g: lerp(vib.g, 255, 0.5), b: lerp(vib.b, 255, 0.5) };
    const lift = (e) => {
      const mx = Math.max(e.r, e.g, e.b, 1);
      const k = clamp(150 / mx, 1, 3);
      return toHex(e.r * k, e.g * k, e.b * k);
    };
    return { a: lift(vib), b: lift(prom), c: lift(light) };
  }
  const okHex = (h) => typeof h === "string" && /^#?[0-9a-f]{6}$/i.test(h);

  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const GB = [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]];

  // 3x3 matrices (row-major) for the Rubix cube
  const RM = (ax, a) => {
    const c = Math.cos(a), s = Math.sin(a);
    if (ax === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
    if (ax === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
    return [c, -s, 0, s, c, 0, 0, 0, 1];
  };
  const mmul = (A, B) => {
    const r = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j];
    return r;
  };
  const mvec = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];

  // @@TEMPO-BEGIN
  // Beat tracker for live input. Onset strength is binned at 50 Hz; every 0.5 s the autocorrelation
  // of the last ~8 s votes for a period (harmonic-summed, gently biased to 70-180 BPM), then the
  // beat phase is found by comb-summing onsets, and a free-running beat clock is nudged toward it.
  // If no steady pulse is found it falls back to raw onsets, so it still reacts to unsteady music.
  const TP = { BIN: 0.01, LEN: 800, MINL: 32, MAXL: 78 };
  function makeTempo() {
    return { buf: new Float32Array(TP.LEN), pos: 0, filled: 0, binIdx: 0, evalT: 0, clk: 0, f0: 0,
      bpm: 0, conf: 0, period: 0, locked: false, nextBeat: 0, beatIdx: 0, env: 0, cand: 0, candN: 0,
      lastOnset: -9, avg: 0, beatDur: 0.5 };
  }
  function tempoFeed(tr, flux, dt) {
    const t0 = tr.clk, f0 = tr.f0;
    tr.clk += dt;
    tr.f0 = flux;
    tr.avg += (flux - tr.avg) * (1 - Math.exp(-dt * 2));
    // resample the per-frame onset strength onto a fixed 100 Hz grid by linear interpolation, so the
    // series does not depend on the frame rate (no frame-count patterns that look like a rhythm)
    while ((tr.binIdx + 1) * TP.BIN <= tr.clk) {
      tr.binIdx++;
      const w = dt > 0 ? clamp((tr.binIdx * TP.BIN - t0) / dt, 0, 1) : 1;
      tr.buf[tr.binIdx % TP.LEN] = lerp(f0, flux, w);
      if (tr.filled < TP.LEN) tr.filled++;
    }
    // raw onset (used until a steady pulse is found)
    const onset = flux > tr.avg * 3 + 0.05 && tr.clk - tr.lastOnset > 0.22;
    if (onset) tr.lastOnset = tr.clk;
    if (tr.clk - tr.evalT >= 0.5 && tr.filled >= 400) { tr.evalT = tr.clk; tempoEval(tr); }
    if (tr.locked) {
      while (tr.clk >= tr.nextBeat) { tr.beatIdx++; tr.env = 1; tr.nextBeat += tr.period; }
    } else if (onset) { tr.beatIdx++; tr.env = 1; }
    tr.env *= Math.exp(-dt * 5);
  }
  function tempoEval(tr) {
    const n = tr.filled, x = new Float32Array(n);
    let mean = 0;
    const endBin = tr.binIdx - 1; // last bin that can still be written is binIdx; skip it
    for (let i = 0; i < n; i++) { x[i] = tr.buf[(endBin - (n - 1 - i) + TP.LEN * 4) % TP.LEN]; mean += x[i]; }
    mean /= n;
    for (let i = 0; i < n; i++) x[i] = Math.max(0, x[i] - mean * 1.1);
    const ac = new Float32Array(TP.MAXL * 2 + 2);
    for (let l = 0; l < ac.length; l++) {
      let s = 0;
      for (let i = 0; i + l < n; i++) s += x[i] * x[i + l];
      ac[l] = s / Math.max(1, n - l);
    }
    if (ac[0] < 1e-6) { tr.conf *= 0.8; if (tr.conf < 0.1) tr.locked = false; return; }
    let best = -1, bs = 0, mn = 1e9, mx = 0;
    for (let l = TP.MINL; l <= TP.MAXL; l++) {
      const bpm = 60 / (l * TP.BIN);
      const prior = Math.exp(-0.5 * Math.pow(Math.log2(bpm / 118) / 0.7, 2));
      const s = (ac[l] + 0.5 * ac[2 * l] + 0.25 * (ac[2 * l + 1] + ac[2 * l - 1]) * 0.5) * (0.55 + 0.45 * prior);
      if (s < mn) mn = s;
      if (s > mx) mx = s;
      if (s > bs && ac[l] >= ac[l - 1] && ac[l] >= ac[l + 1]) { bs = s; best = l; }
    }
    if (best < 0) { tr.conf *= 0.8; if (tr.conf < 0.1) tr.locked = false; return; }
    // parabolic refinement
    const a = ac[best - 1], b = ac[best], c = ac[best + 1], den = a - 2 * b + c;
    const lag = best + (den < 0 ? clamp(0.5 * (a - c) / den, -0.5, 0.5) : 0);
    const bpmNew = 60 / (lag * TP.BIN);
    let pm = 0;
    for (let l = TP.MINL; l <= TP.MAXL; l++) pm += ac[l];
    pm /= TP.MAXL - TP.MINL + 1;
    // a real pulse has a clear peak standing above the rest of the autocorrelation; noise is flat
    const conf = clamp((ac[best] / ac[0]) * 2.2, 0, 1) * clamp((ac[best] / Math.max(1e-9, pm) - 1.25) / 0.8, 0, 1);
    tr.conf = lerp(tr.conf, conf, 0.5);
    // octave / jump protection: a different tempo must win 3 evaluations in a row
    if (tr.bpm > 0 && Math.abs(Math.log2(bpmNew / tr.bpm)) > 0.06) {
      if (Math.abs(Math.log2(bpmNew / tr.cand)) < 0.04) tr.candN++; else { tr.cand = bpmNew; tr.candN = 1; }
      if (tr.candN < 3 && tr.locked) return;
      tr.bpm = bpmNew; tr.candN = 0;
    } else tr.bpm = tr.bpm > 0 ? lerp(tr.bpm, bpmNew, 0.35) : bpmNew;
    if (tr.conf < 0.2) { tr.locked = false; return; }
    // joint refinement: search period (+-3%) and phase for the comb of beats that collects the most onset energy
    const p0 = 60 / tr.bpm;
    let p = p0, bo = 0, bsum = -1;
    for (let di = -6; di <= 6; di++) {
      const pc = p0 * (1 + di * 0.005), pbc = pc / TP.BIN, steps = Math.max(8, Math.round(pbc));
      for (let st = 0; st < steps; st++) {
        const off = (st / steps) * pbc;
        let sum = 0, cnt = 0;
        for (let k = off; k < n; k += pbc) { sum += x[Math.min(n - 1, Math.round(k))]; cnt++; }
        sum /= Math.max(1, cnt);
        if (sum > bsum * 1.0001) { bsum = sum; bo = off; p = pc; }
      }
    }
    tr.bpm = 60 / p;
    tr.period = p; tr.beatDur = p;
    // bin j is at time clk - (n-1-j)*BIN ; a beat at bin bo + k*pb
    const tEnd = endBin * TP.BIN, t0 = tEnd - (n - 1 - bo) * TP.BIN;
    let est = t0 + Math.ceil((tEnd - t0) / p) * p; // first estimated beat at/after "now"
    if (!tr.locked) { tr.nextBeat = est; tr.locked = true; }
    else {
      let err = ((est - tr.nextBeat + p * 1.5) % p) - p / 2;
      tr.nextBeat += err * 0.35;
    }
  }
  // @@TEMPO-END

  // ---------- engine ----------
  function mount(root) {
    const cfg = loadSettings();
    const VALID = ["galaxy", "rubix", "blackhole", "sunrays", "slate", "city", "brutalist", "bubble", "liquidmetal", "drumbrass", "surf", "gradient", "webswing"];
    const MIGRATE = { brutal2: "brutalist", bloom: "bubble", liminal: "galaxy", marchingband: "drumbrass", ocean: "surf" }; // scenes that no longer exist
    if (MIGRATE[cfg.scene]) cfg.scene = MIGRATE[cfg.scene];
    cfg.brutalMode = "canyon";
    if (!VALID.includes(cfg.scene)) cfg.scene = "galaxy";

    if (window.__SPV_FLOAT) { try { window.__SPV_FLOAT.destroy(); } catch (e) {} window.__SPV_FLOAT = null; }
    root.innerHTML = "";
    root.classList.add("spv-root");
    let extraCss = document.getElementById("spv-extra-css");
    if (!extraCss) {
      extraCss = document.createElement("style");
      extraCss.id = "spv-extra-css";
      extraCss.textContent = `
.spv-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 8px}
.spv-card{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px solid rgba(255,255,255,.14);border-radius:8px;overflow:hidden;background:#111;display:flex;flex-direction:column}
.spv-card:hover{border-color:rgba(255,255,255,.4)}
.spv-card.on{border-color:#1ed760;box-shadow:0 0 0 1px #1ed760 inset}
.spv-thumb{display:block;height:60px;background:#000;overflow:hidden}
.spv-thumb svg{display:block;width:100%;height:100%}
.spv-cn{font-size:10.5px;line-height:1.2;padding:4px 4px 5px;text-align:center;color:#ddd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.spv-keep{font-size:11px;opacity:.75;display:flex;align-items:center;gap:4px;cursor:pointer}
.spv-tabs{display:flex;gap:4px;margin:10px 0 2px;border-bottom:1px solid rgba(255,255,255,.12)}
.spv-tab{all:unset;cursor:pointer;padding:6px 12px;font-size:12px;font-weight:700;opacity:.55;border-bottom:2px solid transparent}
.spv-tab.on{opacity:1;border-bottom-color:#1ed760}
.spv-adv{margin-top:12px;border-top:1px solid rgba(255,255,255,.12);padding-top:6px}
.spv-adv summary{cursor:pointer;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.6;padding:4px 0}
.spv-ctl{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);width:min(620px,92%);z-index:5;color:#fff;background:rgba(10,10,12,.55);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:7px 14px 8px;transition:opacity .3s;font-size:11px}
.spv-ctl-seek{display:flex;align-items:center;gap:8px}
.spv-ctl-seek .tc,.spv-ctl-seek .td{width:34px;opacity:.7;font-variant-numeric:tabular-nums;text-align:center}
.spv-ctl input[type=range]{-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;background:rgba(255,255,255,.25);outline:none;flex:1;min-width:0;cursor:pointer}
.spv-ctl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:#fff;border:none}
.spv-ctl input[type=range]:hover::-webkit-slider-thumb{background:#1ed760}
.spv-ctl-row{display:flex;align-items:center;justify-content:space-between;margin-top:3px}
.spv-ctl .grp{display:flex;align-items:center;gap:4px;flex:1}
.spv-ctl .grp.c{justify-content:center;flex:0 0 auto;gap:6px}
.spv-ctl .grp.r{justify-content:flex-end;gap:6px}
.spv-ctl .grp.r .vol{max-width:96px;flex:0 1 96px}
.spv-cb{all:unset;cursor:pointer;position:relative;width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:50%;opacity:.85;color:#fff;transition:background .15s,color .15s,transform .1s}
.spv-cb svg{width:20px;height:20px;fill:currentColor;display:block}
.spv-cb svg.st{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.spv-cb:active{transform:scale(.92)}
.spv-cb .dot{position:absolute;bottom:2px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#1ed760;opacity:0;transform:scale(.4);transition:all .15s}
.spv-cb.on .dot{opacity:1;transform:scale(1)}
.spv-cb.on{background:rgba(30,215,96,.18);box-shadow:0 0 0 1px rgba(30,215,96,.55) inset;color:#1ed760}
.spv-toast{position:absolute;left:50%;bottom:100%;transform:translate(-50%,6px);margin-bottom:6px;background:rgba(20,20,24,.92);color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:4px 12px;font-size:11px;font-weight:700;opacity:0;pointer-events:none;transition:all .2s;white-space:nowrap}
.spv-toast.show{opacity:1;transform:translate(-50%,0)}
.spv-pill{all:unset;cursor:pointer;margin-left:4px;padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.35);font:800 10.5px/1 sans-serif;letter-spacing:.08em;color:#fff;transition:all .15s}
.spv-pill:hover{background:#fff;color:#000}
.spv-pill:active{transform:scale(.94)}
.spv-dock{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:8;display:flex;align-items:center;gap:1px;background:rgba(10,10,12,.55);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:3px;color:#fff;font-size:12px;transition:opacity .3s}
.spv-dock button{all:unset;cursor:pointer;box-sizing:border-box;min-width:28px;height:28px;border-radius:999px;display:flex;align-items:center;justify-content:center;padding:0 5px;color:#fff;opacity:.85;font-size:15px}
.spv-dock button:hover{background:rgba(255,255,255,.14);opacity:1}
.spv-dock .dn{font-size:12px;font-weight:700;min-width:84px;max-width:150px;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;line-height:28px;text-align:center}
.spv-dock .dk{font-size:11px;font-weight:700;letter-spacing:.02em}
.spv-dock .du[disabled]{opacity:.3;pointer-events:none}
.spv-dock i{width:1px;height:16px;background:rgba(255,255,255,.2);margin:0 3px}
.spv-root.spv-idle .spv-dock{opacity:0;pointer-events:none}
.spv-win .spv-dock{display:none}
.spv-q{flex:1;min-width:0;margin:0 8px;background:#222;color:#eee;border:1px solid #444;border-radius:999px;padding:4px 10px;font-size:11px;outline:none}
.spv-q:focus{border-color:#1ed760}
.spv-car{position:relative;display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x proximity;margin:4px -14px 6px;padding:2px 14px 8px}
.spv-car::-webkit-scrollbar{height:5px}.spv-car::-webkit-scrollbar-thumb{background:rgba(255,255,255,.2);border-radius:3px}
.spv-car .spv-card{flex:0 0 100px;scroll-snap-align:center}
.spv-live{display:block;width:100%;height:100%}
.spv-chip{all:unset;cursor:pointer;box-sizing:border-box;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);font-size:11px;color:#ddd;display:inline-flex;align-items:center;gap:4px}
.spv-chip:hover{border-color:rgba(255,255,255,.5)}
.spv-chip.on{background:#1ed760;border-color:#1ed760;color:#000;font-weight:700}
.spv-chip[disabled]{opacity:.35;pointer-events:none}
.spv-btn.pri{background:#1ed760;color:#000;font-weight:700}.spv-btn.pri:hover{background:#3ae879}
.spv-lbl{font-size:10px;letter-spacing:.08em;text-transform:uppercase;opacity:.55;align-self:center;margin-right:2px}
.spv-fav{display:inline-flex;border:1px solid rgba(255,255,255,.2);border-radius:999px;overflow:hidden}
.spv-fav button{all:unset;cursor:pointer;padding:4px 8px;font-size:11px;color:#ddd}
.spv-fav button:hover{background:rgba(255,255,255,.12)}
.spv-fav .d{opacity:.6;border-left:1px solid rgba(255,255,255,.15)}
.spv-deep{margin-top:12px;border-top:1px solid rgba(255,255,255,.12);padding-top:4px}
.spv-deep>summary{cursor:pointer;font-size:12px;font-weight:700;padding:8px 0;list-style:none;display:flex;align-items:center;gap:6px}
.spv-deep>summary::-webkit-details-marker{display:none}
.spv-deep>summary:before{content:"▸";opacity:.7;transition:transform .15s}
.spv-deep[open]>summary:before{transform:rotate(90deg)}
.spv-rs{all:unset;cursor:pointer;opacity:.4;font-size:13px;width:16px;text-align:center;flex:0 0 16px}
.spv-rs:hover{opacity:1;color:#1ed760}
.spv-row.flash{animation:spvflash 1.5s ease-out}
@keyframes spvflash{0%,40%{background:rgba(30,215,96,.35)}100%{background:transparent}}
.spv-badge{display:inline-block;font-size:9px;letter-spacing:.06em;text-transform:uppercase;opacity:.55;margin:8px 0 -2px}
.spv-pal{position:absolute;inset:0;z-index:20;display:none;align-items:flex-start;justify-content:center;padding-top:12%;background:rgba(0,0,0,.45);backdrop-filter:blur(3px)}
.spv-pal.open{display:flex}
.spv-pal .box{width:min(520px,92%);background:rgba(18,18,22,.97);border:1px solid rgba(255,255,255,.15);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6);overflow:hidden;color:#eee;font-size:13px}
.spv-pal .pq{all:unset;box-sizing:border-box;width:100%;padding:14px 16px;font-size:15px;border-bottom:1px solid rgba(255,255,255,.1);color:#fff}
.spv-pal .pl{max-height:min(340px,50vh);overflow-y:auto;padding:6px}
.spv-pal .pi{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;cursor:pointer}
.spv-pal .pi.sel{background:rgba(255,255,255,.12)}
.spv-pal .pk{flex:0 0 66px;font-size:9px;letter-spacing:.08em;text-transform:uppercase;opacity:.5}
.spv-pal .pt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.spv-pal .ps{font-size:11px;opacity:.5;white-space:nowrap}
.spv-pal .pf{padding:7px 14px;font-size:10.5px;opacity:.5;border-top:1px solid rgba(255,255,255,.08)}
.spv-pal .pe{padding:18px;text-align:center;opacity:.5}
.spv-ctl .vol{position:relative;height:20px;min-width:60px;cursor:pointer;touch-action:none;outline:none;--p:50%}
.spv-ctl .vol:before{content:"";position:absolute;left:0;right:0;top:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.25)}
.spv-ctl .vol .vf{position:absolute;left:0;top:8px;height:4px;border-radius:2px;background:#fff;width:var(--p)}
.spv-ctl .vol .vk{position:absolute;top:4px;left:var(--p);width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#fff}
.spv-ctl .vol:hover .vf,.spv-ctl .vol:focus-visible .vf{background:#1ed760}
.spv-ctl .vol:hover .vk{background:#1ed760}
/* ---- floating window mode ---- */
.spv-float{position:fixed;z-index:99999;background:#000;border:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden}
.spv-fh{height:26px;flex:none;display:flex;align-items:center;gap:4px;padding:0 6px 0 10px;background:rgba(24,24,24,.96);color:#ddd;font:700 11px sans-serif;cursor:move;user-select:none;touch-action:none}
.spv-fh .sp{flex:1}
.spv-float .fb{all:unset;cursor:pointer;width:20px;height:20px;border-radius:5px;display:flex;align-items:center;justify-content:center;color:#ccc}
.spv-float .fb:hover{background:rgba(255,255,255,.16);color:#fff}
.spv-fbody{flex:1;min-height:0;position:relative}
.spv-fgrip{position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:nwse-resize;z-index:9;touch-action:none;background:linear-gradient(135deg,transparent 50%,rgba(255,255,255,.55) 50%,rgba(255,255,255,.55) 58%,transparent 58%,transparent 70%,rgba(255,255,255,.55) 70%,rgba(255,255,255,.55) 78%,transparent 78%)}
.spv-root.spv-win{min-height:0!important;padding:0!important;height:100%!important;width:100%!important}
.spv-win .spv-stage{border-radius:0;box-shadow:none;width:100%!important;height:100%!important;aspect-ratio:auto!important}
.spv-win .spv-info,.spv-win .spv-panel,.spv-win .spv-ctl-seek,.spv-win .spv-ctl .grp.l,.spv-win .spv-ctl .grp.r,.spv-win .spv-btn.hidewin{display:none!important}
.spv-win .spv-ctl{width:auto;bottom:8px;padding:3px 8px}
.spv-win .spv-toolbar{top:6px;right:6px}
.spv-ph{display:flex;flex-direction:column;align-items:center;gap:12px;padding:60px 20px;color:#aaa;font-size:14px}
.spv-phead{display:flex;align-items:center;justify-content:space-between;position:sticky;top:-14px;margin:-14px -14px 8px;padding:12px 14px 8px;background:rgba(14,14,14,.96);z-index:3}
.spv-phead h3{margin:0}
.spv-x{all:unset;cursor:pointer;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#ddd;background:rgba(255,255,255,.08)}
.spv-x:hover{background:rgba(255,255,255,.2);color:#fff}
.spv-toolbar{z-index:8}

.spv-cb:hover{opacity:1;background:rgba(255,255,255,.12)}
.spv-cb.on:hover{background:rgba(30,215,96,.28)}
.spv-cb.big{background:#fff;color:#000;opacity:1;width:38px;height:38px}
.spv-cb.big:hover{background:#1ed760}
.spv-cb.on{color:#1ed760;opacity:1}
.spv-root.spv-idle .spv-ctl{opacity:0;pointer-events:none}
.spv-ctl ~ .spv-info,.spv-stage .spv-info{bottom:104px}
@media (max-width:640px){.spv-ctl .grp.r{display:none}}
`;
      document.head.appendChild(extraCss);
    }

    const stage = document.createElement("div");
    stage.className = "spv-stage";
    const canvas = document.createElement("canvas");
    canvas.className = "spv-canvas";
    canvas.style.touchAction = "none";
    canvas.style.cursor = "grab";
    stage.appendChild(canvas);

    const info = document.createElement("div");
    info.className = "spv-info";
    info.innerHTML = '<div class="t"></div><div class="a"></div><div class="s"></div>';
    stage.appendChild(info);

    const toolbar = document.createElement("div");
    toolbar.className = "spv-toolbar";
    const btnSettings = document.createElement("button");
    btnSettings.className = "spv-btn";
    btnSettings.textContent = "⚙ Settings";
    const btnFs = document.createElement("button");
    btnFs.className = "spv-btn";
    btnFs.textContent = "⛶ Fullscreen";
    const SVGI = (d) => '<svg viewBox="0 0 24 24" width="14" height="14" style="vertical-align:-2px;margin-right:5px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round">' + d + '</svg>';
    const btnWin = document.createElement("button");
    btnWin.className = "spv-btn"; btnWin.title = "Pop out into a floating window (W)";
    btnWin.innerHTML = SVGI('<rect x="3" y="4" width="18" height="14" rx="2"/><rect x="11" y="10" width="8" height="6" rx="1" fill="currentColor"/>') + "Window";
    const btnCol = document.createElement("button");
    btnCol.className = "spv-btn hidewin"; btnCol.title = "Randomize colours (C)";
    btnCol.innerHTML = SVGI('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/>') + "Colours";
    btnSettings.classList.add("hidewin"); btnFs.classList.add("hidewin");
    toolbar.append(btnCol, btnWin, btnSettings, btnFs);
    stage.appendChild(toolbar);

    // ----- quick dock: scene stepper + randomize + undo + command palette, always one click away -----
    const dock = document.createElement("div");
    dock.className = "spv-dock";
    dock.innerHTML = '<button class="dp" title="Previous scene ([)">‹</button><button class="dn" title="Pick a scene (Ctrl+K)"></button><button class="dx" title="Next scene (])">›</button><i></i>' +
      '<button class="dr" title="Randomize look (X) · locks are respected">' + SVGI('<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/>').replace("margin-right:5px", "margin-right:0") + '</button>' +
      '<button class="du" title="Undo (Ctrl+Z)">↶</button><button class="dk" title="Command palette (Ctrl+K)">⌘K</button>';
    stage.appendChild(dock);
    dock.addEventListener("pointerdown", (e) => e.stopPropagation());
    const dockName = dock.querySelector(".dn"), dockUndo = dock.querySelector(".du");
    dock.querySelector(".dp").onclick = () => stepScene(-1);
    dock.querySelector(".dx").onclick = () => stepScene(1);
    dock.querySelector(".dr").onclick = () => surprise();
    dock.querySelector(".du").onclick = () => histGo(-1);
    dock.querySelector(".dk").onclick = () => togglePalette();
    dockName.onclick = () => togglePalette();

    // ----- player controls (seek / play / skip / volume / shuffle / repeat) -----
    const ctl = document.createElement("div");
    ctl.className = "spv-ctl";
    const IC = {
      play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
      pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
      prev: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="2.6" height="14" rx="1"/><path d="M19 6.2v11.6a.9.9 0 0 1-1.4.75l-8.2-5.8a.9.9 0 0 1 0-1.5l8.2-5.8A.9.9 0 0 1 19 6.2z"/></svg>',
      next: '<svg viewBox="0 0 24 24"><rect x="16.4" y="5" width="2.6" height="14" rx="1"/><path d="M5 6.2v11.6a.9.9 0 0 0 1.4.75l8.2-5.8a.9.9 0 0 0 0-1.5L6.4 5.45A.9.9 0 0 0 5 6.2z"/></svg>',
      shuf: '<svg viewBox="0 0 24 24" class="st"><path d="M16 4h4v4M4 20 20 4M20 16v4h-4M14.5 14.5 20 20M4 4l5 5"/></svg>',
      rep: '<svg viewBox="0 0 24 24" class="st"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
      vol: '<svg viewBox="0 0 24 24" class="st"><path d="M11 5 6.5 9H3v6h3.5L11 19z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
      dir: '<svg viewBox="0 0 24 24" class="st"><path d="M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 9l2.5-5 3 1.2L7 10M10 9l2.5-5 3 1.2L13 10M16 9l2.5-5 1.5.6"/></svg>',
      mute: '<svg viewBox="0 0 24 24" class="st"><path d="M11 5 6.5 9H3v6h3.5L11 19z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    };
    ctl.innerHTML =
      '<div class="spv-ctl-seek"><span class="tc">0:00</span><input type="range" class="seek" min="0" max="1000" step="1" value="0"><span class="td">0:00</span></div>' +
      '<div class="spv-ctl-row"><div class="grp l"><button class="spv-cb shuf" title="Shuffle">' + IC.shuf + '<i class="dot"></i></button><button class="spv-cb dir" title="Director mode: cuts to a new look on the beat">' + IC.dir + '<i class="dot"></i></button><button class="spv-pill djp" title="Skip to the Spotify DJ">DJ</button></div>' +
      '<div class="grp c"><button class="spv-cb prev" title="Previous">' + IC.prev + '</button><button class="spv-cb play big" title="Play / pause">' + IC.play + '</button><button class="spv-cb next" title="Next">' + IC.next + '</button></div>' +
      '<div class="grp r"><button class="spv-cb vi" title="Mute">' + IC.vol + '</button><div class="vol" tabindex="0" role="slider" aria-label="Volume" aria-valuemin="0" aria-valuemax="100"><i class="vf"></i><i class="vk"></i></div></div></div>' +
      '<div class="spv-toast"></div>';
    stage.appendChild(ctl);
    const $c = (q) => ctl.querySelector(q);
    const elSeek = $c(".seek"), elTc = $c(".tc"), elTd = $c(".td"), elPlay = $c(".play"), elVol = $c(".vol"), elShuf = $c(".shuf"), elDir = $c(".dir"), elDjp = $c(".djp"), elVi = $c(".vi");
    let seeking = false, lastCtl = 0;
    const fmt = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    const P_ = () => Spicetify.Player;
    const safe = (fn) => { try { return fn(); } catch (e) {} };
    elSeek.addEventListener("input", () => { seeking = true; const d = safe(() => P_().getDuration()) || 0; elTc.textContent = fmt(d * elSeek.value / 1000); });
    elSeek.addEventListener("change", () => { const d = safe(() => P_().getDuration()) || 0; safe(() => P_().seek(Math.round(d * elSeek.value / 1000))); seeking = false; });
    $c(".prev").onclick = () => safe(() => P_().back());
    $c(".next").onclick = () => safe(() => P_().next());
    elPlay.onclick = () => { safe(() => P_().togglePlay()); setTimeout(updateCtl, 150); };
    const toast = $c(".spv-toast"); let toastT = 0, shufLocal = null, lockUntil = 0, preMute = 0.5;
    const say = (m) => { toast.textContent = m; toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 1600); };
    elShuf.onclick = () => {
      const now = shufLocal !== null ? shufLocal : !!safe(() => P_().getShuffle());
      shufLocal = !now; lockUntil = performance.now() + 900; safe(() => P_().toggleShuffle());
      elShuf.classList.toggle("on", shufLocal); say("Shuffle " + (shufLocal ? "on" : "off"));
    };
    const DJ_PL = "spotify:playlist:37i9dQZF1EYkqdzj48dyYq";
    function skipToDJ() {
      const cu = String((Spicetify.Player.data || {}).context_uri || "");
      // already in a DJ session: press Spotify's own DJ button, which brings in the next DJ commentary
      for (const q of ['[data-testid="dj-button"]', '[data-testid*="dj" i] button', 'button[aria-label*="DJ" i]', 'button[aria-label*="Tap" i]']) {
        const el = document.querySelector(q); if (el && !ctl.contains(el)) { el.click(); say("Asking the DJ to jump in…"); return; }
      }
      if (cu.includes("37i9dQZF1EYkqdzj48dyYq")) { safe(() => P_().next()); say("Skipping ahead to the DJ…"); return; }
      // not in a DJ session: start one (the DJ opens with a voice intro)
      try {
        const PA = Spicetify.Platform && Spicetify.Platform.PlayerAPI;
        if (PA && PA.play) { PA.play({ uri: DJ_PL }, {}, {}); say("Starting the DJ…"); return; }
        if (Spicetify.Player.playUri) { Spicetify.Player.playUri(DJ_PL); say("Starting the DJ…"); return; }
      } catch (e) {}
      say("Couldn't reach the DJ from here");
    }
    elDir.onclick = () => { cfg.director = !cfg.director; saveSettings(cfg); dir.n = 0; dir.cool = 2; elDir.classList.toggle("on", cfg.director); say(cfg.director ? "Director on: new look every " + (+cfg.directorEvery || 4) + " bars" : "Director off"); renderPanel(); };
    elDjp.onclick = () => skipToDJ();
    // custom volume slider: the whole track maps to the whole range (0 at the far left, 100% at the far right)
    const volExp = () => ({ linear: 1, gentle: 0.6, fine: 2 }[cfg.volCurve] || 1);
    let volPos = 0.5, volDrag = false, volHold = 0;
    const volShow = () => { elVol.style.setProperty("--p", (volPos * 100).toFixed(1) + "%"); elVol.setAttribute("aria-valuenow", Math.round(volPos * 100)); const m = volPos < 0.005 ? "1" : "0"; if (elVi.dataset.m !== m) { elVi.dataset.m = m; elVi.innerHTML = m === "1" ? IC.mute : IC.vol; } };
    const volSend = (pos) => { volHold = performance.now() + 1000; volPos = clamp(pos, 0, 1); volShow(); safe(() => P_().setVolume(volPos < 0.005 ? 0 : Math.pow(volPos, volExp()))); };
    const volFromEvent = (e) => { const r = elVol.getBoundingClientRect(); return (e.clientX - r.left) / Math.max(1, r.width); };
    elVol.addEventListener("pointerdown", (e) => { volDrag = true; try { elVol.setPointerCapture(e.pointerId); } catch (er) {} volSend(volFromEvent(e)); e.preventDefault(); });
    elVol.addEventListener("pointermove", (e) => { if (volDrag) volSend(volFromEvent(e)); });
    const volUp = () => { volDrag = false; };
    elVol.addEventListener("pointerup", volUp); elVol.addEventListener("pointercancel", volUp);
    elVol.addEventListener("wheel", (e) => { e.preventDefault(); e.stopPropagation(); volSend(volPos + (e.deltaY < 0 ? 0.05 : -0.05)); }, { passive: false });
    elVol.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.05 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0; if (d) { e.preventDefault(); e.stopPropagation(); volSend(volPos + d); } });
    elVi.onclick = () => { if (volPos >= 0.005) { preMute = volPos; volSend(0); } else volSend(preMute || 0.5); };
    function updateCtl() {
      ctl.style.display = cfg.showControls ? "" : "none";
      elDir.classList.toggle("on", !!cfg.director);
      if (!cfg.showControls) return;
      const d = safe(() => P_().getDuration()) || 0, p = safe(() => P_().getProgress()) || 0;
      if (!seeking) { elSeek.value = d ? Math.round(p / d * 1000) : 0; elTc.textContent = fmt(p); }
      elTd.textContent = fmt(d);
      const pl = !!safe(() => P_().isPlaying()); if (elPlay.dataset.s !== String(pl)) { elPlay.dataset.s = String(pl); elPlay.innerHTML = pl ? IC.pause : IC.play; }
      if (!volDrag && performance.now() > volHold) { const v = safe(() => P_().getVolume()); if (typeof v === "number") { volPos = v <= 0 ? 0 : Math.pow(clamp(v, 0, 1), 1 / volExp()); volShow(); } }
      if (performance.now() > lockUntil) shufLocal = null;
      const sh = shufLocal !== null ? shufLocal : !!safe(() => P_().getShuffle()); elShuf.classList.toggle("on", sh);
    }
    ctl.addEventListener("pointerdown", (e) => e.stopPropagation());

    const panel = document.createElement("div");
    panel.className = "spv-panel";
    stage.appendChild(panel);

    root.appendChild(stage);
    const ctx = canvas.getContext("2d");

    // ----- floating window mode: the whole visualizer pops out into a draggable, resizable window that stays up while you browse Spotify -----
    const home = { parent: root.parentNode, path: (typeof location !== "undefined" && location.pathname) || "" };
    let floatEl = null, floating = false;
    function setWindow(on) {
      if (on === floating) return;
      if (document.fullscreenElement) document.exitFullscreen();
      if (on) {
        const R = cfg.winRect || {}, w = clamp(R.w || 460, 260, window.innerWidth - 20), h = clamp(R.h || 290, 170, window.innerHeight - 20);
        floatEl = document.createElement("div");
        floatEl.className = "spv-float";
        floatEl.style.cssText = "width:" + w + "px;height:" + h + "px;left:" + clamp(R.x != null ? R.x : window.innerWidth - w - 24, 0, window.innerWidth - 80) + "px;top:" + clamp(R.y != null ? R.y : window.innerHeight - h - 90, 0, window.innerHeight - 60) + "px";
        floatEl.innerHTML = '<div class="spv-fh"><span>Visualizer</span><span class="sp"></span><button class="fb dock" title="Back to the app"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8 8M10 20H4v-6M4 20l8-8"/></svg></button><button class="fb close" title="Close"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="spv-fbody"></div><i class="spv-fgrip"></i>';
        document.body.appendChild(floatEl);
        floatEl.querySelector(".spv-fbody").appendChild(root);
        root.classList.add("spv-win");
        floating = true; window.__SPV_FLOAT = { destroy: () => destroy() };
        if (home.parent && home.parent.isConnected) {
          const ph = document.createElement("div"); ph.className = "spv-ph";
          ph.innerHTML = '<div>The visualizer is floating in its own window.</div>'; const bb = document.createElement("button"); bb.className = "spv-btn"; bb.textContent = "Bring it back"; bb.onclick = () => setWindow(false); ph.appendChild(bb);
          home.parent.appendChild(ph); home.ph = ph;
        }
        const fh = floatEl.querySelector(".spv-fh"), grip = floatEl.querySelector(".spv-fgrip");
        const saveRect = () => { const r = floatEl.getBoundingClientRect(); cfg.winRect = { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; saveSettings(cfg); };
        const dragger = (el, move) => el.addEventListener("pointerdown", (e) => {
          if (e.target.closest && e.target.closest(".fb")) return;
          e.preventDefault(); el.setPointerCapture(e.pointerId);
          const r0 = floatEl.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
          const mv = (ev) => move(r0, ev.clientX - sx, ev.clientY - sy);
          const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); saveRect(); };
          el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up);
        });
        dragger(fh, (r0, dx, dy) => { floatEl.style.left = clamp(r0.left + dx, -r0.width + 80, window.innerWidth - 80) + "px"; floatEl.style.top = clamp(r0.top + dy, 0, window.innerHeight - 40) + "px"; });
        dragger(grip, (r0, dx, dy) => { floatEl.style.width = clamp(r0.width + dx, 260, window.innerWidth) + "px"; floatEl.style.height = clamp(r0.height + dy, 170, window.innerHeight) + "px"; });
        floatEl.querySelector(".dock").onclick = () => setWindow(false);
        floatEl.querySelector(".close").onclick = () => destroy();
        if (panel.classList.contains("open")) panel.classList.remove("open");
      } else {
        floating = false; window.__SPV_FLOAT = null;
        if (home.parent && home.parent.isConnected) {
          if (home.ph) { home.ph.remove(); home.ph = null; }
          home.parent.appendChild(root); root.classList.remove("spv-win");
          if (floatEl) { floatEl.remove(); floatEl = null; }
        } else {
          // the app page was left behind: reopening it adopts this window
          floating = true; window.__SPV_FLOAT = { destroy: () => destroy() };
          try { Spicetify.Platform.History.push(home.path); } catch (e) { say("Open the Visualizer app from the sidebar to dock it"); }
        }
      }
      applyShape(); resize();
    }
    btnWin.onclick = () => setWindow(!floating);
    btnCol.onclick = () => randomizeColors();

    // ----- state -----
    let W = 2, H = 2, scale = 1;
    let analysis = null;
    let status = "Loading analysis…";
    let norm = { dbLo: -40, dbHi: -8, bm: 50, bs: 30, bpm: 120 };
    let cover = null, bgCanvas = null;
    let album = { a: null, b: null, c: null };
    const bands = new Float32Array(256);
    const targets = new Float32Array(256);
    const A = { dt: 0.016, beatIdx: -1, beatDur: 0.5, low: 0, mid: 0, high: 0, level: 0, pulse: 0, drive: 0, motion: 0.3, bpm: 120, dz: 0, avg: 0, cool: 0, hit: false, was: false };
    let clock = 0, frameNo = 0;
    let raf = 0, last = performance.now();
    let idleTimer = 0;
    let destroyed = false;
    let drawErrorShown = false;
    let playingNow = false;
    let liveShown = -2;
    let fxFail = false;
    let sceneState = null, sceneStateKey = "";

    const view = { yawOff: 0, pitchOff: 0, zoom: 1 };
    const pokes = []; // canvas clicks, consumed by the Bubble scene

    const stateFor = (key, make) => {
      if (sceneStateKey !== key) { sceneState = make(); sceneStateKey = key; }
      return sceneState;
    };

    // ----- layout -----
    function applyShape() {
      const fs = !!document.fullscreenElement;
      if (fs || floating || cfg.windowShape === "fill") {
        stage.style.aspectRatio = "";
        stage.style.width = "100%";
        stage.style.height = "100%";
      } else {
        stage.style.aspectRatio = cfg.windowShape;
        stage.style.width = "100%";
        stage.style.height = "auto";
        stage.style.maxHeight = "100%";
      }
    }
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      // non-smooth styles render at a low internal resolution and are upscaled with hard pixels
      scale = cfg.gfx === "smooth" ? dpr : 1 / Math.max(1, cfg.pixelSize);
      canvas.style.imageRendering = cfg.gfx === "smooth" ? "auto" : "pixelated";
      const r = stage.getBoundingClientRect();
      W = Math.max(2, Math.floor(r.width));
      H = Math.max(2, Math.floor(r.height));
      canvas.width = Math.floor(W * scale);
      canvas.height = Math.floor(H * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      buildBackdrop();
      ctx.fillStyle = cfg.bgColor;
      ctx.fillRect(0, 0, W, H);
    }
    const ro = new ResizeObserver(() => resize());
    ro.observe(stage);

    // ----- album art -----
    function buildBackdrop() {
      if (!cover || !cover.complete || !cover.naturalWidth) { bgCanvas = null; return; }
      bgCanvas = document.createElement("canvas");
      bgCanvas.width = Math.max(2, Math.floor(W / 2));
      bgCanvas.height = Math.max(2, Math.floor(H / 2));
      const b = bgCanvas.getContext("2d");
      const s = Math.max(bgCanvas.width / cover.naturalWidth, bgCanvas.height / cover.naturalHeight);
      const w = cover.naturalWidth * s, h = cover.naturalHeight * s;
      b.filter = `blur(${cfg.albumBgBlur / 2}px) saturate(1.3)`;
      b.drawImage(cover, (bgCanvas.width - w) / 2 - 40, (bgCanvas.height - h) / 2 - 40, w + 80, h + 80);
    }

    function prepNorm(a) {
      const segs = a.segments;
      const dbs = segs.map((s) => s.loudness_max).sort((x, y) => x - y);
      let lo = dbs[Math.floor(dbs.length * 0.1)];
      let hi = dbs[Math.floor(dbs.length * 0.97)];
      if (hi - lo < 6) { lo = hi - 6; }
      let sw = 0, sm = 0;
      for (const s of segs) {
        const w = Math.max(0, s.loudness_max + 60);
        sw += w; sm += w * (s.timbre ? s.timbre[1] : 0);
      }
      const bm = sw ? sm / sw : 50;
      let sv = 0;
      for (const s of segs) {
        const w = Math.max(0, s.loudness_max + 60);
        const d = (s.timbre ? s.timbre[1] : 0) - bm;
        sv += w * d * d;
      }
      const bs = Math.max(8, sw ? Math.sqrt(sv / sw) : 30);
      const bpm = (a.track && a.track.tempo) || 120;
      norm = { dbLo: lo, dbHi: hi, bm, bs, bpm };
    }

    // ----- DJ mode: a floating head appears while Spotify's AI DJ is talking -----
    // ----- director mode: cuts to a new random look on the beat (every N bars, or early on a big drop) -----
    const dir = { bar: -1, n: 0, cool: 0, flash: 0, idle: 0 };
    function directorTick(dt) {
      if (dir.flash > 0) { dir.flash = Math.max(0, dir.flash - dt * 5); ctx.save(); ctx.globalAlpha = dir.flash * 0.5; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      if (!cfg.director || !playingNow) { dir.bar = -1; return; }
      const F = freqRanges(), every = Math.max(1, +cfg.directorEvery || 4);
      dir.cool -= dt; dir.idle += dt;
      const bar = Math.floor(Math.max(0, A.beatIdx) / 4);
      if (dir.bar < 0) dir.bar = bar;
      let cut = false;
      if (bar !== dir.bar) { dir.bar = bar; dir.n++; if (dir.n >= every) cut = true; }
      else if (F.subHit && F.sub > 0.7 && dir.n >= Math.ceil(every / 2) && dir.n > 0) cut = true; // a big drop lands early
      if (dir.idle > 14 && A.hit) cut = true; // no bar clock available: fall back to a timer on a hit
      if (cut && dir.cool <= 0) {
        dir.n = 0; dir.cool = 3; dir.idle = 0; dir.flash = 1;
        const prev = cfg.scene;
        hist.busy = true; for (let k = 0; k < 4; k++) { surprise(); if (cfg.scene !== prev || cfg.lockScene) break; } hist.busy = false;
        renderPanel();
      }
    }
    // ----- DJ head: a little character you can grab, throw, scratch and charge up. Big when the DJ talks, small in the corner otherwise -----
    const dj = { a: 0, sc: 0, on: false, chk: 0, talk: 0, pin: false, ox: 0, oy: 0, vx: 0, vy: 0, drag: null, charge: 0, hype: 0, scratch: 0, rot: 0, eye: 0, say: "", sayT: 0, burst: [], hit: { x: -999, y: -999, R: 0 }, ptr: { x: -1, y: -1, in: false }, lastDown: 0, px: 0, py: 0 };
    const DJ_LINES = { grab: ["Whoa!", "Hey!", "Easy on the headphones!", "Put me down!"], throw: ["Wheeee!", "Not the shades!", "Nice arm!"], scratch: ["Wicki wicki!", "Drop it!", "Yeah!"], hype: ["DROP IT!", "LET'S GO!", "HYPE!"], hello: ["Back in the booth!"] };
    const djSay = (k) => { const a = DJ_LINES[k]; dj.say = a[Math.floor(Math.random() * a.length)]; dj.sayT = 1.4; };
    function isDJItem(it) {
      if (!it) return false;
      const md = it.metadata || {}, uri = String(it.uri || ""), nm = String(it.name || md.title || "").toLowerCase(), art = itemArtists(it).toLowerCase();
      if (/(^|:)dj(:|$)/.test(uri) || md.is_dj === "true" || md.dj === "true" || /dj/.test(String(md["media.type"] || "")) || it.type === "dj") return true;
      if (/^dj(\s+\w+)?$/.test(art) || /^dj(\s+\w+)?$/.test(nm)) return true;
      const cu = String((Spicetify.Player.data || {}).context_uri || "");
      if (cu.includes("37i9dQZF1EYkqdzj48dyYq") && !md.album_title && (Number(md.duration) || 0) < 150000) return true;
      return false;
    }
    const djHome = (bigE) => {
      const mini = { x: W * 0.07, y: H * 0.13 }, big = { x: W * 0.5, y: H * 0.34 };
      return { x: mini.x + (big.x - mini.x) * bigE, y: mini.y + (big.y - mini.y) * bigE };
    };
    function djPointerDown(e) {
      if (cfg.djMode === "off" || dj.a < 0.3 || floating && W < 300) return false;
      const q = surfPt(e), d = Math.hypot(q.px - dj.hit.x, q.py - dj.hit.y);
      if (d > dj.hit.R * 1.15) return false;
      dj.drag = { sx: q.px, sy: q.py, gx: q.px - dj.hit.x, gy: q.py - dj.hit.y, t0: performance.now(), moved: false, id: e.pointerId };
      dj.lastDown = performance.now(); dj.hitT = dj.lastDown; dj.px = q.px; dj.py = q.py;
      try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
      return true;
    }
    function djPointerMove(e) {
      const q = surfPt(e); dj.ptr.x = q.px; dj.ptr.y = q.py; dj.ptr.in = true;
      if (!dj.drag) return false;
      if (!dj.drag.moved && Math.hypot(q.px - dj.drag.sx, q.py - dj.drag.sy) > 6) { dj.drag.moved = true; djSay("grab"); }
      dj.drag.tx = q.px - dj.drag.gx; dj.drag.ty = q.py - dj.drag.gy;
      return true;
    }
    function djPointerUp(e) {
      const d = dj.drag; if (!d) return false;
      dj.drag = null;
      if (d.moved) { djSay("throw"); return true; }
      if (dj.charge > 0.3) { // charged hype release
        dj.hype = clamp(0.5 + dj.charge, 0.5, 1.5); dir.flash = Math.max(dir.flash, 0.5 + dj.charge * 0.5); djSay("hype");
        for (let k = 0; k < 40; k++) dj.burst.push({ a: Math.random() * 6.283, v: 200 + Math.random() * 500, l: 1 });
        dj.charge = 0; return true;
      }
      dj.charge = 0;
      if (dj.sc < 0.6) { dj.pin = true; djSay("hello"); }   // click the little one: bring him to the centre
      else if (performance.now() - dj.lastClick < 320) { dj.pin = !dj.pin; }    // double-click: send him back to the corner
      else { dj.scratch = 1; djSay("scratch"); dj.burst.push({ a: 0, v: 0, l: 1, ring: true }); }
      dj.lastClick = performance.now();
      return true;
    }
    dj.lastClick = 0;
    function drawDJ(dt) {
      dj.chk -= dt;
      if (dj.chk <= 0) { dj.chk = 0.4; dj.on = cfg.djMode === "always" || (cfg.djMode === "auto" && isDJItem(currentItem())); }
      const show = cfg.djMode !== "off";
      dj.hype *= Math.exp(-dt * 2.4); dj.scratch = Math.max(0, dj.scratch - dt * 2.2); dj.sayT = Math.max(0, dj.sayT - dt);
      dj.a += ((show ? 1 : 0) - dj.a) * (1 - Math.exp(-dt * 5));
      if (dj.a < 0.01) return;
      const bigT = dj.on || dj.pin ? 1 : 0;
      dj.sc += (bigT - dj.sc) * (1 - Math.exp(-dt * 4.2));     // eased slide + grow, never a pop
      const bigE = dj.sc * dj.sc * (3 - 2 * dj.sc);
      const F = freqRanges(), pal = pal3();
      const lv = clamp(F.mid * 1.6 + F.hi * 0.8 + A.level * 0.5, 0, 1);
      dj.talk += (lv - dj.talk) * (1 - Math.pow(0.0005, dt));
      const mouth = clamp(dj.talk * 1.3 + (playingNow ? 0.12 * Math.abs(Math.sin(clock * 11)) : 0), 0.04, 1);
      const home = djHome(bigE);
      const Rb = H * (0.05 + 0.08 * bigE) * (0.97 + dj.talk * 0.08) * (1 + dj.charge * 0.18);
      // hold to charge
      if (dj.drag && !dj.drag.moved && performance.now() - dj.drag.t0 > 350) dj.charge = Math.min(1, (performance.now() - dj.drag.t0 - 350) / 1500); else if (!dj.drag) dj.charge = Math.max(0, dj.charge - dt * 2);
      // position: dragged, or free-floating with a soft spring back home
      let cx, cy;
      if (dj.drag && dj.drag.moved) {
        const nx = dj.drag.tx - home.x, ny = dj.drag.ty - home.y;
        dj.vx = (nx - dj.ox) / Math.max(dt, 1e-3) * 0.5 + dj.vx * 0.5; dj.vy = (ny - dj.oy) / Math.max(dt, 1e-3) * 0.5 + dj.vy * 0.5;
        dj.ox = nx; dj.oy = ny;
      } else {
        dj.vx += -dj.ox * 3.2 * dt; dj.vy += -dj.oy * 3.2 * dt;
        const dmp = Math.exp(-dt * 1.7); dj.vx *= dmp; dj.vy *= dmp;
        dj.ox += dj.vx * dt; dj.oy += dj.vy * dt;
        const ax = home.x + dj.ox, ay = home.y + dj.oy;
        if (ax < Rb) { dj.ox = Rb - home.x; dj.vx = Math.abs(dj.vx) * 0.75; } else if (ax > W - Rb) { dj.ox = W - Rb - home.x; dj.vx = -Math.abs(dj.vx) * 0.75; }
        if (ay < Rb) { dj.oy = Rb - home.y; dj.vy = Math.abs(dj.vy) * 0.75; } else if (ay > H - Rb) { dj.oy = H - Rb - home.y; dj.vy = -Math.abs(dj.vy) * 0.75; }
      }
      const bob = Math.sin(clock * 1.3) * H * 0.012 * (0.4 + bigE);
      cx = home.x + dj.ox + Math.sin(clock * 0.7) * W * 0.012 * bigE; cy = home.y + dj.oy + bob;
      const spd = Math.hypot(dj.vx, dj.vy), grabbed = !!(dj.drag && dj.drag.moved), wide = grabbed || dj.charge > 0.15 || spd > 380;
      dj.eye += ((wide ? 1 : 0) - dj.eye) * (1 - Math.exp(-dt * 12));
      dj.rot += ((dj.vx * 0.0004 * 0.6 + Math.sin(clock * 40) * 0.3 * dj.scratch + Math.sin(clock * 55) * 0.05 * dj.charge) - dj.rot) * (1 - Math.exp(-dt * 10));
      dj.hit.x = cx; dj.hit.y = cy; dj.hit.R = Rb;
      const R = Rb;
      // mood colours follow the "follow" mode
      const mood = { lows: [168, 85, 255], highs: [60, 230, 255], tempo: [255, 196, 60], overall: [255, 90, 170] }[cfg.follow] || [255, 255, 255];
      const c1 = pal[1], c2 = pal[2], c0 = pal[0];
      ctx.save(); ctx.globalAlpha = dj.a; ctx.globalCompositeOperation = "source-over";
      ctx.translate(cx, cy);
      // sound rings (only when big) + hype/charge aura
      if (bigE > 0.15) for (let k = 0; k < 3; k++) { const ph = ((clock * 0.8 + k / 3) % 1); ctx.strokeStyle = bsA(c2, (1 - ph) * 0.35 * (0.3 + dj.talk) * bigE); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, R * (1.25 + ph * 0.9), 0, 6.283); ctx.stroke(); }
      for (let i = dj.burst.length - 1; i >= 0; i--) { const b = dj.burst[i]; b.l -= dt * 1.6; if (b.l <= 0) { dj.burst.splice(i, 1); continue; } if (b.ring) { ctx.strokeStyle = bsA(mood, b.l * 0.7); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R * (1.1 + (1 - b.l) * 1.6), 0, 6.283); ctx.stroke(); } else { const d = (1 - b.l) * b.v; ctx.fillStyle = bsA(mix3(mood, [255, 255, 255], 0.4), b.l); ctx.fillRect(Math.cos(b.a) * (R + d) - 2, Math.sin(b.a) * (R + d) - 2, 4, 4); } }
      const aura = 0.3 + dj.charge * 0.8 + dj.hype * 0.5;
      const gg = ctx.createRadialGradient(0, 0, R * 0.6, 0, 0, R * (1.8 + dj.charge * 0.9)); gg.addColorStop(0, bsA(mix3(c1, mood, 0.4 + dj.charge * 0.5), aura)); gg.addColorStop(1, bsA(c1, 0)); ctx.fillStyle = gg; ctx.fillRect(-R * 3, -R * 3, R * 6, R * 6);
      if (dj.charge > 0.02) { ctx.strokeStyle = bsA(mood, 0.95); ctx.lineWidth = Math.max(3, R * 0.08); ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(0, 0, R * 1.32, -Math.PI / 2, -Math.PI / 2 + dj.charge * 6.283); ctx.stroke(); ctx.lineCap = "butt"; }
      ctx.rotate(dj.rot);
      const shake = dj.charge * R * 0.03; if (shake) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      const fg = ctx.createRadialGradient(-R * 0.3, -R * 0.4, R * 0.1, 0, 0, R); fg.addColorStop(0, bsRgb(mix3(c1, [255, 255, 255], 0.45))); fg.addColorStop(1, bsRgb(mix3(c1, c0, 0.35)));
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.fill();
      // headphones: the ear cups glow in the mood colour
      ctx.strokeStyle = "#111"; ctx.lineWidth = R * 0.11; ctx.beginPath(); ctx.arc(0, 0, R * 1.08, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
      const rr = (x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };
      for (const sd of [-1, 1]) { ctx.fillStyle = "#151515"; rr(sd * R * 1.06 - R * 0.13, -R * 0.3, R * 0.26, R * 0.6, R * 0.1); ctx.fill(); ctx.fillStyle = bsA(mood, 0.55 + dj.talk * 0.45); ctx.fillRect(sd * R * 1.06 - R * 0.04, -R * 0.2, R * 0.08, R * 0.4); }
      // eyes (visible when he's grabbed / charging) or shades
      const ey = -R * 0.12, lookx = clamp((dj.ptr.x - cx) / Math.max(1, W) * 2, -1, 1), looky = clamp((dj.ptr.y - cy) / Math.max(1, H) * 2, -1, 1);
      if (dj.eye > 0.05) {
        for (const sd of [-1, 1]) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(sd * R * 0.36, ey, R * 0.2, R * 0.2 * (0.6 + dj.eye * 0.5), 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(sd * R * 0.36 + lookx * R * 0.07, ey + looky * R * 0.06, R * 0.08, 0, 6.283); ctx.fill(); }
      }
      const lift = dj.eye;   // shades slide up onto his forehead
      ctx.save(); ctx.translate(0, -R * 0.55 * lift); ctx.rotate(-0.12 * lift);
      ctx.fillStyle = bsRgb(mix3([10, 10, 16], mood, 0.12));
      for (const sd of [-1, 1]) { rr(sd * R * 0.36 - R * 0.28, ey - R * 0.15, R * 0.56, R * 0.3, R * 0.1); ctx.fill(); ctx.fillStyle = bsA([255, 255, 255], 0.3); ctx.fillRect(sd * R * 0.36 - R * 0.2 + lookx * R * 0.05, ey - R * 0.1 + looky * R * 0.03, R * 0.14, R * 0.05); ctx.fillStyle = bsRgb(mix3([10, 10, 16], mood, 0.12)); }
      ctx.fillRect(-R * 0.08, ey - R * 0.05, R * 0.16, R * 0.06);
      ctx.restore();
      // mouth: the voice, or a shocked O when he's being thrown around
      const mo = wide ? 0.55 : mouth;
      ctx.fillStyle = "#2a0d14"; ctx.beginPath(); ctx.ellipse(0, R * 0.48, R * (wide ? 0.14 : 0.2 + mouth * 0.12), R * (0.04 + mo * 0.22), 0, 0, 6.283); ctx.fill();
      if (!wide) { ctx.fillStyle = bsA([255, 255, 255], 0.85); ctx.fillRect(-R * 0.13, R * 0.48 - R * (0.04 + mo * 0.22) + 1, R * 0.26, Math.max(1, R * 0.04)); }
      if (bigE > 0.5) { ctx.font = "700 " + Math.round(R * 0.2) + "px sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = bsA([255, 255, 255], 0.8 * bigE); ctx.fillText("DJ", 0, R * 1.5); }
      // scratch lines
      if (dj.scratch > 0.02) { ctx.strokeStyle = bsA(mood, dj.scratch); ctx.lineWidth = 3; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(sd * R * (1.5 + k * 0.18), -R * 0.5 + k * R * 0.5); ctx.lineTo(sd * R * (1.75 + k * 0.18), -R * 0.35 + k * R * 0.5); ctx.stroke(); } }
      ctx.restore();
      // speech bubble
      if (dj.sayT > 0) {
        ctx.save(); ctx.globalAlpha = dj.a * clamp(dj.sayT * 2.5, 0, 1); ctx.font = "800 " + Math.max(11, Math.round(R * 0.26)) + "px sans-serif"; ctx.textAlign = "center";
        const tw = ctx.measureText(dj.say).width + R * 0.4, bx = clamp(cx + R * 1.3, tw / 2 + 4, W - tw / 2 - 4), by = Math.max(R * 0.4, cy - R * 1.4);
        ctx.fillStyle = "#fff"; rr(bx - tw / 2, by - R * 0.24, tw, R * 0.48, R * 0.2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(bx - tw * 0.3, by + R * 0.2); ctx.lineTo(cx + R * 0.5, cy - R * 0.9); ctx.lineTo(bx - tw * 0.1, by + R * 0.2); ctx.fill();
        ctx.fillStyle = "#111"; ctx.textBaseline = "middle"; ctx.fillText(dj.say, bx, by); ctx.restore();
      }
      if (dj.hype > 0.05) { ctx.save(); ctx.globalAlpha = Math.min(0.4, dj.hype * 0.3); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = bsRgb(mood); ctx.fillRect(0, 0, W, H); ctx.restore(); }
    }
    function loadTrack() {
      const item = currentItem();
      cover = null; bgCanvas = null; album = { a: null, b: null, c: null };
      analysis = null; status = "Loading analysis…";
      norm = { dbLo: -40, dbHi: -8, bm: 50, bs: 30, bpm: 120 };
      sceneStateKey = "";
      updateInfo(item);
      if (!item) { status = "Nothing playing"; updateInfo(item); return; }

      fxFail = false;
      const url = coverUrl(item);
      const stillHere = () => !destroyed && (currentItem() || {}).uri === item.uri;
      // Try with CORS first (lets us read pixels for palette + pixel effects); fall back to a plain load.
      const loadCover = (cors) => {
        const img = new Image();
        if (cors) img.crossOrigin = "anonymous";
        img.onload = () => {
          if (!stillHere()) return;
          cover = img;
          buildBackdrop();
          if (cors) {
            try { const p = extractPalette(img); if (p) album = { a: p.a, b: p.b, c: p.c }; } catch (e) {}
          }
        };
        img.onerror = () => { if (cors && stillHere()) loadCover(false); };
        img.src = url;
      };
      if (url) loadCover(true);
      // Fallback palette from Spicetify, only used if the image route has not produced colors.
      try {
        Spicetify.colorExtractor(item.uri).then((c) => {
          if (!stillHere() || !c || album.a) return;
          const pick = (...ks) => { for (const k of ks) if (okHex(c[k])) return c[k]; return null; };
          const a = pick("VIBRANT", "PROMINENT", "LIGHT_VIBRANT", "VIBRANT_NON_ALARMING");
          if (!a) return;
          album = { a, b: pick("PROMINENT", "DARK_VIBRANT", "DESATURATED") || a, c: pick("LIGHT_VIBRANT", "VIBRANT") || a };
        }).catch(() => {});
      } catch (e) {}

      loadLyrics(item);
      const uri = item.uri;
      safeAudioData(uri).then((data) => {
        if (destroyed || (currentItem() || {}).uri !== uri) return;
        if (data && data.segments && data.segments.length) {
          analysis = data;
          prepNorm(data);
          status = "Live audio analysis";
        } else {
          status = "Synthetic (no analysis available)";
        }
        updateInfo(currentItem());
      }).catch(() => {
        status = "Synthetic (no analysis available)";
        updateInfo(currentItem());
      });
    }
    function updateInfo(item) {
      info.style.display = cfg.showInfo ? "" : "none";
      info.classList.toggle("spv-caps", cfg.scene === "brutalist");
      info.querySelector(".t").textContent = itemTitle(item);
      info.querySelector(".a").textContent = itemArtists(item);
      const followNames = { tempo: "tempo", highs: "highs", lows: "lows", overall: "loudness" };
      const isLive = cfg.audioSource === "live" && live.ok;
      const tr = live.tr;
      let src = isLive ? (tr.locked && tr.bpm > 0 ? `Live input · ${Math.round(tr.bpm)} BPM` : "Live input (listening for a beat)") : status + (analysis ? ` · ${Math.round(norm.bpm)} BPM` : "");
      if (cfg.lyrics !== "off" && lyr.state !== "ok" && lyr.state !== "off") src += lyr.state === "loading" ? " · lyrics…" : lyr.state === "unsynced" ? " · lyrics not synced" : " · no lyrics";
      info.querySelector(".s").textContent = src + ` · following ${followNames[cfg.follow] || ""}`;
    }

    // ----- palette -----
    const LUT = new Array(64), LUTN = new Array(64);
    let lutKey = "";
    function setLut(i, rgb) { LUTN[i] = rgb; LUT[i] = rgbStr(rgb); }
    function buildLut(t) {
      if (cfg.colorMode === "rainbow") {
        for (let i = 0; i < 64; i++) setLut(i, hslToRgb((i / 63 * 300 + t * cfg.hueSpeed) % 360, 0.85, 0.6));
        lutKey = "rainbow";
        return;
      }
      let a, b, c;
      if (cfg.colorMode === "album") {
        a = hexToRgb(album.a || cfg.color1); b = hexToRgb(album.b || cfg.color2); c = hexToRgb(album.c || cfg.color3);
      } else {
        a = hexToRgb(cfg.color1); b = hexToRgb(cfg.color2); c = hexToRgb(cfg.color3);
      }
      const key = cfg.colorMode + "|" + a + "|" + b + "|" + c;
      if (key === lutKey) return;
      lutKey = key;
      for (let i = 0; i < 64; i++) {
        const u = i / 63;
        setLut(i, u < 0.5 ? mixArr(a, b, u * 2) : mixArr(b, c, (u - 0.5) * 2));
      }
    }
    const ci = (u) => clamp(Math.round(u * 63), 0, 63);
    const col = (u) => LUT[ci(u)];
    const rgba = (u, a) => { const c = LUTN[ci(u)]; return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };
    buildLut(0);

    // ----- live audio input (real FFT from a loopback / input device) -----
    const live = { ok: false, err: "", busy: false, ac: null, an: null, stream: null, buf: null, devices: [], peak: 0.3, prevV: new Float32Array(256), tr: makeTempo() };
    const liveOk = () => live.ok;
    function stopLive() {
      live.ok = false;
      try { if (live.stream) live.stream.getTracks().forEach((tr) => tr.stop()); } catch (e) {}
      try { if (live.ac) live.ac.close(); } catch (e) {}
      live.stream = live.ac = live.an = live.buf = null;
    }
    async function listDevices() {
      try {
        const all = await navigator.mediaDevices.enumerateDevices();
        live.devices = all.filter((d) => d.kind === "audioinput");
      } catch (e) {}
    }
    async function startLive() {
      stopLive();
      live.err = "";
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        live.err = "This Spotify build has no audio-input API. Staying on Spotify analysis.";
        updateInfo(currentItem()); renderPanel();
        return;
      }
      live.busy = true; renderPanel();
      try {
        const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
        if (cfg.audioDevice) audio.deviceId = { exact: cfg.audioDevice };
        const stream = await navigator.mediaDevices.getUserMedia({ audio });
        if (destroyed) { stream.getTracks().forEach((tr) => tr.stop()); return; }
        const AC = window.AudioContext || window.webkitAudioContext;
        const ac = new AC();
        if (ac.state === "suspended") { try { await ac.resume(); } catch (e) {} }
        const an = ac.createAnalyser();
        an.fftSize = 2048; an.smoothingTimeConstant = 0.4; an.minDecibels = -90; an.maxDecibels = -20;
        ac.createMediaStreamSource(stream).connect(an); // never routed to the speakers, so no echo
        live.stream = stream; live.ac = ac; live.an = an; live.buf = new Uint8Array(an.frequencyBinCount);
        live.peak = 0.3; live.prevV.fill(0); live.tr = makeTempo();
        live.ok = true;
        await listDevices();
      } catch (e) {
        live.ok = false;
        live.err = e && e.name === "NotAllowedError" ? "Spotify blocked input access (permission denied)."
          : e && e.name === "NotFoundError" ? "That input device wasn't found."
          : (e && e.message) || String(e);
      }
      live.busy = false;
      updateInfo(currentItem());
      renderPanel();
    }
    function computeLive() {
      const N = cfg.bands, dt = A.dt || 0.016, raw = targets;
      live.an.getByteFrequencyData(live.buf);
      const nb = live.buf.length, hz = live.ac.sampleRate / 2 / nb;
      const lo = 35, hi = Math.min(16000, live.ac.sampleRate / 2 - 1);
      let peak = 0;
      for (let i = 0; i < N; i++) {
        const x = i / Math.max(1, N - 1);
        const f0 = lo * Math.pow(hi / lo, i / N), f1 = lo * Math.pow(hi / lo, (i + 1) / N);
        const b0 = Math.min(nb - 1, Math.floor(f0 / hz));
        const b1 = Math.min(nb - 1, Math.max(b0, Math.ceil(f1 / hz) - 1));
        let m = 0, sum = 0;
        for (let b = b0; b <= b1; b++) { const v = live.buf[b]; sum += v; if (v > m) m = v; }
        let v = (0.5 * m + 0.5 * (sum / (b1 - b0 + 1))) / 255;
        v *= 1 + 1.4 * x; // tilt: highs carry far less energy than bass
        raw[i] = v;
        if (v > peak) peak = v;
      }
      live.peak = Math.max(peak, live.peak * Math.exp(-dt * 0.15)); // slow auto-gain
      const g = (cfg.sensitivity * cfg.liveGain * 0.85) / Math.max(0.3, live.peak);
      let ls = 0, lc = 0, ms = 0, mc = 0, hs = 0, hc = 0, all = 0, fx = 0, fw = 0;
      for (let i = 0; i < N; i++) {
        const x = i / Math.max(1, N - 1);
        const v = clamp(raw[i] * g, 0, 1.25);
        raw[i] = v; all += v;
        if (x < 0.2) { ls += v; lc++; } else if (x > 0.6) { hs += v; hc++; } else { ms += v; mc++; }
        // onset strength: positive change in the spectrum, kick/bass-weighted so hats don't define the grid
        const w = x < 0.25 ? 1 : 0.3, d = v - live.prevV[i];
        if (d > 0) fx += w * d;
        fw += w;
        live.prevV[i] = v;
      }
      tempoFeed(live.tr, (fx / Math.max(1e-6, fw)) * 5, dt);
      const tr = live.tr;
      // direct onset envelope: keeps tempo-follow alive while the beat tracker hasn't locked yet (or loses the grid)
      live.onEnv = Math.max((live.onEnv || 0) * Math.exp(-dt * 6), clamp((fx / Math.max(1e-6, fw)) * 14, 0, 1.2));
      A.pulse = clamp(Math.max(tr.env * (tr.locked ? 1 : 0.85), live.onEnv * (tr.locked ? 0.6 : 1)), 0, 1.3);
      if (tr.locked && tr.bpm > 0) A.bpm = lerp(A.bpm, tr.bpm, 0.2);
      A.beatIdx = tr.beatIdx;
      A.beatDur = Math.max(0.15, tr.beatDur || 60 / Math.max(60, A.bpm));
      A.low = lc ? ls / lc : 0; A.mid = mc ? ms / mc : 0; A.high = hc ? hs / hc : 0; A.level = all / N;
      const f = cfg.focus;
      if (f > 0 && cfg.follow !== "overall") {
        for (let i = 0; i < N; i++) {
          const x = i / Math.max(1, N - 1);
          let mul;
          if (cfg.follow === "highs") mul = 0.25 + 1.5 * x;
          else if (cfg.follow === "lows") mul = 1.75 - 1.5 * x;
          else mul = 0.4 + 1.0 * A.pulse;
          raw[i] = clamp(raw[i] * lerp(1, mul, f), 0, 1.4);
        }
      }
    }

    // ----- lyrics: Spotify's own time-synced lyrics, drawn behind the scene -----
    const lyr = { lines: [], state: "off", idx: -2, since: 0 };
    function loadLyrics(item) {
      lyr.lines = []; lyr.idx = -2;
      if (cfg.lyrics === "off") { lyr.state = "off"; return; }
      const m = /spotify:track:(\w+)/.exec((item && item.uri) || "");
      if (!m) { lyr.state = "none"; return; }
      const uri = item.uri, id = m[1];
      lyr.state = "loading";
      const md = item.metadata || {};
      const img = md.image_xlarge_url || md.image_large_url || md.image_url || "";
      const q = "?format=json&vocalRemoval=false&market=from_token";
      const base = "https://spclient.wg.spotify.com/color-lyrics/v2/track/" + id;
      const urls = img ? [base + "/image/" + encodeURIComponent(img) + q, base + q] : [base + q];
      const same = () => !destroyed && (currentItem() || {}).uri === uri;
      (async () => {
        for (const u of urls) {
          try {
            const r = await Spicetify.CosmosAsync.get(u);
            if (!same()) return;
            const L = r && r.lyrics;
            if (L && Array.isArray(L.lines) && L.lines.length) {
              if (L.syncType === "UNSYNCED") { lyr.state = "unsynced"; return; }
              lyr.lines = L.lines
                .map((l) => ({ t: parseInt(l.startTimeMs, 10) || 0, text: String(l.words || "").trim() }))
                .filter((l) => l.text)
                .sort((a, b) => a.t - b.t);
              lyr.state = lyr.lines.length ? "ok" : "none";
              updateInfo(currentItem());
              return;
            }
          } catch (e) { /* try the next URL */ }
        }
        if (same()) { lyr.state = "none"; updateInfo(currentItem()); }
      })();
    }
    // wrap `str` to maxW, shrinking the font until the block fits maxW x maxH (so long text never spills off the page)
    function fitText(str, size, maxW, maxH, weight) {
      const mk = () => {
        ctx.font = `${weight} ${size}px system-ui, sans-serif`;
        const lines = [];
        let cur = "";
        for (const w of str.split(/\s+/)) {
          const test = cur ? cur + " " + w : w;
          if (ctx.measureText(test).width <= maxW || !cur) cur = test;
          else { lines.push(cur); cur = w; }
        }
        if (cur) lines.push(cur);
        return lines;
      };
      let lines = mk();
      for (let i = 0; i < 40 && size > 8; i++) {
        const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        if (widest <= maxW && lines.length * size * 1.12 <= maxH) break;
        size = Math.max(8, size * 0.9);
        lines = mk();
      }
      return { lines, size, h: lines.length * size * 1.12 };
    }
    function drawLyrics(tSec) {
      if (cfg.lyrics === "off" || lyr.state !== "ok" || !lyr.lines.length) return;
      const lines = lyr.lines, n = lines.length;
      const tms = tSec * 1000 + cfg.lyricsOffset * 1000;
      let lo = 0, hi = n - 1, idx = -1;           // last line whose start time has passed (-1 before the first line)
      while (lo <= hi) { const mid = (lo + hi) >> 1; if (lines[mid].t <= tms) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
      if (idx !== lyr.idx) { lyr.idx = idx; lyr.since = performance.now(); }
      const age = ss((performance.now() - lyr.since) / 380);
      const caps = cfg.scene === "brutalist";
      const txt = (i) => (i < 0 || i >= n ? "" : caps ? lines[i].text.toUpperCase() : lines[i].text);
      const op = cfg.lyricsOpacity, base = H * cfg.lyricsSize, maxW = W * 0.84;
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const cy = H * 0.5;
      const glowCol = col(0.8);
      const put = (f, y0, alpha, colr, glow) => {
        ctx.font = `800 ${f.size}px system-ui, sans-serif`;
        ctx.shadowBlur = glow ? Math.max(0, cfg.glow) * 0.8 : 0;
        ctx.shadowColor = glowCol;
        ctx.fillStyle = colr;
        ctx.globalAlpha = clamp(alpha, 0, 1);
        const lh = f.size * 1.12, top = y0 - f.h / 2 + lh / 2;
        f.lines.forEach((l, k) => ctx.fillText(l, W / 2, top + k * lh));
      };
      const pulse = 1 + clamp(A.drive * cfg.beatPulse, 0, 1.2) * 0.03;
      if (idx >= 0) {
        const cur = fitText(txt(idx), base * pulse, maxW, H * 0.34, 800);
        put(cur, cy, op * (0.3 + 0.7 * age), "#fff", true);
        if (idx > 0) {
          const pv = fitText(txt(idx - 1), base * 0.52, maxW, H * 0.12, 700);
          put(pv, cy - cur.h / 2 - pv.h / 2 - H * 0.025, op * 0.28 * (1 - 0.6 * age), "#fff", false);
        }
        if (idx + 1 < n) {
          const nx = fitText(txt(idx + 1), base * 0.52, maxW, H * 0.12, 700);
          put(nx, cy + cur.h / 2 + nx.h / 2 + H * 0.025, op * 0.4, "#fff", false);
        }
      } else {
        // before the first line: show it dimmed as "up next"
        const nx = fitText(txt(0), base * 0.7, maxW, H * 0.2, 700);
        put(nx, cy, op * 0.35, "#fff", false);
      }
      ctx.restore();
    }

    // ----- audio model -----
    function bandAt(u) {
      const N = cfg.bands;
      const p = clamp(u, 0, 1) * (N - 1);
      const a = p | 0, b = Math.min(N - 1, a + 1);
      return lerp(bands[a], bands[b], p - a);
    }

    function computeTargets(t, playing) {
      if (cfg.audioSource === "live" && live.ok) { computeLive(); return; }
      const N = cfg.bands;
      if (!playing) {
        for (let i = 0; i < N; i++) targets[i] = 0;
        A.low = A.mid = A.high = A.level = 0;
        A.pulse = 0;
        return;
      }
      let amp, pitches, bright, jitterSeed, pulse;
      if (analysis) {
        const segs = analysis.segments;
        const si = findIndex(segs, t);
        const s = segs[si], n = segs[si + 1];
        const local = Math.max(0, t - s.start);
        const tm = Math.max(0.001, s.loudness_max_time || 0.001);
        const dbEnd = n ? n.loudness_start : s.loudness_max - 10;
        const db = local < tm
          ? lerp(s.loudness_start, s.loudness_max, local / tm)
          : lerp(s.loudness_max, dbEnd, clamp((local - tm) / Math.max(0.001, s.duration - tm), 0, 1));
        amp = Math.pow(clamp((db - norm.dbLo) / (norm.dbHi - norm.dbLo), 0, 1.15), 1.3);
        pitches = s.pitches;
        bright = clamp(0.5 + ((s.timbre ? s.timbre[1] : norm.bm) - norm.bm) / (3.2 * norm.bs), 0, 1);
        jitterSeed = s.start * 78.233;

        let env = 0;
        const beats = analysis.beats;
        if (beats && beats.length) {
          const b = beats[findIndex(beats, t)];
          const ph = clamp((t - b.start) / Math.max(0.05, b.duration), 0, 1);
          env = Math.pow(1 - ph, 3) * (0.45 + 0.55 * (b.confidence || 0.5));
        }
        const bars = analysis.bars;
        if (bars && bars.length) {
          const b = bars[findIndex(bars, t)];
          const ph = clamp((t - b.start) / Math.max(0.1, b.duration), 0, 1);
          env += Math.pow(1 - clamp(ph * 4, 0, 1), 2) * 0.35;
        }
        pulse = clamp(env, 0, 1.3);
        A.bpm = norm.bpm;
        if (beats && beats.length) { const bi = findIndex(beats, t); A.beatIdx = bi; A.beatDur = Math.max(0.15, beats[bi].duration || 0.5); }
      } else {
        amp = 0.5 + 0.28 * Math.sin(t * 1.7) + 0.17 * Math.sin(t * 5.3);
        bright = 0.5 + 0.35 * Math.sin(t * 0.4);
        pitches = new Array(12);
        for (let i = 0; i < 12; i++) pitches[i] = 0.5 + 0.5 * Math.sin(t * 2.1 + i * 1.3);
        const beat = 60 / 110;
        pulse = Math.pow(1 - ((t % beat) / beat), 3);
        jitterSeed = Math.floor(t * 8);
        A.bpm = 110;
        A.beatIdx = Math.floor(t / beat); A.beatDur = beat;
      }
      A.pulse = pulse;

      let ls = 0, lc = 0, ms = 0, mc = 0, hs = 0, hc = 0, all = 0;
      const raw = targets;
      for (let i = 0; i < N; i++) {
        const x = i / Math.max(1, N - 1);
        const pi = x * 11, a = Math.floor(pi), b = Math.min(11, a + 1);
        const p = lerp(pitches[a], pitches[b], pi - a);
        const wl = Math.pow(1 - x, 1.5) + 0.08;
        const wh = Math.pow(x, 1.2) + 0.08;
        const w = lerp(wl, wh, bright) * 1.7;
        const j = 0.85 + 0.3 * Math.abs(Math.sin(i * 12.9898 + jitterSeed));
        let v = amp * (0.3 + 0.7 * p) * w * j * 1.25;
        v += pulse * 0.28 * Math.pow(1 - x, 1.4);
        v = clamp(v * cfg.sensitivity, 0, 1.25);
        raw[i] = v;
        all += v;
        if (x < 0.2) { ls += v; lc++; } else if (x > 0.6) { hs += v; hc++; } else { ms += v; mc++; }
      }
      A.low = lc ? ls / lc : 0;
      A.mid = mc ? ms / mc : 0;
      A.high = hc ? hs / hc : 0;
      A.level = all / N;

      const f = cfg.focus;
      if (f > 0 && cfg.follow !== "overall") {
        for (let i = 0; i < N; i++) {
          const x = i / Math.max(1, N - 1);
          let m = 1;
          if (cfg.follow === "highs") m = 0.25 + 1.5 * x;
          else if (cfg.follow === "lows") m = 1.75 - 1.5 * x;
          else m = 0.4 + 1.0 * pulse;
          raw[i] = clamp(raw[i] * lerp(1, m, f), 0, 1.4);
        }
      }
    }

    function deriveSignals(dt, playing) {
      const fo = cfg.follow;
      const raw = fo === "tempo" ? A.pulse : fo === "highs" ? A.high : fo === "lows" ? A.low : A.level;
      const k = raw > A.drive ? 0.75 : 0.18;
      A.drive += (raw - A.drive) * (1 - Math.pow(1 - k, dt * 60));
      let m;
      if (!playing) m = 0.12;
      else if (fo === "tempo") m = (A.bpm / 120) * (0.65 + A.pulse * 0.9);
      else if (fo === "highs") m = 0.45 + A.high * 2.2;
      else if (fo === "lows") m = 0.45 + A.low * 2.2;
      else m = 0.45 + A.level * 2.0;
      A.motion += (m - A.motion) * (1 - Math.pow(0.8, dt * 60));

      // discrete "hit" events on the followed signal (used to trigger cube turns)
      A.avg += (A.drive - A.avg) * (1 - Math.pow(0.985, dt * 60));
      A.cool -= dt;
      const above = playing && A.drive > A.avg * 1.3 + 0.1;
      A.hit = above && !A.was && A.cool <= 0;
      if (A.hit) A.cool = 0.25;
      A.was = above;
    }

    // ----- 3D camera -----
    const cam = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, f: 500 };
    let cYaw = 1, sYaw = 0, cPitch = 1, sPitch = 0, cRoll = 1, sRoll = 0;
    const P = { x: 0, y: 0, s: 0, z: 0 };

    function camPrep(useView) {
      cam.f = (H / 2) / Math.tan((cfg.fov * Math.PI) / 360) * view.zoom * cfg.zoom;
      const yaw = cam.yaw + (useView ? view.yawOff : 0);
      const pitch = cam.pitch + (useView ? view.pitchOff : 0);
      cYaw = Math.cos(yaw); sYaw = Math.sin(yaw);
      cPitch = Math.cos(pitch); sPitch = Math.sin(pitch);
      cRoll = Math.cos(cam.roll); sRoll = Math.sin(cam.roll);
    }
    function orbitCam(a, e, D) {
      e = clamp(e, -1.35, 1.45);
      cam.x = D * Math.cos(e) * Math.sin(a);
      cam.y = D * Math.sin(e);
      cam.z = -D * Math.cos(e) * Math.cos(a);
      cam.yaw = -a;
      cam.pitch = -e;
      cam.roll = 0;
    }
    // Every scene calls this: camera sits on a sphere around the origin and looks at it.
    function setOrbit(baseElev, dist, extraAngle) {
      const kick = A.drive * cfg.beatPulse;
      orbitCam(clock * cfg.orbit + view.yawOff + (extraAngle || 0), baseElev + view.pitchOff, dist * (1 - kick * 0.04 * cfg.camShake));
      camPrep(false);
    }
    function proj(x, y, z, o) {
      const dx = x - cam.x, dy = y - cam.y, dz = z - cam.z;
      const x1 = dx * cYaw - dz * sYaw;
      const z1 = dx * sYaw + dz * cYaw;
      const y2 = dy * cPitch - z1 * sPitch;
      const z2 = dy * sPitch + z1 * cPitch;
      if (z2 < 0.05) return false;
      const s = cam.f / z2;
      let sx = x1 * s, sy = y2 * s;
      if (cam.roll) {
        const rx = sx * cRoll - sy * sRoll;
        sy = sx * sRoll + sy * cRoll;
        sx = rx;
      }
      o.x = W / 2 + sx;
      o.y = H / 2 - sy;
      o.s = s;
      o.z = z2;
      return true;
    }

    // ----- draw helpers -----
    function ln(ax, ay, bx, by, color, w, a) {
      ctx.globalAlpha = a;
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
      if (cfg.glow > 0 && a > 0.35) {
        ctx.globalAlpha = a * 0.2;
        ctx.lineWidth = w + cfg.glow * 0.3;
        ctx.stroke();
      }
    }
    function dot(x, y, r, color, a) {
      ctx.globalAlpha = a;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
      if (cfg.glow > 0 && r > 1.2) {
        ctx.globalAlpha = a * 0.18;
        ctx.beginPath();
        ctx.arc(x, y, r + cfg.glow * 0.35, 0, TAU);
        ctx.fill();
      }
    }
    function pt(x, y, sz, color, a) {
      ctx.globalAlpha = a;
      ctx.fillStyle = color;
      if (sz > 2.2) {
        ctx.beginPath();
        ctx.arc(x, y, sz * 0.5, 0, TAU);
        ctx.fill();
      } else ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
    }
    const qx = [0, 0, 0, 0], qy = [0, 0, 0, 0];
    function quad(p, fill, stroke, w) {
      for (let k = 0; k < 4; k++) {
        if (!proj(p[k * 3], p[k * 3 + 1], p[k * 3 + 2], P)) return false;
        qx[k] = P.x; qy[k] = P.y;
      }
      ctx.beginPath();
      ctx.moveTo(qx[0], qy[0]);
      for (let k = 1; k < 4; k++) ctx.lineTo(qx[k], qy[k]);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); }
      return true;
    }
    const bgRgb = () => hexToRgb(cfg.bgColor);
    function drawBgStars(list, t, a0) {
      ctx.fillStyle = col(1);
      for (const s of list) {
        if (!proj(s.x, s.y, s.z, P)) continue;
        ctx.globalAlpha = a0 * (0.3 + 0.4 * Math.abs(Math.sin(t * 1.2 + s.p)));
        ctx.fillRect(P.x, P.y, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;
    }

    // ----- three-band split used by the concept scenes (the live spectrum is log-spaced 35 Hz-16 kHz, so
    // sub ~ 20-120 Hz, mid ~ 250 Hz-2.5 kHz, hi ~ 4 kHz-16 kHz). Call freqRanges() once or many times per frame.
    const FR = { sub: 0, mid: 0, hi: 0, subT: 0, midT: 0, hiT: 0, subHit: false, _f: -1, _s: 0, _m: 0, _h: 0, _cool: 0, _was: false };
    function freqRanges() {
      if (FR._f === frameNo) return FR;
      FR._f = frameNo;
      const N = cfg.bands;
      const avg = (u0, u1) => { const a = Math.max(0, Math.floor(u0 * (N - 1))), b = Math.min(N - 1, Math.ceil(u1 * (N - 1))); let q = 0; for (let i = a; i <= b; i++) q += bands[i]; return q / (b - a + 1); };
      const dt = A.dt || 0.016;
      FR.sub = avg(0, 0.2); FR.mid = avg(0.3, 0.72); FR.hi = avg(0.78, 1);
      const k = 1 - Math.pow(0.97, dt * 60);
      FR._s += (FR.sub - FR._s) * k; FR._m += (FR.mid - FR._m) * k; FR._h += (FR.hi - FR._h) * k;
      FR.subT = clamp((FR.sub - FR._s) * 4, 0, 1); FR.midT = clamp((FR.mid - FR._m) * 4, 0, 1); FR.hiT = clamp((FR.hi - FR._h) * 4, 0, 1);
      FR._cool -= dt;
      const above = playingNow && FR.sub > FR._s * 1.3 + 0.1;
      FR.subHit = above && !FR._was && FR._cool <= 0;
      if (FR.subHit) FR._cool = 0.22;
      FR._was = above;
      return FR;
    }
    // the scene's three colours as [r,g,b] arrays (your palette, or 3 picks from rainbow / album art)
    const pal3 = () => cfg.colorMode === "palette" ? [hexToRgb(cfg.color1), hexToRgb(cfg.color2), hexToRgb(cfg.color3)] : [LUTN[6], LUTN[32], LUTN[58]];
    const hash1 = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

    // =====================================================================
    // SCENE: Galaxy — spiral of stars; radius maps to the spectrum (core = lows)
    // =====================================================================
    function buildGalaxy(n, arms) {
      const st = new Array(n);
      for (let i = 0; i < n; i++) {
        const bulge = Math.random() < 0.16;
        let r, a, y;
        if (bulge) {
          r = Math.pow(Math.random(), 2) * 0.28 + 0.01;
          a = Math.random() * TAU;
          y = (Math.random() + Math.random() - 1) * 0.2;
        } else {
          r = 0.06 + Math.pow(Math.random(), 0.7) * 0.94;
          const arm = Math.floor(Math.random() * arms);
          const sp = (Math.random() + Math.random() + Math.random() - 1.5) * (0.9 - 0.5 * r);
          a = (arm / arms) * TAU + r * 4.2 + sp * 0.9;
          y = (Math.random() + Math.random() - 1) * (0.03 + 0.07 * (1 - r));
        }
        st[i] = { r, a, y, c: Math.random(), s: 0.5 + Math.random() };
      }
      return { st, rot: 0, bg: bgStars(140) };
    }
    function sceneGalaxy(t, dt) {
      const n = Math.round(cfg.density * 40), arms = Math.round(cfg.arms);
      const S = stateFor("galaxy|" + n + "|" + arms, () => buildGalaxy(n, arms));
      const kick = A.drive * cfg.beatPulse;
      S.rot += A.dz * 0.5;
      setOrbit(0.6, 17);
      drawBgStars(S.bg, t, 0.8);
      const R = 8;

      if (proj(0, 0, 0, P)) {
        const rad = Math.max(4, R * P.s * (0.28 + kick * 0.18 + A.low * 0.2));
        const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, rad);
        g.addColorStop(0, rgba(1, 0.65));
        g.addColorStop(0.4, rgba(0.7, 0.18));
        g.addColorStop(1, rgba(0.5, 0));
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(P.x - rad, P.y - rad, rad * 2, rad * 2);
      }

      const wave = (A.low * 0.6 + kick * 0.35) * cfg.amp;
      const breathe = 1 + kick * 0.03;
      const st = S.st;
      for (let i = 0; i < st.length; i++) {
        const s = st[i];
        const aa = s.a + S.rot;
        const rr = s.r * R * breathe;
        const y = s.y * R + Math.sin(s.r * 11 - t * 2.4) * 0.3 * wave * (0.3 + s.r);
        if (!proj(Math.cos(aa) * rr, y, Math.sin(aa) * rr, P)) continue;
        const v = bandAt(s.r);
        const sz = clamp(P.s * 0.02 * (0.55 + v * 1.3) * s.s, 0.7, 4.5);
        const al = 0.25 + 0.6 * clamp(0.35 + v * 0.9, 0, 1);
        pt(P.x, P.y, sz, LUT[ci(clamp(1 - s.r * 0.9 + (s.c - 0.5) * 0.18, 0, 1))], al);
      }
      ctx.globalAlpha = 1;
    }

    // =====================================================================
    // SCENE: Rubix cube — layers turn on the beat, cubies burst apart
    // =====================================================================
    function buildCube() {
      const cs = [];
      for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
        cs.push({ p: [x, y, z], o: [x, y, z], R: [1, 0, 0, 0, 1, 0, 0, 0, 1], v: 0 });
      }
      return { cs, anim: null, lastAxis: -1 };
    }
    const STK = [
      [[220, 38, 38], [255, 128, 16]],
      [[240, 240, 240], [255, 213, 26]],
      [[24, 170, 72], [28, 88, 224]],
    ];
    const CU = [-1, 1, 1, -1], CV = [-1, -1, 1, 1];
    function sceneRubix(t, dt) {
      const S = stateFor("rubix", buildCube);
      const kick = A.drive * cfg.beatPulse;

      // turn in time with the song: one quarter-turn per beat (per two beats on fast tracks)
      const stride = A.bpm > 135 ? 2 : 1;
      if (S.lastBeat === undefined) S.lastBeat = A.beatIdx;
      if (A.beatIdx !== S.lastBeat) {
        const fresh = A.beatIdx > S.lastBeat && A.beatIdx - S.lastBeat < 4;
        S.lastBeat = A.beatIdx;
        if (fresh && A.beatIdx % stride === 0 && !S.anim && playingNow) {
          let ax = Math.floor(Math.random() * 3);
          if (ax === S.lastAxis) ax = (ax + 1 + Math.floor(Math.random() * 2)) % 3;
          S.anim = { ax, layer: Math.floor(Math.random() * 3) - 1, dir: Math.random() < 0.5 ? -1 : 1, k: 0, dur: clamp(A.beatDur * stride * 0.8 / cfg.speed, 0.12, 1.6) };
          S.lastAxis = ax;
          S.turns = (S.turns || 0) + 1;
        }
      }
      let Ra = null;
      if (S.anim) {
        const an = S.anim;
        an.k += dt / an.dur;
        if (an.k >= 1) {
          const Rq = RM(an.ax, an.dir * Math.PI / 2);
          for (const c of S.cs) {
            if (Math.round(c.p[an.ax]) === an.layer) {
              c.p = mvec(Rq, c.p).map((v) => Math.round(v));
              c.R = mmul(Rq, c.R).map((v) => Math.round(v));
            }
          }
          S.anim = null;
        } else Ra = RM(an.ax, an.dir * Math.PI / 2 * ss(an.k));
      }

      setOrbit(0.5, 15);
      const SZ = 1.7, SP = 1.05 + kick * 0.22 * cfg.amp + A.low * 0.05;

      if (cfg.glow > 0 && proj(0, 0, 0, P)) {
        const rad = Math.max(4, 3.6 * SZ * P.s * (1 + kick * 0.15));
        const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, rad);
        g.addColorStop(0, rgba(0.5, 0.22));
        g.addColorStop(1, rgba(0.5, 0));
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(P.x - rad, P.y - rad, rad * 2, rad * 2);
      }

      const faces = [];
      for (const c of S.cs) {
        c.v = bandAt(clamp(Math.hypot(c.o[0], c.o[1], c.o[2]) / 1.74, 0, 1));
        let p = c.p, Rt = c.R;
        if (Ra && Math.round(c.p[S.anim.ax]) === S.anim.layer) { p = mvec(Ra, c.p); Rt = mmul(Ra, c.R); }
        const half = 0.5 * (1 + c.v * 0.1 * cfg.amp);
        const bx = p[0] * SP * SZ, by = p[1] * SP * SZ, bz = p[2] * SP * SZ;
        for (let a = 0; a < 3; a++) {
          for (let si = 0; si < 2; si++) {
            const s = si ? -1 : 1;
            const wx = Rt[a] * s, wy = Rt[3 + a] * s, wz = Rt[6 + a] * s;
            const fx = bx + wx * half * SZ, fy = by + wy * half * SZ, fz = bz + wz * half * SZ;
            if (wx * (cam.x - fx) + wy * (cam.y - fy) + wz * (cam.z - fz) <= 0) continue;
            faces.push({ c, a, s, Rt, bx, by, bz, fx, fy, fz, wx, wy, wz, half, d: (fx - cam.x) ** 2 + (fy - cam.y) ** 2 + (fz - cam.z) ** 2 });
          }
        }
      }
      faces.sort((p, q) => q.d - p.d);

      ctx.globalAlpha = 1;
      const lw = cfg.lineWidth;
      for (const f of faces) {
        const ua = (f.a + 1) % 3, va = (f.a + 2) % 3;
        const pts = new Array(12), ins = new Array(12);
        const cc = [0, 0, 0];
        for (let k = 0; k < 4; k++) {
          cc[f.a] = f.s; cc[ua] = CU[k]; cc[va] = CV[k];
          const R = f.Rt;
          const X = f.bx + (R[0] * cc[0] + R[1] * cc[1] + R[2] * cc[2]) * f.half * SZ;
          const Y = f.by + (R[3] * cc[0] + R[4] * cc[1] + R[5] * cc[2]) * f.half * SZ;
          const Z = f.bz + (R[6] * cc[0] + R[7] * cc[1] + R[8] * cc[2]) * f.half * SZ;
          pts[k * 3] = X; pts[k * 3 + 1] = Y; pts[k * 3 + 2] = Z;
          ins[k * 3] = f.fx + (X - f.fx) * 0.82;
          ins[k * 3 + 1] = f.fy + (Y - f.fy) * 0.82;
          ins[k * 3 + 2] = f.fz + (Z - f.fz) * 0.82;
        }
        const sh = 0.45 + 0.55 * Math.max(0, f.wx * -0.35 + f.wy * 0.85 + f.wz * -0.4);
        const bs = 10 + 22 * sh;
        quad(pts, `rgb(${bs | 0},${bs | 0},${(bs + 4) | 0})`, rgba(0.6, 0.55), lw * 0.6);
        if (f.c.o[f.a] === f.s) {
          // classic cube colors on "Palette"; Rainbow / Album art recolor the stickers
          const base = cfg.colorMode === "palette" ? STK[f.a][f.s > 0 ? 0 : 1] : LUTN[ci((f.a * 2 + (f.s > 0 ? 0 : 1)) / 5)];
          const br = sh * (0.85 + 0.5 * clamp(f.c.v, 0, 1));
          quad(ins, `rgb(${clamp(base[0] * br, 0, 255) | 0},${clamp(base[1] * br, 0, 255) | 0},${clamp(base[2] * br, 0, 255) | 0})`, null, 0);
        }
      }
    }

    // =====================================================================
    // SCENE: Black hole — Gargantua-style lensed accretion disk, endless infall
    //   Screen-space lensing: the far side of the disk is bent over the top of
    //   the shadow (halo) and a thin second image under it; the near side
    //   crosses in front. Matter spirals inward forever and respawns outside.
    // =====================================================================
    function newInfall(init) {
      return {
        rho: init ? 1.4 + Math.random() * 6.5 : 5 + Math.random() * 3,
        az: Math.random() * TAU, el: (Math.random() - 0.5) * 1.5,
        c: Math.random(), big: Math.random() < 0.12, sp: 0.7 + Math.random() * 0.6,
        sx: 0, sy: 0, z: 0, tx: 0, ty: 0, a: 0,
      };
    }
    const Q1 = { x: 0, y: 0 }, Q2 = { x: 0, y: 0 };

    function sceneBlackHole(t, dt) {
      const NP = Math.round(cfg.density * 16), NO = Math.round(cfg.density * 1.6), NS = Math.round(cfg.density * 5);
      const S = stateFor("bh|" + NP + "|" + NO + "|" + NS, () => {
        const st = { r: new Float32Array(NP), ph: new Float32Array(NP), sz: new Float32Array(NP), obj: [], stars: [] };
        for (let i = 0; i < NP; i++) {
          st.r[i] = 1.15 + Math.pow(Math.random(), 1.6) * 3.4;
          st.ph[i] = Math.random() * TAU;
          st.sz[i] = 0.6 + Math.random() * 1.1;
        }
        for (let i = 0; i < NO; i++) st.obj.push(newInfall(true));
        for (let i = 0; i < NS; i++) st.stars.push({ r: 0.1 + Math.random() * 1.2, a: Math.random() * TAU, c: Math.random(), m: 0.3 + Math.random() * 0.7 });
        return st;
      });

      const kick = A.drive * cfg.beatPulse;
      const cx = W / 2, cy = H / 2;
      const Rsh = Math.min(W, H) * 0.165 * view.zoom * cfg.zoom * (1 + kick * 0.035);
      const Rin = 1.15;
      const Rout = clamp((W * 0.5 / Rsh) * 0.97, 2.2, 4.8);
      const incl = clamp(0.13 + view.pitchOff * 0.6 + Math.sin(clock * 0.2) * 0.05 * cfg.orbit, 0, 1.25);
      const roll = view.yawOff * 0.5 + Math.sin(clock * 0.07) * 0.12 * cfg.orbit;
      const sinI = Math.sin(incl);
      const wA = ss(1 - incl / 0.9);
      const fArch = lerp(sinI, 1, wA);
      const pull = cfg.speed * (0.35 + A.motion * 0.8 + kick * 0.9);
      const diskW = (r) => 1.1 * Math.pow(Rin / r, 1.5) * cfg.speed * (0.4 + A.motion * 0.6);
      const span = Rout - Rin;

      // ---- update: everything falls in, forever ----
      for (let i = 0; i < NP; i++) {
        let r = S.r[i];
        let ph = S.ph[i] + diskW(r) * dt;
        if (ph > TAU) ph -= TAU;
        r -= (0.05 * r + 0.015) * pull * dt;
        if (r > Rout) r = Rout;
        if (r < Rin * 0.985) { r = Rout * (0.78 + Math.random() * 0.22); ph = Math.random() * TAU; }
        S.r[i] = r; S.ph[i] = ph;
      }
      for (const s of S.stars) {
        s.r *= Math.exp(-0.045 * pull * dt);
        s.a += (dt * 0.12) / (s.r + 0.25);
        if (s.r < 0.06) { s.r = 1.25 + Math.random() * 0.25; s.a = Math.random() * TAU; }
      }
      const Dc = 30;
      const objPos = (o, rho, Q, lag) => {
        const ce = Math.cos(o.el), az = o.az - (lag || 0);
        const x = rho * ce * Math.sin(az), y = rho * Math.sin(o.el), z = rho * ce * Math.cos(az);
        const p = Dc / (Dc + z);
        let sx = x * Rsh * p, sy = -y * Rsh * p;
        const k = ss(z / 4);
        if (k > 0) {
          const d = Math.hypot(sx, sy) + 1e-3;
          const d2 = 0.5 * (d + Math.sqrt(d * d + 4 * Rsh * Rsh));
          const f = lerp(1, d2 / d, k);
          sx *= f; sy *= f;
        }
        Q.x = sx; Q.y = sy;
        return z;
      };
      for (let i = 0; i < S.obj.length; i++) {
        let o = S.obj[i];
        o.rho -= (0.35 + 2.4 / (o.rho * o.rho)) * o.sp * pull * dt;
        o.az += dt * 0.9 * Math.pow(1 / o.rho, 1.5) * cfg.speed * (0.4 + A.motion * 0.6);
        if (o.rho < 1.02) { o = S.obj[i] = newInfall(false); }
        o.z = objPos(o, o.rho, Q1);
        const L = (0.1 + 0.22 * o.sp * pull + 0.5 / o.rho) * 0.8;
        objPos(o, o.rho + L, Q2, (0.6 * L) / o.rho);
        o.sx = Q1.x; o.sy = Q1.y; o.tx = Q2.x; o.ty = Q2.y;
        o.a = ss((o.rho - 1.0) / 1.4) * ss((8 - o.rho) / 1.5);
      }

      // ---- draw ----
      const jit = kick * cfg.camShake * 2.5;
      ctx.save();
      ctx.translate(cx + (Math.random() - 0.5) * jit, cy + (Math.random() - 0.5) * jit);
      ctx.rotate(roll);
      ctx.lineCap = "round";
      ctx.globalCompositeOperation = "lighter";

      // lensed background stars (pulled in, smeared tangentially)
      const half = Math.max(W, H) * 0.5;
      for (const s of S.stars) {
        const x = Math.cos(s.a) * s.r * half, y = Math.sin(s.a) * s.r * half;
        const d = Math.hypot(x, y) + 1e-3;
        const d2 = 0.5 * (d + Math.sqrt(d * d + 4 * Rsh * Rsh));
        const f = d2 / d, px = x * f, py = y * f;
        const sh = clamp(Rsh / d2, 0, 1);
        const tl = 1 + 9 * sh * sh;
        const tx = -py / d2, ty = px / d2;
        const al = clamp((0.2 + 0.6 * s.m) * (0.7 + A.high * 0.9 + kick * 0.2), 0, 1) * ss((s.r - 0.05) / 0.2) * ss((1.35 - s.r) / 0.2);
        if (al > 0.02) ln(px - tx * tl, py - ty * tl, px + tx * tl, py + ty * tl, col(s.c), cfg.lineWidth * 0.8, al);
      }

      // infalling matter behind the hole (lensed)
      for (const o of S.obj) {
        if (o.z < 0 || o.a < 0.02) continue;
        ln(o.tx, o.ty, o.sx, o.sy, col(o.c), (o.big ? 2.2 : 1.1) * cfg.lineWidth * 0.7, o.a * 0.8);
        dot(o.sx, o.sy, o.big ? 2.4 : 1.2, col(o.c), o.a);
      }

      // glow between shadow and disk
      const aMain = clamp(0.9 * (0.75 + 0.55 * A.low + 0.3 * A.level + kick * 0.35), 0, 1);
      ctx.globalAlpha = 1;
      const gl = ctx.createRadialGradient(0, 0, Rsh * 0.98, 0, 0, Rsh * 1.9);
      gl.addColorStop(0, rgba(0.6, 0.3 * (0.6 + kick * 0.5 + A.low * 0.5)));
      gl.addColorStop(1, rgba(0.2, 0));
      ctx.fillStyle = gl;
      ctx.beginPath();
      ctx.arc(0, 0, Rsh * 1.9, 0, TAU);
      ctx.fill();

      const diskFill = (c, yScale, r0, r1, a0, lower, soft) => {
        if (yScale < 0.004) return;
        c.save();
        c.scale(1, yScale);
        const R1 = r1 * Rsh, s0 = r0 / r1;
        const g = c.createRadialGradient(0, 0, 0, 0, 0, R1);
        g.addColorStop(0, rgba(1, 0));
        g.addColorStop(Math.max(0, s0 - 0.002), rgba(1, 0));
        if (soft) {
          g.addColorStop(s0, rgba(1, 0));
          g.addColorStop(s0 + (1 - s0) * 0.05, rgba(1, a0));
        } else g.addColorStop(s0, rgba(1, a0));
        g.addColorStop(s0 + (1 - s0) * 0.22, rgba(0.72, a0 * 0.8));
        g.addColorStop(s0 + (1 - s0) * 0.55, rgba(0.35, a0 * 0.34));
        g.addColorStop(1, rgba(0, 0));
        c.globalAlpha = 1;
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, R1, lower ? 0 : Math.PI, lower ? Math.PI : TAU);
        c.closePath();
        c.fill();
        c.restore();
      };
      const rh0 = 1.01, rh1 = rh0 + span * 0.35, rl0 = 1.03, rl1 = 1.03 + span * 0.18;
      // halo (far side of the disk lensed over the top) and the thin second image underneath.
      // Each is drawn offscreen and feathered to nothing at the horizon line so it melts into the disk band.
      const hr = rh1 * Rsh, hw = Math.ceil(hr * 2) + 6, hh = Math.ceil(hr) + 6;
      const feather = (c, y0, dir) => {
        c.globalCompositeOperation = "destination-in";
        const mg = c.createLinearGradient(0, y0, 0, y0 + dir * Rsh * 0.7);
        mg.addColorStop(0, "rgba(0,0,0,0)");
        mg.addColorStop(1, "rgba(0,0,0,1)");
        c.fillStyle = mg;
        c.fillRect(0, 0, hw, hh);
        c.globalCompositeOperation = "source-over";
      };
      if (!S.hc) { S.hc = document.createElement("canvas"); S.lc = document.createElement("canvas"); }
      for (const cv of [S.hc, S.lc]) if (cv.width !== hw || cv.height !== hh) { cv.width = hw; cv.height = hh; }
      {
        const hx = S.hc.getContext("2d");
        hx.clearRect(0, 0, hw, hh);
        hx.save(); hx.translate(hw / 2, hh - 3);
        diskFill(hx, fArch, rh0, rh1, aMain * 0.95, false, false);
        hx.restore();
        feather(hx, hh - 3, -1);
        ctx.globalAlpha = 1;
        ctx.drawImage(S.hc, -hw / 2, -(hh - 3));
      }
      if (wA > 0.2) {
        const lx2 = S.lc.getContext("2d");
        lx2.clearRect(0, 0, hw, hh);
        lx2.save(); lx2.translate(hw / 2, 3);
        diskFill(lx2, wA, rl0, rl1, aMain * 0.5, true, false);
        lx2.restore();
        feather(lx2, 3, 1);
        ctx.globalAlpha = 1;
        ctx.drawImage(S.lc, -hw / 2, -3);
      }
      diskFill(ctx, sinI, Rin, Rout, aMain, false, true);   // far half of the flat disk band (hidden behind the shadow in the middle)

      const mapP = (rr, p, mode, Q) => {
        const s = Math.sin(p), c = Math.abs(Math.cos(p));
        if (mode === 0) { Q.x = rr * s * Rsh; Q.y = rr * c * sinI * Rsh; }
        else if (mode === 3) { Q.x = rr * s * Rsh; Q.y = -rr * c * sinI * Rsh; }
        else if (mode === 1) { const rh = rh0 + (rr - Rin) * 0.35; Q.x = rh * s * Rsh; Q.y = -rh * c * fArch * Rsh; }
        else { const rl = rl0 + (rr - Rin) * 0.18; Q.x = rl * s * Rsh; Q.y = rl * c * wA * Rsh; }
      };
      const drawParticle = (i, far) => {
        const r = S.r[i], ph = S.ph[i];
        if ((Math.cos(ph) < 0) !== far) return;
        const fade = ss((r - Rin * 0.985) / 0.22) * ss((Rout - r) / 0.5);
        if (fade < 0.02) return;
        const rad = (r - Rin) / span;
        const sf = Math.sin(ph);
        const e = 0.55 * bandAt(clamp(rad, 0, 1)) + 0.45 * bandAt(Math.abs((ph / TAU) * 2 - 1));
        const a = clamp(fade * (0.28 + 0.75 * e) * (1 + 0.25 * sf) * 0.6, 0, 1);
        const color = col(clamp((1 - rad) * 0.9 + 0.1 * e + 0.05 * sf, 0, 1));
        const w = cfg.lineWidth * S.sz[i] * (1.1 - rad * 0.4);
        const ph2 = ph - Math.max(0.01, diskW(r) * 0.06);
        if (far) {
          const fe = ss(Math.abs(Math.cos(ph)) / 0.3);
          mapP(r, ph, 1, Q1); mapP(r, ph2, 1, Q2);
          ln(Q2.x, Q2.y, Q1.x, Q1.y, color, w, a * fe);
          mapP(r, ph, 3, Q1); mapP(r, ph2, 3, Q2);
          ln(Q2.x, Q2.y, Q1.x, Q1.y, color, w, a * 0.7);
          if (wA > 0.2) { mapP(r, ph, 2, Q1); mapP(r, ph2, 2, Q2); ln(Q2.x, Q2.y, Q1.x, Q1.y, color, w * 0.7, a * 0.4 * fe); }
        } else {
          mapP(r, ph, 0, Q1); mapP(r, ph2, 0, Q2);
          ln(Q2.x, Q2.y, Q1.x, Q1.y, color, w, a);
        }
      };
      for (let i = 0; i < NP; i++) drawParticle(i, true);

      // the shadow
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(0, 0, Rsh, 0, TAU);
      ctx.fill();
      ctx.globalCompositeOperation = "lighter";

      // photon ring
      ctx.globalAlpha = clamp(0.55 + kick * 0.5 + A.high * 0.3, 0, 1);
      ctx.strokeStyle = col(1);
      ctx.lineWidth = Math.max(1.2, Rsh * 0.012);
      ctx.beginPath();
      ctx.arc(0, 0, Rsh * 1.005, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = Math.max(3, Rsh * 0.05);
      ctx.stroke();

      // near side of the disk crossing in front
      diskFill(ctx, sinI, Rin, Rout, aMain, true, true);
      for (let i = 0; i < NP; i++) drawParticle(i, false);

      // infalling matter in front of the hole
      for (const o of S.obj) {
        if (o.z >= 0 || o.a < 0.02) continue;
        ln(o.tx, o.ty, o.sx, o.sy, col(o.c), (o.big ? 2.4 : 1.2) * cfg.lineWidth * 0.7, o.a * 0.9);
        dot(o.sx, o.sy, o.big ? 2.6 : 1.3, col(o.c), o.a);
      }
      ctx.restore();
    }


    // =====================================================================
    // SCENE: Sun rays — a living star: corona, god rays, prominences, granulation
    // =====================================================================
    function newRay(init, R0) {
      const th = Math.random() * TAU, z = Math.random() * 2 - 1, s = Math.sqrt(1 - z * z);
      return { x: s * Math.cos(th), y: z, z: s * Math.sin(th), r: R0 * 1.05 + (init ? Math.random() * 13 : 0), sp: 0.6 + Math.random() * 0.9, c: Math.random() };
    }
    function sceneSun(t, dt) {
      const n = Math.round(cfg.density * 6), M = 72, GR = 380;
      const S = stateFor("sun|" + n, () => {
        const dirs = [];
        for (let i = 0; i < M; i++) {
          const z = 1 - 2 * (i + 0.5) / M, r = Math.sqrt(1 - z * z), th = i * 2.399963;
          const d = { x: r * Math.cos(th), y: z, z: r * Math.sin(th) };
          d.bu = Math.abs(Math.atan2(d.z, d.x)) / Math.PI;
          dirs.push(d);
        }
        const gran = Array.from({ length: GR }, () => {
          const th = Math.random() * TAU, z = Math.random() * 2 - 1, s = Math.sqrt(1 - z * z);
          return { x: s * Math.cos(th), y: z, z: s * Math.sin(th), ph: Math.random() * TAU };
        });
        return { dirs, gran, bg: bgStars(260), rays: Array.from({ length: n }, () => newRay(true, 3)), flares: [], ph: 0, nextFlare: 0.5, prevKick: false };
      });
      const kick = A.drive * cfg.beatPulse;
      const R0 = 3 * (1 + kick * 0.06 + A.low * 0.04);
      const lw = cfg.lineWidth;
      S.ph += A.dz * 0.4;
      const kickEdge = A.pulse > 0.7 && !S.prevKick;
      S.prevKick = A.pulse > 0.45;
      setOrbit(0.28, 17);
      const camD = Math.hypot(cam.x, cam.y, cam.z) || 1;
      let cx = W / 2, cy = H / 2, hs = 40;
      if (proj(0, 0, 0, P)) { cx = P.x; cy = P.y; hs = P.s; }
      const dr = Math.max(6, R0 * hs);
      ctx.globalAlpha = 1;

      // sky wash tinted by the sun
      let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.9);
      g.addColorStop(0, rgba(0.6, 0.22 + kick * 0.1));
      g.addColorStop(0.5, rgba(0.3, 0.07));
      g.addColorStop(1, rgba(0.1, 0));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      drawBgStars(S.bg, t, 0.9);

      // layered corona
      const layers = [[1.5, 0.5], [2.4, 0.28], [4, 0.14]];
      for (const [fct, a] of layers) {
        const rad = dr * fct * (1 + A.low * 0.15);
        g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, rgba(0.9, a * (1 + kick * 0.4)));
        g.addColorStop(1, rgba(0.5, 0));
        ctx.fillStyle = g;
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      }

      // god rays: soft wedges that widen as they fade, with a crisp spike on top
      const cr = Math.cos(S.ph * 0.25), sr = Math.sin(S.ph * 0.25);
      for (const d of S.dirs) {
        const v = clamp(bandAt(d.bu), 0, 1.3);
        const dx = d.x * cr + d.z * sr, dz = -d.x * sr + d.z * cr, dy = d.y;
        const len = R0 * 1.2 + 3 + v * 10 * cfg.amp + kick * 2;
        if (!proj(dx * R0 * 0.9, dy * R0 * 0.9, dz * R0 * 0.9, P)) continue;
        const sx = P.x, sy = P.y;
        if (!proj(dx * (R0 + len), dy * (R0 + len), dz * (R0 + len), P)) continue;
        const ex = P.x, ey = P.y, vx = ex - sx, vy = ey - sy;
        const L = Math.hypot(vx, vy);
        if (L < 4 || L > Math.max(W, H) * 1.6) continue;
        const px = -vy / L, py = vx / L;
        const wE = L * 0.05 * (0.5 + v * 1.4) + 1.5;
        const gr = ctx.createLinearGradient(sx, sy, ex, ey);
        gr.addColorStop(0, rgba(0.8, 0.3 * (0.4 + 0.6 * clamp(v, 0, 1))));
        gr.addColorStop(1, rgba(0.35, 0));
        ctx.globalAlpha = 1;
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex + px * wE, ey + py * wE);
        ctx.lineTo(ex - px * wE, ey - py * wE);
        ctx.closePath();
        ctx.fill();
        ln(sx, sy, sx + vx * 0.55, sy + vy * 0.55, col(0.5 + clamp(v, 0, 1) * 0.5), lw * (0.7 + v), 0.25 + 0.5 * clamp(v, 0, 1));
      }

      // streaming particles
      const spd = dt * cfg.speed * (2 + A.motion * 3 + kick * 7);
      const tail = 0.4 + (A.motion + kick * 2) * 0.5;
      for (const p of S.rays) {
        p.r += spd * p.sp;
        if (p.r > R0 + 13) { const q = newRay(false, R0); p.x = q.x; p.y = q.y; p.z = q.z; p.r = q.r; p.sp = q.sp; p.c = q.c; }
        if (!proj(p.x * p.r, p.y * p.r, p.z * p.r, P)) continue;
        const hx = P.x, hy = P.y, hsc = P.s;
        const r2 = Math.max(R0, p.r - tail);
        if (!proj(p.x * r2, p.y * r2, p.z * r2, P)) continue;
        ln(P.x, P.y, hx, hy, col(p.c * 0.7 + 0.2), Math.max(0.6, lw * 0.7 * clamp(hsc / 40, 0.5, 1.6)), clamp(1 - (p.r - R0) / 13, 0, 1) * 0.8);
      }

      // the star itself
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, dr);
      g.addColorStop(0, "rgba(255,250,235,0.95)");
      g.addColorStop(0.55, rgba(0.9, 0.9));
      g.addColorStop(0.9, rgba(0.6, 0.75));
      g.addColorStop(1, rgba(0.4, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(cx - dr, cy - dr, dr * 2, dr * 2);
      // granulation: churning plasma cells on the visible hemisphere
      const gc = Math.cos(S.ph * 0.15), gs = Math.sin(S.ph * 0.15);
      for (const q of S.gran) {
        const x = q.x * gc + q.z * gs, z = -q.x * gs + q.z * gc, y = q.y;
        if ((x * cam.x + y * cam.y + z * cam.z) / camD < -0.05) continue;
        if (!proj(x * R0 * 0.99, y * R0 * 0.99, z * R0 * 0.99, P)) continue;
        const b = 0.5 + 0.5 * Math.sin(t * 2 + q.ph);
        pt(P.x, P.y, clamp(P.s * 0.03 * (0.6 + b), 0.8, 5), col(0.5 + 0.5 * b), 0.25);
      }

      // prominences: arcs of plasma that rise off the limb and fall back
      S.nextFlare -= dt;
      if (kickEdge || S.nextFlare <= 0) {
        S.nextFlare = 1.5 + Math.random() * 2;
        if (S.flares.length < 8) {
          const th = Math.random() * TAU, z = Math.random() * 2 - 1, s = Math.sqrt(1 - z * z);
          const dx = s * Math.cos(th), dy = z, dz = s * Math.sin(th);
          let tx = Math.random() - 0.5, ty = Math.random() - 0.5, tz = Math.random() - 0.5;
          const dp = tx * dx + ty * dy + tz * dz;
          tx -= dp * dx; ty -= dp * dy; tz -= dp * dz;
          const tl = Math.hypot(tx, ty, tz) || 1;
          S.flares.push({ dx, dy, dz, tx: tx / tl, ty: ty / tl, tz: tz / tl, h: 1 + Math.random() * 2.2 + A.low * 2, span: 0.5 + Math.random() * 0.5, prog: 0, dur: 2.2 + Math.random() * 1.5 });
        }
      }
      ctx.lineCap = "round";
      for (let i = S.flares.length - 1; i >= 0; i--) {
        const f = S.flares[i];
        f.prog += dt / f.dur;
        if (f.prog >= 1) { S.flares.splice(i, 1); continue; }
        const env = Math.sin(Math.PI * f.prog);
        for (let pass = 0; pass < 2; pass++) {
          ctx.beginPath();
          let on = false;
          for (let k = 0; k <= 22; k++) {
            const u = k / 22, psi = (u - 0.5) * f.span;
            const rad = R0 + env * f.h * Math.sin(Math.PI * u);
            const c1 = Math.cos(psi), s1 = Math.sin(psi);
            if (!proj((f.dx * c1 + f.tx * s1) * rad, (f.dy * c1 + f.ty * s1) * rad, (f.dz * c1 + f.tz * s1) * rad, P)) { on = false; continue; }
            if (!on) { ctx.moveTo(P.x, P.y); on = true; } else ctx.lineTo(P.x, P.y);
          }
          ctx.globalAlpha = (pass ? 0.6 : 0.5) * env;
          ctx.strokeStyle = pass ? "rgb(255,240,210)" : col(0.8);
          ctx.lineWidth = lw * (pass ? 0.7 : 1.5 + 2 * env);
          ctx.stroke();
        }
      }
      ctx.lineCap = "butt";

      // anamorphic lens streaks
      const sa = 0.18 + kick * 0.35;
      g = ctx.createLinearGradient(cx - W * 0.5, cy, cx + W * 0.5, cy);
      g.addColorStop(0, rgba(0.6, 0));
      g.addColorStop(0.5, rgba(0.95, sa));
      g.addColorStop(1, rgba(0.6, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(cx - W * 0.5, cy - 1.5, W, 3);
      g = ctx.createLinearGradient(cx, cy - H * 0.25, cx, cy + H * 0.25);
      g.addColorStop(0, rgba(0.6, 0));
      g.addColorStop(0.5, rgba(0.95, sa * 0.6));
      g.addColorStop(1, rgba(0.6, 0));
      ctx.fillStyle = g;
      ctx.fillRect(cx - 1, cy - H * 0.25, 2, H * 0.5);
      ctx.globalAlpha = 1;
    }

    // =====================================================================
    // SCENE: Blank slate — minimal 3D spectrum (ring / line / grid)
    // =====================================================================
    // album art as a g x g pixel mosaic (null when the cover isn't loaded or the browser blocks reading it)
    let slateCache = { cover: null, g: 0, data: null };
    function slateArt(g) {
      if (!cover || !cover.complete || !cover.naturalWidth) return null;
      if (slateCache.cover === cover && slateCache.g === g) return slateCache.data;
      let data = null;
      try {
        const c = document.createElement("canvas"); c.width = g; c.height = g;
        const x = c.getContext("2d");
        x.drawImage(cover, 0, 0, g, g);
        data = x.getImageData(0, 0, g, g).data;
      } catch (e) { data = null; }
      slateCache = { cover, g, data };
      return data;
    }
    function sceneSlate(t, dt) {
      setOrbit(0.5, 14);
      const lw = cfg.lineWidth;
      const N = cfg.bands;
      const bars = [];
      let art = null, artG = 0, artSp = 0.6;
      if (cfg.slateShape === "ring") {
        for (let i = 0; i < N; i++) {
          const a = (i / N) * TAU;
          bars.push([Math.cos(a) * 4.5, Math.sin(a) * 4.5, bandAt(Math.abs((i / N) * 2 - 1)), i / N]);
        }
        let first = true;
        ctx.globalAlpha = 0.3;
        ctx.strokeStyle = col(0);
        ctx.lineWidth = lw * 0.6;
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const a = (i / 64) * TAU;
          if (!proj(Math.cos(a) * 4.5, 0, Math.sin(a) * 4.5, P)) continue;
          if (first) { ctx.moveTo(P.x, P.y); first = false; } else ctx.lineTo(P.x, P.y);
        }
        ctx.stroke();
      } else if (cfg.slateShape === "line") {
        for (let i = 0; i < N; i++) bars.push([(i / (N - 1) - 0.5) * 12, 0, bandAt(i / (N - 1)), i / (N - 1)]);
      } else {
        const wantArt = cfg.slateAlbum;
        const g = wantArt ? Math.floor(cfg.density / 3) + 8 : Math.floor(cfg.density / 4) + 4, sp = wantArt ? 9.6 / g : 0.6, c = (g - 1) / 2;
        if (wantArt) { art = slateArt(g); if (art) { artG = g; artSp = sp; } }
        const maxR = Math.hypot(c, c);
        for (let i = 0; i < g; i++) for (let j = 0; j < g; j++) {
          const r = Math.hypot(i - c, j - c) / maxR;
          bars.push([(i - c) * sp, (j - c) * sp, bandAt(r), r, i, j]);
        }
        ctx.globalAlpha = 0.12;
        ctx.strokeStyle = col(0);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i <= g; i++) {
          const o = (i - g / 2) * sp;
          if (proj(o, 0, -g * sp / 2, P)) { const ax = P.x, ay = P.y; if (proj(o, 0, g * sp / 2, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
          if (proj(-g * sp / 2, 0, o, P)) { const ax = P.x, ay = P.y; if (proj(g * sp / 2, 0, o, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
        }
        ctx.stroke();
      }
      bars.sort((a, b) => {
        const da = (a[0] - cam.x) ** 2 + (a[1] - cam.z) ** 2, db = (b[0] - cam.x) ** 2 + (b[1] - cam.z) ** 2;
        return db - da;
      });
      for (const b of bars) {
        let h = 0.12 + b[2] * 4 * cfg.amp;
        if (!proj(b[0], 0, b[1], P)) continue;
        const bx = P.x, by = P.y, bs = P.s;
        let color = col(b[3]), bw = lw * 1.8 * clamp(bs / 40, 0.5, 2);
        if (art) {
          // each cell shows its patch of the album cover; the pillar rises out of it
          const q = ((artG - 1 - b[5]) * artG + b[4]) * 4;
          color = `rgb(${art[q]},${art[q + 1]},${art[q + 2]})`;
          const hs = artSp * 0.49;
          ctx.globalAlpha = 1;
          quad([b[0] - hs, 0, b[1] - hs, b[0] + hs, 0, b[1] - hs, b[0] + hs, 0, b[1] + hs, b[0] - hs, 0, b[1] + hs], color, null, 0);
          bw = Math.max(bw, artSp * bs * 0.5);
          h = 0.05 + b[2] * 1.5 * cfg.amp;   // keep the pillars low so the cover stays readable
        }
        if (!proj(b[0], h, b[1], P)) continue;
        ln(bx, by, P.x, P.y, color, bw, 0.9);
        dot(P.x, P.y, Math.max(1, lw * 0.9 * clamp(bs / 40, 0.6, 2)), color, 1);
      }
    }

    // =====================================================================
    // Shared helpers for the newer scenes
    // =====================================================================
    const shadeRgb = (b, s) => (s <= 1 ? [b[0] * s, b[1] * s, b[2] * s] : mixArr(b, [255, 255, 255], (s - 1) * 1.6));
    // camera-space direction (x right, y up, z forward) -> world direction (inverse of proj's rotation)
    function camDirToWorld(x1, y2, z2, o) {
      const dy = y2 * cPitch + z2 * sPitch;
      const z1 = -y2 * sPitch + z2 * cPitch;
      o[0] = cYaw * x1 + sYaw * z1;
      o[1] = dy;
      o[2] = -sYaw * x1 + cYaw * z1;
      const l = Math.hypot(o[0], o[1], o[2]) || 1;
      o[0] /= l; o[1] /= l; o[2] /= l;
      return o;
    }
    const rnd3 = () => { const z = Math.random() * 2 - 1, a = Math.random() * TAU, s = Math.sqrt(1 - z * z); return [s * Math.cos(a), z, s * Math.sin(a)]; };
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

    function icoMesh(level) {
      const g = (1 + Math.sqrt(5)) / 2;
      const norm = (p) => { const l = Math.hypot(p[0], p[1], p[2]); return [p[0] / l, p[1] / l, p[2] / l]; };
      let v = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(norm);
      let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
      for (let s = 0; s < level; s++) {
        const cache = new Map(), nf = [];
        const mid = (a, b) => {
          const k = a < b ? a * 100000 + b : b * 100000 + a;
          let m = cache.get(k);
          if (m === undefined) {
            v.push(norm([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2]));
            m = v.length - 1; cache.set(k, m);
          }
          return m;
        };
        for (const [a, b, c] of f) {
          const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
          nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
        }
        f = nf;
      }
      for (const tri of f) { // make every face wind outward
        const a = v[tri[0]], b = v[tri[1]], c = v[tri[2]];
        const nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
        const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
        const nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if (nx * a[0] + ny * a[1] + nz * a[2] < 0) { const tmp = tri[1]; tri[1] = tri[2]; tri[2] = tmp; }
      }
      const edge = new Map(), adj = f.map(() => [-1, -1, -1]);
      f.forEach((tri, fi) => {
        for (let k = 0; k < 3; k++) {
          const a = tri[k], b = tri[(k + 1) % 3], key = a < b ? a * 100000 + b : b * 100000 + a;
          const o = edge.get(key);
          if (o === undefined) edge.set(key, [fi, k]);
          else { adj[fi][k] = o[0]; adj[o[0]][o[1]] = fi; }
        }
      });
      return { v, f, adj };
    }


    // City looks. Same geometry; sky, light, palette and effects change.
    //   amb/tint: building shading + colour wash. winBase: window-lit threshold (lower = more lit).
    const CITY_THEMES = {
      day: { sky: null, amb: 1, tint: null, tintK: 0, street: [88, 94, 108], walk: [232, 228, 218], park: [150, 198, 120], base: [244, 240, 232], shadow: 0.22, winBase: 0.62, winTint: [255, 232, 160] },
      dusk: { sky: ["#2b2257", "#ff9c62"], amb: 0.84, tint: [255, 150, 96], tintK: 0.22, street: [68, 64, 82], walk: [196, 168, 160], park: [104, 138, 94], base: [206, 188, 184], shadow: 0.3, winBase: 0.48, winTint: [255, 212, 140], lamps: true, heads: true, stars: 0.25 },
      night: { sky: ["#04061a", "#1a2652"], amb: 0.42, tint: [40, 60, 140], tintK: 0.36, street: [24, 28, 42], walk: [62, 68, 92], park: [30, 58, 52], base: [44, 48, 70], shadow: 0.3, winBase: 0.26, winTint: [255, 226, 150], lamps: true, heads: true, stars: 1 },
      nightclub: { sky: ["#06000d", "#2e0a44"], amb: 0.36, tint: [130, 20, 180], tintK: 0.34, street: [16, 10, 26], walk: [44, 30, 66], park: [22, 28, 52], base: [28, 18, 44], shadow: 0.36, winBase: 0.4, winTint: [255, 90, 220], neon: [[255, 40, 210], [40, 230, 255]], heads: true, search: true, strobe: true, floorPulse: true, stars: 0.4 },
      stormy: { sky: ["#4a575b", "#8b9b95"], amb: 0.7, tint: [120, 140, 135], tintK: 0.28, street: [58, 64, 68], walk: [118, 122, 120], park: [70, 104, 76], base: [150, 154, 152], shadow: 0.12, winBase: 0.5, winTint: [255, 230, 160], heads: true, rain: true, lightning: true, sway: 3 },
      snow: { sky: ["#b9c8dc", "#eef3fa"], amb: 0.94, tint: [210, 228, 255], tintK: 0.2, street: [146, 154, 168], walk: [246, 248, 252], park: [238, 242, 248], base: [236, 240, 246], shadow: 0.16, winBase: 0.58, winTint: [255, 236, 180], snow: true },
    };
    const cityTheme = () => CITY_THEMES[cfg.cityTheme] || CITY_THEMES.day;
    let cityFlash = 0, cityStars = null;

    // =====================================================================
    // SCENE: Miniature city — a tilt-shift toy town on a little diorama base.
    //   Every building's height rides the spectrum (downtown = bass), windows
    //   light up with the highs, the tiny cars cruise along with the tempo.
    // =====================================================================
    function buildCity(G) {
      const sp = 3.0, ph = 1.12, lots = [], cells = [], cars = [];
      const mk = (x, z, hw, hd, hb) => ({ x, z, hw, hd, hb, ci: Math.floor(Math.random() * 6), roof: Math.floor(Math.random() * 3), jit: Math.random(), id: lots.length * 3.7 + 1, h: 1, d2: 0 });
      for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) {
        const cx = (i - (G - 1) / 2) * sp, cz = (j - (G - 1) / 2) * sp;
        const r = Math.random();
        const park = r < 0.14;
        cells.push({ cx, cz, park });
        if (park) {
          const n = 3 + Math.floor(Math.random() * 4);
          for (let k = 0; k < n; k++) lots.push({ tree: true, x: cx + (Math.random() * 2 - 1) * (ph - 0.4), z: cz + (Math.random() * 2 - 1) * (ph - 0.4), s: 0.8 + Math.random() * 0.7, ci: Math.random(), d2: 0 });
        } else if (r < 0.46) {
          lots.push(mk(cx + (Math.random() - 0.5) * 0.16, cz + (Math.random() - 0.5) * 0.16, 0.72 + Math.random() * 0.3, 0.72 + Math.random() * 0.3, 0.7 + Math.random() * 0.9 + (Math.random() < 0.15 ? 0.9 : 0)));
        } else {
          for (const [ox, oz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
            if (Math.random() < 0.15) continue;
            lots.push(mk(cx + ox * 0.56, cz + oz * 0.56, 0.36 + Math.random() * 0.12, 0.36 + Math.random() * 0.12, 0.5 + Math.random() * 0.9));
          }
        }
      }
      const E = (G * sp) / 2;
      for (let k = 0; k < G * 3; k++) cars.push({ ax: k % 2, line: Math.floor(Math.random() * (G + 1)), pos: (Math.random() * 2 - 1) * E, dir: Math.random() < 0.5 ? -1 : 1, v: 1.4 + Math.random() * 1.6, ci: Math.floor(Math.random() * 6), x: 0, z: 0, d2: 0 });
      const lamps = cells.map((c) => ({ lamp: true, x: c.cx + ph + 0.1, z: c.cz + ph + 0.1, d2: 0 }));
      const emit = lots.filter((l) => !l.tree).sort(() => Math.random() - 0.5).slice(0, 5);
      return { sp, ph, E, G, cells, lots, cars, lamps, emit, rain: [], snow: [], ripples: [], sw: 0, lAvg: 0, lCool: 0, bolt: null, items: [], tc: null, mc: null, tiltOff: false };
    }

    const cityCross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    function cityHull(pts) {
      pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const lo = [], up = [];
      for (const p of pts) { while (lo.length >= 2 && cityCross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cityCross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
      up.pop(); lo.pop();
      return lo.concat(up);
    }

    // classic tilt-shift: a blurred copy of the frame, faded in toward the top and bottom edges
    function tiltShift(S, amt) {
      if (amt <= 0.01 || S.tiltOff) return;
      const cw = canvas.width, ch = canvas.height, k = 0.5;
      const tw = Math.max(2, Math.floor(cw * k)), th = Math.max(2, Math.floor(ch * k));
      try {
        if (!S.tc || S.tc.width !== tw || S.tc.height !== th) {
          S.tc = document.createElement("canvas"); S.tc.width = tw; S.tc.height = th;
          S.mc = document.createElement("canvas"); S.mc.width = tw; S.mc.height = th;
        }
        const tctx = S.tc.getContext("2d"), mctx = S.mc.getContext("2d");
        tctx.globalCompositeOperation = "copy";
        tctx.drawImage(canvas, 0, 0, cw, ch, 0, 0, tw, th);
        mctx.save();
        mctx.setTransform(1, 0, 0, 1, 0, 0);
        mctx.globalCompositeOperation = "copy";
        mctx.filter = `blur(${((1.2 + 4.2 * amt) * Math.max(1, cw / 1000)).toFixed(2)}px) saturate(1.15)`;
        mctx.drawImage(S.tc, 0, 0);
        mctx.filter = "none";
        mctx.globalCompositeOperation = "destination-in";
        const c = 0.56, hw = 0.13 * (1.15 - 0.4 * amt), g = mctx.createLinearGradient(0, 0, 0, th);
        const t0 = c - hw, t1 = c + hw;
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(clamp(t0 * 0.55, 0, 1), "rgba(0,0,0,0.65)");
        g.addColorStop(clamp(t0, 0, 1), "rgba(0,0,0,0)");
        g.addColorStop(clamp(t1, 0, 1), "rgba(0,0,0,0)");
        g.addColorStop(clamp(t1 + (1 - t1) * 0.45, 0, 1), "rgba(0,0,0,0.65)");
        g.addColorStop(1, "rgba(0,0,0,1)");
        mctx.fillStyle = g;
        mctx.fillRect(0, 0, tw, th);
        mctx.restore();
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.drawImage(S.mc, 0, 0, tw, th, 0, 0, W, H);
        ctx.restore();
      } catch (e) { S.tiltOff = true; }
    }

    function sceneCity(t, dt) {
      const G = 6 + Math.floor(cfg.density / 14);
      const S = stateFor("city|" + G, () => buildCity(G));
      const { sp, ph, E: E0 } = S;
      const E = E0 + 0.55;
      const kick = A.drive * cfg.beatPulse;
      setOrbit(0.7, G * 5.3 + 10, 0.5);

      const T = cityTheme();
      // storm lightning: kicks (bass onsets) fire a flash + a bolt
      cityFlash = Math.max(0, cityFlash - dt * 3.2);
      if (T.lightning) {
        S.lAvg += (A.low - S.lAvg) * (1 - Math.pow(0.97, dt * 60)); S.lCool -= dt;
        if (playingNow && A.low > S.lAvg * 1.35 + 0.14 && S.lCool <= 0) {
          S.lCool = 0.45; cityFlash = 1;
          const bx = (0.15 + Math.random() * 0.7) * W, pts = [[bx, 0]];
          let y = 0, x = bx; while (y < H * 0.55) { y += H * (0.04 + Math.random() * 0.05); x += (Math.random() - 0.5) * W * 0.07; pts.push([x, y]); }
          S.bolt = pts;
        }
      } else cityFlash = 0;
      const amb = T.amb + cityFlash * 0.5;
      const pal = cfg.colorMode === "palette" ? [hexToRgb(cfg.color1), hexToRgb(cfg.color2), hexToRgb(cfg.color3)] : [LUTN[6], LUTN[32], LUTN[58]];
      const soft = pal.map((c) => mixArr(c, [255, 255, 255], 0.18));
      const tintC = (c) => (T.tint ? mixArr(shadeRgb(c, amb), T.tint, T.tintK) : c);
      const BC = [soft[0], soft[1], soft[2], mixArr(soft[0], soft[1], 0.5), mixArr(soft[1], soft[2], 0.5), [236, 231, 222]].map(tintC);
      const streetC = T.street, walkC = T.walk, parkC = T.park, baseC = T.base;
      const neonAt = (k) => T.neon[((k % T.neon.length) + T.neon.length) % T.neon.length];
      const winC = T.neon ? null : "rgba(" + T.winTint[0] + "," + T.winTint[1] + "," + T.winTint[2] + ",0.95)";
      const LX = 0.49, LY = 0.77, LZ = 0.41;

      ctx.globalAlpha = 1;
      ctx.lineJoin = "round";

      // heights ride the spectrum: downtown (centre) = lows, outskirts = highs
      for (const l of S.lots) {
        if (l.tree) continue;
        const u = clamp((Math.hypot(l.x, l.z) / E0) * 0.95 + (l.jit - 0.5) * 0.14, 0, 1);
        l.h = Math.min(8, (0.45 + l.hb * (0.4 + 2.0 * bandAt(u) * cfg.amp)) * (1 + kick * 0.1));
      }

      const WP = new Array(12);
      const WF = new Float32Array(48), WL = new Float32Array(12);
      const wall = (ax, az, bx, bz, y0, y1, nx, nz, base, floors, id) => {
        const sh = 0.56 + 0.5 * Math.max(0, nx * LX + nz * LZ);
        const fc = rgbStr(shadeRgb(base, sh));
        WP[0] = ax; WP[1] = y0; WP[2] = az; WP[3] = bx; WP[4] = y0; WP[5] = bz;
        WP[6] = bx; WP[7] = y1; WP[8] = bz; WP[9] = ax; WP[10] = y1; WP[11] = az;
        if (!quad(WP, fc, fc, 0.8) || floors <= 0) return;
        const pitch = (y1 - y0) / floors;
        const x0 = ax + (bx - ax) * 0.1, z0 = az + (bz - az) * 0.1, x1 = ax + (bx - ax) * 0.9, z1 = az + (bz - az) * 0.9;
        let sAvg = 0;
        for (let f = 0; f < floors; f++) {
          const y = y0 + (f + 0.5) * pitch;
          if (!proj(x0, y, z0, P)) return;
          const px0 = P.x, py0 = P.y, s0 = P.s;
          if (!proj(x1, y, z1, P)) return;
          WF[f * 4] = px0; WF[f * 4 + 1] = py0; WF[f * 4 + 2] = P.x; WF[f * 4 + 3] = P.y;
          sAvg += (s0 + P.s) / 2;
          const hs = Math.sin(id * 12.9898 + f * 78.233 + ax * 3.1 + az * 1.7) * 43758.5453;
          WL[f] = hs - Math.floor(hs);
        }
        sAvg /= floors;
        if (sAvg < 6) return;
        const nWin = Math.max(2, Math.round(Math.hypot(bx - ax, bz - az) / 0.36));
        const L0 = Math.hypot(WF[2] - WF[0], WF[3] - WF[1]);
        const seg = L0 / (2 * nWin - 1);
        const thr = T.winBase - 0.3 * clamp(A.high * cfg.amp * 1.3, 0, 1) - kick * 0.08;
        ctx.setLineDash([seg, seg]);
        ctx.lineWidth = Math.max(0.8, pitch * 0.42 * sAvg);
        ctx.lineCap = "butt";
        ctx.strokeStyle = rgbStr(shadeRgb(base, sh * 0.76));
        ctx.beginPath();
        for (let f = 0; f < floors; f++) if (WL[f] <= thr) { ctx.moveTo(WF[f * 4], WF[f * 4 + 1]); ctx.lineTo(WF[f * 4 + 2], WF[f * 4 + 3]); }
        ctx.stroke();
        ctx.strokeStyle = winC || rgbStr(neonAt(Math.floor(id)));
        ctx.beginPath();
        for (let f = 0; f < floors; f++) if (WL[f] > thr) { ctx.moveTo(WF[f * 4], WF[f * 4 + 1]); ctx.lineTo(WF[f * 4 + 2], WF[f * 4 + 3]); }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      const top = (x, z, hw, hd, y, base) => {
        WP[0] = x - hw; WP[1] = y; WP[2] = z - hd; WP[3] = x + hw; WP[4] = y; WP[5] = z - hd;
        WP[6] = x + hw; WP[7] = y; WP[8] = z + hd; WP[9] = x - hw; WP[10] = y; WP[11] = z + hd;
        const c = rgbStr(shadeRgb(base, 1.12));
        if (!quad(WP, c, c, 0.8) || !T.strobe) return;
        const hh = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453, hf = hh - Math.floor(hh);
        const al = clamp(0.18 + kick * 0.9 * (0.5 + 0.5 * Math.sin(clock * 5 + hf * 20)) + (A.hit && hf < 0.5 ? 0.4 : 0), 0, 1);
        const nc = rgbStr(neonAt(Math.floor(hf * 7)));
        ctx.strokeStyle = nc; ctx.lineWidth = 1.4 + 2.2 * al; ctx.globalAlpha = al;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) { if (!proj(WP[k * 3], y, WP[k * 3 + 2], P)) return; k ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); }
        ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
      };
      const block = (x, z, hw, hd, y0, y1, base, floors, id) => {
        if (cam.x > x + hw) wall(x + hw, z - hd, x + hw, z + hd, y0, y1, 1, 0, base, floors, id);
        else if (cam.x < x - hw) wall(x - hw, z + hd, x - hw, z - hd, y0, y1, -1, 0, base, floors, id);
        if (cam.z > z + hd) wall(x + hw, z + hd, x - hw, z + hd, y0, y1, 0, 1, base, floors, id + 1);
        else if (cam.z < z - hd) wall(x - hw, z - hd, x + hw, z - hd, y0, y1, 0, -1, base, floors, id + 2);
      };
      const tri = (x0, y0, z0, x1, y1, z1, x2, y2, z2, fc) => {
        if (!proj(x0, y0, z0, P)) return;
        const ax = P.x, ay = P.y;
        if (!proj(x1, y1, z1, P)) return;
        const bx = P.x, by = P.y;
        if (!proj(x2, y2, z2, P)) return;
        ctx.fillStyle = fc; ctx.strokeStyle = fc; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(P.x, P.y); ctx.closePath();
        ctx.fill(); ctx.stroke();
      };
      const pyramid = (x, z, hw, hd, y, rh, base) => {
        const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (const [nx, nz] of sides) {
          const nX = nx * rh, nY = nx ? hw : hd, nZ = nz * rh, nl = Math.hypot(nX, nY, nZ);
          const fx = x + nx * hw * 0.5, fy = y + rh / 3, fz = z + nz * hd * 0.5;
          if (nX * (cam.x - fx) + nY * (cam.y - fy) + nZ * (cam.z - fz) <= 0) continue;
          const sh = 0.6 + 0.55 * Math.max(0, (nX * LX + nY * LY + nZ * LZ) / nl);
          const fc = rgbStr(shadeRgb(base, sh));
          if (nx) tri(x + nx * hw, y, z - hd, x + nx * hw, y, z + hd, x, y + rh, z, fc);
          else tri(x - hw, y, z + nz * hd, x + hw, y, z + nz * hd, x, y + rh, z, fc);
        }
      };

      // ---- diorama base + streets ----
      const slab0 = -1.0;
      if (cam.x > E) wall(E, -E, E, E, slab0, 0, 1, 0, baseC, 0, 0); else if (cam.x < -E) wall(-E, E, -E, -E, slab0, 0, -1, 0, baseC, 0, 0);
      if (cam.z > E) wall(E, E, -E, E, slab0, 0, 0, 1, baseC, 0, 0); else if (cam.z < -E) wall(-E, -E, E, -E, slab0, 0, 0, -1, baseC, 0, 0);
      { const c = rgbStr(streetC); quad([-E, 0, -E, E, 0, -E, E, 0, E, -E, 0, E], c, c, 0.8); }
      for (const c of S.cells) {
        const f = rgbStr(c.park ? parkC : walkC);
        quad([c.cx - ph, 0.03, c.cz - ph, c.cx + ph, 0.03, c.cz - ph, c.cx + ph, 0.03, c.cz + ph, c.cx - ph, 0.03, c.cz + ph], f, f, 0.8);
      }
      ctx.setLineDash([5, 7]);
      ctx.lineWidth = T.floorPulse ? 1.2 + 2.4 * kick : 1;
      ctx.strokeStyle = T.floorPulse ? "rgba(" + neonAt(Math.floor(clock * 0.5)).join(",") + "," + (0.35 + 0.6 * clamp(kick, 0, 1)) + ")" : amb < 0.6 ? "rgba(200,205,230,0.35)" : "rgba(245,242,230,0.55)";
      ctx.beginPath();
      for (let k = 0; k <= G; k++) {
        const o = (k - G / 2) * sp;
        if (proj(o, 0.04, -E0, P)) { const ax = P.x, ay = P.y; if (proj(o, 0.04, E0, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
        if (proj(-E0, 0.04, o, P)) { const ax = P.x, ay = P.y; if (proj(E0, 0.04, o, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (T.floorPulse) {
        if (A.hit && playingNow) S.ripples.push({ r: 0.3 });
        ctx.lineWidth = 2;
        for (let k = S.ripples.length - 1; k >= 0; k--) {
          const rp = S.ripples[k]; rp.r += dt * (5 + A.motion * 3);
          if (rp.r > E0 * 1.5) { S.ripples.splice(k, 1); continue; }
          ctx.strokeStyle = rgbStr(neonAt(k)); ctx.globalAlpha = clamp(1 - rp.r / (E0 * 1.5), 0, 1) * 0.7;
          ctx.beginPath(); let st = false;
          for (let a = 0; a <= 32; a++) { const an = (a / 32) * TAU; if (!proj(Math.cos(an) * rp.r, 0.05, Math.sin(an) * rp.r, P)) continue; st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // ---- soft shadows (one union fill so they never double up) ----
      ctx.beginPath();
      for (const l of S.lots) {
        if (l.tree) continue;
        const sox = -0.34 * l.h, soz = -0.28 * l.h, pts = [];
        let ok = true;
        for (const [cx2, cz2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const px = l.x + cx2 * l.hw, pz = l.z + cz2 * l.hd;
          if (!proj(px, 0.04, pz, P)) { ok = false; break; }
          pts.push([P.x, P.y]);
          if (!proj(px + sox, 0.04, pz + soz, P)) { ok = false; break; }
          pts.push([P.x, P.y]);
        }
        if (!ok) continue;
        const hp = cityHull(pts);
        ctx.moveTo(hp[0][0], hp[0][1]);
        for (let k = 1; k < hp.length; k++) ctx.lineTo(hp[k][0], hp[k][1]);
        ctx.closePath();
      }
      ctx.fillStyle = "rgba(10,12,30," + T.shadow + ")";
      ctx.fill();
      ctx.beginPath();
      for (const l of S.lots) {
        if (!l.tree || !proj(l.x - 0.2, 0.04, l.z - 0.17, P)) continue;
        const r = 0.34 * l.s * P.s;
        ctx.moveTo(P.x + r, P.y); ctx.arc(P.x, P.y, r, 0, TAU);
      }
      ctx.fill();

      // ---- everything standing on the ground, far to near ----
      const items = S.items;
      items.length = 0;
      for (const l of S.lots) { l.d2 = (l.x - cam.x) ** 2 + (l.z - cam.z) ** 2; items.push(l); }
      if (T.lamps) for (const lp of S.lamps) { lp.d2 = (lp.x - cam.x) ** 2 + (lp.z - cam.z) ** 2; items.push(lp); }
      const cstep = dt * cfg.speed * (0.35 + A.motion * 0.9);
      for (const c of S.cars) {
        c.pos += c.dir * c.v * cstep;
        if (c.pos > E0) c.pos -= 2 * E0; else if (c.pos < -E0) c.pos += 2 * E0;
        const lc = (c.line - G / 2) * sp, lane = c.dir * 0.17;
        if (c.ax === 0) { c.x = c.pos; c.z = lc + lane; } else { c.x = lc + lane; c.z = c.pos; }
        c.d2 = (c.x - cam.x) ** 2 + (c.z - cam.z) ** 2;
        items.push(c);
      }
      items.sort((a, b) => b.d2 - a.d2);

      for (const it of items) {
        if (it.tree) {
          if (!proj(it.x, 0.06, it.z, P)) continue;
          const bx = P.x, by = P.y, bs = P.s;
          if (!proj(it.x, 0.62 * it.s, it.z, P)) continue;
          const sway = Math.sin(t * (T.sway ? 4.5 : 1.2) + it.x * 3) * 0.02 * bs * (T.sway || 1);
          ctx.strokeStyle = "rgb(110,80,60)"; ctx.lineWidth = Math.max(1, 0.1 * bs);
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(P.x + sway, P.y); ctx.stroke();
          const r = 0.36 * it.s * P.s * (1 + kick * 0.04), g = tintC(T.snow ? mixArr([200, 214, 226], [244, 248, 252], it.ci) : mixArr([84, 160, 86], [130, 200, 100], it.ci));
          ctx.fillStyle = rgbStr(g); ctx.beginPath(); ctx.arc(P.x + sway, P.y, r, 0, TAU); ctx.fill();
          ctx.fillStyle = rgbStr(shadeRgb(g, 1.18)); ctx.beginPath(); ctx.arc(P.x + sway - r * 0.25, P.y - r * 0.25, r * 0.55, 0, TAU); ctx.fill();
        } else if (it.lamp) {
          if (!proj(it.x, 0.05, it.z, P)) continue;
          const lx = P.x, ly = P.y;
          if (!proj(it.x, 0.78, it.z, P)) continue;
          ctx.strokeStyle = "rgb(30,32,44)"; ctx.lineWidth = Math.max(1, 0.05 * P.s);
          ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(P.x, P.y); ctx.stroke();
          const lc = T.neon ? neonAt(Math.floor(it.x * 3)) : [255, 214, 140], lr = 0.07 * P.s;
          ctx.fillStyle = "rgba(" + lc.join(",") + ",0.16)"; ctx.beginPath(); ctx.arc(P.x, P.y, lr * 5, 0, TAU); ctx.fill();
          ctx.fillStyle = "rgba(" + lc.join(",") + ",0.9)"; ctx.beginPath(); ctx.arc(P.x, P.y, Math.max(1, lr), 0, TAU); ctx.fill();
        } else if (it.ax !== undefined) {
          const dx = it.ax === 0 ? it.dir : 0, dz = it.ax === 0 ? 0 : it.dir;
          if (T.heads) { // headlight beam + tail light
            if (proj(it.x + dx * 0.17, 0.1, it.z + dz * 0.17, P)) {
              const hx = P.x, hy = P.y;
              if (proj(it.x + dx * 0.95, 0.06, it.z + dz * 0.95, P)) {
                ctx.lineCap = "round"; ctx.strokeStyle = T.neon ? "rgba(" + neonAt(it.ci).join(",") + ",0.45)" : "rgba(255,244,200,0.4)";
                ctx.lineWidth = Math.max(2, 0.22 * P.s); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(P.x, P.y); ctx.stroke(); ctx.lineCap = "butt";
              }
            }
          }
          if (!proj(it.x - dx * 0.17, 0.1, it.z - dz * 0.17, P)) continue;
          const ax = P.x, ay = P.y;
          if (!proj(it.x + dx * 0.17, 0.1, it.z + dz * 0.17, P)) continue;
          ctx.lineCap = "round"; ctx.strokeStyle = rgbStr(BC[it.ci]); ctx.lineWidth = Math.max(1.2, 0.19 * P.s);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke();
          ctx.fillStyle = "rgba(255,244,200,0.95)"; ctx.beginPath(); ctx.arc(P.x, P.y, Math.max(0.6, 0.05 * P.s), 0, TAU); ctx.fill();
          if (T.heads && proj(it.x - dx * 0.17, 0.1, it.z - dz * 0.17, P)) { ctx.fillStyle = "rgba(255,50,50,0.95)"; ctx.beginPath(); ctx.arc(P.x, P.y, Math.max(0.6, 0.045 * P.s), 0, TAU); ctx.fill(); }
          ctx.lineCap = "butt";
        } else {
          const base = BC[it.ci], h = it.h;
          const floors = h > 1.35 ? clamp(Math.floor(h / 0.5), 2, 10) : 0;
          if (it.roof === 1 && h < 1.7) {
            const wh = h * 0.78;
            block(it.x, it.z, it.hw, it.hd, 0, wh, base, 0, it.id);
            pyramid(it.x, it.z, it.hw, it.hd, wh, Math.min(it.hw, it.hd) * 0.9, mixArr(base, [150, 76, 60], 0.5));
          } else if (it.roof === 2 && h > 2.4) {
            const h1 = h * 0.7;
            block(it.x, it.z, it.hw, it.hd, 0, h1, base, floors, it.id);
            top(it.x, it.z, it.hw, it.hd, h1, base);
            block(it.x, it.z, it.hw * 0.6, it.hd * 0.6, h1, h, base, clamp(Math.floor((h - h1) / 0.5), 0, 6), it.id + 7);
            top(it.x, it.z, it.hw * 0.6, it.hd * 0.6, h, base);
          } else {
            block(it.x, it.z, it.hw, it.hd, 0, h, base, floors, it.id);
            top(it.x, it.z, it.hw, it.hd, h, base);
          }
        }
      }
      ctx.lineJoin = "round";
      ctx.globalAlpha = 1;
      if (T.search) {
        S.sw += dt * (0.5 + kick * 2.2) + (A.hit ? 0.22 : 0);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        S.emit.forEach((l, k) => {
          const a1 = Math.sin(S.sw * 1.3 + k * 1.9) * 1.0, a2 = Math.cos(S.sw * 0.9 + k * 2.6) * 0.7, L = 16;
          const bx = l.x, by = l.h, bz = l.z;
          const dx = Math.sin(a1) * 0.8, dz = Math.sin(a2) * 0.8, dl = Math.hypot(dx, 1, dz);
          if (!proj(bx, by, bz, P)) return;
          const ax = P.x, ay = P.y;
          if (!proj(bx + (dx / dl) * L, by + (1 / dl) * L, bz + (dz / dl) * L, P)) return;
          const tx = P.x, ty = P.y, nx = -(ty - ay), ny = tx - ax, nl = Math.hypot(nx, ny) || 1, w = Math.max(6, 0.5 * cam.f / Math.max(1, P.z)) * (0.8 + kick * 0.6);
          const g = ctx.createLinearGradient(ax, ay, tx, ty), nc = neonAt(k).join(",");
          g.addColorStop(0, "rgba(" + nc + "," + (0.5 + 0.3 * kick) + ")"); g.addColorStop(1, "rgba(" + nc + ",0)");
          ctx.fillStyle = g; ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.moveTo(ax - (nx / nl) * 2, ay - (ny / nl) * 2); ctx.lineTo(ax + (nx / nl) * 2, ay + (ny / nl) * 2);
          ctx.lineTo(tx + (nx / nl) * w, ty + (ny / nl) * w); ctx.lineTo(tx - (nx / nl) * w, ty - (ny / nl) * w); ctx.closePath(); ctx.fill();
        });
        ctx.restore();
      }
      tiltShift(S, cfg.tilt);
      if (T.rain || T.snow) {
        const n = Math.round((T.rain ? 2.4 : 1.6) * (60 + cfg.density));
        while (S.rain.length < n) S.rain.push({ x: Math.random(), y: Math.random(), v: 0.7 + Math.random() * 0.6, z: Math.random() });
        S.rain.length = n;
        ctx.save();
        if (T.rain) {
          ctx.strokeStyle = "rgba(200,215,230,0.4)"; ctx.lineWidth = Math.max(1, H / 700); ctx.beginPath();
          for (const r of S.rain) {
            r.y += dt * r.v * 1.6; r.x -= dt * r.v * 0.25;
            if (r.y > 1.05) { r.y = -0.05; r.x = Math.random() * 1.2; } if (r.x < -0.05) r.x += 1.1;
            const px = r.x * W, py = r.y * H, l = H * 0.035 * r.v;
            ctx.moveTo(px, py); ctx.lineTo(px - l * 0.16, py - l);
          }
          ctx.stroke();
        } else {
          ctx.fillStyle = "#fff"; ctx.globalAlpha = 0.85;
          for (const r of S.rain) {
            r.y += dt * r.v * 0.12; r.x += Math.sin(t * 0.9 + r.z * 9) * dt * 0.02;
            if (r.y > 1.02) { r.y = -0.02; r.x = Math.random(); }
            const sz = 1 + r.z * 2.4 * (H / 800); ctx.fillRect(r.x * W, r.y * H, sz, sz);
          }
        }
        ctx.restore();
      }
      if (T.lightning && cityFlash > 0.02) {
        ctx.save(); ctx.globalAlpha = Math.min(0.35, cityFlash * 0.3); ctx.fillStyle = "#e8f0ff"; ctx.fillRect(0, 0, W, H);
        if (S.bolt) {
          ctx.globalAlpha = Math.min(1, cityFlash * 1.2); ctx.strokeStyle = "#f4f8ff"; ctx.lineWidth = Math.max(2, H / 300); ctx.lineJoin = "miter";
          ctx.beginPath(); S.bolt.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke();
        }
        ctx.restore();
      }
    }

    // =====================================================================
    // SCENE: BRUTALIST — a dark, foggy complex of concrete monoliths. A stepped
    // ziggurat (bass = its heartbeat) ringed by tall slabs, with a nave of arches
    // running out to one side. Hard shadows, near-black concrete, ONE accent
    // colour that runs through the facades as light strips and cracks on the beat.
    // =====================================================================
    function buildBrutal(dens) {
      const boxes = [];
      const add = (o) => { o.id = boxes.length; o.cur = o.base; o.fl = 0; o.d2 = 0; o.y0 = o.y0 || 0; o.tone = 0.75 + Math.random() * 0.45; o.crk = Array.from({ length: 6 }, (_, k) => [0.15 + Math.random() * 0.7, k / 5]); o.cf = Math.floor(Math.random() * 4); boxes.push(o); return o; };
      // ziggurat (tiers stack on top of each other; heights are live)
      [[9, 2.4], [7.2, 2.1], [5.4, 2.0], [3.8, 1.9], [2.4, 1.7]].forEach((t, k) => add({ kind: "tier", tier: k, x: 0, z: 0, w: t[0], d: t[0], r: k * 0.13, base: t[1], strips: k < 4 ? 2 : 1, band: 0.02 + k * 0.035 }));
      add({ kind: "tier", tier: 5, x: 0, z: 0, w: 0.55, d: 0.55, r: 0.5, base: 7, strips: 1, band: 0.1 });
      // ring of tall monoliths
      const nr = dens > 70 ? 14 : 10;
      for (let k = 0; k < nr; k++) {
        const a = (k / nr) * TAU;
        if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.4) continue; // keep the nave open
        add({ kind: "slab", x: Math.cos(a) * 12.5, z: Math.sin(a) * 12.5, w: 1.6, d: 4.4, r: a, base: 6 + Math.random() * 7, strips: 2, band: 0.1 + (k / nr) * 0.5 });
      }
      // nave: pairs of pillars with lintels, marching out along +x
      for (let j = 0; j < 6; j++) {
        const x = 10 + j * 2.7, band = 0.12 + j * 0.06;
        const pl = add({ kind: "pillar", x, z: -2.5, w: 0.95, d: 0.95, r: 0, base: 5.2, strips: 1, band });
        add({ kind: "pillar", x, z: 2.5, w: 0.95, d: 0.95, r: 0, base: 5.2, strips: 1, band });
        add({ kind: "lintel", x, z: 0, w: 0.95, d: 6.0, r: 0, base: 0.9, strips: 0, band, on: pl });
      }
      // scattered outer slabs
      const no = 8 + Math.floor(dens / 12);
      for (let k = 0; k < no; k++) {
        let a;
        do { a = Math.random() * TAU; } while (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.35);
        const rad = 17 + Math.random() * 9;
        add({ kind: "slab", x: Math.cos(a) * rad, z: Math.sin(a) * rad, w: 0.9 + Math.random() * 1.4, d: 1.6 + Math.random() * 3.6, r: Math.random() * TAU, base: 2 + Math.random() * 4.5, strips: 1, band: 0.5 + Math.random() * 0.5 });
      }
      return { boxes, order: boxes.slice(), hits: 0, ground: null, glow: 0 };
    }

    function sceneBrutal(t, dt) {
      view.yawOff = 0; view.pitchOff = 0; view.zoom = 1;
      return sceneCanyon(t, dt);
    }
    function sceneBrutalComplex(t, dt) {
      const S = stateFor("brutal|" + (cfg.density > 70 ? 1 : 0) + "|" + Math.floor(cfg.density / 12), () => buildBrutal(cfg.density));
      const kick = A.drive * cfg.beatPulse;
      const gain = 0.5 + 0.5 * cfg.wobble;
      setOrbit(0.32, 46, 0.6);

      const acc = cfg.brutalAccent === "acid" ? [182, 255, 0] : cfg.brutalAccent === "palette" ? hexToRgb(cfg.color3) : [255, 42, 26];
      const accS = acc.join(",");
      const bg = hexToRgb(cfg.bgColor), fogC = mixArr(bg, [78, 82, 92], 0.42);
      const conc = hexToRgb(cfg.color2);
      const Lx = 0.84, Lz = 0.54, Ly = 0.62; // hard sun from one side, low and long-shadowed
      const sk = 1 / Ly;

      // ---- sky + haze + ground (cheap gradients; the horizon follows the camera pitch) ----
      const hy = clamp(H / 2 + cam.f * Math.tan(cam.pitch), -H * 0.5, H * 1.6);
      let g = ctx.createLinearGradient(0, 0, 0, Math.max(10, hy));
      g.addColorStop(0, rgbStr(bg)); g.addColorStop(1, rgbStr(fogC));
      ctx.globalAlpha = 1;
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hy) + 1);
      if (hy < H) {
        g = ctx.createLinearGradient(0, hy, 0, H);
        g.addColorStop(0, rgbStr(mixArr(fogC, bg, 0.2))); g.addColorStop(1, rgbStr(mixArr(bg, [0, 0, 0], 0.55)));
        ctx.fillStyle = g; ctx.fillRect(0, Math.max(0, hy), W, H - Math.max(0, hy));
      }
      if (!cfg.textFront) { drawBgText(); drawLyrics((Spicetify.Player.getProgress() || 0) / 1000); }

      // ---- live heights ----
      const bx = S.boxes;
      let yTop = 0;
      for (const b of bx) {
        const act = clamp(bandAt(b.band) * cfg.amp, 0, 1.3);
        const boost = b.kind === "tier" ? 1 + kick * 0.16 : 1 + kick * 0.07;
        const h = b.base * (0.55 + 0.78 * act * gain) * boost;
        b.cur += (h - b.cur) * (1 - Math.exp(-dt * 14));
        b.fl = Math.max(0, b.fl - dt * 2.3);
      }
      for (const b of bx) {
        if (b.kind === "tier") { // stack the tiers
          if (b.tier === 0) yTop = 0;
          b.y0 = yTop; yTop += b.cur;
        } else if (b.kind === "lintel") b.y0 = b.on.cur;
      }
      if (A.hit && playingNow) for (let k = 0; k < 3; k++) bx[Math.floor(Math.random() * bx.length)].fl = 1;
      const sf = (b) => clamp(0.22 + clamp(bandAt(b.band) * cfg.amp, 0, 1.2) * 1.1 + b.fl + kick * 0.2, 0, 1);

      // ---- accent glow pooled under the complex ----
      if (proj(0, 0, 0, P)) {
        const gx = P.x, gy = P.y, gr = 12 * P.s, ky = clamp(Math.sin(Math.max(0.12, -cam.pitch)), 0.15, 1);
        ctx.save(); ctx.translate(gx, gy); ctx.scale(1, ky);
        const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, gr);
        rg.addColorStop(0, "rgba(" + accS + "," + (0.12 + 0.4 * clamp(kick, 0, 1.2)) + ")"); rg.addColorStop(1, "rgba(" + accS + ",0)");
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, gr, 0, TAU); ctx.fill(); ctx.restore();
      }

      // ---- hard shadows (one union fill) ----
      ctx.beginPath();
      const cs = [0, 0, 0, 0, 0, 0, 0, 0];
      for (const b of bx) {
        const hw = b.w / 2, hd = b.d / 2, cr = Math.cos(b.r), sr = Math.sin(b.r), y1 = b.y0 + b.cur, pts = [];
        let ok = true;
        for (let k = 0; k < 4 && ok; k++) {
          const lx = k === 0 || k === 3 ? -hw : hw, lz = k < 2 ? -hd : hd;
          const wx = b.x + lx * cr - lz * sr, wz = b.z + lx * sr + lz * cr;
          if (!proj(wx, 0.02, wz, P)) { ok = false; break; }
          pts.push([P.x, P.y]);
          if (!proj(wx - Lx * y1 * sk, 0.02, wz - Lz * y1 * sk, P)) { ok = false; break; }
          pts.push([P.x, P.y]);
        }
        if (!ok) continue;
        const hp = cityHull(pts);
        ctx.moveTo(hp[0][0], hp[0][1]);
        for (let k = 1; k < hp.length; k++) ctx.lineTo(hp[k][0], hp[k][1]);
        ctx.closePath();
      }
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fill();

      // ---- boxes, far to near ----
      const order = S.order;
      for (const b of order) b.d2 = (b.x - cam.x) ** 2 + (b.z - cam.z) ** 2 - b.y0 * 0.5;
      order.sort((a, b2) => b2.d2 - a.d2);
      const WPb = new Array(12);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      for (const b of order) {
        const hw = b.w / 2, hd = b.d / 2, cr = Math.cos(b.r), sr = Math.sin(b.r), y0 = b.y0, y1 = b.y0 + b.cur;
        const cx = [], cz = [];
        for (let k = 0; k < 4; k++) {
          const lx = k === 0 || k === 3 ? -hw : hw, lz = k < 2 ? -hd : hd;
          cx.push(b.x + lx * cr - lz * sr); cz.push(b.z + lx * sr + lz * cr);
        }
        const dist = Math.sqrt(b.d2 + b.y0 * 0.5), ff = ss(clamp((dist - 16) / 36, 0, 1)) * 0.85;
        const lit = sf(b);
        for (let k = 0; k < 4; k++) {
          const k2 = (k + 1) % 4, ax = cx[k], az = cz[k], bx2 = cx[k2], bz2 = cz[k2];
          const ex = bx2 - ax, ez = bz2 - az, el = Math.hypot(ex, ez) || 1, nx = ez / el, nz = -ex / el;
          const mx = (ax + bx2) / 2, mz = (az + bz2) / 2;
          if (nx * (cam.x - mx) + nz * (cam.z - mz) <= 0) continue;
          const diff = Math.max(0, nx * Lx + nz * Lz);
          const sh = 0.14 + 0.95 * Math.pow(diff, 0.9);
          const fc = rgbStr(mixArr([conc[0] * b.tone * sh, conc[1] * b.tone * sh, conc[2] * b.tone * sh], fogC, ff));
          WPb[0] = ax; WPb[1] = y0; WPb[2] = az; WPb[3] = bx2; WPb[4] = y0; WPb[5] = bz2;
          WPb[6] = bx2; WPb[7] = y1; WPb[8] = bz2; WPb[9] = ax; WPb[10] = y1; WPb[11] = az;
          if (!quad(WPb, fc, fc, 0.8)) continue;
          // light strips (vertical slits) and a crack that fires on the beat
          if (b.strips > 0 && ((b.id + k) & 1) === 0) {
            const al = (0.5 + 0.5 * lit) * (1 - ff * 0.75);
            for (let si = 0; si < b.strips; si++) {
              const u = (si + 1) / (b.strips + 1);
              const sx = lerp(ax, bx2, u), sz = lerp(az, bz2, u);
              if (!proj(sx, y0 + 0.15, sz, P)) continue;
              const px0 = P.x, py0 = P.y, ps = P.s;
              if (!proj(sx, y0 + 0.15 + (b.cur - 0.3) * lit, sz, P)) continue;
              ctx.strokeStyle = "rgba(" + accS + "," + al * 0.22 + ")"; ctx.lineWidth = Math.max(3, 0.34 * ps);
              ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(P.x, P.y); ctx.stroke();
              ctx.strokeStyle = "rgba(" + accS + "," + al + ")"; ctx.lineWidth = Math.max(1.2, 0.09 * ps);
              ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(P.x, P.y); ctx.stroke();
            }
          }
          if (b.fl > 0.05 && k === b.cf) {
            ctx.strokeStyle = "rgba(" + accS + "," + Math.min(1, b.fl * 1.2) + ")"; ctx.lineWidth = Math.max(1.2, 0.07 * 40);
            ctx.beginPath(); let st = false;
            for (const c of b.crk) {
              if (!proj(lerp(ax, bx2, c[0]), y0 + c[1] * b.cur, lerp(az, bz2, c[0]), P)) continue;
              st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true;
            }
            ctx.stroke();
          }
        }
        // top face
        WPb[0] = cx[0]; WPb[1] = y1; WPb[2] = cz[0]; WPb[3] = cx[1]; WPb[4] = y1; WPb[5] = cz[1];
        WPb[6] = cx[2]; WPb[7] = y1; WPb[8] = cz[2]; WPb[9] = cx[3]; WPb[10] = y1; WPb[11] = cz[3];
        const tc = rgbStr(mixArr([conc[0] * b.tone * 0.5, conc[1] * b.tone * 0.5, conc[2] * b.tone * 0.5], fogC, ff));
        if (quad(WPb, tc, tc, 0.8) && (b.kind === "tier" || b.fl > 0.05)) {
          ctx.strokeStyle = "rgba(" + accS + "," + clamp(0.2 + 0.7 * kick + b.fl, 0, 1) * (1 - ff * 0.7) + ")"; ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let k = 0; k < 4; k++) { if (!proj(cx[k], y1, cz[k], P)) break; k ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); }
          ctx.closePath(); ctx.stroke();
        }
      }
      // a last veil of haze along the horizon so the far slabs sink into the fog
      const hz = ctx.createLinearGradient(0, hy - H * 0.14, 0, hy + H * 0.1);
      hz.addColorStop(0, "rgba(" + fogC.map((v) => v | 0).join(",") + ",0)"); hz.addColorStop(0.55, "rgba(" + fogC.map((v) => v | 0).join(",") + ",0.28)"); hz.addColorStop(1, "rgba(" + fogC.map((v) => v | 0).join(",") + ",0)");
      ctx.fillStyle = hz; ctx.fillRect(0, hy - H * 0.14, W, H * 0.24);
      ctx.globalAlpha = 1;
    }

    // =====================================================================
    // SCENE: Marching band — a miniature football field in the same toy style as the
    // city. Little band members in sections (drums = lows, brass = low-mids, winds =
    // highs, colour guard up front) each ride their own slice of the spectrum.
    // Formations (circle / wave / block letter / spiral) morph every other bar using
    // the bar + beat data; drum hits make the front line jump; a drum major leads.
    // =====================================================================
    const BAND_FORMS = ["circle", "wave", "block", "letter", "spiral"];
    const BAND_FW = 14, BAND_FH = 8;
    function bandPoints(name, N, letter) {
      const out = [];
      if (name === "circle") {
        let rem = N, r = 6.6;
        while (rem > 0) {
          const cnt = r < 0.7 ? rem : Math.min(rem, Math.max(1, Math.round(TAU * r / 0.95)));
          for (let k = 0; k < cnt; k++) { const a = (k / cnt) * TAU + r; out.push([Math.cos(a) * r * 1.5, Math.sin(a) * r]); }
          rem -= cnt; r -= 0.95;
        }
      } else if (name === "block" || name === "wave") {
        const cols = Math.ceil(Math.sqrt(N * 2.2)), rows = Math.ceil(N / cols), sx = Math.min(1.5, 19 / cols), sz = 1.15;
        for (let k = 0; k < N; k++) {
          const r = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, N - r * cols);
          out.push([(c - (inRow - 1) / 2) * sx, (r - (rows - 1) / 2) * sz]);
        }
      } else if (name === "spiral") {
        for (let k = 0; k < N; k++) { const u = k / Math.max(1, N - 1), a = u * TAU * 2.3, r = 7 * (1 - u * 0.92); out.push([Math.cos(a) * r * 1.5, Math.sin(a) * r]); }
      } else { // letter
        const c = document.createElement("canvas"); c.width = c.height = 32;
        const g = c.getContext("2d");
        g.fillStyle = "#000"; g.fillRect(0, 0, 32, 32); g.fillStyle = "#fff"; g.font = "900 30px system-ui, Arial, sans-serif";
        g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(letter, 16, 17);
        const d = g.getImageData(0, 0, 32, 32).data, pts = [];
        for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (d[(y * 32 + x) * 4] > 128) pts.push([(x / 31 - 0.5) * 13, (0.5 - y / 31) * 12.5]);
        if (!pts.length) for (let k = 0; k < N; k++) pts.push([(k % 9 - 4) * 1.2, (Math.floor(k / 9) - 3) * 1.2]);
        pts.sort((a, b) => a[1] - b[1] || a[0] - b[0]); // front (low z) first so the colour guard leads
        for (let k = 0; k < N; k++) { const q = pts[Math.min(pts.length - 1, Math.floor((k + 0.5) * pts.length / N))]; out.push([q[0], q[1]]); }
      }
      return out;
    }
    function buildBand(N) {
      const sec = [], nG = Math.max(4, Math.round(N * 0.12)), nD = Math.round(N * 0.18), nB = Math.round(N * 0.38);
      for (let k = 0; k < N; k++) {
        const kind = k < nG ? 3 : k < nG + nB ? 1 : k < N - nD ? 2 : 0; // 0 drums, 1 brass, 2 winds, 3 guard
        const lo = [0.0, 0.18, 0.5, 0.65][kind], hi = [0.2, 0.5, 0.85, 1.0][kind];
        sec.push({ kind, u: lo + (hi - lo) * Math.random(), ph: Math.random() * TAU, x: 0, z: 0, y: 0, d2: 0 });
      }
      return { N, mem: sec, forms: {}, from: "block", to: "block", mt: 9, lastKey: -999, bt: 0, lastBeat: -9, jt: 9, lAvg: 0, lCool: 0, rip: [], major: { d2: 0, major: true }, items: [], tc: null, mc: null, tiltOff: false, letter: "" };
    }
    function sceneBandToy(t, dt) {
      const N = Math.round(24 + cfg.density * 0.9);
      const S = stateFor("band|" + N, () => buildBand(N));
      const kick = A.drive * cfg.beatPulse;
      const FW = BAND_FW, FH = BAND_FH;

      // ----- beat / bar clock + formation changes -----
      if (A.beatIdx !== S.lastBeat) { S.lastBeat = A.beatIdx; S.bt = 0; } else S.bt += dt;
      const bph = clamp(S.bt / Math.max(0.15, A.beatDur), 0, 1);
      const live = cfg.audioSource === "live" && liveOk();
      const bars = analysis && analysis.bars;
      const barIdx = !live && bars && bars.length ? findIndex(bars, (Spicetify.Player.getProgress() || 0) / 1000) : Math.floor(Math.max(0, A.beatIdx) / 4);
      const key = Math.floor(barIdx / 2);
      const title = bgTextString() || (itemTitle(currentItem())) || "B";
      const lm = /[A-Za-z0-9]/.exec(title), letter = (lm ? lm[0] : "B").toUpperCase();
      if (key !== S.lastKey) {
        const first = S.lastKey === -999;
        S.lastKey = key; S.from = first ? "block" : S.to;
        S.to = cfg.bandShape !== "auto" ? cfg.bandShape : BAND_FORMS[((key % BAND_FORMS.length) + BAND_FORMS.length) % BAND_FORMS.length];
        S.mt = first ? 9 : 0; S.letter = letter;
      }
      if (cfg.bandShape !== "auto" && S.to !== cfg.bandShape) { S.from = S.to; S.to = cfg.bandShape; S.mt = 0; }
      S.mt += dt;
      const getForm = (name) => {
        const k = name === "letter" ? "letter" + (S.letter || letter) : name;
        if (!S.forms[k]) S.forms[k] = bandPoints(name, N, S.letter || letter);
        return S.forms[k];
      };
      const fromP = getForm(S.from), toP = getForm(S.to);
      const dur = Math.max(0.5, A.beatDur * 3);

      // drum hits (low onsets) -> the front line jumps
      S.lAvg += (A.low - S.lAvg) * (1 - Math.pow(0.97, dt * 60)); S.lCool -= dt; S.jt += dt;
      if (playingNow && ((A.hit) || (A.low > S.lAvg * 1.35 + 0.14)) && S.lCool <= 0) { S.lCool = 0.3; S.jt = 0; S.rip.push({ r: 0.5 }); }
      const jump = Math.sin(clamp(S.jt / 0.38, 0, 1) * Math.PI) * 0.8 * clamp(0.5 + kick, 0, 1.4);

      // ----- camera -----
      const D = cfg.bandCam === "top" ? 36 : cfg.bandCam === "major" ? 19 : 42;
      if (cfg.bandCam === "major") {
        orbitCam(Math.sin(clock * 0.35) * 0.3 * (cfg.orbit !== 0 ? 1 : 0) + view.yawOff, 0.34 + view.pitchOff, D * (1 - kick * 0.04 * cfg.camShake));
        camPrep(false);
      } else if (cfg.bandCam === "top") {
        orbitCam(clock * cfg.orbit + view.yawOff, 1.38 + view.pitchOff, D * (1 - kick * 0.04 * cfg.camShake)); camPrep(false);
      } else setOrbit(cfg.bandCam === "orbit" ? 0.5 : 0.72, D, cfg.bandCam === "orbit" ? 0 : 0.5);

      const pal = cfg.colorMode === "palette" ? [hexToRgb(cfg.color1), hexToRgb(cfg.color2), hexToRgb(cfg.color3)] : [LUTN[6], LUTN[32], LUTN[58]];
      const secC = [pal[2], pal[0], pal[1], [248, 248, 248]];
      const LX = 0.49, LY = 0.77, LZ = 0.41;
      ctx.globalAlpha = 1; ctx.lineJoin = "round"; ctx.lineCap = "round";

      // ----- diorama base, grass stripes, yard lines -----
      const EX = FW + 5.5, EZ = FH + 5.5, WP = new Array(12);
      const face = (ax, az, bx, bz, y0, y1, base, nx, nz) => {
        const sh = 0.56 + 0.5 * Math.max(0, nx * LX + nz * LZ), fc = rgbStr(shadeRgb(base, sh));
        WP[0] = ax; WP[1] = y0; WP[2] = az; WP[3] = bx; WP[4] = y0; WP[5] = bz; WP[6] = bx; WP[7] = y1; WP[8] = bz; WP[9] = ax; WP[10] = y1; WP[11] = az;
        return quad(WP, fc, fc, 0.8);
      };
      const slab = [232, 228, 218];
      if (cam.x > EX) face(EX, -EZ, EX, EZ, -1, 0, slab, 1, 0); else if (cam.x < -EX) face(-EX, EZ, -EX, -EZ, -1, 0, slab, -1, 0);
      if (cam.z > EZ) face(EX, EZ, -EX, EZ, -1, 0, slab, 0, 1); else if (cam.z < -EZ) face(-EX, -EZ, EX, -EZ, -1, 0, slab, 0, -1);
      { const c = rgbStr([196, 120, 96]); quad([-EX, 0, -EZ, EX, 0, -EZ, EX, 0, EZ, -EX, 0, EZ], c, c, 0.8); } // running-track red
      const hoz = FW + 0.6, hoy = FH + 0.6;
      { const c = rgbStr([96, 170, 98]); quad([-hoz, 0.03, -hoy, hoz, 0.03, -hoy, hoz, 0.03, hoy, -hoz, 0.03, hoy], c, c, 0.8); }
      const ns = 10;
      for (let k = 0; k < ns; k++) {
        const x0 = -FW + (k / ns) * 2 * FW, x1 = -FW + ((k + 1) / ns) * 2 * FW;
        const end = k === 0 || k === ns - 1, c = rgbStr(end ? mixArr(pal[2], [70, 150, 90], 0.45) : k % 2 ? [104, 180, 104] : [90, 166, 96]);
        quad([x0, 0.05, -FH, x1, 0.05, -FH, x1, 0.05, FH, x0, 0.05, FH], c, c, 0.8);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let k = 0; k <= ns; k++) { const x = -FW + (k / ns) * 2 * FW; if (proj(x, 0.06, -FH, P)) { const ax = P.x, ay = P.y; if (proj(x, 0.06, FH, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } } }
      for (const z of [-FH, FH]) if (proj(-FW, 0.06, z, P)) { const ax = P.x, ay = P.y; if (proj(FW, 0.06, z, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
      let st0 = false;
      for (let a = 0; a <= 28; a++) { const an = (a / 28) * TAU; if (!proj(Math.cos(an) * 2.6, 0.06, Math.sin(an) * 2.6, P)) continue; st0 ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st0 = true; }
      ctx.stroke();
      // kick ripples across the grass
      ctx.lineWidth = 2;
      for (let k = S.rip.length - 1; k >= 0; k--) {
        const rp = S.rip[k]; rp.r += dt * 9;
        if (rp.r > 15) { S.rip.splice(k, 1); continue; }
        ctx.strokeStyle = rgbStr(pal[k % 3]); ctx.globalAlpha = (1 - rp.r / 15) * 0.6;
        ctx.beginPath(); let st = false;
        for (let a = 0; a <= 32; a++) { const an = (a / 32) * TAU; if (!proj(Math.cos(an) * rp.r * 1.5, 0.07, Math.sin(an) * rp.r * 0.85, P)) continue; st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // ----- stands (both long sides) + scoreboards (both ends) -----
      const block = (x, z, hw, hd, y0, y1, base) => {
        if (cam.x > x + hw) face(x + hw, z - hd, x + hw, z + hd, y0, y1, base, 1, 0); else if (cam.x < x - hw) face(x - hw, z + hd, x - hw, z - hd, y0, y1, base, -1, 0);
        if (cam.z > z + hd) face(x + hw, z + hd, x - hw, z + hd, y0, y1, base, 0, 1); else if (cam.z < z - hd) face(x - hw, z - hd, x + hw, z - hd, y0, y1, base, 0, -1);
        const c = rgbStr(shadeRgb(base, 1.15));
        quad([x - hw, y1, z - hd, x + hw, y1, z - hd, x + hw, y1, z + hd, x - hw, y1, z + hd], c, c, 0.8);
      };
      const stands = [];
      for (const sgn of [-1, 1]) {
        stands.push({ x: 0, z: sgn * (FH + 2.4), hw: FW + 1.2, hd: 1.0, y1: 1.1, base: [186, 190, 204], d2: 0 }, { x: 0, z: sgn * (FH + 3.6), hw: FW + 1.2, hd: 1.0, y1: 2.0, base: [170, 176, 194], d2: 0 });
      }
      const boardTxt = bgTextString(), showBoard = cfg.bgTextMode !== "off" && boardTxt;
      const boards = [{ sgn: 1 }, { sgn: -1 }];
      const items = S.items; items.length = 0;
      for (const sd of stands) { sd.d2 = (sd.x - cam.x) ** 2 + (sd.z - cam.z) ** 2; sd.kind = "stand"; items.push(sd); }
      for (const b of boards) { b.kind = "board"; b.x = b.sgn * (FW + 2.2); b.z = 0; b.d2 = (b.x - cam.x) ** 2 + (b.z - cam.z) ** 2; items.push(b); }

      // shadows of the band members (one fill)
      const mem = S.mem;
      let anyJump = 0;
      for (let i = 0; i < N; i++) {
        const m = mem[i], e = ss(clamp((S.mt / dur) * 1.4 - (i / N) * 0.4, 0, 1));
        const a = fromP[i] || [0, 0], b = toP[i] || [0, 0];
        let x = lerp(a[0], b[0], e), z = lerp(a[1], b[1], e);
        const wf = (S.from === "wave" ? 1 - e : 0) + (S.to === "wave" ? e : 0);
        z += wf * (1.15 * Math.sin(x * 0.5 + clock * 1.6));
        x += Math.sin(clock * 1.1 + m.ph) * 0.03;
        const act = clamp(bandAt(m.u) * cfg.amp, 0, 1.3);
        m.act = act;
        m.x = x; m.z = z;
        const step = Math.abs(Math.sin(Math.PI * (bph + m.ph * 0.02))) * 0.07 * (0.4 + A.motion * 0.4);
        m.y = step + (m.kind === 0 ? act * 0.1 : act * 0.05) + (m.kind === 3 ? jump : 0);
        m.d2 = (x - cam.x) ** 2 + (z - cam.z) ** 2;
        items.push(m);
      }
      const mj = S.major; mj.x = 0; mj.z = -FH * 0.62; mj.d2 = (mj.x - cam.x) ** 2 + (mj.z - cam.z) ** 2; items.push(mj);
      ctx.beginPath();
      for (const m of mem) { if (!proj(m.x, 0.05, m.z, P)) continue; const r = 0.32 * P.s; ctx.moveTo(P.x + r, P.y); ctx.ellipse(P.x, P.y, r, r * 0.5, 0, 0, TAU); }
      ctx.fillStyle = "rgba(20,40,30,0.28)"; ctx.fill();
      items.sort((a, b) => b.d2 - a.d2);

      const dot2 = (x, y, r, c, a) => { ctx.globalAlpha = a === undefined ? 1 : a; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, Math.max(0.6, r), 0, TAU); ctx.fill(); ctx.globalAlpha = 1; };
      for (const it of items) {
        if (it.kind === "stand") {
          block(it.x, it.z, it.hw, it.hd, 0, it.y1, it.base);
          // crowd: dashed specks along the front face that twinkle with the highs
          const fz = it.z + (it.z > 0 ? -it.hd : it.hd) - 0.0;
          if (proj(it.x - it.hw + 0.4, it.y1 + 0.18, fz, P)) {
            const ax = P.x, ay = P.y, sc2 = P.s;
            if (proj(it.x + it.hw - 0.4, it.y1 + 0.18, fz, P) && sc2 > 6) {
              ctx.setLineDash([Math.max(1.5, 0.22 * sc2), Math.max(2, 0.3 * sc2)]); ctx.lineWidth = Math.max(1.4, 0.32 * sc2); ctx.lineCap = "butt";
              ctx.strokeStyle = rgbStr(pal[(it.z > 0 ? 0 : 1) + (it.y1 > 1.5 ? 1 : 0)]); ctx.globalAlpha = 0.55 + 0.4 * clamp(A.high * cfg.amp, 0, 1);
              ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.lineCap = "round";
            }
          }
        } else if (it.kind === "board") {
          const bxp = it.x, hw = 0.35, hd = 3.4, y0 = 1.5, y1 = 4.3;
          block(bxp, -2.6, 0.18, 0.18, 0, y0, [90, 94, 106]); block(bxp, 2.6, 0.18, 0.18, 0, y0, [90, 94, 106]);
          block(bxp, 0, hw, hd, y0, y1, [34, 36, 46]);
          const inward = -it.sgn, fx = bxp + inward * hw;
          if (inward * (cam.x - fx) > 0 && showBoard) {
            const zl = it.sgn > 0 ? hd : -hd, zr = -zl, lx = fx + inward * 0.01;
            if (proj(lx, y1 - 0.2, zl * 0.94, P)) {
              const tlx = P.x, tly = P.y;
              if (proj(lx, y1 - 0.2, zr * 0.94, P)) {
                const trx = P.x, try2 = P.y;
                if (proj(lx, y0 + 0.2, zl * 0.94, P)) {
                  const blx = P.x, bly = P.y, lw = 400, lh = 150;
                  ctx.save();
                  ctx.transform((trx - tlx) / lw, (try2 - tly) / lw, (blx - tlx) / lh, (bly - tly) / lh, tlx, tly);
                  ctx.textAlign = "center"; ctx.textBaseline = "middle";
                  const str = boardTxt.toUpperCase(), words = str.split(/\s+/);
                  let size = 84, lines = [str];
                  for (let g = 0; g < 14; g++) {
                    ctx.font = `800 ${size}px system-ui, Arial, sans-serif`;
                    lines = []; let cur = "";
                    for (const w of words) { const tt = cur ? cur + " " + w : w; if (ctx.measureText(tt).width <= lw * 0.94 || !cur) cur = tt; else { lines.push(cur); cur = w; } }
                    if (cur) lines.push(cur);
                    if (lines.length * size * 1.05 <= lh * 0.92 && Math.max(...lines.map((l) => ctx.measureText(l).width)) <= lw * 0.96) break;
                    size *= 0.86;
                  }
                  ctx.fillStyle = "rgba(255,190,70," + (0.8 + 0.2 * clamp(kick, 0, 1)) + ")";
                  const lhh = size * 1.05, y0t = lh / 2 - ((lines.length - 1) * lhh) / 2;
                  lines.forEach((l, i) => ctx.fillText(l, lw / 2, y0t + i * lhh));
                  ctx.restore();
                }
              }
            }
          }
        } else if (it.major) {
          const hh = 0.62 * 1.55;
          if (!proj(it.x, 0.05, it.z, P)) continue;
          const bx = P.x, by = P.y, bs = P.s;
          if (!proj(it.x, hh * 0.7, it.z, P)) continue;
          ctx.strokeStyle = rgbStr(shadeRgb(pal[0], 1.0)); ctx.lineWidth = Math.max(2, 0.3 * bs);
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(P.x, P.y); ctx.stroke();
          const tx = P.x, ty = P.y;
          if (proj(it.x, hh * 0.86, it.z, P)) dot2(P.x, P.y, 0.1 * bs, "#f0c8a0");
          if (proj(it.x, hh * 1.18, it.z, P)) { ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(2, 0.2 * bs); ctx.beginPath(); ctx.moveTo(P.x, P.y + 0.2 * bs); ctx.lineTo(P.x, P.y); ctx.stroke(); }
          // baton: swings with the beat, tosses on the bar
          const sw = Math.sin((bph + (A.beatIdx & 3) * 0.25) * TAU * 0.5) * 1.0, bl = 0.9;
          if (proj(it.x + sw * bl * 0.8 + 0.2, hh * 0.72 + 0.35 + Math.abs(sw) * 0.25, it.z, P)) {
            ctx.strokeStyle = "#ffe9a6"; ctx.lineWidth = Math.max(1.4, 0.07 * bs); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(P.x, P.y); ctx.stroke();
            dot2(P.x, P.y, 0.1 * bs * (1 + kick * 0.5), "rgba(255,230,140,1)");
            dot2(P.x, P.y, 0.3 * bs, "rgba(255,230,140,0.25)");
          }
        } else {
          const m = it, c = secC[m.kind], sh = 0.95, Z = 1.7;
          if (!proj(m.x, m.y + 0.05, m.z, P)) continue;
          const bx = P.x, by = P.y, bs = P.s * Z;
          if (bs < 3) continue;
          const body = 0.3 * Z * (1 + m.act * 0.18);
          if (!proj(m.x, m.y + body, m.z, P)) continue;
          ctx.strokeStyle = rgbStr(shadeRgb(c, sh)); ctx.lineWidth = Math.max(1.8, 0.17 * bs);
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(P.x, P.y); ctx.stroke();
          const cx = P.x, cy = P.y;
          if (!proj(m.x, m.y + body + 0.1 * Z, m.z, P)) continue;
          dot2(P.x, P.y, 0.065 * bs, "#f1cfa8");
          if (proj(m.x, m.y + body + 0.2 * Z, m.z, P)) { ctx.strokeStyle = m.kind === 3 ? rgbStr(c) : "#f4f4f4"; ctx.lineWidth = Math.max(1.6, 0.1 * bs); ctx.beginPath(); ctx.moveTo(P.x, P.y + 0.1 * bs); ctx.lineTo(P.x, P.y - 0.05 * bs); ctx.stroke(); }
          if (m.kind === 1) { // brass: gold horn, bell flashes with its band
            if (proj(m.x, m.y + body * 0.8, m.z - 0.22 * Z, P)) { ctx.strokeStyle = "#e8c24a"; ctx.lineWidth = Math.max(1.4, 0.07 * bs); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(P.x, P.y); ctx.stroke(); dot2(P.x, P.y, 0.07 * bs * (1 + m.act * 0.8), "#fff1a0", 0.5 + 0.5 * m.act); }
          } else if (m.kind === 2) { // winds: thin silver diagonal
            if (proj(m.x + 0.18 * Z, m.y + body * 0.7, m.z - 0.12 * Z, P)) { ctx.strokeStyle = "#d8dce4"; ctx.lineWidth = Math.max(1.1, 0.045 * bs); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(P.x, P.y); ctx.stroke(); }
          } else if (m.kind === 0) { // drums: white head that flashes on hits
            if (proj(m.x, m.y + body * 0.55, m.z - 0.16 * Z, P)) dot2(P.x, P.y, 0.12 * bs * (1 + jump * 0.4), "#fafafa");
          } else { // colour guard: flag
            if (proj(m.x + 0.2 * Z, m.y + body + 0.28 * Z + jump * 0.1, m.z, P)) { ctx.strokeStyle = rgbStr(pal[(m.ph | 0) % 3]); ctx.lineWidth = Math.max(1.8, 0.15 * bs); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(P.x, P.y); ctx.stroke(); }
          }
        }
      }
      ctx.globalAlpha = 1; ctx.lineCap = "butt";
      tiltShift(S, cfg.tilt);
    }

    // =====================================================================
    // SCENE: Bubble — a squishy soap bubble. Thin-film colours swirl over a
    // jelly-like shell: beats knock it out of shape (volume-preserving squash &
    // stretch springs + travelling dents) and you can CLICK it to poke it.
    // =====================================================================
    function sceneBubble(t, dt) {
      const level = cfg.density >= 35 ? 4 : 3;
      const S = stateFor("bubble|" + level, () => {
        const m = icoMesh(level), nV = m.v.length, nF = m.f.length;
        return {
          m, ph: 0, pd: 0, gone: 0, grow: 1, fx: [], str: [], ring: null, infl: 0, sp: [{ x: 0, v: 0 }, { x: 0, v: 0 }, { x: 0, v: 0 }], dents: [],
          waves: [0, 1, 2, 3].map(() => { const d = rnd3(), fr = 1.2 + Math.random() * 2; return { k: [d[0] * fr, d[1] * fr, d[2] * fr], p: Math.random() * TAU, s: 0.4 + Math.random() * 0.6 }; }),
          minis: Array.from({ length: 7 }, () => ({ r: 0.16 + Math.random() * 0.34, rad: 1.45 + Math.random() * 1.3, y: (Math.random() - 0.5) * 3.4, sp: (0.07 + Math.random() * 0.12) * (Math.random() < 0.5 ? -1 : 1), ph: Math.random() * TAU, w: 1.5 + Math.random() * 2 })),
          wx: new Float32Array(nV), wy: new Float32Array(nV), wz: new Float32Array(nV),
          sx: new Float32Array(nV), sy: new Float32Array(nV), ok: new Uint8Array(nV),
          nr: new Float32Array(nV * 3), fn: new Float32Array(nF * 3), L: null,
        };
      });
      const { m } = S;
      const kick = A.drive * cfg.beatPulse, wob = cfg.wobble;
      const ddt = Math.min(dt, 0.033);
      const gum = cfg.bubbleStyle === "gum", cyb = Math.sin(t * 0.8) * 0.25;
      // ---- little bubbles (or gum balls) drifting around ----
      const drawMinis = () => {
      for (const mb of S.minis) {
        const a = t * mb.sp + mb.ph;
        if (!proj(Math.cos(a) * mb.rad * 2.2, mb.y + cyb + Math.sin(a * 1.3) * 0.5, Math.sin(a) * mb.rad * 2.2, P)) continue;
        const sq = 1 + Math.sin(t * mb.w + mb.ph) * 0.07 + A.pulse * 0.06;
        const r = mb.r * P.s;
        if (r < 1.5) continue;
        const hu = pingpong(mb.ph + t * 0.08);
        if (gum) { ctx.save(); ctx.translate(P.x, P.y); const gr = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r); gr.addColorStop(0, "rgb(255,255,255)"); gr.addColorStop(0.25, cfg.color2); gr.addColorStop(1, cfg.color1); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, TAU); ctx.fill(); ctx.restore(); continue; }
        ctx.save();
        ctx.translate(P.x, P.y);
        ctx.scale(sq, 1 / sq);
        const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        gr.addColorStop(0, rgba(hu, 0));
        gr.addColorStop(0.72, rgba(hu, 0.05));
        gr.addColorStop(0.93, rgba(clamp(hu + 0.3, 0, 1), 0.55));
        gr.addColorStop(1, rgba(hu, 0));
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.beginPath(); ctx.arc(-r * 0.4, -r * 0.4, Math.max(0.8, r * 0.1), 0, TAU); ctx.fill();
        ctx.restore();
      }
      };
      const popNow = (px, py, Rs) => {
        S.gone = 1.0; S.fx = []; S.str = []; S.ring = { x: px, y: py, r: Rs, r0: Rs, l: 1 };
        const n = gum ? 70 : 110;
        for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (0.4 + Math.random() * 1.1) * Rs * (gum ? 2.6 : 3.2); S.fx.push({ x: px + Math.cos(a) * Rs * 0.9, y: py + Math.sin(a) * Rs * 0.9, vx: Math.cos(a) * v, vy: Math.sin(a) * v - Rs * 0.4, l: 1, r: gum ? 2.5 + Math.random() * 7 : 1 + Math.random() * 2.6, h: Math.random() }); }
        if (gum) for (let i = 0; i < 7; i++) S.str.push({ a: i / 7 * TAU + Math.random() * 0.5, len: Rs * (0.45 + Math.random() * 0.45), w: 2 + Math.random() * 3 });
      };
      const popFX = () => {
        ctx.save(); ctx.globalAlpha = 1;
        const rg = S.ring;
        if (rg && rg.l > 0) {
          rg.l -= dt * 2.4; rg.r = Math.min(rg.r + dt * rg.r * 1.2, rg.r0 * 1.5);
          ctx.strokeStyle = gum ? "rgba(255,255,255," + rg.l * 0.8 + ")" : rgba(0.5, rg.l * 0.8); ctx.lineWidth = 2 + rg.l * 5; ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, TAU); ctx.stroke();
        }
        if (gum) for (const st of S.str) {
          const l = clamp(S.gone * 1.1, 0, 1), L = st.len * (1.15 - l * 0.15), gx = S.ring ? S.ring.x : W / 2, gy = S.ring ? S.ring.y : H / 2;
          ctx.strokeStyle = cfg.color1; ctx.lineCap = "round"; ctx.lineWidth = st.w * l; ctx.beginPath(); ctx.moveTo(gx, gy);
          ctx.quadraticCurveTo(gx + Math.cos(st.a) * L * 0.55, gy + Math.sin(st.a) * L * 0.55 + (1 - l) * L * 0.5, gx + Math.cos(st.a) * L, gy + Math.sin(st.a) * L + (1 - l) * L * 0.9); ctx.stroke();
        }
        for (const f of S.fx) {
          f.vy += (gum ? 520 : 380) * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= 1 - dt * 0.8; f.l -= dt * (gum ? 0.9 : 1.1);
          if (f.l <= 0) continue;
          ctx.fillStyle = gum ? bsA(mix3(hexToRgb(cfg.color1), hexToRgb(cfg.color2), f.h), clamp(f.l * 1.6, 0, 1)) : rgba(f.h, clamp(f.l, 0, 1) * 0.9);
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (gum ? f.l * 0.6 + 0.4 : 1), 0, TAU); ctx.fill();
        }
        ctx.restore();
      };
      if (S.gone > 0) { // popped: shards for a moment, then a new one is blown
        S.gone -= dt; pokes.length = 0; setOrbit(0.14, 13.6); popFX(); drawMinis();
        if (S.gone <= 0) { S.gone = 0; S.grow = 0.0001; }
        return;
      }
      if (S.grow < 1) S.grow = Math.min(1, S.grow + dt / 1.1);
      const gx1 = S.grow - 1, gs = S.grow >= 1 ? 1 : Math.max(0.001, 1 + 2.70158 * gx1 * gx1 * gx1 + 1.70158 * gx1 * gx1);
      S.infl += (clamp(A.low * cfg.amp, 0, 1.2) * 0.8 + A.drive * 0.4 + 0.15 * Math.sin(t * 0.5) - S.infl) * (1 - Math.exp(-ddt * 4));
      S.ph += dt * (0.3 + A.motion * 0.7) * cfg.speed;
      const R0 = 3.4 * (1 + A.low * 0.04 * cfg.amp) * (gum ? 1 + 0.3 * S.infl : 1) * gs;

      setOrbit(0.14, 13.6);

      // ---- jelly physics ----
      const jolt = (n, amt) => { for (let i = 0; i < 3; i++) S.sp[i].v += amt * (n[i] * n[i] - 0.3333) * 3; };
      const addDent = (n, vel) => { if (S.dents.length > 9) S.dents.shift(); S.dents.push({ n, a: 0, v: vel }); };
      const rise = A.drive - S.pd; S.pd = A.drive;
      if (rise > 0.03) {
        const k = clamp(rise * 14, 0, 5) * cfg.beatPulse * (0.4 + 0.6 * wob);
        jolt(rnd3(), k * (Math.random() < 0.5 ? 1 : -1) * (gum ? 1.6 : 1));
        addDent(rnd3(), clamp(rise * 18, 0, 5) * 0.5 * cfg.beatPulse);
      }
      if (proj(0, cyb, 0, P)) {
        const csx = P.x, csy = P.y, Rs = R0 * P.s;
        while (pokes.length) {
          const pk = pokes.shift();
          const dx = (pk.x - csx) / Rs, dy = -(pk.y - csy) / Rs, rr = dx * dx + dy * dy;
          if (rr < 1.15) {
            const k = Math.max(1, Math.sqrt(rr)), dz = Math.sqrt(Math.max(0, 1 - rr / (k * k)));
            const nw = camDirToWorld(dx / k, dy / k, -dz, [0, 0, 0]);
            if (S.grow >= 0.9) { popNow(csx, csy, Rs); pokes.length = 0; return; }
          } else jolt(rnd3(), 1.3);
        }
      }
      for (const s of S.sp) { s.v += (-120 * s.x - 3.2 * s.v) * ddt; s.x = clamp(s.x + s.v * ddt, -0.6, 0.6); }
      for (let i = S.dents.length - 1; i >= 0; i--) {
        const d = S.dents[i];
        d.v += (-150 * d.a - 4.5 * d.v) * ddt; d.a += d.v * ddt;
        if (Math.abs(d.a) < 0.002 && Math.abs(d.v) < 0.03) S.dents.splice(i, 1);
      }
      const s0 = 1 + S.sp[0].x, s1 = 1 + S.sp[1].x, s2 = 1 + S.sp[2].x, vol = Math.cbrt(s0 * s1 * s2);
      const q0 = s0 / vol, q1 = s1 / vol, q2 = s2 / vol;
      const rippleAmp = 0.028 * wob * (0.5 + A.mid * cfg.amp * 1.4 + A.high * 0.5) * (gum ? 0.35 : 1);
      const vert = (d, o) => {
        let n = 0;
        for (const w of S.waves) n += Math.sin(d[0] * w.k[0] + d[1] * w.k[1] + d[2] * w.k[2] + w.p + S.ph * w.s);
        let disp = rippleAmp * n;
        for (const dn of S.dents) disp -= dn.a * Math.exp((d[0] * dn.n[0] + d[1] * dn.n[1] + d[2] * dn.n[2] - 1) * 4.5);
        const r = R0 * Math.max(0.25, 1 + disp);
        o[0] = d[0] * r * q0; o[1] = d[1] * r * q1 + cyb; o[2] = d[2] * r * q2;
      };

      const tmp = [0, 0, 0];
      let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      for (let i = 0; i < m.v.length; i++) {
        vert(m.v[i], tmp);
        S.wx[i] = tmp[0]; S.wy[i] = tmp[1]; S.wz[i] = tmp[2];
        if (proj(tmp[0], tmp[1], tmp[2], P)) {
          S.sx[i] = P.x; S.sy[i] = P.y; S.ok[i] = 1;
          if (P.x < bx0) bx0 = P.x; if (P.x > bx1) bx1 = P.x; if (P.y < by0) by0 = P.y; if (P.y > by1) by1 = P.y;
        } else S.ok[i] = 0;
      }
      if (bx1 < bx0) return;

      // ---- smooth vertex normals ----
      const nr = S.nr, fn = S.fn;
      nr.fill(0);
      for (let fi = 0; fi < m.f.length; fi++) {
        const [a, b, c] = m.f[fi];
        const ux = S.wx[b] - S.wx[a], uy = S.wy[b] - S.wy[a], uz = S.wz[b] - S.wz[a];
        const vx = S.wx[c] - S.wx[a], vy = S.wy[c] - S.wy[a], vz = S.wz[c] - S.wz[a];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nl = Math.hypot(nx, ny, nz) || 1;
        fn[fi * 3] = nx / nl; fn[fi * 3 + 1] = ny / nl; fn[fi * 3 + 2] = nz / nl;
        for (const v of m.f[fi]) { nr[v * 3] += nx; nr[v * 3 + 1] += ny; nr[v * 3 + 2] += nz; }
      }

      // ---- two opaque layers (back / front shell) so triangle seams never show; added to the scene later ----
      const cw = canvas.width, ch = canvas.height;
      if (!S.L || S.L.w !== cw || S.L.h !== ch) {
        const mkc = () => { const c = document.createElement("canvas"); c.width = cw; c.height = ch; return c; };
        const a = mkc(), b = mkc();
        S.L = { w: cw, h: ch, a, b, ca: a.getContext("2d"), cb: b.getContext("2d") };
      }
      const bc = S.L.ca, fc = S.L.cb;
      for (const g of [bc, fc]) {
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch);
        g.setTransform(scale, 0, 0, scale, 0, 0); g.lineJoin = "round"; g.lineWidth = 0.9;
      }
      const lvl = 0.85 + A.level * 0.5, GL = [-0.45, 0.65, -0.62], gc1 = hexToRgb(cfg.color1), gc2 = hexToRgb(cfg.color2);
      for (let fi = 0; fi < m.f.length; fi++) {
        const [a, b, c] = m.f[fi];
        if (!S.ok[a] || !S.ok[b] || !S.ok[c]) continue;
        const mx = (S.wx[a] + S.wx[b] + S.wx[c]) / 3, my = (S.wy[a] + S.wy[b] + S.wy[c]) / 3, mz = (S.wz[a] + S.wz[b] + S.wz[c]) / 3;
        let vx = cam.x - mx, vy = cam.y - my, vz = cam.z - mz;
        const vl = Math.hypot(vx, vy, vz) || 1; vx /= vl; vy /= vl; vz /= vl;
        const isFront = fn[fi * 3] * vx + fn[fi * 3 + 1] * vy + fn[fi * 3 + 2] * vz > 0;
        if (gum && !isFront) continue;
        let nx = nr[a * 3] + nr[b * 3] + nr[c * 3], ny = nr[a * 3 + 1] + nr[b * 3 + 1] + nr[c * 3 + 1], nz = nr[a * 3 + 2] + nr[b * 3 + 2] + nr[c * 3 + 2];
        const nl = Math.hypot(nx, ny, nz) || 1;
        const cd = Math.abs((nx * vx + ny * vy + nz * vz) / nl);
        // film thickness: swirling bands, thicker toward the bottom (gravity drain)
        const ul = Math.hypot(mx, my - cyb, mz) || 1, ux = mx / ul, uy = (my - cyb) / ul, uz = mz / ul;
        let css0 = null;
        if (gum) {
          const lam = clamp((nx * GL[0] + ny * GL[1] + nz * GL[2]) / nl, 0, 1), hv = [GL[0] + vx, GL[1] + vy, GL[2] + vz], hl2 = Math.hypot(hv[0], hv[1], hv[2]) || 1;
          const sp = 0.8 * Math.pow(clamp((nx * hv[0] + ny * hv[1] + nz * hv[2]) / (nl * hl2), 0, 1), 140), rim = Math.pow(1 - cd, 2.4);
          const tex = 1 + 0.05 * Math.sin(ux * 18 + uy * 11 + S.ph) * Math.sin(uz * 15 - uy * 9);
          const sh = mix3(mix3(gc1, [0, 0, 0], 0.4), mix3(gc1, gc2, 0.55), Math.pow(lam, 1.1));
          css0 = bsRgb([clamp(sh[0] * tex + rim * 30 + sp * 255, 0, 255), clamp(sh[1] * tex + rim * 20 + sp * 255, 0, 255), clamp(sh[2] * tex + rim * 30 + sp * 255, 0, 255)]);
        }
        const th = 0.5 + 0.22 * Math.sin(ux * 2.3 + uy * 1.7 + t * 0.4) + 0.16 * Math.sin(uz * 3.1 - uy * 2.2 - t * 0.55) - 0.3 * uy + A.mid * 0.2;
        const phi = th * (1.1 + 2.4 * (1 - cd)) + (isFront ? 0 : 0.3);
        const rgb = LUTN[ci(pingpong(phi * 0.9))];
        const al = clamp((0.05 + 0.95 * Math.pow(1 - cd, 2.5)) * (isFront ? 1 : 0.55) * lvl, 0, 1);
        const css = css0 || `rgb(${(rgb[0] * al) | 0},${(rgb[1] * al) | 0},${(rgb[2] * al) | 0})`;
        const g = isFront ? fc : bc;
        g.fillStyle = css; g.strokeStyle = css;
        g.beginPath();
        g.moveTo(S.sx[a], S.sy[a]); g.lineTo(S.sx[b], S.sy[b]); g.lineTo(S.sx[c], S.sy[c]);
        g.closePath(); g.fill(); g.stroke();
      }

      // halo behind the shell
      if (!gum && proj(0, cyb, 0, P)) {
        const rad = R0 * P.s * 1.6;
        const hg = ctx.createRadialGradient(P.x, P.y, rad * 0.45, P.x, P.y, rad);
        hg.addColorStop(0, rgba(0.5, 0.07 + A.level * 0.05));
        hg.addColorStop(1, rgba(0.5, 0));
        ctx.globalAlpha = 1;
        ctx.fillStyle = hg;
        ctx.fillRect(P.x - rad, P.y - rad, rad * 2, rad * 2);
      }

      const pad = 6;
      const x0 = Math.max(0, Math.floor(bx0 - pad)), y0 = Math.max(0, Math.floor(by0 - pad));
      const x1 = Math.min(W, Math.ceil(bx1 + pad)), y1 = Math.min(H, Math.ceil(by1 + pad));
      if (x1 > x0 && y1 > y0) {
        ctx.save();
        ctx.globalAlpha = 1;
        if (cfg.gfx === "smooth") ctx.filter = "blur(0.7px)";
        ctx.drawImage(S.L.a, x0 * scale, y0 * scale, (x1 - x0) * scale, (y1 - y0) * scale, x0, y0, x1 - x0, y1 - y0);
        ctx.drawImage(S.L.b, x0 * scale, y0 * scale, (x1 - x0) * scale, (y1 - y0) * scale, x0, y0, x1 - x0, y1 - y0);
        ctx.restore();
      }

      // ---- window reflections: soft elongated glints where the surface mirrors the lights ----
      const cs = proj(0, cyb, 0, P) ? { x: P.x, y: P.y } : { x: W / 2, y: H / 2 };
      const glint = (lx, ly, lz, size, a) => {
        const l = Math.hypot(lx, ly, lz), Lc = [lx / l, ly / l, lz / l];
        const hx = Lc[0], hy = Lc[1], hz = Lc[2] - 1, hl = Math.hypot(hx, hy, hz) || 1;  // half vector with the view (0,0,-1)
        const hw = camDirToWorld(hx / hl, hy / hl, hz / hl, [0, 0, 0]);
        vert(hw, tmp);
        if (!proj(tmp[0], tmp[1], tmp[2], P)) return;
        const px = P.x, py = P.y, sz = R0 * P.s * size;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.atan2(py - cs.y, px - cs.x) + Math.PI / 2);
        ctx.scale(1, 0.4);
        const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, sz);
        gr.addColorStop(0, `rgba(255,255,255,${a})`);
        gr.addColorStop(0.45, `rgba(255,255,255,${a * 0.3})`);
        gr.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(0, 0, sz, 0, TAU); ctx.fill();
        ctx.restore();
      };
      glint(-0.5, 0.62, -0.6, 0.34, 0.8);
      glint(0.55, -0.4, -0.62, 0.2, 0.4);

      drawMinis();
      ctx.globalAlpha = 1;
    }

    // =====================================================================
    // SCENE: Liquid metal — a chrome-black drop. The FERROFLUID slider grows a
    // hex lattice of spikes out of it (0 = smooth mercury, up = magnetised);
    // each spike rides its own slice of the spectrum.
    // =====================================================================
    function buildLiquid(level, NS) {
      const m = icoMesh(level), nV = m.v.length, nF = m.f.length;
      const sp = [];
      for (let i = 0; i < NS; i++) {
        const z = 1 - ((i + 0.5) / NS) * 2, r = Math.sqrt(1 - z * z), a = i * 2.399963229728653;
        sp.push({ d: [r * Math.cos(a), z, r * Math.sin(a)], b: (i * 0.618034) % 1, j: 0.75 + Math.random() * 0.5, ph: Math.random() * TAU });
      }
      for (const s of sp) {   // snap the closest vertex onto each spike axis => sharp tips
        let bi = 0, bd = -2;
        for (let i = 0; i < nV; i++) { const dd = dot3(m.v[i], s.d); if (dd > bd) { bd = dd; bi = i; } }
        m.v[bi] = s.d.slice();
      }
      const th0 = Math.sqrt((4 * Math.PI) / NS) * 0.66;
      const vs = new Int16Array(nV), vu = new Float32Array(nV);
      for (let i = 0; i < nV; i++) {
        let bi = 0, bd = -2;
        for (let s = 0; s < NS; s++) { const dd = dot3(m.v[i], sp[s].d); if (dd > bd) { bd = dd; bi = s; } }
        vs[i] = bi;
        vu[i] = Math.max(0, 1 - Math.acos(clamp(bd, -1, 1)) / th0);
      }
      const waves = [0, 1, 2].map((i) => { const d = rnd3(), fr = 1.1 + Math.random() * 1.6; return { k: [d[0] * fr, d[1] * fr, d[2] * fr], p: Math.random() * TAU, s: (i % 2 ? -1 : 1) * (0.5 + Math.random() * 0.6) }; });
      const lumps = Array.from({ length: 5 }, () => ({ c: rnd3(), w: (Math.random() < 0.35 ? -1 : 1) * (0.12 + Math.random() * 0.2), k: 2 + Math.random() * 3.5, b: Math.random() }));
      return {
        m, sp, vs, vu, waves, lumps, ph: 0, sl: new Float32Array(NS), L: null,
        nr: new Float32Array(nV * 3), fn: new Float32Array(nF * 3),
        wx: new Float32Array(nV), wy: new Float32Array(nV), wz: new Float32Array(nV),
        sx: new Float32Array(nV), sy: new Float32Array(nV), sz: new Float32Array(nV), ok: new Uint8Array(nV),
        depth: new Float32Array(nF), vis: [],
      };
    }
    function sceneLiquid(t, dt) {
      const level = cfg.density >= 40 ? 4 : 3;
      const NS = Math.round(40 + cfg.density * 0.9);
      const S = stateFor("liquid|" + level + "|" + NS, () => buildLiquid(level, NS));
      const { m, sp, nr, fn } = S;
      const kick = A.drive * cfg.beatPulse, wob = cfg.wobble, fe = cfg.ferro, fl = Math.min(1, fe);
      const rf = cfg.reflect, rfc = Math.min(1, rf);
      S.ph += dt * (0.3 + A.motion * 0.8) * cfg.speed;
      const R0 = 3.1 * (1 + kick * 0.07 + A.low * 0.05 * cfg.amp);
      const ang = clock * 0.12, ca = Math.cos(ang), sa = Math.sin(ang);
      setOrbit(0.28, 19, 0.4);

      for (let s = 0; s < NS; s++) {
        const act = clamp(bandAt(sp[s].b) * cfg.amp, 0, 1.3);
        S.sl[s] = Math.min(1.1, fe * sp[s].j * (0.15 + 0.8 * act) * (1 + kick * 0.22) * (0.92 + 0.08 * Math.sin(t * 2.2 + sp[s].ph)));
      }
      const rip = (0.05 + 0.09 * A.mid * cfg.amp) * wob * (1.15 - 0.7 * fl), lump = 1 - 0.6 * fl;
      const pk = ss(clamp(fl * 1.15, 0, 1)); // 0 = soft domes, 1 = sharp cones
      for (let i = 0; i < m.v.length; i++) {
        const d = m.v[i];
        let n = 0;
        for (const w of S.waves) n += Math.sin(d[0] * w.k[0] + d[1] * w.k[1] + d[2] * w.k[2] + w.p + S.ph * w.s);
        let disp = (rip * n) / 3;
        for (const l of S.lumps) disp += (l.w * wob + 0.3 * bandAt(l.b) * cfg.amp) * lump * Math.exp((dot3(d, l.c) - 1) * l.k);
        const u = S.vu[i], dome = 1 - (1 - u) * (1 - u), cone = Math.pow(u, 1.35);
        disp += (dome + (cone - dome) * pk) * S.sl[S.vs[i]];
        const r = R0 * clamp(1 + disp, 0.4, 2.8);
        const x = d[0] * r, y = d[1] * r * 0.84, z = d[2] * r;
        S.wx[i] = x * ca + z * sa; S.wy[i] = y; S.wz[i] = -x * sa + z * ca;
        if (proj(S.wx[i], S.wy[i], S.wz[i], P)) { S.sx[i] = P.x; S.sy[i] = P.y; S.sz[i] = P.z; S.ok[i] = 1; } else S.ok[i] = 0;
      }

      const pal = cfg.colorMode === "palette" ? [hexToRgb(cfg.color1), hexToRgb(cfg.color2), hexToRgb(cfg.color3)] : [LUTN[0], LUTN[40], LUTN[63]];
      const c1 = pal[0], c2 = pal[1], c3 = pal[2];

      // coloured glow behind the drop
      if (proj(0, 0, 0, P)) {
        const rad = R0 * P.s * 2.7;
        const gg = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, rad);
        gg.addColorStop(0, `rgba(${c3[0] | 0},${c3[1] | 0},${c3[2] | 0},${0.2 + A.level * 0.1})`);
        gg.addColorStop(1, `rgba(${c3[0] | 0},${c3[1] | 0},${c3[2] | 0},0)`);
        ctx.globalAlpha = 1;
        ctx.fillStyle = gg;
        ctx.fillRect(P.x - rad, P.y - rad, rad * 2, rad * 2);
      }

      nr.fill(0);
      for (let fi = 0; fi < m.f.length; fi++) {
        const [a, b, c] = m.f[fi];
        const ux = S.wx[b] - S.wx[a], uy = S.wy[b] - S.wy[a], uz = S.wz[b] - S.wz[a];
        const vx = S.wx[c] - S.wx[a], vy = S.wy[c] - S.wy[a], vz = S.wz[c] - S.wz[a];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const nl = Math.hypot(nx, ny, nz) || 1;
        fn[fi * 3] = nx / nl; fn[fi * 3 + 1] = ny / nl; fn[fi * 3 + 2] = nz / nl;
        for (const v of m.f[fi]) { nr[v * 3] += nx; nr[v * 3 + 1] += ny; nr[v * 3 + 2] += nz; }
      }

      // studio lights fixed to the camera, so the drop turns under them
      const K = camDirToWorld(-0.55, 0.7, -0.55, [0, 0, 0]), F = camDirToWorld(0.8, 0.2, -0.55, [0, 0, 0]);
      const R = camDirToWorld(0.2, -0.7, 0.7, [0, 0, 0]), Gd = camDirToWorld(-0.85, -0.25, -0.45, [0, 0, 0]);

      const vis = S.vis; vis.length = 0;
      let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      for (let i = 0; i < m.v.length; i++) {
        if (!S.ok[i]) continue;
        if (S.sx[i] < bx0) bx0 = S.sx[i]; if (S.sx[i] > bx1) bx1 = S.sx[i];
        if (S.sy[i] < by0) by0 = S.sy[i]; if (S.sy[i] > by1) by1 = S.sy[i];
      }
      if (bx1 < bx0) return;
      const cw = canvas.width, ch = canvas.height;
      if (!S.L || S.L.w !== cw || S.L.h !== ch) {
        const lc = document.createElement("canvas"); lc.width = cw; lc.height = ch;
        S.L = { w: cw, h: ch, c: lc, g: lc.getContext("2d") };
      }
      const lg = S.L.g;
      lg.setTransform(1, 0, 0, 1, 0, 0); lg.clearRect(0, 0, cw, ch);
      lg.setTransform(scale, 0, 0, scale, 0, 0); lg.lineJoin = "round"; lg.lineWidth = 0.9;
      for (let fi = 0; fi < m.f.length; fi++) {
        const [a, b, c] = m.f[fi];
        if (!S.ok[a] || !S.ok[b] || !S.ok[c]) continue;
        const mx = (S.wx[a] + S.wx[b] + S.wx[c]) / 3, my = (S.wy[a] + S.wy[b] + S.wy[c]) / 3, mz = (S.wz[a] + S.wz[b] + S.wz[c]) / 3;
        if (fn[fi * 3] * (cam.x - mx) + fn[fi * 3 + 1] * (cam.y - my) + fn[fi * 3 + 2] * (cam.z - mz) <= 0) continue;
        S.depth[fi] = (S.sz[a] + S.sz[b] + S.sz[c]) / 3;
        vis.push(fi);
      }
      vis.sort((p, q) => S.depth[q] - S.depth[p]);

      for (const fi of vis) {
        const [a, b, c] = m.f[fi];
        const mx = (S.wx[a] + S.wx[b] + S.wx[c]) / 3, my = (S.wy[a] + S.wy[b] + S.wy[c]) / 3, mz = (S.wz[a] + S.wz[b] + S.wz[c]) / 3;
        let vx = cam.x - mx, vy = cam.y - my, vz = cam.z - mz;
        const vl = Math.hypot(vx, vy, vz) || 1; vx /= vl; vy /= vl; vz /= vl;
        let nx = nr[a * 3] + nr[b * 3] + nr[c * 3], ny = nr[a * 3 + 1] + nr[b * 3 + 1] + nr[c * 3 + 1], nz = nr[a * 3 + 2] + nr[b * 3 + 2] + nr[c * 3 + 2];
        const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        let ndv = nx * vx + ny * vy + nz * vz;
        if (ndv < 0) { nx = -nx; ny = -ny; nz = -nz; ndv = -ndv; }
        // mirror the camera ray off the surface, then look up a tiny studio environment
        const rx = 2 * ndv * nx - vx, ry = 2 * ndv * ny - vy, rz = 2 * ndv * nz - vz;
        const dk = Math.max(0, rx * K[0] + ry * K[1] + rz * K[2]);
        const df = Math.max(0, rx * F[0] + ry * F[1] + rz * F[2]);
        const dr = Math.max(0, rx * R[0] + ry * R[1] + rz * R[2]);
        const dg = Math.max(0, rx * Gd[0] + ry * Gd[1] + rz * Gd[2]);
        const up = ry * 0.5 + 0.5;
        let cr = c1[0] * (0.5 + 1.4 * up), cg = c1[1] * (0.5 + 1.4 * up), cb = c1[2] * (0.5 + 1.4 * up);
        // reflectivity: low = soft matte-ish sheen, high = hard mirror chrome
        const w1 = (Math.pow(dk, 4 + 12 * rfc) * 0.85 + Math.pow(dk, 14 + 76 * rfc) * 1.4 + Math.pow(df, 10 + 26 * rfc) * 0.6) * rf;
        const dif = (0.12 + 0.5 * Math.max(0, nx * K[0] + ny * K[1] + nz * K[2])) * (1 - rfc) * 0.55;
        cr += c2[0] * (w1 + dif); cg += c2[1] * (w1 + dif); cb += c2[2] * (w1 + dif);
        const a1 = (Math.pow(dr, 5) * 0.8 + Math.pow(1 - ndv, 3) * 0.5) * (0.35 + 0.65 * rf);
        cr += c3[0] * a1; cg += c3[1] * a1; cb += c3[2] * a1;
        const w2 = Math.pow(dg, 8 + 16 * rfc) * 0.45 * rf;
        cr += 255 * w2; cg += 200 * w2; cb += 130 * w2;
        const css = `rgb(${clamp(cr, 0, 255) | 0},${clamp(cg, 0, 255) | 0},${clamp(cb, 0, 255) | 0})`;
        lg.fillStyle = css; lg.strokeStyle = css;
        lg.beginPath();
        lg.moveTo(S.sx[a], S.sy[a]); lg.lineTo(S.sx[b], S.sy[b]); lg.lineTo(S.sx[c], S.sy[c]);
        lg.closePath(); lg.fill(); lg.stroke();
      }
      const pad = 8;
      const x0 = Math.max(0, Math.floor(bx0 - pad)), y0 = Math.max(0, Math.floor(by0 - pad));
      const x1 = Math.min(W, Math.ceil(bx1 + pad)), y1 = Math.min(H, Math.ceil(by1 + pad));
      if (x1 > x0 && y1 > y0) {
        ctx.save();
        ctx.globalAlpha = 1;
        if (cfg.gfx === "smooth") ctx.filter = "blur(0.8px)";
        ctx.drawImage(S.L.c, x0 * scale, y0 * scale, (x1 - x0) * scale, (y1 - y0) * scale, x0, y0, x1 - x0, y1 - y0);
        ctx.restore();
      }
    }

    // =====================================================================
    // BRUTALIST (shared) — accent colour, band averages, film grain + vignette
    // =====================================================================
    function brutalAcc() {
      return cfg.brutalAccent === "acid" ? [182, 255, 0] : cfg.brutalAccent === "palette" ? hexToRgb(cfg.color3) : cfg.brutalAccent === "orange" ? [255, 98, 0] : [255, 42, 26];
    }
    function bandAvg(u0, u1) { let s = 0; for (let i = 0; i < 5; i++) s += bandAt(lerp(u0, u1, (i + 0.5) / 5)); return s / 5; }
    let grainPat = null;
    function grainPattern() {
      if (grainPat) return grainPat;
      const c = document.createElement("canvas"); c.width = c.height = 128;
      const g = c.getContext("2d"), id = g.createImageData(128, 128), d = id.data;
      for (let i = 0; i < d.length; i += 4) { const v = Math.random() < 0.5 ? 0 : 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = (Math.random() * 30) | 0; }
      g.putImageData(id, 0, 0);
      grainPat = ctx.createPattern(c, "repeat");
      return grainPat;
    }
    function brutalFinish(vig) {
      ctx.save();
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.shadowBlur = 0;
      const vg = ctx.createRadialGradient(W / 2, H * 0.52, Math.min(W, H) * 0.32, W / 2, H * 0.52, Math.max(W, H) * 0.8);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0," + vig + ")");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      const gp = grainPattern();
      if (gp) { ctx.globalAlpha = 0.4; ctx.fillStyle = gp; ctx.translate((Math.random() * 128) | 0, (Math.random() * 128) | 0); ctx.fillRect(-128, -128, W + 256, H + 256); }
      ctx.restore();
    }

    // =====================================================================
    // SCENE: BRUTALIST / Canyon — a low drone flight down a canyon of raw concrete
    // megastructures. One hard sun rakes across the gap, so the far wall is lit and
    // the near wall is black, with slanting shafts of light through every gap.
    //   sub-bass : seismic camera rumble, the walls shudder, shadows pulse deeper
    //   mids     : pillars slide out of the walls along rigid axes, hazard-orange strips flare
    //   highs    : dust motes in the light shafts, rain streaks, glints on the edges
    // =====================================================================
    const CY = { CW: 7.5, SP: 6, LX: 15, LY: 17, LZ: 12 }; // canyon half-width, row length, light drop across the gap
    function genCanyonRow(r, id) {
      r.id = id;
      r.side = [0, 1].map(() => {
        const h = 18 + Math.random() * 28, lowH = h * (0.42 + Math.random() * 0.34);
        const z0 = Math.random() * 0.3, z1 = CY.SP - 0.15 - Math.random() * 0.6;
        const pn = Math.random() < 0.72 ? (Math.random() < 0.4 ? 2 : 1) : 0, pillars = [];
        for (let k = 0; k < pn; k++) pillars.push({ zc: lerp(z0 + 1, z1 - 1, Math.random()), w: 0.9 + Math.random() * 1.1, h: lowH * (0.35 + Math.random() * 0.55), band: Math.random(), out0: 0.2 + Math.random() * 0.6, cur: 0 });
        return { gap: Math.random() < 0.17, off: Math.random() * 1.5, h, lowH, z0, z1, set: 2 + Math.random() * 3, tone: 0.74 + Math.random() * 0.46, pillars, rb: 2 + ((Math.random() * 4) | 0) };
      });
      r.bridge = Math.random() < 0.14 ? { y0: 12 + Math.random() * 16, th: 1.6 + Math.random() * 1.8, z0: 0.5, z1: 2.8 + Math.random() * 2.2 } : null;
    }
    const effR = (r) => { const s = r.side[1]; return s.gap ? 0 : Math.max(s.lowH, s.h - s.set * (CY.LY / CY.LX)); }; // how high the right wall blocks the sun
    function newCanyonPart(init, far) {
      return { x: (Math.random() * 2 - 1) * 8.5, y: 0.4 + Math.random() * 36, z: init ? Math.random() * far : far + Math.random() * 12, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.4, k: Math.random(), sz: 0.6 + Math.random() * 0.9 };
    }
    function buildCanyon(dens) {
      const R = dens > 70 ? 30 : dens > 35 ? 26 : 20, rows = [];
      for (let i = 0; i < R; i++) { const r = { z: -3 + i * CY.SP }; genCanyonRow(r, i); rows.push(r); }
      const NP = 140 + Math.floor(dens * 3.4), parts = [];
      for (let i = 0; i < NP; i++) parts.push(newCanyonPart(true, R * CY.SP));
      return { rows, R, parts, nextId: R, midAvg: 0, sub: 0, hitK: 0, wave: 999, shP: 0 };
    }

    function sceneCanyon(t, dt) {
      const S = stateFor("canyon|" + (cfg.density > 70 ? 2 : cfg.density > 35 ? 1 : 0), () => buildCanyon(cfg.density));
      const { CW, SP, LX, LY, LZ } = CY, FAR = S.R * SP, rows = S.rows;
      const acc = brutalAcc(), accS = acc.join(",");
      const bg = hexToRgb(cfg.bgColor), conc = hexToRgb(cfg.color2), fogC = mixArr(bg, [172, 175, 182], 0.55);
      const sub = clamp(bandAvg(0, 0.12) * cfg.amp, 0, 1.3), mid = clamp(bandAvg(0.22, 0.6) * cfg.amp, 0, 1.3), hi = clamp(bandAvg(0.62, 1) * (0.7 + 0.5 * cfg.amp), 0, 1.3);
      S.midAvg += (mid - S.midAvg) * (1 - Math.exp(-dt * 2.2));
      const midT = clamp((mid - S.midAvg) * 3.5, 0, 1);
      S.sub += (sub - S.sub) * (1 - Math.exp(-dt * 9));
      S.hitK = Math.max(S.hitK * Math.exp(-dt * 5), A.hit && playingNow ? 1 : 0);
      if (A.hit && playingNow) S.wave = 0; else S.wave += dt * 95;
      const wob = cfg.wobble, subP = clamp(S.sub, 0, 1);

      // ---- fly forward ----
      const dz = cfg.speed * (2.2 + 9 * clamp(A.motion, 0, 2.2)) * (playingNow ? 1 : 0.12) * dt;
      for (const r of rows) r.z -= dz;
      while (rows[0].z + SP < -2) { const r = rows.shift(); r.z += S.R * SP; genCanyonRow(r, S.nextId++); rows.push(r); }

      // ---- camera: low, wide, looking up; sub-bass shakes it ----
      const rum = subP * cfg.camShake * (0.6 + 0.4 * wob);
      const n1 = Math.sin(clock * 47.3) + 0.7 * Math.sin(clock * 31.1 + 1.7) + 0.4 * Math.sin(clock * 71.9 + 0.4);
      const n2 = Math.sin(clock * 53.7 + 2.1) + 0.7 * Math.sin(clock * 29.3) + 0.4 * Math.sin(clock * 83.1 + 1.1);
      cam.x = Math.sin(clock * 0.21) * (0.5 + Math.abs(cfg.orbit) * 4) + n1 * rum * 0.08;
      cam.y = 3.6 + Math.sin(clock * 0.33) * 0.35 + n2 * rum * 0.07 - S.hitK * 0.12 * cfg.camShake;
      cam.z = 0;
      cam.yaw = Math.sin(clock * 0.17) * 0.04 + n1 * rum * 0.0035;
      cam.pitch = 0.17 + n2 * rum * 0.005 - S.hitK * 0.008 * cfg.camShake;
      cam.roll = Math.sin(clock * 0.23) * 0.02 * (0.3 + Math.abs(cfg.orbit) * 3) + n1 * rum * 0.003;
      camPrep(true);

      // ---- sky + haze ----
      const hy = clamp(H / 2 + cam.f * Math.tan(cam.pitch + view.pitchOff), -H, H * 2);
      let g = ctx.createLinearGradient(0, 0, 0, Math.max(10, hy));
      g.addColorStop(0, rgbStr(mixArr(bg, [26, 27, 32], 0.4))); g.addColorStop(1, rgbStr(mixArr(fogC, [214, 216, 220], 0.2)));
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hy) + 1);
      if (hy < H) { ctx.fillStyle = rgbStr(mixArr(fogC, [10, 10, 12], 0.5)); ctx.fillRect(0, Math.max(0, hy), W, H - Math.max(0, hy)); }
      if (!cfg.textFront) { drawBgText(); drawLyrics((Spicetify.Player.getProgress() || 0) / 1000); }

      const amb = 0.15 * (1 - 0.55 * subP);        // shadow brightness: bass makes it deeper
      const cc = (k, tone, ff, warm) => { const m = k * tone; return rgbStr(mixArr([conc[0] * m * (warm ? 1.0 : 0.95), conc[1] * m * (warm ? 0.97 : 0.97), conc[2] * m * (warm ? 0.9 : 1.02)], fogC, ff)); };
      const WP = new Array(12);
      const fX = (x, ya, yb, za, zb, c) => { WP[0] = x; WP[1] = ya; WP[2] = za; WP[3] = x; WP[4] = ya; WP[5] = zb; WP[6] = x; WP[7] = yb; WP[8] = zb; WP[9] = x; WP[10] = yb; WP[11] = za; return quad(WP, c, c, 0.7); };
      const fZ = (z, xa, xb, ya, yb, c) => { WP[0] = xa; WP[1] = ya; WP[2] = z; WP[3] = xb; WP[4] = ya; WP[5] = z; WP[6] = xb; WP[7] = yb; WP[8] = z; WP[9] = xa; WP[10] = yb; WP[11] = z; return quad(WP, c, c, 0.7); };
      const fY = (y, xa, xb, za, zb, c) => { WP[0] = xa; WP[1] = y; WP[2] = za; WP[3] = xb; WP[4] = y; WP[5] = za; WP[6] = xb; WP[7] = y; WP[8] = zb; WP[9] = xa; WP[10] = y; WP[11] = zb; return quad(WP, c, c, 0.7); };
      const wave = (z) => Math.exp(-(((z - S.wave) / 15) ** 2));
      const weather = cfg.brutalWeather || "both";
      ctx.lineJoin = "round"; ctx.lineCap = "round";

      // inner face split by the shadow line: dark below ys, sunlit above it
      let curNear = false;
      const seams = (x, ya, yb, za, zb, ff, lightA) => { // board-formed formwork lines
        if (!curNear || yb - ya < 2) return;
        ctx.strokeStyle = "rgba(0,0,0," + lightA * (1 - ff) + ")"; ctx.lineWidth = 1; ctx.beginPath();
        for (let y = Math.ceil(ya / 2.4) * 2.4; y < yb; y += 2.4) {
          if (!proj(x, y, za + 0.1, P)) continue;
          const ax = P.x, ay = P.y;
          if (!proj(x, y, zb - 0.1, P)) continue;
          ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y);
        }
        ctx.stroke();
      };
      const splitX = (x, ya, yb, za, zb, ys, kLit, tone, ff) => {
        if (yb <= ya) return;
        const cut = clamp(ys, ya, yb);
        if (cut > ya) { fX(x, ya, cut, za, zb, cc(amb, tone, ff, false)); seams(x, ya, cut, za, zb, ff, 0.22); }
        if (cut < yb) { fX(x, cut, yb, za, zb, cc(kLit, tone, ff, true)); seams(x, cut, yb, za, zb, ff, 0.16); }
      };
      // dark slot windows + board-formed seams (near rows only)
      const ribbons = (x, ya, yb, za, zb, n, ff, seed) => {
        const hh = (yb - ya) / n;
        ctx.fillStyle = "rgba(0,0,0," + (0.5 * (1 - ff)) + ")";
        for (let k = 0; k < n; k++) {
          if (((seed * 7 + k * 5) % 7) === 0) continue;
          const yc = ya + hh * (k + 0.5), a = yc - hh * 0.14, b = yc + hh * 0.14;
          WP[0] = x; WP[1] = a; WP[2] = za + 0.35; WP[3] = x; WP[4] = a; WP[5] = zb - 0.35; WP[6] = x; WP[7] = b; WP[8] = zb - 0.35; WP[9] = x; WP[10] = b; WP[11] = za + 0.35;
          let ok = true;
          for (let q = 0; q < 4; q++) { if (!proj(WP[q * 3], WP[q * 3 + 1], WP[q * 3 + 2], P)) { ok = false; break; } qx[q] = P.x; qy[q] = P.y; }
          if (!ok) continue;
          ctx.beginPath(); ctx.moveTo(qx[0], qy[0]); ctx.lineTo(qx[1], qy[1]); ctx.lineTo(qx[2], qy[2]); ctx.lineTo(qx[3], qy[3]); ctx.closePath(); ctx.fill();
        }
      };
      const strip = (x, ya, yb, z, al) => { // a hazard-orange light strip on a face
        if (al < 0.04) return;
        if (!proj(x, ya, z, P)) return;
        const x0 = P.x, y0 = P.y, ps = P.s;
        if (!proj(x, yb, z, P)) return;
        ctx.strokeStyle = "rgba(" + accS + "," + al * 0.2 + ")"; ctx.lineWidth = Math.min(14, Math.max(3, 0.34 * ps));
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(P.x, P.y); ctx.stroke();
        ctx.strokeStyle = "rgba(" + accS + "," + Math.min(1, al) + ")"; ctx.lineWidth = Math.min(5, Math.max(1.1, 0.085 * ps));
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(P.x, P.y); ctx.stroke();
      };
      const glint = (x, y, z, al) => { // a hard specular spark on a concrete edge
        if (al < 0.12 || !proj(x, y, z, P)) return;
        const L = 3 + 9 * al;
        ctx.strokeStyle = "rgba(255,244,226," + al + ")"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(P.x - L, P.y); ctx.lineTo(P.x + L, P.y); ctx.moveTo(P.x, P.y - L); ctx.lineTo(P.x, P.y + L); ctx.stroke();
        dot(P.x, P.y, 1.2 + al, "rgba(255,250,240,1)", al);
      };

      // ---- rows, far to near ----
      for (let i = rows.length - 1; i >= 0; i--) {
        const r = rows[i], z0r = r.z, z1r = r.z + SP;
        if (z1r < 0.6) continue;
        const dist = Math.max(0, z0r), ff = ss((dist - 12) / (FAR * 0.86)) * 0.95, near = dist < 74;
        curNear = dist < 48;
        const wv = wave(z0r + SP * 0.5);
        const zA = Math.max(0.5, z0r), zB = Math.max(0.5, z1r);

        // floor (shadowed), with a sunlit patch wherever the far wall lets light through
        const fxL = r.side[0].gap ? -CW - 2.5 : -(CW + r.side[0].off) - 0.05, fxR = r.side[1].gap ? CW + 2.5 : CW + r.side[1].off + 0.05;
        fY(0, fxL, fxR, zA, zB, cc(amb * 0.7, 0.8, ff, false));
        const eRow = effR(rows[Math.max(0, i - 1)]), xs = CW - eRow * (LX / LY);
        if (xs > fxL) fY(0.01, fxL, Math.min(xs, fxR), zA, zB, cc(0.62, 0.85, ff, true));
        ctx.globalAlpha = 1;
        // guide strips along the foot of both walls: a pulse runs down them on every beat
        const gl = 0.2 + 0.8 * wv + 0.35 * midT;
        if (proj(-CW + 0.3, 0.25, zA, P)) { const ax = P.x, ay = P.y, as = P.s; if (proj(-CW + 0.3, 0.25, zB, P)) ln(ax, ay, P.x, P.y, "rgba(" + accS + ",1)", Math.min(6, Math.max(1, as * 0.05)), clamp(gl * (1 - ff), 0, 1)); }
        if (proj(CW - 0.3, 0.25, zA, P)) { const ax = P.x, ay = P.y, as = P.s; if (proj(CW - 0.3, 0.25, zB, P)) ln(ax, ay, P.x, P.y, "rgba(" + accS + ",1)", Math.min(6, Math.max(1, as * 0.05)), clamp(gl * (1 - ff), 0, 1)); }
        // thin expansion joint across the floor
        if (near) { ctx.globalAlpha = 0.35 * (1 - ff); if (proj(-CW, 0, zA, P)) { const ax = P.x, ay = P.y; if (proj(CW, 0, zA, P)) { ctx.strokeStyle = "#000"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke(); } } ctx.globalAlpha = 1; }

        for (let sd = 0; sd < 2; sd++) {
          const sw = r.side[sd], s = sd ? 1 : -1;
          if (sw.gap) continue;
          const jx = S.sub * 0.11 * wob * Math.sin(clock * 55 + r.id * 2.3 + sd * 1.7);
          const xi = s * (CW + sw.off) + jx, xi2 = s * (CW + sw.off + sw.set) + jx;
          const za = Math.max(0.5, z0r + sw.z0), zb = Math.max(0.5, z0r + sw.z1);
          if (zb <= 0.55) continue;
          const ys = sd === 0 ? Math.max(0, effR(rows[Math.max(0, i - 2)]) - LY) : 999;
          const kLit = 0.95, kFront = sd === 0 ? 0.6 : 0.3;
          const frontCol = (ya) => (sd === 0 && ya >= ys) ? cc(kFront, sw.tone, ff, true) : cc(sd === 0 ? Math.max(amb, 0.2) : amb * 1.4, sw.tone, ff, false);

          // lower slab
          splitX(xi, 0, sw.lowH, za, zb, ys, kLit, sw.tone, ff);
          if (z0r + sw.z0 > 0.5) fZ(za, xi, xi + s * 8, 0, sw.lowH, frontCol(sw.lowH * 0.7));
          // setback upper tier
          if (sw.h > sw.lowH) {
            splitX(xi2, sw.lowH, sw.h, za, zb, ys, kLit, sw.tone * 0.96, ff);
            if (z0r + sw.z0 > 0.5) fZ(za, xi2, xi2 + s * 8, sw.lowH, sw.h, frontCol(sw.lowH + 1));
            if (near && sd === 0) ribbons(xi2, sw.lowH + 0.6, sw.h - 0.5, za, zb, 3, ff, r.id);
          }
          if (near) ribbons(xi, 0.9, sw.lowH - 0.5, za, zb, sw.rb, ff, r.id + sd);

          // seam strip at the front corner of each slab, flares on mid transients and the beat wave
          const flick = 0.5 + 0.5 * Math.sin(r.id * 3.7 + clock * 2.1 + sd * 2);
          const al = (0.22 + 0.78 * clamp(midT * (0.45 + 0.8 * flick) * 1.3 + wv * 0.85, 0, 1)) * (1 - ff * 0.85);
          if (z0r + sw.z0 > 0.6) strip(xi, 0.3, sw.lowH * 0.96, za + 0.06, al);

          // pillars: slide out of the wall on the mids
          for (let pi = 0; pi < sw.pillars.length; pi++) {
            const p = sw.pillars[pi];
            const target = clamp(bandAt(0.22 + p.band * 0.38) * cfg.amp, 0, 1.2) * 3.3 * (0.5 + 0.5 * wob);
            p.cur += (target - p.cur) * (1 - Math.exp(-dt * 11));
            const xin = s * (CW + sw.off) - s * (p.out0 + p.cur) + jx, xbk = s * (CW + sw.off) + s * 0.4 + jx;
            const pz0 = Math.max(0.5, z0r + p.zc - p.w / 2), pz1 = Math.max(0.5, z0r + p.zc + p.w / 2);
            if (pz1 <= 0.55) continue;
            const pH = p.h;
            splitX(xin, 0, pH, pz0, pz1, ys, 0.92, sw.tone * 1.05, ff);
            if (z0r + p.zc - p.w / 2 > 0.5) fZ(pz0, xin, xbk, 0, pH, frontCol(pH * 0.7));
            if (cam.y > pH) fY(pH, xin, xbk, pz0, pz1, cc(0.7, sw.tone, ff, true));
            const pal = (0.26 + 0.74 * clamp(midT * 1.4 * (0.5 + 0.5 * Math.sin(r.id * 2.1 + pi * 1.9 + clock * 3)) + wv * 0.8 + p.cur * 0.07, 0, 1)) * (1 - ff * 0.85);
            strip(xin, 0.3, pH * 0.94, (pz0 + pz1) / 2, pal);
            if (near && hi > 0.1) glint(xin, pH, pz0, clamp((hi - 0.1) * 2.2 * (0.3 + 0.7 * Math.abs(Math.sin(clock * 21 + r.id * 5.1 + pi * 2.3))), 0, 1));
          }
          if (near && hi > 0.1 && sd === 0) glint(xi, sw.lowH, za, clamp((hi - 0.1) * 2 * (0.3 + 0.7 * Math.abs(Math.sin(clock * 17 + r.id * 3.3))), 0, 1));
        }

        // a bridge spanning the canyon: we only ever see its underside and front
        if (r.bridge) {
          const b = r.bridge, bz0 = Math.max(0.5, z0r + b.z0), bz1 = Math.max(0.5, z0r + b.z1);
          if (bz1 > 0.55) {
            if (cam.y < b.y0) fY(b.y0, -CW - 1, CW + 1, bz0, bz1, cc(amb * 1.1, 0.9, ff, false));
            if (z0r + b.z0 > 0.5) fZ(bz0, -CW - 1, CW + 1, b.y0, b.y0 + b.th, cc(0.34, 0.9, ff, true));
            if (near) {
              ctx.globalAlpha = 0.5 * (1 - ff); ctx.strokeStyle = "#000"; ctx.lineWidth = 1;
              if (proj(-CW, b.y0 + b.th * 0.5, bz0, P)) { const ax = P.x, ay = P.y; if (proj(CW, b.y0 + b.th * 0.5, bz0, P)) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke(); } }
              ctx.globalAlpha = 1;
            }
            // light strip along the underside edge
            if (proj(-CW, b.y0, bz0, P)) { const ax = P.x, ay = P.y, as = P.s; if (proj(CW, b.y0, bz0, P)) ln(ax, ay, P.x, P.y, "rgba(" + accS + ",1)", Math.min(7, Math.max(1.2, as * 0.06)), clamp((0.2 + 0.9 * clamp(midT * 1.3 + wv, 0, 1)) * (1 - ff), 0, 1)); }
          }
        }

        // sun shaft through a gap in the right wall (additive, so it glows over the wall behind)
        const eR = effR(r);
        if (eR < LY * 0.95 && dist > 1.5 && dist < FAR * 0.78) {
          const gI = (1 - eR / LY) * (0.75 + 0.3 * subP) * (1 - ff * 0.7);
          const zA2 = Math.max(0.6, z0r + 0.3), zB2 = Math.max(0.6, z1r - 0.3);
          const pts = [], hy2 = 27;
          const add = (x, y, z) => { if (proj(x, y, z, P)) pts.push([P.x, P.y]); };
          add(CW + 0.2, 0, zA2); add(CW + 0.2, 0, zB2); add(CW + 0.2, hy2, zA2); add(CW + 0.2, hy2, zB2);
          add(-CW, 0, zA2 + LZ); add(-CW, 0, zB2 + LZ); add(-CW, hy2 - LY, zA2 + LZ); add(-CW, hy2 - LY, zB2 + LZ);
          if (pts.length >= 6) {
            const hp = cityHull(pts);
            ctx.save(); ctx.globalCompositeOperation = "lighter";
            let yTop = 1e9, yBot = -1e9; for (const q of hp) { if (q[1] < yTop) yTop = q[1]; if (q[1] > yBot) yBot = q[1]; }
            const sg = ctx.createLinearGradient(0, yTop, 0, yBot);
            sg.addColorStop(0, "rgba(255,232,196," + 0.15 * gI + ")"); sg.addColorStop(1, "rgba(255,232,196," + 0.03 * gI + ")");
            ctx.beginPath(); ctx.moveTo(hp[0][0], hp[0][1]); for (let k = 1; k < hp.length; k++) ctx.lineTo(hp[k][0], hp[k][1]); ctx.closePath();
            ctx.fillStyle = sg; ctx.fill();
            ctx.restore();
          }
        }
      }
      ctx.globalAlpha = 1;

      // ---- particles: dust motes (lit inside the shafts) and rain streaks (highs) ----
      const lit = (x, y, z) => {
        const k = (CW - x) / LX; if (k <= 0) return 1;
        const y2 = y + LY * k, z2 = z - LZ * k, j = Math.floor((z2 - rows[0].z) / SP);
        if (j < 0) return 0.25; if (j >= rows.length) return 1;
        return y2 > effR(rows[j]) ? 1 : 0;
      };
      const rainAmt = clamp((hi - 0.1) * 2, 0, 1);
      for (const p of S.parts) {
        p.z -= dz; p.x += p.vx * dt; p.y += p.vy * dt;
        const isRain = p.k > 0.74;
        if (isRain) { p.y -= (22 + 30 * hi) * dt; if (p.y < 0) p.y = 36; }
        if (p.z < 0.4) { const n = newCanyonPart(false, FAR); p.x = n.x; p.y = n.y; p.z = n.z; p.vx = n.vx; p.vy = n.vy; }
        if (Math.abs(p.x) > 8.8) p.vx = -p.vx;
        if (p.y > 38) p.y = 0.5; else if (p.y < 0.2 && !isRain) p.y = 36;
        if (!proj(p.x, p.y, p.z, P)) continue;
        const fade = (1 - ss((p.z - 10) / (FAR * 0.8))) * ss(p.z / 4);
        if (fade < 0.03) continue;
        if (isRain) {
          if (weather === "dust" || rainAmt < 0.03) continue;
          const lt = lit(p.x, p.y, p.z), x0 = P.x, y0 = P.y, ps = P.s;
          if (!proj(p.x - 0.12, p.y + 2.2 + 3 * hi, p.z, P)) continue;
          ln(x0, y0, P.x, P.y, "rgb(214,224,240)", Math.max(0.8, ps * 0.025), rainAmt * (0.25 + 0.5 * lt) * fade);
        } else {
          if (weather === "rain") continue;
          const lt = lit(p.x, p.y, p.z), al = (lt > 0.6 ? 0.8 : 0.16 + 0.1 * lt) * (0.4 + 0.9 * hi) * fade;
          pt(P.x, P.y, Math.max(1.1, p.sz * 0.055 * P.s), lt > 0.6 ? "rgb(255,236,205)" : "rgb(200,200,206)", clamp(al, 0, 1));
        }
      }
      ctx.globalAlpha = 1;

      // far beacon at the end of the canyon
      if (proj(0, 7, FAR - 4, P)) dot(P.x, P.y, 2 + 3 * S.hitK, "rgb(" + accS + ")", 0.5 + 0.5 * S.hitK);

      // bass hit: a brief hazard-orange bloom
      if (S.hitK > 0.05) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.07 * S.hitK * cfg.beatPulse; ctx.fillStyle = "rgb(" + accS + ")"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      brutalFinish(0.55);
    }

    // =====================================================================
    // SCENE: BRUTALIST / Fracture — a monumental slab shears apart along a jagged
    // fault, exposing a molten core and snapping steel rebar. Concrete rubble, sparks
    // and dust fly out on every bass hit.
    //   sub-bass : how wide the fault opens + how hot the core burns (and the camera shakes)
    //   mids     : rubble chunks tumble and grind, the rebar twangs with tension pulses
    //   highs    : sparks, micro-debris and fine airborne dust
    // =====================================================================
    const FRAC = { GY: -7.5, TOP: 7.5, HW: 13, D: 3, J: 20 };
    let puffSprites = null;
    function puffSprite(kind) {
      if (!puffSprites) {
        puffSprites = [[168, 166, 164], [255, 120, 40]].map((c) => {
          const cv = document.createElement("canvas"); cv.width = cv.height = 64;
          const g = cv.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          gr.addColorStop(0, "rgba(" + c.join(",") + ",0.75)"); gr.addColorStop(0.55, "rgba(" + c.join(",") + ",0.28)"); gr.addColorStop(1, "rgba(" + c.join(",") + ",0)");
          g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
          return cv;
        });
      }
      return puffSprites[kind];
    }
    function buildFracture() {
      const { GY, TOP, J, HW } = FRAC, xc = [], ys = [];
      let x = 0;
      for (let k = 0; k <= J; k++) { ys.push(lerp(GY, TOP, k / J)); x = x * 0.7 + (Math.random() - 0.5) * 2.4; xc.push(x + (k % 2 ? 0.4 : -0.4) * (0.4 + Math.random() * 0.6)); }
      const crackX = (y) => { const f = clamp((y - GY) / (TOP - GY), 0, 1) * J, k = Math.min(J - 1, Math.floor(f)); return lerp(xc[k], xc[k + 1], f - k); };
      const rebar = Array.from({ length: 11 }, (_, i) => ({ y: lerp(GY + 1.2, TOP - 1, (i + 0.5) / 11) + (Math.random() - 0.5) * 0.7, z: (Math.random() - 0.5) * 3.4, br: 2.6 + Math.random() * 4.4, snapped: false, ph: Math.random() * 6.28, th: 0.8 + Math.random() * 0.7 }));
      const veins = [0, 1].map(() => Array.from({ length: 7 }, () => {
        const pts = []; let y = lerp(GY + 1, TOP - 1, Math.random()), d = 0.3;
        for (let k = 0; k < 5; k++) { pts.push([d, y]); d += 0.8 + Math.random() * 1.6; y += (Math.random() - 0.5) * 1.8; }
        return pts;
      }));
      const ties = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) ties.push([-HW + 1.1 + i * 2.1, GY + 1 + j * 2.1]);
      return { xc, ys, crackX, rebar, veins, ties, chunks: [], sparks: [], puffs: [], motes: Array.from({ length: 90 }, () => ({ x: (Math.random() - 0.5) * 40, y: lerp(FRAC.GY, 14, Math.random()), z: (Math.random() - 0.5) * 24, v: 0.3 + Math.random() })), rings: [],
        g: 0.3, gv: 0, kick: 0, subS: 0, midAvg: 0, midT: 0, hitK: 0, seed: Math.random() * 100, shear: 0 };
    }

    function sceneFracture(t, dt) {
      const S = stateFor("fracture", buildFracture);
      const { GY, TOP, HW, D, J } = FRAC;
      const acc = brutalAcc(), accS = acc.join(","), hot = mixArr(acc, [255, 244, 214], 0.72), deep = acc.map((v) => v * 0.32);
      const bg = hexToRgb(cfg.bgColor), conc = hexToRgb(cfg.color2);
      const sub = clamp(bandAvg(0, 0.12) * cfg.amp, 0, 1.3), mid = clamp(bandAvg(0.22, 0.6) * cfg.amp, 0, 1.3), hi = clamp(bandAvg(0.62, 1) * (0.7 + 0.5 * cfg.amp), 0, 1.3);
      S.subS += (sub - S.subS) * (1 - Math.exp(-dt * 8));
      S.midAvg += (mid - S.midAvg) * (1 - Math.exp(-dt * 2.2));
      S.midT = clamp((mid - S.midAvg) * 3.5, 0, 1);
      const hit = A.hit && playingNow;
      if (hit) S.kick = 1;
      S.kick *= Math.exp(-dt * 6.5);
      const wob = cfg.wobble;

      // ---- the fault: a spring that opens on the bass and slams shut between hits ----
      const target = 0.28 + (S.subS * 5.2 + S.kick * 2.6 * cfg.beatPulse) * (0.55 + 0.45 * cfg.amp);
      S.gv += ((target - S.g) * 150 - S.gv * 15) * dt;
      S.g = Math.max(0.12, S.g + S.gv * dt);
      const g = S.g, core = clamp(0.2 + 0.95 * S.subS + 0.55 * S.kick * cfg.beatPulse, 0, 1.5);
      S.shear += (((S.kick * 1.1 + S.subS * 0.35) - S.shear) * (1 - Math.exp(-dt * 7)));
      const sh = (0.12 + S.shear) * (0.4 + 0.6 * wob), th = 0.011 * g * wob;

      // ---- camera: wide, slightly low, a slow sway; the bass shakes it hard ----
      const rum = clamp(S.subS + S.kick * 0.8, 0, 1.4) * cfg.camShake;
      const n1 = Math.sin(clock * 49.1) + 0.7 * Math.sin(clock * 33.3 + 1.1) + 0.4 * Math.sin(clock * 77.7);
      const n2 = Math.sin(clock * 57.9 + 2.3) + 0.7 * Math.sin(clock * 27.1) + 0.4 * Math.sin(clock * 91.3 + 0.7);
      const az = Math.sin(clock * 0.16) * 0.5 * clamp(Math.abs(cfg.orbit) * 9, 0, 1) + view.yawOff;
      orbitCam(az, 0.1 + Math.sin(clock * 0.11) * 0.03 + view.pitchOff, 27 * (1 - S.kick * 0.03 * cfg.camShake));
      cam.x += n1 * rum * 0.12; cam.y += n2 * rum * 0.1; cam.roll = n1 * rum * 0.004;
      camPrep(false);

      // ---- atmosphere ----
      const hy = clamp(H / 2 + cam.f * Math.tan(cam.pitch), -H, H * 2);
      let gr = ctx.createLinearGradient(0, 0, 0, Math.max(10, hy));
      gr.addColorStop(0, rgbStr(mixArr(bg, [0, 0, 0], 0.35))); gr.addColorStop(1, rgbStr(mixArr(mixArr(bg, [58, 54, 52], 0.55), acc, clamp(core * 0.22, 0, 0.35))));
      ctx.globalAlpha = 1; ctx.fillStyle = gr; ctx.fillRect(0, 0, W, Math.max(0, hy) + 1);
      if (hy < H) { gr = ctx.createLinearGradient(0, hy, 0, H); gr.addColorStop(0, rgbStr(mixArr(bg, [48, 45, 44], 0.5))); gr.addColorStop(1, rgbStr(mixArr(bg, [0, 0, 0], 0.5))); ctx.fillStyle = gr; ctx.fillRect(0, Math.max(0, hy), W, H - Math.max(0, hy)); }
      if (!cfg.textFront) { drawBgText(); drawLyrics((Spicetify.Player.getProgress() || 0) / 1000); }

      // glow pool on the ground under the fault
      if (proj(0, GY, 0, P)) {
        const px = P.x, py = P.y, ps = P.s, ky = clamp(Math.sin(Math.max(0.1, -cam.pitch + 0.1)), 0.12, 1), rr = (10 + g * 2.5) * ps * (0.6 + 0.5 * core);
        ctx.save(); ctx.translate(px, py); ctx.scale(1, ky); ctx.globalCompositeOperation = "lighter";
        const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rr);
        rg.addColorStop(0, "rgba(" + accS + "," + clamp(0.12 + 0.5 * core, 0, 0.75) + ")"); rg.addColorStop(1, "rgba(" + accS + ",0)");
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.fill(); ctx.restore();
      }
      // ground grid + shockwave rings
      ctx.save(); ctx.strokeStyle = "rgba(160,150,146,0.10)"; ctx.lineWidth = 1; ctx.beginPath();
      for (let i = -8; i <= 8; i++) { const o = i * 6; if (proj(o, GY, -50, P)) { const ax = P.x, ay = P.y; if (proj(o, GY, 50, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } } if (proj(-50, GY, o, P)) { const ax = P.x, ay = P.y; if (proj(50, GY, o, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } } }
      ctx.stroke(); ctx.restore();
      if (hit) S.rings.push({ r: 2, a: 0.9 });
      for (let i = S.rings.length - 1; i >= 0; i--) {
        const rg = S.rings[i]; rg.r += dt * (16 + 10 * S.subS); rg.a -= dt * 0.9;
        if (rg.a <= 0) { S.rings.splice(i, 1); continue; }
        ctx.strokeStyle = "rgba(" + accS + "," + rg.a * 0.6 + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); let st = false;
        for (let k = 0; k <= 36; k++) { const a = (k / 36) * TAU; if (!proj(Math.cos(a) * rg.r, GY + 0.02, Math.sin(a) * rg.r, P)) continue; st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; }
        ctx.stroke();
      }

      // ---- geometry of the two halves (rotated about their outer foot, then slid apart) ----
      const cL = Math.cos(th), sL = Math.sin(th);
      const tfL = (x, y, o) => { const dx = x + HW, dy = y - GY; o[0] = -HW + dx * cL - dy * sL - g / 2; o[1] = GY + dx * sL + dy * cL + sh / 2; };
      const tfR = (x, y, o) => { const dx = x - HW, dy = y - GY; o[0] = HW + dx * cL + dy * sL + g / 2; o[1] = GY - dx * sL + dy * cL - sh / 2; };
      const K = J + 1, CLx = new Float32Array(K), CLy = new Float32Array(K), CRx = new Float32Array(K), CRy = new Float32Array(K), tmp = [0, 0];
      for (let k = 0; k < K; k++) { tfL(S.xc[k], S.ys[k], tmp); CLx[k] = tmp[0]; CLy[k] = tmp[1]; tfR(S.xc[k], S.ys[k], tmp); CRx[k] = tmp[0]; CRy[k] = tmp[1]; }
      tfL(-HW, GY, tmp); const OLbx = tmp[0], OLby = tmp[1]; tfL(-HW, TOP, tmp); const OLtx = tmp[0], OLty = tmp[1];
      tfR(HW, GY, tmp); const ORbx = tmp[0], ORby = tmp[1]; tfR(HW, TOP, tmp); const ORtx = tmp[0], ORty = tmp[1];

      const cs = (k, tone) => { const m = k * (tone || 1); return rgbStr([conc[0] * m, conc[1] * m, conc[2] * m]); };
      const front = cam.z < -D, back = cam.z > D;
      const glowTint = (base, a) => rgbStr(mixArr(base, acc, clamp(a, 0, 1)));

      // the molten core: a luminous sheet filling the gap, hot in the middle, deep red at the lips
      {
        const zc = 0.6;
        ctx.beginPath(); let ok = true;
        for (let k = 0; k < K && ok; k++) { if (!proj(CLx[k], CLy[k], zc, P)) ok = false; else k ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); }
        for (let k = K - 1; k >= 0 && ok; k--) { if (!proj(CRx[k], CRy[k], zc, P)) ok = false; else ctx.lineTo(P.x, P.y); }
        if (ok) {
          ctx.closePath();
          let a0 = 1e9, a1 = -1e9; if (proj(CLx[8] - 0.2, 0, zc, P)) a0 = P.x; if (proj(CRx[8] + 0.2, 0, zc, P)) a1 = P.x;
          if (a1 - a0 < 2) { a0 -= 2; a1 += 2; }
          const cg = ctx.createLinearGradient(a0, 0, a1, 0);
          cg.addColorStop(0, rgbStr(deep)); cg.addColorStop(0.35, rgbStr(mixArr(acc, deep, 0.35))); cg.addColorStop(0.5, rgbStr(mixArr(hot, acc, clamp(1.1 - core, 0, 0.7)))); cg.addColorStop(0.65, rgbStr(mixArr(acc, deep, 0.35))); cg.addColorStop(1, rgbStr(deep));
          ctx.globalAlpha = clamp(0.35 + core * 0.8, 0, 1); ctx.fillStyle = cg; ctx.fill(); ctx.globalAlpha = 1;
        }
      }

      // inner fault faces (only the ones turned toward us), lit orange by the core
      const faultFaces = (half) => {
        const X = half ? CRx : CLx, Y = half ? CRy : CLy;
        for (let k = 0; k < J; k++) {
          const dx = X[k + 1] - X[k], dy = Y[k + 1] - Y[k];
          let nx = dy, ny = -dx; if ((half ? -1 : 1) * nx < 0) { nx = -nx; ny = -ny; }
          const mx = (X[k] + X[k + 1]) / 2, my = (Y[k] + Y[k + 1]) / 2;
          if (nx * (cam.x - mx) + ny * (cam.y - my) <= 0) continue;
          const lum = clamp(0.3 + core * 0.65 + 0.25 * Math.sin(k * 1.7 + clock * 9), 0, 1.1);
          const c = glowTint([conc[0] * 0.16, conc[1] * 0.16, conc[2] * 0.16], lum);
          WP4[0] = X[k]; WP4[1] = Y[k]; WP4[2] = -D; WP4[3] = X[k + 1]; WP4[4] = Y[k + 1]; WP4[5] = -D; WP4[6] = X[k + 1]; WP4[7] = Y[k + 1]; WP4[8] = D; WP4[9] = X[k]; WP4[10] = Y[k]; WP4[11] = D;
          quad(WP4, c, c, 0.7);
        }
      };
      const WP4 = new Array(12);
      faultFaces(0); faultFaces(1);

      // rebar: stretched across the fault, twanging on the mids, snapping when the fault opens too far
      const steel = (a) => "rgba(" + (150 + 90 * a | 0) + "," + (150 - 20 * a | 0) + "," + (156 - 80 * a | 0) + ",1)";
      for (let bi = 0; bi < S.rebar.length; bi++) {
        const rb = S.rebar[bi];
        if (!rb.snapped && g > rb.br) rb.snapped = true; else if (rb.snapped && g < 0.7) rb.snapped = false;
        const yl = (() => { tfL(S.crackX(rb.y), rb.y, tmp); return tmp[1]; })();
        const xlA = (() => { tfL(S.crackX(rb.y), rb.y, tmp); return tmp[0]; })(), xrA = (() => { tfR(S.crackX(rb.y), rb.y, tmp); return tmp[0]; })(), yr = tmp[1];
        const tens = clamp(g / rb.br, 0, 1), pulse = 0.5 + 0.5 * Math.sin(clock * 22 + rb.ph);
        const vib = (rb.snapped ? 0.4 : 1) * (mid * 0.5 + S.midT * 0.7) * 0.22 * (0.4 + 0.6 * wob) * (1 - tens * 0.6);
        const hotA = clamp(core * 0.7 * (0.5 + 0.5 * tens), 0, 1);
        ctx.strokeStyle = steel(hotA); ctx.lineCap = "round";
        const seg = 10;
        for (let side = 0; side < (rb.snapped ? 2 : 1); side++) {
          ctx.beginPath(); let st = false, lastX = 0, lastY = 0;
          for (let q = 0; q <= seg; q++) {
            const u = q / seg;
            let x, y, z = rb.z;
            if (!rb.snapped) { x = lerp(xlA - 1.2, xrA + 1.2, u); y = lerp(yl, yr, u) + Math.sin(u * Math.PI) * (-0.05 * g - vib * Math.sin(clock * 38 + rb.ph + u * 9)); }
            else if (side === 0) { x = lerp(xlA - 1.2, xlA + 0.5 + g * 0.18, u); y = yl - u * u * (0.6 + g * 0.18); }
            else { x = lerp(xrA + 1.2, xrA - 0.5 - g * 0.18, u); y = yr - u * u * (0.6 + g * 0.18); }
            if (!proj(x, y, z, P)) { st = false; continue; }
            st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; lastX = P.x; lastY = P.y;
            if (q === Math.floor(seg / 2)) rb.sx = P.x, rb.sy = P.y, rb.ss = P.s;
          }
          ctx.lineWidth = Math.min(6, Math.max(1.2, 0.1 * (rb.ss || 30) * rb.th)); ctx.stroke();
          if (rb.snapped && side === 0 && hit && Math.random() < 0.5) for (let q = 0; q < 5; q++) spawnSpark(S, xlA, yl, rb.z);
        }
        // a pulse of tension running along the stretched rod
        if (!rb.snapped && tens > 0.25 && rb.sx) {
          const u = (clock * 1.6 + rb.ph) % 1;
          tfL(S.crackX(rb.y), rb.y, tmp);
          if (proj(lerp(xlA - 1.2, xrA + 1.2, u), lerp(yl, yr, u), rb.z, P)) dot(P.x, P.y, 2 + 3 * S.midT, "rgb(255,236,200)", clamp(tens * (0.35 + S.midT + 0.4 * pulse), 0, 1));
        }
      }

      // debris behind the slab (z > 0) is drawn before it
      const drawChunk = (c) => {
        if (!proj(c.x, c.y, c.z, P)) return;
        const r = c.size * P.s; if (r < 0.8) return;
        const nearCore = clamp(1 - Math.hypot(c.x, c.y - (TOP + GY) / 2) / 14, 0, 1);
        const base = mixArr([conc[0] * 0.5 * c.tone, conc[1] * 0.5 * c.tone, conc[2] * 0.5 * c.tone], acc, clamp(nearCore * core * 0.5 + c.hot * 0.8, 0, 0.9));
        ctx.globalAlpha = clamp(c.life * 2, 0, 1);
        ctx.fillStyle = rgbStr(base);
        ctx.beginPath();
        for (let k = 0; k < c.n; k++) { const a = c.rot + (k / c.n) * TAU, rr = r * c.rad[k]; k ? ctx.lineTo(P.x + Math.cos(a) * rr, P.y + Math.sin(a) * rr) : ctx.moveTo(P.x + Math.cos(a) * rr, P.y + Math.sin(a) * rr); }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.lineWidth = 1; ctx.stroke();
        if (c.hot > 0.05) { ctx.strokeStyle = "rgba(" + accS + "," + c.hot + ")"; ctx.lineWidth = 1.4; ctx.stroke(); }
      };
      for (const c of S.chunks) if (c.z > 0.4) drawChunk(c);

      // ---- the two halves ----
      const half = (side) => {
        const X = side ? CRx : CLx, Y = side ? CRy : CLy;
        const obx = side ? ORbx : OLbx, oby = side ? ORby : OLby, otx = side ? ORtx : OLtx, oty = side ? ORty : OLty;
        const zf = front ? -D : D;
        if (!(front || back)) return;
        // face polygon
        ctx.beginPath(); let ok = true;
        const pts = [[obx, oby]]; for (let k = 0; k < K; k++) pts.push([X[k], Y[k]]); pts.push([otx, oty]);
        for (let i = 0; i < pts.length && ok; i++) { if (!proj(pts[i][0], pts[i][1], zf, P)) ok = false; else i ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); }
        if (!ok) return;
        ctx.closePath();
        // shade: lit concrete falling to black away from the fault, tinted by the glow near the lips
        proj(X[8], Y[8], zf, P); const ex = P.x; proj(obx, (oby + oty) / 2, zf, P); const ox = P.x;
        const fg = ctx.createLinearGradient(ex, 0, ox, 0);
        fg.addColorStop(0, glowTint([conc[0] * 0.55, conc[1] * 0.55, conc[2] * 0.55], 0.1 + core * 0.55));
        fg.addColorStop(0.22, cs(0.46, 1)); fg.addColorStop(1, cs(0.22, 1));
        ctx.fillStyle = fg; ctx.fill();
        ctx.save(); ctx.clip();
        // board-formed seams + tie holes
        ctx.strokeStyle = "rgba(0,0,0,0.2)"; ctx.lineWidth = 1; ctx.beginPath();
        for (let y = GY + 1.5; y < TOP; y += 1.5) { if (!proj(-HW - g, y, zf, P)) continue; const ax = P.x, ay = P.y; if (!proj(HW + g, y, zf, P)) continue; ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); }
        ctx.stroke();
        ctx.fillStyle = "rgba(0,0,0,0.38)";
        for (const tp of S.ties) { const tx = tp[0] + (side ? g / 2 : -g / 2); if ((side === 0) !== (tp[0] < 0)) continue; if (!proj(tx, tp[1] + (side ? -sh / 2 : sh / 2), zf, P)) continue; ctx.fillRect(P.x - 1.3, P.y - 1.3, 2.6, 2.6); }
        // hot veins spreading out of the fault
        for (const vn of S.veins[side]) {
          ctx.strokeStyle = "rgba(" + accS + "," + clamp(core * 0.55 - 0.05, 0, 0.9) + ")"; ctx.lineWidth = 1.4; ctx.beginPath(); let st = false;
          for (const [d, y] of vn) { const k = clamp(Math.round((y - GY) / (TOP - GY) * J), 0, J); if (!proj(X[k] + (side ? d : -d), Y[k] + (y - S.ys[k]), zf, P)) continue; st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; }
          ctx.stroke();
        }
        ctx.restore();
        // lit edge of the fault
        ctx.strokeStyle = "rgba(" + accS + "," + clamp(0.25 + core * 0.6, 0, 1) + ")"; ctx.lineWidth = 1.6; ctx.beginPath(); let st = false;
        for (let k = 0; k < K; k++) { if (!proj(X[k], Y[k], zf, P)) { st = false; continue; } st ? ctx.lineTo(P.x, P.y) : ctx.moveTo(P.x, P.y); st = true; }
        ctx.stroke();
        // slab top and outer end, for when the camera swings round
        if (cam.y > Math.max(oty, Y[K - 1])) { WP4[0] = otx; WP4[1] = oty; WP4[2] = -D; WP4[3] = X[K - 1]; WP4[4] = Y[K - 1]; WP4[5] = -D; WP4[6] = X[K - 1]; WP4[7] = Y[K - 1]; WP4[8] = D; WP4[9] = otx; WP4[10] = oty; WP4[11] = D; quad(WP4, cs(0.5), cs(0.5), 0.7); }
        if (side === 0 ? cam.x < obx : cam.x > obx) { WP4[0] = obx; WP4[1] = oby; WP4[2] = -D; WP4[3] = obx; WP4[4] = oby; WP4[5] = D; WP4[6] = otx; WP4[7] = oty; WP4[8] = D; WP4[9] = otx; WP4[10] = oty; WP4[11] = -D; quad(WP4, cs(0.2), cs(0.2), 0.7); }
      };
      half(0); half(1);
      ctx.globalAlpha = 1;

      // ---- spawn + simulate rubble, sparks, dust ----
      const cx0 = 0, cy0 = (TOP + GY) / 2;
      const spawnChunk = (big) => {
        if (S.chunks.length > 90) return;
        const side = Math.random() < 0.5 ? -1 : 1, y = lerp(GY + 1, TOP, Math.random());
        const n = 5 + ((Math.random() * 3) | 0);
        S.chunks.push({ x: side * (g / 2 + Math.random() * 1.2), y, z: (Math.random() - 0.5) * 4.4, vx: side * (1.5 + Math.random() * 6) * (0.6 + S.subS), vy: 1 + Math.random() * 8 * (0.5 + S.subS), vz: -(Math.random() * 7) + (Math.random() - 0.5) * 3,
          size: big ? 0.45 + Math.random() * 0.6 : 0.16 + Math.random() * 0.28, n, rad: Array.from({ length: n }, () => 0.6 + Math.random() * 0.6), rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 6, tone: 0.8 + Math.random() * 0.5, hot: 0.4 + Math.random() * 0.5, life: 1, rest: 0 });
      };
      if (hit) { const nn = 6 + Math.floor(S.subS * 10 * cfg.beatPulse); for (let i = 0; i < nn; i++) spawnChunk(Math.random() < 0.4); for (let i = 0; i < 26 + hi * 30; i++) spawnSpark(S, (Math.random() - 0.5) * g, lerp(GY, TOP, Math.random()), (Math.random() - 0.5) * 3); for (let i = 0; i < 4; i++) S.puffs.push({ x: (Math.random() - 0.5) * (g + 4), y: GY + 0.4, z: (Math.random() - 0.5) * 4, vy: 1 + Math.random() * 2.5, vx: (Math.random() - 0.5) * 3, r: 1.5, life: 1, hot: 0.4 }); }
      S.rubAcc = (S.rubAcc || 0) + dt * (mid * 9 + S.midT * 12) * (0.4 + 0.6 * wob);
      while (S.rubAcc > 1) { S.rubAcc--; spawnChunk(false); }
      S.spkAcc = (S.spkAcc || 0) + dt * hi * 140;
      while (S.spkAcc > 1) { S.spkAcc--; spawnSpark(S, (Math.random() - 0.5) * g, lerp(GY, TOP, Math.random()), (Math.random() - 0.5) * 3); }

      for (let i = S.chunks.length - 1; i >= 0; i--) {
        const c = S.chunks[i];
        c.vy -= 16 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.rot += c.vr * dt * (0.5 + mid * 2); c.hot = Math.max(0, c.hot - dt * 0.7);
        if (c.y < GY + c.size * 0.5) {
          if (c.vy < -6 && S.puffs.length < 40) S.puffs.push({ x: c.x, y: GY + 0.3, z: c.z, vy: 0.8, vx: (Math.random() - 0.5) * 2, r: 0.8, life: 0.8, hot: 0 });
          c.y = GY + c.size * 0.5; c.vy *= -0.28; c.vx *= 0.55; c.vz *= 0.55; c.vr *= 0.5; if (Math.abs(c.vy) < 1.2) { c.vy = 0; c.rest += dt; }
        }
        if (c.rest > 2.5) c.life -= dt * 0.8;
        if (c.life <= 0 || c.z < -30 || Math.abs(c.x) > 60) S.chunks.splice(i, 1);
      }
      for (let i = S.puffs.length - 1; i >= 0; i--) { const p = S.puffs[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 2.2; p.life -= dt * 0.55; p.vy *= 0.985; if (p.life <= 0) S.puffs.splice(i, 1); }
      for (let i = S.sparks.length - 1; i >= 0; i--) {
        const s = S.sparks[i]; s.px = s.x; s.py = s.y; s.pz = s.z; s.vy -= 22 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.life -= dt / s.dur;
        if (s.y < GY) { s.y = GY; s.vy *= -0.3; s.vx *= 0.6; }
        if (s.life <= 0) S.sparks.splice(i, 1);
      }

      // rubble in front
      for (const c of S.chunks) if (c.z <= 0.4) drawChunk(c);
      ctx.globalAlpha = 1;

      // ---- bloom: the core lights everything near it ----
      if (proj(0, cy0, 0.6, P)) {
        const pxx = P.x, pyy = P.y, rr = (7 + g * 1.6) * P.s * (0.5 + 0.5 * core);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        const bg2 = ctx.createRadialGradient(pxx, pyy, 0, pxx, pyy, rr);
        bg2.addColorStop(0, "rgba(" + accS + "," + clamp(0.1 + core * 0.3, 0, 0.5) + ")"); bg2.addColorStop(1, "rgba(" + accS + ",0)");
        ctx.fillStyle = bg2; ctx.fillRect(pxx - rr, pyy - rr, rr * 2, rr * 2);
        ctx.restore();
      }

      // dust clouds: grey, lit orange from within when near the core
      for (const p of S.puffs) {
        if (!proj(p.x, p.y, p.z, P)) continue;
        const r = p.r * P.s; if (r < 2) continue;
        const a = clamp(p.life, 0, 1) * 0.5;
        ctx.globalAlpha = a; ctx.drawImage(puffSprite(0), P.x - r, P.y - r, r * 2, r * 2);
        if (core > 0.2) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a * clamp(core * 0.5 - Math.abs(p.x) * 0.03, 0, 0.7) + p.hot * 0.1; ctx.drawImage(puffSprite(1), P.x - r, P.y - r, r * 2, r * 2); ctx.globalCompositeOperation = "source-over"; }
      }
      ctx.globalAlpha = 1;
      // fine airborne dust, thickest on the highs
      ctx.fillStyle = "rgb(214,206,198)";
      for (const m of S.motes) {
        m.y += m.v * dt * 0.8; m.x += Math.sin(clock * 0.4 + m.v * 9) * dt * 0.5; if (m.y > 14) m.y = GY;
        if (!proj(m.x, m.y, m.z, P)) continue;
        const nearGlow = clamp(1 - Math.hypot(m.x, m.y - cy0) / 14, 0, 1);
        ctx.globalAlpha = clamp((0.08 + 0.7 * hi) * (0.4 + nearGlow), 0, 0.85);
        ctx.fillRect(P.x, P.y, Math.max(1, 0.05 * P.s * m.v), Math.max(1, 0.05 * P.s * m.v));
      }
      // sparks (additive, with streaks)
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (const s of S.sparks) {
        if (!proj(s.x, s.y, s.z, P)) continue;
        const x1 = P.x, y1 = P.y, ps = P.s;
        if (!proj(s.px, s.py, s.pz, P)) continue;
        const l = clamp(s.life, 0, 1);
        ctx.strokeStyle = l > 0.55 ? "rgba(255,240,208," + l + ")" : "rgba(" + accS + "," + l * 1.3 + ")"; ctx.lineWidth = Math.max(1, 0.05 * ps * s.w);
        ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(x1, y1); ctx.stroke();
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      if (S.kick > 0.05) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.09 * S.kick * cfg.beatPulse; ctx.fillStyle = "rgb(" + accS + ")"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      brutalFinish(0.6);
    }
    function spawnSpark(S, x, y, z) {
      if (S.sparks.length > 220) return;
      const dir = Math.random() < 0.5 ? -1 : 1;
      S.sparks.push({ x, y, z, px: x, py: y, pz: z, vx: dir * (2 + Math.random() * 14), vy: 3 + Math.random() * 14, vz: -(Math.random() * 11) + (Math.random() - 0.5) * 4, life: 1, dur: 0.45 + Math.random() * 0.9, w: 0.5 + Math.random() * 0.9 });
    }


    // ---------- MARCHING BAND: stadium lights / drum & brass / toy field ----------
    // ---------- STADIUM LIGHTS: top-down arena, glowing grid, a few hundred performers in morphing symmetric formations ----------
    const BS_HX = 21, BS_HZ = 12;
    const bsQd = new Array(12);
    const bsA = (c, a) => "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")";
    const bsRgb = (c) => "rgb(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + ")";
    function bsQuad(x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, fill, stroke, w) {
      bsQd[0] = x0; bsQd[1] = y0; bsQd[2] = z0; bsQd[3] = x1; bsQd[4] = y1; bsQd[5] = z1;
      bsQd[6] = x2; bsQd[7] = y2; bsQd[8] = z2; bsQd[9] = x3; bsQd[10] = y3; bsQd[11] = z3;
      return quad(bsQd, fill, stroke, w);
    }
    // seven symmetric formations; every one is sorted by angle so performer i keeps roughly the same bearing
    // from formation to formation (transitions then sweep around instead of criss-crossing the field)
    function bsForms(n) {
      const RX = 18.6, RZ = 10.6, gen = [];
      const rect = (hx, hz, u) => {
        let d = u * 4 * (hx + hz);
        if (d < 2 * hx) return [-hx + d, -hz];
        d -= 2 * hx; if (d < 2 * hz) return [hx, -hz + d];
        d -= 2 * hz; if (d < 2 * hx) return [hx - d, hz];
        d -= 2 * hx; return [-hx, hz - d];
      };
      { const p = []; let idx = 0; // 0: concentric rings
        for (let r = 0; r < 4; r++) {
          const cnt = r === 3 ? n - idx : Math.round(n * (r + 1) / 10), rad = (r + 1) / 4;
          for (let j = 0; j < cnt; j++) { const a = j / cnt * TAU + r * 0.5; p.push([Math.cos(a) * rad * RX, Math.sin(a) * rad * RZ]); }
          idx += cnt;
        }
        gen.push(p); }
      { const p = [], arms = 4, per = Math.ceil(n / arms); // 1: four-arm spiral
        for (let i = 0; i < n; i++) {
          const arm = i % arms, s = (Math.floor(i / arms) + 0.5) / per, rad = 0.1 + 0.9 * s, a = arm * TAU / arms + s * TAU * 0.85;
          p.push([Math.cos(a) * rad * RX, Math.sin(a) * rad * RZ]);
        }
        gen.push(p); }
      { const p = [], rows = 8, per = Math.ceil(n / rows); // 2: mirrored waves
        for (let i = 0; i < n; i++) {
          const row = Math.floor(i / per), col = i % per, rk = row >> 1, sg = row & 1 ? 1 : -1;
          const x = (col / Math.max(1, per - 1) - 0.5) * 2 * RX, z0 = (rk + 0.55) / 4 * RZ * 0.9;
          p.push([x, sg * clamp(z0 + 1.5 * Math.sin(x * 0.34 + rk * 0.9), 0.5, RZ)]);
        }
        gen.push(p); }
      { const p = [], rays = 8, per = Math.ceil(n / rays); // 3: starburst
        for (let i = 0; i < n; i++) {
          const ray = i % rays, s = (Math.floor(i / rays) + 0.6) / per, rad = 0.08 + 0.92 * s, a = ray * TAU / rays + 0.2;
          p.push([Math.cos(a) * rad * RX, Math.sin(a) * rad * RZ]);
        }
        gen.push(p); }
      { const p = []; let idx = 0; // 4: concentric rectangles
        for (let k = 0; k < 4; k++) {
          const cnt = k === 3 ? n - idx : Math.round(n * (k + 1) / 10), hx = (k + 1) / 4 * RX, hz = (k + 1) / 4 * RZ;
          for (let j = 0; j < cnt; j++) p.push(rect(hx, hz, (j + 0.5) / cnt));
          idx += cnt;
        }
        gen.push(p); }
      { const p = [], cnt = Math.ceil(n / 2); // 5: interlocked circles
        for (let i = 0; i < n; i++) {
          const side = i & 1 ? 1 : -1, a = (i >> 1) / cnt * TAU;
          p.push([side * RX * 0.34 + Math.cos(a) * RZ * 0.96, Math.sin(a) * RZ * 0.96]);
        }
        gen.push(p); }
      { const p = [], cols = Math.ceil(Math.sqrt(n * RX / RZ)), rows = Math.ceil(n / cols), dx = 2 * RX / cols, dz = 2 * RZ / rows; // 6: lattice
        for (let i = 0; i < n; i++) {
          const r = Math.floor(i / cols), c = i % cols;
          p.push([clamp((c - (cols - 1) / 2) * dx + (r & 1 ? dx * 0.25 : -dx * 0.25), -RX, RX), (r - (rows - 1) / 2) * dz]);
        }
        gen.push(p); }
      return gen.map((p) => {
        p.sort((a, b) => (Math.atan2(a[1] / RZ, a[0] / RX) - Math.atan2(b[1] / RZ, b[0] / RX)) || (Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])));
        const x = new Float32Array(n), z = new Float32Array(n);
        for (let i = 0; i < n; i++) { x[i] = p[i][0]; z[i] = p[i][1]; }
        return { x, z };
      });
    }
    function bsBuild(n) {
      const forms = bsForms(n), f32 = () => new Float32Array(n);
      const S = { n, forms, ia: 0, ib: 0, p: 1, bar: -1, dir: 1, seq: [0, 3, 1, 5, 2, 4, 6], si: 0, step: 0, sw: 0, sweepFlip: 1,
        fx: f32(), fz: f32(), bx: f32(), bz: f32(), tx: f32(), tz: f32(), ty: f32(), px: f32(), pz: f32(),
        sx: f32(), sy: f32(), sr: f32(), sd: f32(), tsx: f32(), tsy: f32(), tok: new Uint8Array(n),
        sec: new Uint8Array(n), flash: f32(), bA: f32(), bB: f32(), ph: f32(), order: [], rings: [], streaks: [], crowd: [], bgSeed: Math.random() * 99, cool: 0 };
      for (let i = 0; i < n; i++) {
        S.fx[i] = S.bx[i] = S.tx[i] = S.px[i] = forms[0].x[i]; S.fz[i] = S.bz[i] = S.tz[i] = S.pz[i] = forms[0].z[i];
        S.sec[i] = i % 9 === 0 ? 2 : (Math.floor(i * 8 / n) & 1);
        S.ph[i] = hash1(i + 3.1) * 0.5; S.order.push(i);
      }
      for (let side = 0; side < 4; side++) for (let k = 0; k < 3; k++) for (let j = 0; j < 22; j++) {
        const o = 1.4 + 3 * k, u = hash1(side * 91 + k * 13 + j * 3.7), v = hash1(side * 17 + k * 29 + j * 5.3);
        const yk = [0.9, 1.9, 3.1][k] + 0.12;
        let x, z;
        if (side < 2) { x = (side ? -1 : 1) * (BS_HX + o + 0.2 + u * 2.6); z = (v * 2 - 1) * (BS_HZ + o + 2.4); }
        else { z = (side === 2 ? 1 : -1) * (BS_HZ + o + 0.2 + u * 2.6); x = (v * 2 - 1) * (BS_HX + o); }
        S.crowd.push({ x, y: yk, z, p: v * 6.28, h: u, c: (j + k) % 3 });
      }
      return S;
    }

    function sceneBandStadium(t, dt) {
      const n = Math.round(clamp(120 + cfg.density * 2.8, 120, 400));
      const S = stateFor("bs|" + n, () => bsBuild(n));
      const F = freqRanges();
      const amp = cfg.amp, kick = A.drive * cfg.beatPulse, glow = cfg.glow;
      const pal = pal3(), C0 = pal[0], C1 = pal[1], C2 = pal[2];
      const bg = bgRgb();
      const HX = BS_HX, HZ = BS_HZ;
      dt = Math.min(dt, 0.05);

      // ----- camera -----
      const cm = cfg.bandCam;
      if (cm === "major") {
        orbitCam(1.5708 + Math.sin(clock * 0.35) * 0.3 * (cfg.orbit !== 0 ? 1 : 0) + view.yawOff, 0.36 + view.pitchOff, 26 * (1 - kick * 0.04 * cfg.camShake)); camPrep(false);
      } else if (cm === "iso") setOrbit(0.72, 54, 0.5);
      else if (cm === "orbit") setOrbit(0.5, 52, 0);
      else { orbitCam(clock * cfg.orbit + view.yawOff, 1.38 + view.pitchOff, 47 * (1 - kick * 0.04 * cfg.camShake)); camPrep(false); }

      // ----- formation + bar clock -----
      const live = cfg.audioSource === "live" && liveOk();
      const barIdx = !live && analysis && analysis.bars && analysis.bars.length ? findIndex(analysis.bars, (Spicetify.Player.getProgress() || 0) / 1000) : Math.floor(Math.max(0, A.beatIdx) / 4);
      if (S.bar < 0) S.bar = barIdx;
      else if (barIdx !== S.bar) {
        S.bar = barIdx;
        S.fx.set(S.bx); S.fz.set(S.bz);
        S.ia = S.ib; S.si = (S.si + 1) % S.seq.length; S.ib = S.seq[S.si]; S.p = 0; S.dir = -S.dir;
      }
      const dur = Math.max(0.6, A.beatDur * 3);
      if (playingNow) S.p = Math.min(1, S.p + dt / dur * (0.55 + F.mid * 1.4));
      const e = ss(S.p), swirl = Math.sin(e * Math.PI) * 0.6 * S.dir;
      const cs = Math.cos(swirl), sn = Math.sin(swirl);
      const tgx = S.forms[S.ib].x, tgz = S.forms[S.ib].z;
      if (playingNow) { S.step += dt * (A.bpm / 60) * cfg.speed; S.sw += dt * (0.5 + F.mid * 1.3) * cfg.speed; }
      const stepA = 0.2 + F.mid * 0.9 * amp, breathe = 1 + F.sub * 0.045 * amp + kick * 0.03;

      // ----- shock rings (sub-bass) -----
      S.cool -= dt;
      if (F.subHit || (A.hit && F.sub > 0.3 && S.cool <= 0)) { if (S.rings.length < 5) S.rings.push({ r: 0.5, a: 0.5 + Math.min(0.9, F.sub) * 0.7 }); S.cool = 0.2; }
      for (let k = S.rings.length - 1; k >= 0; k--) { const r = S.rings[k]; r.r += dt * 17 * cfg.speed * (0.7 + F.sub * 0.6); r.a -= dt * 0.5; if (r.a <= 0 || r.r > 36) S.rings.splice(k, 1); }

      // ----- sweeps (mid) -----
      const aA = S.sw * 0.38, aB = aA + 1.3;
      const nAx = Math.cos(aA), nAz = Math.sin(aA), nBx = Math.cos(aB), nBz = Math.sin(aB);
      const oA = Math.sin(S.sw * 0.8) * 14, oB = Math.sin(S.sw * 0.8 + 2.4) * 14;
      const gainM = clamp(0.22 + 0.85 * F.mid + 0.9 * F.midT, 0, 1.25) * clamp(amp, 0.3, 1.5);

      // ----- performers: positions, lift, trails, boosts -----
      for (let i = 0; i < n; i++) {
        let x = lerp(S.fx[i], tgx[i], e), z = lerp(S.fz[i], tgz[i], e);
        S.bx[i] = x; S.bz[i] = z;
        if (swirl !== 0) { const u = x / 18.6, v = z / 10.6; x = (u * cs - v * sn) * 18.6; z = (u * sn + v * cs) * 10.6; }
        x = x * breathe + Math.sin(clock * 1.4 + i * 0.37) * 0.1; z = z * breathe;
        const bob = Math.abs(Math.sin((S.step + S.ph[i]) * Math.PI));
        let lift = 0;
        for (let k = 0; k < S.rings.length; k++) { const d = Math.hypot(x, z) - S.rings[k].r; lift += Math.exp(-d * d / 1.9) * S.rings[k].a; }
        S.tx[i] = x; S.tz[i] = z; // current world pos (tail handled below)
        const y = bob * 0.4 * stepA + lift * 0.9 + 0.35;
        S.sd[i] = y; // stash height; recycled to depth after projection
        // tail position lags behind the head (longer when highs are loud)
        const kk = 1 - Math.exp(-dt * (13 - 8 * clamp(F.hi, 0, 1)));
        S.px[i] += (x - S.px[i]) * kk; S.pz[i] += (z - S.pz[i]) * kk;
        const dA = x * nAx + z * nAz - oA, dB = x * nBx + z * nBz - oB;
        S.bA[i] = Math.exp(-dA * dA / 5.8) * gainM; S.bB[i] = Math.exp(-dB * dB / 5.8) * gainM;
        S.flash[i] = Math.max(0, S.flash[i] - dt * 6.5);
      }
      // transient flashes (highs)
      if (playingNow && F.hiT > 0.12) { const c = Math.min(30, Math.floor(F.hiT * 22 * amp) + 1); for (let q = 0; q < c; q++) S.flash[(Math.random() * n) | 0] = 1; }
      // high-speed streaks (highs)
      if (playingNow && S.streaks.length < 26 && Math.random() < dt * (3 + F.hi * 60 * amp)) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        S.streaks.push({ x: -dir * (HX + 4), z: (Math.random() * 2 - 1) * HZ, v: dir * (50 + Math.random() * 60), len: 4 + Math.random() * 6, a: 0.5 + Math.random() * 0.5 });
      }
      for (let k = S.streaks.length - 1; k >= 0; k--) { const s = S.streaks[k]; s.x += s.v * dt; if (Math.abs(s.x) > HX + 14) S.streaks.splice(k, 1); }

      // ================= paint =================
      ctx.globalAlpha = 1; ctx.fillStyle = cfg.bgColor; ctx.fillRect(0, 0, W, H);
      let g = ctx.createRadialGradient(W / 2, H * 0.5, 0, W / 2, H * 0.5, Math.max(W, H) * 0.75);
      g.addColorStop(0, bsA(C0, 0.14 + F.sub * 0.14)); g.addColorStop(0.5, bsA(C2, 0.04)); g.addColorStop(1, bsA(bg, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.lineJoin = "round"; ctx.lineCap = "round";

      // stands (inner risers + treads, only the faces that face the camera) and the crowd's lights
      const riserC = rgbStr(mixArr(bg, [20, 26, 48], 0.85)), treadC = rgbStr(mixArr(bg, [30, 38, 66], 0.8));
      const yT = [0.9, 1.9, 3.1];
      for (let k = 2; k >= 0; k--) {
        const o = 1.4 + 3 * k, yk = yT[k], yp = k ? yT[k - 1] : 0, ez = HZ + o + 2.4, ex = HX + o;
        const ledA = clamp(0.35 + F.mid * 0.5 + F.midT * 0.7, 0, 1), led = k === 1 ? C2 : C1;
        ctx.globalAlpha = 1;
        // +x / -x (faces toward the field centre)
        for (let sd = -1; sd <= 1; sd += 2) {
          const xf = sd * (HX + o);
          if (sd * cam.x < HX + o) bsQuad(xf, yp, -ez, xf, yp, ez, xf, yk, ez, xf, yk, -ez, riserC, null, 0);
          if (cam.y > yk) bsQuad(xf, yk, -ez, xf, yk, ez, xf + sd * 3, yk, ez, xf + sd * 3, yk, -ez, treadC, null, 0);
          const zf = sd * (HZ + o);
          if (sd * cam.z < HZ + o) bsQuad(-ex, yp, zf, ex, yp, zf, ex, yk, zf, -ex, yk, zf, riserC, null, 0);
          if (cam.y > yk) bsQuad(-ex, yk, zf, ex, yk, zf, ex, yk, zf + sd * 3, -ex, yk, zf + sd * 3, treadC, null, 0);
        }
        // LED strips along the riser lips
        ctx.strokeStyle = bsRgb(led); ctx.lineWidth = 1.5; ctx.globalAlpha = ledA * 0.9;
        ctx.beginPath();
        for (let sd = -1; sd <= 1; sd += 2) {
          if (proj(sd * (HX + o), yk, -ez, P)) { const ax = P.x, ay = P.y; if (proj(sd * (HX + o), yk, ez, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
          if (proj(-ex, yk, sd * (HZ + o), P)) { const ax = P.x, ay = P.y; if (proj(ex, yk, sd * (HZ + o), P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } }
        }
        ctx.stroke();
      }
      for (let i = 0; i < S.crowd.length; i++) {
        const c = S.crowd[i];
        if (!proj(c.x, c.y, c.z, P)) continue;
        ctx.globalAlpha = clamp(0.12 + 0.5 * Math.max(0, Math.sin(t * (0.8 + c.h * 2.5) + c.p)) + F.hiT * 0.7 * c.h, 0, 1);
        ctx.fillStyle = bsRgb(c.c === 0 ? C2 : c.c === 1 ? C1 : [235, 240, 255]);
        const sz = Math.max(1.2, P.s * 0.09);
        ctx.fillRect(P.x - sz / 2, P.y - sz / 2, sz, sz);
      }

      // field: slab sides, dark turf, mown stripes
      ctx.globalAlpha = 1;
      const turf = mixArr(bg, [12, 30, 44], 0.75), turf2 = mixArr(turf, C0, 0.06 + F.sub * 0.04);
      const slabC = rgbStr(mixArr(bg, [14, 18, 30], 0.8));
      if (cam.z < -HZ) bsQuad(-HX, -0.8, -HZ, HX, -0.8, -HZ, HX, 0, -HZ, -HX, 0, -HZ, slabC, null, 0);
      if (cam.z > HZ) bsQuad(-HX, -0.8, HZ, HX, -0.8, HZ, HX, 0, HZ, -HX, 0, HZ, slabC, null, 0);
      if (cam.x < -HX) bsQuad(-HX, -0.8, -HZ, -HX, -0.8, HZ, -HX, 0, HZ, -HX, 0, -HZ, slabC, null, 0);
      if (cam.x > HX) bsQuad(HX, -0.8, -HZ, HX, -0.8, HZ, HX, 0, HZ, HX, 0, -HZ, slabC, null, 0);
      bsQuad(-HX, 0, -HZ, HX, 0, -HZ, HX, 0, HZ, -HX, 0, HZ, rgbStr(turf), null, 0);
      const ST = 10, sw = 2 * HX / ST, stripeC = rgbStr(turf2);
      for (let k = 0; k < ST; k += 2) bsQuad(-HX + k * sw, 0, -HZ, -HX + (k + 1) * sw, 0, -HZ, -HX + (k + 1) * sw, 0, HZ, -HX + k * sw, 0, HZ, stripeC, null, 0);

      // pooled glow under the formation (pulses with the sub-bass)
      if (proj(0, 0, 0, P)) {
        const pcx = P.x, pcy = P.y, pr = 20 * P.s, ky = clamp(Math.sin(Math.max(0.12, -cam.pitch)), 0.18, 1);
        ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.translate(pcx, pcy); ctx.scale(1, ky);
        g = ctx.createRadialGradient(0, 0, 0, 0, 0, pr);
        g.addColorStop(0, bsA(C0, 0.05 + F.sub * 0.3 * amp + kick * 0.1)); g.addColorStop(1, bsA(C0, 0));
        ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, pr, 0, TAU); ctx.fill();
        ctx.restore();
      }

      // glowing grid: yard lines, cross lines, boundary, centre circle, diamond + inner frame
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const gA = clamp(0.14 + F.sub * 0.62 * amp + kick * 0.12, 0, 1);
      const seg = (x0, z0, x1, z1) => { if (proj(x0, 0.02, z0, P)) { const ax = P.x, ay = P.y; if (proj(x1, 0.02, z1, P)) { ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); } } };
      for (let pass = 0; pass < 2; pass++) {
        if (pass === 1 && glow <= 0) break;
        const wb = pass ? 1 + glow * 0.32 : 1 + F.sub * 1.4, al = pass ? gA * 0.22 : gA;
        ctx.lineWidth = wb * Math.max(0.7, cfg.lineWidth * 0.7);
        ctx.strokeStyle = bsA(C1, al); ctx.globalAlpha = 1; ctx.beginPath();
        for (let k = -5; k <= 5; k++) seg(k * 4.2, -HZ, k * 4.2, HZ);
        for (let k = -3; k <= 3; k++) seg(-HX, k * 4, HX, k * 4);
        ctx.stroke();
        ctx.strokeStyle = bsA(C0, Math.min(1, al * 1.5)); ctx.beginPath();
        for (let k = 0; k < 64; k++) { const a0 = k / 64 * TAU, a1 = (k + 1) / 64 * TAU; seg(Math.cos(a0) * 5.2, Math.sin(a0) * 5.2, Math.cos(a1) * 5.2, Math.sin(a1) * 5.2); }
        seg(-HX * 0.5, -HZ * 0.5, HX * 0.5, -HZ * 0.5); seg(HX * 0.5, -HZ * 0.5, HX * 0.5, HZ * 0.5); seg(HX * 0.5, HZ * 0.5, -HX * 0.5, HZ * 0.5); seg(-HX * 0.5, HZ * 0.5, -HX * 0.5, -HZ * 0.5);
        ctx.stroke();
        ctx.strokeStyle = bsA(C2, Math.min(1, al * 0.9)); ctx.beginPath();
        seg(0, -HZ, HX, 0); seg(HX, 0, 0, HZ); seg(0, HZ, -HX, 0); seg(-HX, 0, 0, -HZ);
        ctx.stroke();
        ctx.strokeStyle = bsA(C1, Math.min(1, al * 2.1)); ctx.lineWidth *= 1.9; ctx.beginPath();
        seg(-HX, -HZ, HX, -HZ); seg(HX, -HZ, HX, HZ); seg(HX, HZ, -HX, HZ); seg(-HX, HZ, -HX, -HZ);
        ctx.stroke();
      }
      // sweeping light bands (crimson + gold) across the ranks
      const band = (nx, nz, off, c) => {
        const tx = -nz, tz = nx;
        for (let k = 0; k < 3; k++) {
          const w = [3.8, 2.3, 1.1][k];
          const p0x = nx * (off - w) - tx * 40, p0z = nz * (off - w) - tz * 40, p1x = nx * (off + w) - tx * 40, p1z = nz * (off + w) - tz * 40;
          const p2x = nx * (off + w) + tx * 40, p2z = nz * (off + w) + tz * 40, p3x = nx * (off - w) + tx * 40, p3z = nz * (off - w) + tz * 40;
          bsQuad(p0x, 0.03, p0z, p1x, 0.03, p1z, p2x, 0.03, p2z, p3x, 0.03, p3z, bsA(c, (0.025 + 0.09 * gainM) * (k + 1) * 0.6), null, 0);
        }
      };
      ctx.globalAlpha = 1; band(nAx, nAz, oA, C0); band(nBx, nBz, oB, C1);
      // shock rings
      for (const r of S.rings) {
        for (let pass = 0; pass < 2; pass++) {
          ctx.strokeStyle = bsA(pass ? C2 : C0, pass ? Math.min(1, r.a * 0.95) : Math.min(1, r.a * 0.4));
          ctx.lineWidth = pass ? 1.6 : 5 + glow * 0.2; ctx.beginPath();
          for (let k = 0; k <= 72; k++) { const a = k / 72 * TAU; if (!proj(Math.cos(a) * r.r, 0.04, Math.sin(a) * r.r, P)) continue; if (k === 0) ctx.moveTo(P.x, P.y); else ctx.lineTo(P.x, P.y); }
          ctx.stroke();
        }
      }
      ctx.restore();

      // lyrics / text sit in the background: above the turf, behind the band
      ctx.globalAlpha = 1;
      if (!cfg.textFront) { drawBgText(); drawLyrics((Spicetify.Player.getProgress() || 0) / 1000); }

      // ----- project the band -----
      const ord = S.order;
      for (let i = 0; i < n; i++) {
        const y = S.sd[i];
        if (proj(S.tx[i], y, S.tz[i], P)) { S.sx[i] = P.x; S.sy[i] = P.y; S.sr[i] = P.s * 0.47 * (1 + (y - 0.35) * 0.14); S.sd[i] = P.z; } else S.sr[i] = -1;
        S.tok[i] = proj(S.px[i], 0.3, S.pz[i], P) ? 1 : 0; S.tsx[i] = P.x; S.tsy[i] = P.y;
      }
      if (cm !== "top") ord.sort((a, b) => S.sd[b] - S.sd[a]);
      const secC = [mixArr(C0, [0, 0, 0], 0.12), C1, mixArr(C1, [255, 255, 255], 0.72)];

      // trails: light motion blur (section colours) + electric cyan sparks (highs)
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (let sc = 0; sc < 3; sc++) {
        ctx.strokeStyle = bsA(secC[sc], 0.38); ctx.lineWidth = Math.max(1.5, S.sr[0] * 0.8 > 0 ? S.sr[0] * 0.8 : 3); ctx.beginPath();
        for (let q = 0; q < n; q++) { const i = ord[q]; if (S.sec[i] !== sc || S.sr[i] < 0 || !S.tok[i]) continue; if (Math.abs(S.tsx[i] - S.sx[i]) + Math.abs(S.tsy[i] - S.sy[i]) < 2) continue; ctx.moveTo(S.tsx[i], S.tsy[i]); ctx.lineTo(S.sx[i], S.sy[i]); }
        ctx.stroke();
      }
      const cyA = clamp(0.08 + F.hi * 1.1 * amp + F.hiT * 0.8, 0, 0.95);
      ctx.strokeStyle = bsA(C2, cyA); ctx.lineWidth = Math.max(1, S.sr[0] * 0.28); ctx.beginPath();
      for (let q = 0; q < n; q++) { const i = ord[q]; if (S.sr[i] < 0 || !S.tok[i]) continue; const dx = S.sx[i] - S.tsx[i], dy = S.sy[i] - S.tsy[i]; if (Math.abs(dx) + Math.abs(dy) < 2) continue; ctx.moveTo(S.sx[i] - dx * (1.4 + F.hi * 1.5), S.sy[i] - dy * (1.4 + F.hi * 1.5)); ctx.lineTo(S.sx[i], S.sy[i]); }
      ctx.stroke();
      ctx.restore();

      // ----- performers: soft shadow, body, head -----
      ctx.globalAlpha = 0.34; ctx.fillStyle = "#000"; ctx.beginPath();
      for (let q = 0; q < n; q++) { const i = ord[q]; const r = S.sr[i]; if (r < 0) continue; ctx.moveTo(S.sx[i] + r * 1.05 + r * 0.22, S.sy[i] + r * 0.3); ctx.arc(S.sx[i] + r * 0.22, S.sy[i] + r * 0.3, r * 1.05, 0, TAU); }
      ctx.fill();
      ctx.globalAlpha = 1;
      for (let sc = 0; sc < 3; sc++) {
        ctx.fillStyle = rgbStr(secC[sc]); ctx.beginPath();
        for (let q = 0; q < n; q++) { const i = ord[q]; const r = S.sr[i]; if (S.sec[i] !== sc || r < 0) continue; ctx.moveTo(S.sx[i] + r, S.sy[i]); ctx.arc(S.sx[i], S.sy[i], r, 0, TAU); }
        ctx.fill();
        ctx.fillStyle = rgbStr(mixArr(secC[sc], [255, 255, 255], 0.55)); ctx.beginPath();
        for (let q = 0; q < n; q++) { const i = ord[q]; const r = S.sr[i]; if (S.sec[i] !== sc || r < 0) continue; ctx.moveTo(S.sx[i] - r * 0.1 + r * 0.5, S.sy[i] - r * 0.12); ctx.arc(S.sx[i] - r * 0.1, S.sy[i] - r * 0.12, r * 0.5, 0, TAU); }
        ctx.fill();
      }

      // lit ranks, flashes, streaks (additive)
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let q = 0; q < n; q++) {
        const i = ord[q], r = S.sr[i]; if (r < 0) continue;
        const a = S.bA[i], b = S.bB[i], f = S.flash[i];
        if (a > 0.06) { ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = bsRgb(C0); ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * 1.15, 0, TAU); ctx.fill(); if (glow > 0 && a > 0.3) { ctx.globalAlpha = a * 0.18; ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * 2.4, 0, TAU); ctx.fill(); } }
        if (b > 0.06) { ctx.globalAlpha = Math.min(1, b); ctx.fillStyle = bsRgb(C1); ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * 1.15, 0, TAU); ctx.fill(); if (glow > 0 && b > 0.3) { ctx.globalAlpha = b * 0.18; ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * 2.4, 0, TAU); ctx.fill(); } }
        if (f > 0.02) {
          ctx.globalAlpha = f; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * (0.5 + 0.7 * f), 0, TAU); ctx.fill();
          ctx.globalAlpha = f * 0.35; ctx.fillStyle = bsRgb(C2); ctx.beginPath(); ctx.arc(S.sx[i], S.sy[i], r * (1.6 + 1.6 * f), 0, TAU); ctx.fill();
          ctx.globalAlpha = f * 0.9; ctx.strokeStyle = bsRgb(C2); ctx.lineWidth = 1.2; ctx.beginPath();
          const L = r * (2 + 2.5 * f); ctx.moveTo(S.sx[i] - L, S.sy[i]); ctx.lineTo(S.sx[i] + L, S.sy[i]); ctx.moveTo(S.sx[i], S.sy[i] - L); ctx.lineTo(S.sx[i], S.sy[i] + L); ctx.stroke();
        }
      }
      ctx.lineCap = "round";
      for (const s of S.streaks) {
        if (!proj(s.x, 0.4, s.z, P)) continue; const ax = P.x, ay = P.y;
        if (!proj(s.x - Math.sign(s.v) * s.len, 0.4, s.z, P)) continue;
        const gr = ctx.createLinearGradient(ax, ay, P.x, P.y); gr.addColorStop(0, bsA(C2, s.a * 0.95)); gr.addColorStop(1, bsA(C2, 0));
        ctx.globalAlpha = 1; ctx.strokeStyle = gr; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke();
      }
      ctx.restore();

      // vignette
      ctx.globalAlpha = 1;
      g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.78);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.5)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    // ---------- DRUM & BRASS: close-up of a tensioned drumhead + brass bells under haze spotlights (navy / gold) ----------
    const BD_R = 8.5, BD_NR = 13, BD_NA = 56;
    function bdBuild() {
      const S = { rings: [], cool: 0, sw: 0, alt: 0, stk: [0, 0], hz: [], ph: 0, hv: new Float32Array((BD_NR + 1) * BD_NA), ord: [], key: [] };
      for (let i = 0; i < 150; i++) S.hz.push({ x: (Math.random() - 0.5) * 36, y: Math.random() * 14, z: (Math.random() - 0.5) * 36, p: Math.random() * 6.28, v: 0.2 + Math.random() * 0.5 });
      for (let i = 0; i < BD_NR * BD_NA; i++) S.ord.push(i);
      S.key = new Float32Array(BD_NR * BD_NA);
      return S;
    }
    // ---------- DRUM KIT: a full kit (kick, snare, toms, hi-hat, crash, ride); every piece answers to its own part of the spectrum ----------
    function kitBuild() { return { e: { kick: 0, snare: 0, t1: 0, t2: 0, ft: 0, hh: 0, crash: 0, ride: 0 }, cool: 0, sc: 0, tomN: 0, alt: 0, stk: [0, 0], tgt: ["snare", "t1"], hz: [], sw: 0 }; }
    const KIT = {
      kick: { c: [0, 3.5, 7], ax: [0, 0, 1], r: 3.4, len: 3.2 },
      snare: { c: [-3.7, 3.7, -2.6], ax: [0, -1, 0], r: 2.1, len: 1.1 },
      t1: { c: [-1.3, 6.9, 3.4], ax: [0, -1, 0], r: 1.55, len: 1.3 },
      t2: { c: [1.9, 6.7, 3.4], ax: [0, -1, 0], r: 1.7, len: 1.4 },
      ft: { c: [5.4, 3.7, -0.5], ax: [0, -1, 0], r: 2.3, len: 2.2 },
    };
    function sceneDrumKit(t, dt) {
      const S = stateFor("kit", kitBuild), F = freqRanges(), amp = cfg.amp, kick = A.drive * cfg.beatPulse;
      const pal = pal3(), C0 = pal[0], C1 = pal[1], C2 = pal[2];
      const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
      dt = Math.min(dt, 0.05); const E = S.e;
      for (const k in E) E[k] = Math.max(0, E[k] - dt * (k === "crash" || k === "ride" ? 1.4 : 5));
      S.cool -= dt; S.sc -= dt; S.sw += dt * (0.5 + F.mid * 1.5) * cfg.speed;
      if (F.subHit || (A.hit && F.sub > 0.3 && S.cool <= 0)) { E.kick = 1; S.cool = 0.16; if (F.sub > 0.85) E.crash = 1; }
      if (F.midT > 0.4 && S.sc <= 0) {
        S.sc = 0.14; S.tomN++;
        const which = F.mid > 0.65 && S.tomN % 3 === 0 ? ["t1", "t2", "ft"][(S.tomN / 3 | 0) % 3] : "snare";
        E[which] = 1; S.alt = 1 - S.alt; S.stk[S.alt] = 1; S.tgt[S.alt] = which;
      }
      if (F.hiT > 0.3) E.hh = 1; E.hh = Math.max(E.hh, F.hi * 0.55);
      if (F.hiT > 0.8 || (F.hi > 0.6 && Math.random() < 0.02)) E.ride = 1;
      S.stk[0] = Math.max(0, S.stk[0] - dt * 3.2); S.stk[1] = Math.max(0, S.stk[1] - dt * 3.2);
      setOrbit(0.46, 29, 0.2);
      ctx.globalCompositeOperation = "source-over";
      // haze + spotlight cones
      const g = ctx.createRadialGradient(W / 2, H * 0.6, 0, W / 2, H * 0.6, H * 0.95); g.addColorStop(0, bsA(mix(C0, C1, 0.12), 0.35)); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 3; b++) {
        const a0 = b * 2.094 + 0.5 + Math.sin(S.sw * 0.5 + b) * 0.3, tx = Math.cos(a0) * 3, tz = Math.sin(a0) * 3 + 2, sx = Math.cos(a0) * 16, sz = Math.sin(a0) * 16, sy = 24;
        const dx = tz - sz, dz = -(tx - sx), dl = Math.hypot(dx, dz) || 1, w2 = 3.2 + E.kick * 1.2, al = (0.05 + 0.1 * F.mid + 0.08 * E.kick) * clamp(amp, 0.3, 1.5);
        bsQuad(sx - dx / dl * 0.4, sy, sz - dz / dl * 0.4, sx + dx / dl * 0.4, sy, sz + dz / dl * 0.4, tx + dx / dl * w2, 0, tz + dz / dl * w2, tx - dx / dl * w2, 0, tz - dz / dl * w2, bsA(mix(C2, C1, 0.4), al), null, 0);
      }
      ctx.globalCompositeOperation = "source-over";
      // floor disc
      for (let q = 0; q < 40; q++) { const a0 = q / 40 * 6.283, a1 = (q + 1) / 40 * 6.283; bsQuad(0, 0, 2, Math.cos(a0) * 13, 0, 2 + Math.sin(a0) * 13, Math.cos(a1) * 13, 0, 2 + Math.sin(a1) * 13, 0, 0, 2, bsA(mix(C0, [0, 0, 0], 0.7), 0.6), null, 0); }
      const items = [];
      for (const k in KIT) { const d = KIT[k]; proj(d.c[0], d.c[1], d.c[2], P); items.push({ k, z: P.z, d }); }
      const cym = [
        { k: "hh", c: [-7, 4.4, -1.5], r: 1.7, tilt: 0.05, stand: 0 }, { k: "crash", c: [-4.6, 9.4, 4.5], r: 2.5, tilt: 0.25, stand: 0 }, { k: "ride", c: [7.4, 8, 3.2], r: 2.9, tilt: -0.18, stand: 0 },
      ];
      for (const c of cym) { proj(c.c[0], c.c[1], c.c[2], P); items.push({ k: c.k, z: P.z, cym: c }); }
      items.sort((a, b) => b.z - a.z);
      const drawDrum = (k, d) => {
        const e = E[k], u0 = d.ax[1] > 0.5 || d.ax[1] < -0.5 ? [1, 0, 0] : [0, 1, 0];
        let ux = d.ax[1] * u0[2] - d.ax[2] * u0[1], uy = d.ax[2] * u0[0] - d.ax[0] * u0[2], uz = d.ax[0] * u0[1] - d.ax[1] * u0[0];
        const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
        const vx = d.ax[1] * uz - d.ax[2] * uy, vy = d.ax[2] * ux - d.ax[0] * uz, vz = d.ax[0] * uy - d.ax[1] * ux;
        const r = d.r * (1 + e * 0.025), N = 26, H0 = d.c;
        const pt = (th, off, rr) => { const ca = Math.cos(th) * rr, sa = Math.sin(th) * rr; return [H0[0] + ux * ca + vx * sa + d.ax[0] * off, H0[1] + uy * ca + vy * sa + d.ax[1] * off, H0[2] + uz * ca + vz * sa + d.ax[2] * off]; };
        const body = mix(C0, [0, 0, 0], 0.25), hot = mix(C1, C2, e);
        for (let i = 0; i < N; i++) {
          const a0 = i / N * 6.283, a1 = (i + 1) / N * 6.283, am = (a0 + a1) / 2;
          const nx = ux * Math.cos(am) + vx * Math.sin(am), ny = uy * Math.cos(am) + vy * Math.sin(am), nz = uz * Math.cos(am) + vz * Math.sin(am);
          const pm = pt(am, 0, r);
          if (nx * (cam.x - pm[0]) + ny * (cam.y - pm[1]) + nz * (cam.z - pm[2]) <= 0) continue;
          const lit = clamp(0.35 + 0.5 * (nx * -0.4 + ny * 0.7 + nz * -0.5) + e * 0.3, 0.1, 1);
          const p0 = pt(a0, 0, r), p1 = pt(a1, 0, r), p2 = pt(a1, d.len, r), p3 = pt(a0, d.len, r);
          const sh = mix(body, C1, lit * 0.45 + (i % 4 === 0 ? 0.08 : 0));
          bsQuad(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], p3[0], p3[1], p3[2], bsRgb(sh), bsA(C1, 0.25), 0.7);
        }
        // head (the face towards the player)
        const hc = pt(0, 0, 0), fx = -d.ax[0], fy = -d.ax[1], fz = -d.ax[2];
        if (fx * (cam.x - hc[0]) + fy * (cam.y - hc[1]) + fz * (cam.z - hc[2]) > 0) {
          const ring = (rr, fill, stroke, lw) => { ctx.beginPath(); let ok = true; for (let i = 0; i <= N; i++) { const q = pt(i / N * 6.283, 0, rr); if (!proj(q[0], q[1], q[2], P)) { ok = false; break; } if (i) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); } if (!ok) return; if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
          ring(r, bsRgb(mix(mix(C0, [0, 0, 0], 0.2), C1, 0.12 + e * 0.45)), null, 0);
          for (let k2 = 1; k2 <= 4; k2++) ring(r * (k2 / 4.5) * (1 + 0.04 * Math.sin(clock * 30 - k2 * 1.3) * e), null, bsA(mix(C1, C2, e), 0.12 + e * 0.5 / k2), 1 + e);
          ring(r * (1.03 + (1 - e) * 0.5 * (e > 0.05 ? 1 : 0)), null, bsA(C2, e * 0.6), 2);
          ring(r * 1.02, null, bsA(hot, 0.95), 3 + e * 3);
          for (let i = 0; i < 8; i++) { const q = pt(i / 8 * 6.283, 0, r * 1.03); if (proj(q[0], q[1], q[2], P)) { ctx.fillStyle = bsA(C2, 0.9); ctx.fillRect(P.x - 1.5, P.y - 1.5, 3, 3); } }
        }
      };
      const drawCym = (c) => {
        const e = E[c.k], sh = Math.sin(clock * 38) * e * 0.12, N = 22;
        const nxv = Math.sin(c.tilt + sh), nyv = Math.cos(c.tilt + sh);
        if (c.k === "hh") { const q = proj(c.c[0], 0, c.c[2], P) ? [P.x, P.y] : null; if (q && proj(c.c[0], c.c[1] - 0.3, c.c[2], P)) { ctx.strokeStyle = bsA(C1, 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(P.x, P.y); ctx.stroke(); } }
        else if (proj(c.c[0], 0, c.c[2], P)) { const bx = P.x, by = P.y; if (proj(c.c[0], c.c[1] - 0.2, c.c[2], P)) { ctx.strokeStyle = bsA(C1, 0.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(P.x, P.y); ctx.stroke(); } }
        for (const dy of c.k === "hh" ? [0, 0.22 + (1 - Math.min(1, E.hh * 1.4)) * 0.25] : [0]) {
          ctx.beginPath(); let ok = true;
          for (let i = 0; i <= N; i++) { const th = i / N * 6.283, lx = Math.cos(th) * c.r, lz = Math.sin(th) * c.r; if (!proj(c.c[0] + lx * nyv + 0, c.c[1] + dy + lx * nxv * -1 + (c.k === "hh" ? 0 : 0), c.c[2] + lz, P)) { ok = false; break; } if (i) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); }
          if (!ok) continue;
          ctx.fillStyle = bsA(mix(C1, C2, 0.35 + e * 0.6), 0.88); ctx.fill(); ctx.strokeStyle = bsA(C2, 0.5 + e * 0.5); ctx.lineWidth = 1.5 + e * 2; ctx.stroke();
        }
        if (e > 0.05 && proj(c.c[0], c.c[1], c.c[2], P)) { ctx.globalCompositeOperation = "lighter"; const rg = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, P.s * c.r * 1.6); rg.addColorStop(0, bsA(C2, e * 0.5)); rg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = rg; ctx.fillRect(P.x - P.s * c.r * 2, P.y - P.s * c.r * 2, P.s * c.r * 4, P.s * c.r * 4); ctx.globalCompositeOperation = "source-over"; }
      };
      for (const it of items) { if (it.cym) drawCym(it.cym); else drawDrum(it.k, it.d); }
      // sticks strike whichever drum was just hit
      for (let q = 0; q < 2; q++) {
        const dd = KIT[S.tgt[q]]; if (!dd) continue;
        const sd = q ? 1 : -1, up = 0.2 + 0.9 * (1 - S.stk[q]), tx = dd.c[0] + sd * dd.r * 0.35, ty = dd.c[1] + 0.12, tz = dd.c[2] + sd * 0.2;
        const hx = tx + sd * 4.5 * Math.cos(up) * 0.6, hy = ty + 4.5 * Math.sin(up), hz = tz - 4.5 * Math.cos(up) * 0.8;
        if (proj(tx, ty, tz, P)) { const x0 = P.x, y0 = P.y, s0 = P.s; if (proj(hx, hy, hz, P)) { ctx.lineCap = "round"; ctx.strokeStyle = "rgb(226,190,130)"; ctx.lineWidth = Math.max(2, s0 * 0.09); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(P.x, P.y); ctx.stroke(); ctx.lineCap = "butt"; } }
      }
      // haze sparkle
      ctx.globalCompositeOperation = "lighter";
      if (!S.hz.length) for (let i = 0; i < 120; i++) S.hz.push({ x: (Math.random() - 0.5) * 34, y: Math.random() * 14, z: (Math.random() - 0.5) * 30, p: Math.random() * 6.28, v: 0.2 + Math.random() * 0.5 });
      for (const h of S.hz) { h.y += dt * h.v * 0.3; if (h.y > 14) h.y = 0; if (!proj(h.x, h.y, h.z, P)) continue; const a = (0.06 + 0.7 * F.hi + 0.8 * F.hiT) * Math.max(0, Math.sin(clock * (2 + h.v * 6) + h.p)); if (a > 0.02) { ctx.fillStyle = bsA(C2, Math.min(0.9, a)); ctx.fillRect(P.x - 1, P.y - 1, 2, 2); } }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    }
    function sceneBandDrum(t, dt) {
      if (cfg.drumMode === "kit") return sceneDrumKit(t, dt);
      const S = stateFor("bd", bdBuild);
      const F = freqRanges();
      const amp = cfg.amp, kick = A.drive * cfg.beatPulse;
      const pal = pal3(), C0 = pal[0], C1 = pal[1], C2 = pal[2];
      dt = Math.min(dt, 0.05);
      const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
      setOrbit(0.62, 27, 0.3);
      ctx.globalCompositeOperation = "source-over";
      if (playingNow) S.sw += dt * (0.5 + F.mid * 1.5) * cfg.speed;
      // sub-bass: spawn concentric ripples from the centre
      S.cool -= dt;
      if (F.subHit || (A.hit && F.sub > 0.3 && S.cool <= 0)) { if (S.rings.length < 6) S.rings.push({ r: 0.3, a: 0.5 + Math.min(1, F.sub) * 0.9 }); S.cool = 0.18; S.alt = 1 - S.alt; S.stk[S.alt] = 1; }
      S.stk[0] = Math.max(0, S.stk[0] - dt * 3.2); S.stk[1] = Math.max(0, S.stk[1] - dt * 3.2);
      for (let k = S.rings.length - 1; k >= 0; k--) { const r = S.rings[k]; r.r += dt * 9 * cfg.speed; r.a -= dt * 0.55; if (r.a <= 0 || r.r > BD_R + 3) S.rings.splice(k, 1); }
      const hs = [];
      const hAt = (u, a) => {
        const r = u * BD_R;
        let h = (F.sub * 0.9 * amp + kick * 0.25) * (1 - u * u) * Math.cos(clock * 22);
        h += F.sub * 0.35 * amp * Math.cos(u * 3.83 * 1.0 + 0.5) * Math.sin(clock * 31) * (1 - u * 0.5);
        h += Math.sin(a * 3 + clock * 2) * F.mid * 0.12 * u * amp; // faint azimuthal mode from mids
        for (let k = 0; k < S.rings.length; k++) { const d = r - S.rings[k].r; h += Math.exp(-d * d / 0.9) * Math.cos(d * 2.4) * S.rings[k].a * 0.8 * amp; }
        return h * (1 - u * u * 0.6);
      };
      // ----- haze + background glow -----
      const g = ctx.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, H * 0.9);
      g.addColorStop(0, bsA(mix(C0, C1, 0.12), 0.35)); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // ----- spotlight beams (additive); mids sweep them -----
      ctx.globalCompositeOperation = "lighter";
      const nb = 3;
      for (let b = 0; b < nb; b++) {
        const a0 = b * 2.094 + 0.5, sw = Math.sin(S.sw * 0.9 + b * 2.1) * (0.35 + F.mid * 0.8);
        const tx = Math.cos(a0 + sw * 0.4) * (2 + 4 * Math.abs(Math.sin(S.sw * 0.5 + b))), tz = Math.sin(a0 + sw * 0.4) * (2 + 4 * Math.abs(Math.sin(S.sw * 0.5 + b)));
        const sx = Math.cos(a0) * 15, sz = Math.sin(a0) * 15, sy = 22;
        const dx = tz - sz, dz = -(tx - sx); const dl = Math.hypot(dx, dz) || 1;
        const w1 = 0.4, w2 = 2.6 + F.sub * 1.2;
        const al = (0.05 + 0.1 * F.mid + 0.1 * F.sub) * clamp(amp, 0.3, 1.5);
        bsQuad(sx - dx / dl * w1, sy, sz - dz / dl * w1, sx + dx / dl * w1, sy, sz + dz / dl * w1, tx + dx / dl * w2, 0, tz + dz / dl * w2, tx - dx / dl * w2, 0, tz - dz / dl * w2, bsA(mix(C2, C1, 0.4), al), null, 0);
      }
      ctx.globalCompositeOperation = "source-over";
      // ----- drum shell -----
      for (let q = 0; q < BD_NA; q++) {
        const a0 = q / BD_NA * 6.283, a1 = (q + 1) / BD_NA * 6.283;
        const x0 = Math.cos(a0) * BD_R, z0 = Math.sin(a0) * BD_R, x1 = Math.cos(a1) * BD_R, z1 = Math.sin(a1) * BD_R;
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
        if ((mx - cam.x) * mx + (mz - cam.z) * mz > 0) continue; // back faces
        bsQuad(x0, 0, z0, x1, 0, z1, x1 * 1.02, -4, z1 * 1.02, x0 * 1.02, -4, z0 * 1.02, bsA(mix(C0, [0, 0, 0], 0.55), 1), null, 0);
      }
      // ----- drumhead: concentric ripples -----
      for (let i = 0; i <= BD_NR; i++) for (let q = 0; q < BD_NA; q++) S.hv[i * BD_NA + q] = hAt(i / BD_NR, q / BD_NA * 6.283);
      const cells = [];
      for (let i = 0; i < BD_NR; i++) for (let q = 0; q < BD_NA; q++) {
        const q1 = (q + 1) % BD_NA, u0 = i / BD_NR, u1 = (i + 1) / BD_NR, a0 = q / BD_NA * 6.283, a1 = (q + 1) / BD_NA * 6.283;
        const h00 = S.hv[i * BD_NA + q], h01 = S.hv[i * BD_NA + q1], h10 = S.hv[(i + 1) * BD_NA + q], h11 = S.hv[(i + 1) * BD_NA + q1];
        const ca = Math.cos(a0), sa = Math.sin(a0), cb = Math.cos(a1), sb = Math.sin(a1);
        const r0 = u0 * BD_R, r1 = u1 * BD_R;
        const cx = (ca + cb) / 2 * (r0 + r1) / 2, cz = (sa + sb) / 2 * (r0 + r1) / 2;
        cells.push({ i, q, q1, u0, u1, a0, a1, h00, h01, h10, h11, d: (cx - cam.x) * (cx - cam.x) + (cz - cam.z) * (cz - cam.z) });
      }
      cells.sort((p, q) => q.d - p.d);
      for (const c of cells) {
        const r0 = c.u0 * BD_R, r1 = c.u1 * BD_R, ca = Math.cos(c.a0), sa = Math.sin(c.a0), cb = Math.cos(c.a1), sb = Math.sin(c.a1);
        const slope = (c.h10 + c.h11 - c.h00 - c.h01) * 0.5, hm = (c.h00 + c.h01 + c.h10 + c.h11) / 4;
        const lit = clamp(0.35 + slope * 0.9 + hm * 0.5, 0, 1.2);
        const base = mix(mix(C0, [0, 0, 0], 0.35), C1, clamp(lit * 0.55, 0, 1));
        const fill = bsRgb(base);
        const crest = clamp(Math.abs(hm) * 1.8, 0, 1);
        const stroke = bsA(mix(C1, C2, crest), 0.12 + crest * 0.55);
        bsQuad(ca * r0, c.h00, sa * r0, cb * r0, c.h01, sb * r0, cb * r1, c.h11, sb * r1, ca * r1, c.h10, sa * r1, fill, stroke, 0.8 + crest * 0.8);
      }
      // drumsticks: they strike on every sub-bass hit and bounce back up
      for (let q = 0; q < 2; q++) {
        const sd = q ? 1 : -1, up = 0.2 + 0.85 * (1 - S.stk[q]), tx = sd * 2.3, tz = 0.4 * sd, ty = hAt(2.3 / BD_R, 0) * 0.3 + 0.15;
        const hx = tx + sd * 6.5 * Math.cos(up) * 0.5, hy = ty + 6.5 * Math.sin(up), hz = tz - 6.5 * Math.cos(up) * 0.85;
        if (proj(tx, ty, tz, P)) { const x0 = P.x, y0 = P.y, s0 = P.s; if (proj(hx, hy, hz, P)) {
          ctx.lineCap = "round"; ctx.strokeStyle = "rgb(226,190,130)"; ctx.lineWidth = Math.max(2, s0 * 0.09); ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(P.x, P.y); ctx.stroke();
          ctx.strokeStyle = "rgb(250,235,200)"; ctx.lineWidth = Math.max(1, s0 * 0.03); ctx.stroke(); ctx.lineCap = "butt";
          ctx.fillStyle = bsA(C2, 0.6 + 0.4 * S.stk[q]); ctx.beginPath(); ctx.arc(x0, y0, s0 * (0.1 + 0.18 * S.stk[q]), 0, 6.283); ctx.fill();
        } }
      }
      // rim hoop
      ctx.beginPath(); let first = true;
      for (let q = 0; q <= BD_NA; q++) { const a = q / BD_NA * 6.283; if (!proj(Math.cos(a) * BD_R * 1.02, 0.05, Math.sin(a) * BD_R * 1.02, P)) continue; if (first) { ctx.moveTo(P.x, P.y); first = false; } else ctx.lineTo(P.x, P.y); }
      ctx.strokeStyle = bsA(C1, 0.9); ctx.lineWidth = 3.2 + F.sub * 2; ctx.stroke();
      // ----- haze sparkle + specular glints (highs) -----
      ctx.globalCompositeOperation = "lighter";
      for (const h of S.hz) {
        h.y += dt * h.v * 0.3; if (h.y > 14) h.y = 0;
        if (!proj(h.x, h.y, h.z, P)) continue;
        const tw = Math.max(0, Math.sin(clock * (2 + h.v * 6) + h.p));
        const a = (0.08 + 0.7 * F.hi + 0.9 * F.hiT) * tw * clamp(amp, 0.3, 1.5);
        if (a < 0.02) continue;
        ctx.fillStyle = bsA(C2, Math.min(0.9, a)); ctx.fillRect(P.x - 1, P.y - 1, 2 + F.hiT * 2, 2 + F.hiT * 2);
      }
      if (F.hiT > 0.2) for (let k = 0; k < 6; k++) {
        const a = hash1(Math.floor(clock * 14) + k) * 6.283, u = 0.2 + hash1(k * 7 + Math.floor(clock * 14)) * 0.75;
        if (!proj(Math.cos(a) * u * BD_R, 0.2, Math.sin(a) * u * BD_R, P)) continue;
        const L = 6 + F.hiT * 22; ctx.strokeStyle = bsA(C2, 0.8 * F.hiT + 0.2); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(P.x - L, P.y); ctx.lineTo(P.x + L, P.y); ctx.moveTo(P.x, P.y - L); ctx.lineTo(P.x, P.y + L); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    }
    function sceneBand(t, dt) { const v = cfg.bandStyle; if (v === "stadium") return sceneBandStadium(t, dt); if (v === "drum") return sceneBandDrum(t, dt); return sceneBandToy(t, dt); }

    // ---------- SURF: a surfer riding a wave face, in different weather ----------
    const SF_NI = 40, SF_NJ = 84, SF_CREST = 5.2;
    const SF_W = [[0.15, 1, 34, 1], [-0.55, 0.85, 19, 0.5], [0.9, 0.45, 11, 0.26], [0.1, -1, 6.5, 0.12]];
    const mix3 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    function sfChop(x, z, t, A0) {
      let h = 0;
      for (let k = 0; k < 4; k++) {
        const w = SF_W[k], kk = 6.283 / w[2], th = kk * (w[0] * x + w[1] * z) + t * Math.sqrt(9.8 * kk) * 0.55 + k * 1.7;
        h += w[3] * A0 * (1 - 2 * Math.abs(Math.sin(th / 2)));
      }
      return h;
    }
    function sfHero(x, z, Hw, ph) {
      const u = SF_CREST - z, Hx = Hw * (0.88 + 0.12 * Math.sin(x * 0.07 + ph * 0.3));
      return Hx * (u > 0 ? Math.exp(-(u * u) / 36) : Math.exp(-(u * u) / 280));
    }
    function sfBuild() {
      const n = (SF_NI + 1) * (SF_NJ + 1);
      const rain = []; for (let i = 0; i < 260; i++) rain.push({ x: Math.random(), y: Math.random(), v: 0.6 + Math.random() * 0.6 });
      const stars = []; for (let i = 0; i < 110; i++) stars.push({ x: Math.random(), y: Math.random() * 0.55, p: Math.random() * 6.28 });
      return { X: new Float32Array(n), Y: new Float32Array(n), Z: new Float32Array(n), sub: 0, sw: 0, ph: 0, sp: [], rain, stars, flash: 0, fcool: 0, sx: 0, u: 2.4, tx: 0, tu: 2.4, steerT: 0, air: 0, spinDir: 1, px: 0, pz: 0, hd: 0, wake: [], scr: { x: -999, y: -999 }, lastScroll: 0, age: 0, tricks: 0 };
    }
    function sceneSurf(t, dt) {
      dt = Math.min(dt, 0.05);
      view.yawOff = 0; view.pitchOff = 0; view.zoom = 1;
      const S = stateFor("surf", sfBuild), F = freqRanges();
      const amp = cfg.amp, kick = A.drive * cfg.beatPulse, wx = cfg.surfWeather;
      const pal = pal3(), C0 = pal[0], C1 = pal[1], C2 = pal[2], bg = bgRgb();
      S.sub += (F.sub - S.sub) * (1 - Math.pow(0.9, dt * 60));
      if (playingNow) { S.ph += dt * cfg.speed * (0.6 + A.bpm / 140 + S.sub * 1.5); S.sw += dt * (0.5 + F.mid * 1.2) * cfg.speed; }
      const Hw = 4.6 + S.sub * 3.4 * amp + kick * 0.5, tt = clock * 0.6 + S.ph * 0.15;
      S.age += dt;
      // rider steering: follows your click/drag for a few seconds, otherwise carves on his own
      S.steerT -= dt;
      let gx, gu;
      if (S.steerT > 0) { gx = S.tx; gu = S.tu; } else { gx = Math.sin(S.sw * 0.45) * 10; gu = 2.5 + 1.6 * Math.sin(S.sw * 0.7 + 1); }
      S.sx += (gx - S.sx) * (1 - Math.exp(-dt * 2.2)); S.u += (gu - S.u) * (1 - Math.exp(-dt * 2.6));
      if (S.air > 0) { S.air += dt / 1.0; if (S.air >= 1) { S.air = 0; for (let k = 0; k < 40; k++) S.sp.push({ x: S.sx, y: sfHero(S.sx, SF_CREST - S.u, Hw, S.ph), z: SF_CREST - S.u, vx: (Math.random() - 0.5) * 8, vy: 2 + Math.random() * 5, vz: (Math.random() - 0.5) * 6, l: 1, s: 1 }); } }
      const scroll = S.ph * 5, dScroll = scroll - S.lastScroll; S.lastScroll = scroll;
      // camera: low, in front of the wave face, drifting around the rider
      const a = Math.sin(clock * cfg.orbit * 2) * 0.6 + 0.35 + view.yawOff * 0;
      orbitCam(a, 0.13, 16 * (1 - kick * 0.04 * cfg.camShake)); cam.x += S.sx * 0.75; cam.y += 2.2 + S.sub * 0.3 * Math.sin(clock * 9) * cfg.camShake; cam.pitch = -0.06; cam.roll = Math.sin(clock * 0.5) * 0.02 + S.sub * 0.02 * Math.sin(clock * 17) * cfg.camShake;
      camPrep(false);
      const fx = -Math.sin(a), fz = Math.cos(a), rx = Math.cos(a), rz = Math.sin(a);
      proj(cam.x + fx * 900, 0, cam.z + fz * 900, P);
      const hy = clamp(P.y, H * 0.2, H * 0.8);
      // ----- sky -----
      const g = ctx.createLinearGradient(0, 0, 0, hy);
      g.addColorStop(0, bsRgb(bg)); g.addColorStop(0.6, bsRgb(mix3(bg, C1, 0.45))); g.addColorStop(1, bsRgb(mix3(C1, [255, 255, 255], wx === "storm" ? 0 : 0.08)));
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, hy + 1);
      ctx.fillStyle = bsRgb(mix3(C0, C1, 0.3)); ctx.fillRect(0, hy, W, H - hy);
      if (wx === "night") {
        for (const s of S.stars) { ctx.fillStyle = bsA([255, 255, 255], 0.25 + 0.5 * Math.abs(Math.sin(clock * 1.3 + s.p)) * (0.5 + F.hi)); ctx.fillRect(s.x * W, s.y * hy, 1.6, 1.6); }
        const mx = W * 0.72, my = hy * 0.32, mr = H * 0.055;
        ctx.globalCompositeOperation = "lighter"; const mg = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 5);
        mg.addColorStop(0, bsA(C2, 0.35)); mg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = mg; ctx.fillRect(0, 0, W, hy);
        ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "rgb(235,245,255)"; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 6.283); ctx.fill();
      } else if (wx !== "storm") {
        const sx = W * 0.68, sy = wx === "sunset" ? hy - H * 0.05 : hy - H * 0.3, sr = H * (wx === "sunset" ? 0.075 : 0.05);
        ctx.globalCompositeOperation = "lighter"; const sg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 7);
        sg.addColorStop(0, bsA(mix3(C2, [255, 220, 150], 0.5), 0.75 + F.mid * 0.25)); sg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hy + 40);
        ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = bsA(mix3(C2, [255, 255, 235], 0.7), 1); ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.283); ctx.fill();
      }
      // clouds
      for (let k = 0; k < 6; k++) {
        const cx = ((k * 0.23 + clock * 0.004 * (1 + k * 0.2)) % 1.3 - 0.15) * W, cy = hy * (0.25 + 0.55 * ((k * 0.37) % 1)), cw = W * (wx === "storm" ? 0.5 : 0.22), ch = H * (wx === "storm" ? 0.1 : 0.04);
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cw);
        const cc = wx === "storm" ? [22, 28, 34] : wx === "night" ? mix3(bg, C1, 0.5) : wx === "sunset" ? [255, 160, 110] : [255, 255, 255];
        cg.addColorStop(0, bsA(cc, wx === "storm" ? 0.7 : 0.35)); cg.addColorStop(1, bsA(cc, 0));
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ch / cw); ctx.translate(-cx, -cy); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, cw, 0, 6.283); ctx.fill(); ctx.restore();
      }
      if (wx === "storm") {
        S.fcool -= dt; if ((F.hiT > 0.55 || (A.hit && F.sub > 0.6)) && S.fcool <= 0) { S.flash = 1; S.fcool = 1.2; }
        S.flash = Math.max(0, S.flash - dt * 3);
        if (S.flash > 0.02) { ctx.fillStyle = "rgba(220,230,255," + (S.flash * 0.45) + ")"; ctx.fillRect(0, 0, W, hy); }
      }
      // ----- water grid (camera-relative rows so detail is near the rider) -----
      const X = S.X, Y = S.Y, Z = S.Z, NI = SF_NI, NJ = SF_NJ, st = NI + 1;
      for (let j = 0; j <= NJ; j++) {
        const s = j / NJ, d = s < 0.75 ? 3 + (s / 0.75) * 55 : 58 + Math.pow((s - 0.75) / 0.25, 1.8) * 300, half = d * 1.5 + 8;
        const fade = 1 / (1 + d * 0.01);
        for (let i = 0; i <= NI; i++) {
          const l = (i / NI - 0.5) * 2 * half, x = cam.x + fx * d + rx * l, z = cam.z + fz * d + rz * l, o = j * st + i;
          X[o] = x; Z[o] = z;
          Y[o] = sfHero(x, z, Hw, S.ph) + sfChop(x + scroll, z, tt, (0.3 + F.mid * 0.5 * amp) * fade);
        }
      }
      const foamC = wx === "night" ? mix3(C2, [255, 255, 255], 0.2) : [238, 248, 250];
      for (let j = NJ - 1; j >= 0; j--) {
        const fog = clamp((j / NJ - 0.55) * 2.2, 0, 0.85);
        for (let i = 0; i < NI; i++) {
          const o = j * st + i, o1 = o + 1, o2 = o + st, o3 = o2 + 1;
          const hm = (Y[o] + Y[o1] + Y[o2] + Y[o3]) / 4;
          const hz = (Y[o2] + Y[o3] - Y[o] - Y[o1]) * 0.5 / Math.max(0.3, Math.hypot(X[o2] - X[o], Z[o2] - Z[o]));
          const hx = (Y[o1] + Y[o3] - Y[o] - Y[o2]) * 0.5 / Math.max(0.3, Math.hypot(X[o1] - X[o], Z[o1] - Z[o]));
          const rel = clamp(hm / Hw, 0, 1.1);
          const sky = clamp(-hz * 2.2 + 0.2, 0, 1); // faces tilted toward the camera reflect the sky
          let c = mix3(C0, mix3(C0, C1, 0.7), clamp(rel * 1.2, 0, 1));
          c = mix3(c, mix3(C1, C2, 0.4), clamp(sky * 0.55, 0, 0.7));
          c = mix3(c, mix3(C2, C1, 0.3), clamp(Math.pow(rel, 3) * (0.35 + F.mid * 0.9), 0, 0.85)); // light through the lip
          let foam = clamp((rel - 0.82) * 6, 0, 1) + clamp(Math.abs(hx) * 1.1 - 0.35, 0, 0.5) * (0.4 + F.mid);
          if (foam > 0) c = mix3(c, foamC, clamp(foam, 0, 1) * 0.9);
          c = mix3(c, mix3(C1, [255, 255, 255], 0.1), fog);
          if (!bsQuad(X[o], Y[o], Z[o], X[o1], Y[o1], Z[o1], X[o3], Y[o3], Z[o3], X[o2], Y[o2], Z[o2], bsRgb(c), null, 0)) continue;
          if (F.hi > 0.1 && (sky > 0.7 || foam > 0.6) && ((o * 13 + (frameNo >> 1)) % 11) === 0) {
            proj(X[o], Y[o], Z[o], P); ctx.globalCompositeOperation = "lighter";
            const gl = 1.5 + F.hiT * 6; ctx.fillStyle = bsA(wx === "night" ? C2 : [255, 255, 240], 0.45 + F.hi * 0.5); ctx.fillRect(P.x - gl, P.y - 0.5, gl * 2, 1); ctx.fillRect(P.x - 0.5, P.y - gl * 0.6, 1, gl * 1.2);
            ctx.globalCompositeOperation = "source-over";
          }
        }
      }
      if (wx === "night") { // bioluminescent glow along the crest
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < NI; i++) for (let j = 0; j < NJ * 0.75; j += 2) { const o = j * st + i; if (Y[o] > Hw * 0.8 && proj(X[o], Y[o], Z[o], P)) { ctx.fillStyle = bsA(C2, 0.12 + F.mid * 0.35); ctx.fillRect(P.x - 3, P.y - 2, 6, 3); } }
        ctx.globalCompositeOperation = "source-over";
      }
      drawSurfer(S, F, Hw, C0, C1, C2, amp, dt, dScroll);
      // spray droplets
      ctx.globalCompositeOperation = "lighter";
      for (let k = S.sp.length - 1; k >= 0; k--) {
        const d = S.sp[k]; d.vy -= 11 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.l -= dt * 1.1;
        if (d.l <= 0) { S.sp.splice(k, 1); continue; }
        if (!proj(d.x, d.y, d.z, P)) continue;
        const sz = Math.max(1.2, P.s * 0.07 * d.s);
        ctx.fillStyle = bsA(wx === "night" ? C2 : [240, 252, 255], d.l * 0.85); ctx.beginPath(); ctx.arc(P.x, P.y, sz, 0, 6.283); ctx.fill();
      }
      // rain
      if (wx === "storm") {
        ctx.strokeStyle = "rgba(200,215,225,0.45)"; ctx.lineWidth = 1; ctx.beginPath();
        const sp = 0.8 + F.hi * 1.2;
        for (const r of S.rain) { r.y += dt * r.v * sp; r.x -= dt * 0.18 * r.v; if (r.y > 1.05) { r.y = -0.05; r.x = Math.random() * 1.2; } if (r.x < -0.05) r.x += 1.1; const x = r.x * W, y = r.y * H; ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 22 * r.v); }
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; cam.roll = 0;
      if (S.age < 10 && S.tricks === 0) { const ha = clamp(Math.min(S.age / 1.5, (10 - S.age) / 1.5), 0, 1) * 0.85; ctx.font = "600 " + Math.round(H * 0.022) + "px sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(0,0,0," + ha * 0.4 + ")"; ctx.fillText("Click for a trick  ·  scroll to ride up and down the wave  ·  drag sideways to steer", W / 2 + 1, H * 0.07 + 1); ctx.fillStyle = "rgba(255,255,255," + ha + ")"; ctx.fillText("Click for a trick  ·  scroll to ride up and down the wave  ·  drag sideways to steer", W / 2, H * 0.07); }
    }
    function drawSurfer(S, F, Hw, C0, C1, C2, amp, dt, dScroll) {
      const z0 = SF_CREST - S.u, x0 = S.sx;
      const air = S.air > 0 ? Math.sin(Math.PI * S.air) : 0;
      const y0 = sfHero(x0, z0, Hw, S.ph) + 0.05 + air * 3.4;
      // heading from his actual motion relative to the water
      const vx = (x0 - S.px) / Math.max(dt, 1e-3), vz = (z0 - S.pz) / Math.max(dt, 1e-3), vrel = Math.max(2, dScroll / Math.max(dt, 1e-3) + vx);
      S.px = x0; S.pz = z0;
      const hTarget = clamp(Math.atan2(vz * 2.5, vrel), -0.85, 0.85);
      S.hd += (hTarget - S.hd) * (1 - Math.exp(-dt * 6));
      // wake: foam that stays in the water while he moves on
      for (const w of S.wake) { w.x -= dScroll; w.l -= dt * 0.4; }
      while (S.wake.length && S.wake[0].l <= 0) S.wake.shift();
      if (!air) S.wake.push({ x: x0 - 1.5 * Math.cos(S.hd), z: z0 - 1.5 * Math.sin(S.hd), l: 1 });
      if (S.wake.length > 90) S.wake.shift();
      ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (let k = 1; k < S.wake.length; k++) {
        const a = S.wake[k - 1], b = S.wake[k]; if (Math.abs(a.x - b.x) > 8) continue;
        for (const off of [-0.45, 0, 0.45]) {
          if (!proj(a.x, sfHero(a.x, a.z, Hw, S.ph) + 0.12, a.z + off * (1.4 - a.l), P)) continue; const ax = P.x, ay = P.y, sc = P.s;
          if (!proj(b.x, sfHero(b.x, b.z, Hw, S.ph) + 0.12, b.z + off * (1.4 - b.l), P)) continue;
          ctx.strokeStyle = bsA(cfg.surfWeather === "night" ? C2 : [245, 252, 255], clamp(b.l, 0, 1) * (off ? 0.35 : 0.6)); ctx.lineWidth = Math.max(1, sc * (off ? 0.05 : 0.11) * b.l);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(P.x, P.y); ctx.stroke();
        }
      }
      ctx.lineCap = "butt"; ctx.globalCompositeOperation = "source-over";
      const hzv = (sfHero(0, z0 + 0.5, Hw, S.ph) - sfHero(0, z0 - 0.5, Hw, S.ph));
      const phi = Math.atan(hzv), sphi = Math.sin(phi), cphi = Math.cos(phi);
      const psi = S.hd + Math.sin(clock * 1.7) * 0.03 * S.sub + (S.air > 0 ? S.air * 6.283 * S.spinDir : 0); // board yaw while carving / spinning
      const sp = Math.sin(psi), cp = Math.cos(psi);
      const crouch = 0.1 + F.sub * 0.35 * amp + F.subT * 0.15 + air * 0.3, flap = F.mid * 0.5 * amp * Math.sin(clock * 9), wob = Math.sin(clock * 6) * 0.04 * (0.3 + F.mid);
      const T = (lx, ly, lz) => {
        const x1 = lx * cp - lz * sp, z1 = lx * sp + lz * cp;
        return [x0 + x1, y0 + ly * cphi + z1 * sphi, z0 - ly * sphi + z1 * cphi];
      };
      { const bw = T(0, 1.2, 0); if (proj(bw[0], bw[1], bw[2], P)) { S.scr.x = P.x; S.scr.y = P.y; S.scr.r = Math.max(40, P.s * 1.6); } }
      const prims = [];
      const pt = (p) => { const w = T(p[0], p[1], p[2]); return w; };
      const addPoly = (pts, fill, stroke) => { let zs = 0; const ww = pts.map(pt); for (const w of ww) { if (!proj(w[0], w[1], w[2], P)) return; zs += P.z; } prims.push({ k: 0, ww, fill, stroke, z: zs / ww.length }); };
      const addLimb = (a, b, w, c) => { const wa = pt(a), wb = pt(b); if (!proj(wa[0], wa[1], wa[2], P)) return; const z1 = P.z, ax = P.x, ay = P.y, s1 = P.s; if (!proj(wb[0], wb[1], wb[2], P)) return; prims.push({ k: 1, ax, ay, bx: P.x, by: P.y, w: w * (s1 + P.s) / 2, c, z: (z1 + P.z) / 2 - 0.02 }); };
      const skin = [224, 168, 128], shorts = mix3([30, 50, 110], C2, 0.15), board = [246, 244, 232], stripe = [255, 96, 60], hair = [40, 28, 22];
      // board
      const bp = [[1.9, 0.14, 0], [1.2, 0.14, 0.3], [-1.1, 0.14, 0.3], [-1.7, 0.14, 0.18], [-1.7, 0.14, -0.18], [-1.1, 0.14, -0.3], [1.2, 0.14, -0.3]];
      addPoly(bp.map((p) => [p[0], p[1] - 0.12, p[2]]), bsRgb([90, 90, 90]), null);
      addPoly(bp, bsRgb(board), bsA([60, 60, 60], 0.7));
      addPoly([[1.6, 0.145, 0.04], [-1.4, 0.145, 0.04], [-1.4, 0.145, -0.04], [1.6, 0.145, -0.04]], bsRgb(stripe), null);
      // body (stands side-on, chest toward the camera)
      const hip = [0.0, 1.05 - crouch + wob, 0], sh = [0.28, 1.8 - crouch * 1.1, -0.04], head = [0.38, 2.12 - crouch * 1.1, -0.04];
      const kF = [0.62, 0.62 - crouch * 0.3, -0.34], kB = [-0.42, 0.58 - crouch * 0.3, -0.3];
      addLimb([0.6, 0.16, -0.05], kF, 0.19, skin); addLimb(kF, hip, 0.21, skin);
      addLimb([-0.55, 0.16, -0.05], kB, 0.19, skin); addLimb(kB, hip, 0.21, skin);
      addLimb(hip, sh, 0.5, bsRgb(shorts));
      addLimb([0.0, 1.05 - crouch, 0], [0.02, 0.85 - crouch * 0.7, 0], 0.46, bsRgb(shorts));
      const hA = [1.15, 1.55 + flap * 0.4, -0.55], hB = [-0.75, 1.5 - flap * 0.4, -0.45];
      addLimb(sh, [0.7, 1.7, -0.3], 0.14, skin); addLimb([0.7, 1.7, -0.3], hA, 0.13, skin);
      addLimb(sh, [-0.25, 1.62, -0.25], 0.14, skin); addLimb([-0.25, 1.62, -0.25], hB, 0.13, skin);
      const hw = pt(head); let hr = 0, hx = 0, hyy = 0;
      if (proj(hw[0], hw[1], hw[2], P)) { hr = P.s * 0.24; hx = P.x; hyy = P.y; prims.push({ k: 2, x: hx, y: hyy, r: hr, c: bsRgb(skin), hair: bsRgb(hair), z: P.z - 0.05 }); }
      prims.sort((p, q) => q.z - p.z);
      ctx.lineCap = "round";
      for (const p of prims) {
        ctx.globalAlpha = 1;
        if (p.k === 0) {
          ctx.beginPath(); ctx.moveTo(0, 0);
          let first = true; for (const w of p.ww) { proj(w[0], w[1], w[2], P); if (first) { ctx.moveTo(P.x, P.y); first = false; } else ctx.lineTo(P.x, P.y); }
          ctx.closePath(); ctx.fillStyle = p.fill; ctx.fill(); if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = 1; ctx.stroke(); }
        } else if (p.k === 1) {
          ctx.strokeStyle = p.c; ctx.lineWidth = Math.max(2, p.w); ctx.beginPath(); ctx.moveTo(p.ax, p.ay); ctx.lineTo(p.bx, p.by); ctx.stroke();
        } else {
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
          ctx.fillStyle = p.hair; ctx.beginPath(); ctx.arc(p.x - p.r * 0.1, p.y - p.r * 0.2, p.r * 1.02, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
        }
      }
      ctx.lineCap = "butt";
      // rooster-tail spray from the tail of the board
      const tail = T(-1.7, 0.1, 0);
      const n = (air ? 0 : 1 + (F.hi * 8 + F.hiT * 14 + F.sub * 6)) | 0;
      for (let k = 0; k < n && S.sp.length < 320; k++) S.sp.push({ x: tail[0], y: tail[1], z: tail[2], vx: -4 - Math.random() * 6, vy: 2 + Math.random() * 4 * (0.5 + F.hi + F.sub), vz: (Math.random() - 0.5) * 3, l: 1, s: 0.6 + Math.random() * 0.8 });
    }
    // =====================================================================
    // SCENE: Gradient — flowing colour fields. Three looks (GRAD MODE): soft mesh blobs,
    // sliding aurora bands, or a breathing radial tunnel. Sub-bass swells the colour,
    // mids drive the flow, highs add shimmer + grain.
    // =====================================================================
    function sceneGradient(t, dt) {
      const S = stateFor("grad", () => ({ ph: 0, sub: 0, mid: 0, bl: Array.from({ length: 5 }, (_, i) => ({ fx: 0.15 + Math.random() * 0.35, fy: 0.12 + Math.random() * 0.3, p: Math.random() * 6.28, q: Math.random() * 6.28, r: 0.35 + Math.random() * 0.3, c: i })), dust: Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), p: Math.random() * 6.28, v: 0.01 + Math.random() * 0.04 })) }));
      const F = freqRanges(), amp = cfg.amp, kick = A.drive * cfg.beatPulse;
      dt = Math.min(dt, 0.05);
      S.sub += (F.sub - S.sub) * (1 - Math.pow(0.92, dt * 60)); S.mid += (F.mid - S.mid) * (1 - Math.pow(0.94, dt * 60));
      S.ph += dt * (0.25 + S.mid * 1.4 + A.motion * 0.4) * cfg.speed;
      const pal = pal3(), mode = cfg.gradMode || "mesh";
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = bsRgb(mix3(bgRgb(), pal[0], 0.25)); ctx.fillRect(0, 0, W, H);
      const D = Math.max(W, H);
      if (mode === "mesh") {
        for (const b of S.bl) {
          const x = W * (0.5 + 0.42 * Math.sin(S.ph * b.fx * 2 + b.p)), y = H * (0.5 + 0.42 * Math.sin(S.ph * b.fy * 2.4 + b.q));
          const r = D * b.r * 0.62 * (0.8 + S.sub * 0.55 * amp + kick * 0.1), c = pal[b.c % 3], g = ctx.createRadialGradient(x, y, 0, x, y, r);
          const a = 0.8 + 0.15 * S.sub;
          g.addColorStop(0, bsA(c, a)); g.addColorStop(0.55, bsA(c, a * 0.45)); g.addColorStop(1, bsA(c, 0));
          ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      } else if (mode === "bands") {
        const nb = 4;
        for (let i = 0; i < nb; i++) {
          const ang = 0.5 + i * 0.35 + Math.sin(S.ph * 0.3 + i) * 0.25, ca = Math.cos(ang), sa = Math.sin(ang);
          const cx = W / 2, cy = H / 2, L = D * 0.8, g = ctx.createLinearGradient(cx - ca * L, cy - sa * L, cx + ca * L, cy + sa * L);
          const off = S.ph * 0.5 + i * 0.37;
          for (let k = 0; k <= 8; k++) { const c = pal[(Math.floor(k + off * 3 + i) % 3 + 3) % 3], a = 0.28 + 0.22 * Math.sin(k * 1.3 + S.ph * 2 + i) + S.sub * 0.25; g.addColorStop(k / 8, bsA(c, clamp(a, 0, 0.8))); }
          ctx.globalCompositeOperation = i ? "lighter" : "source-over"; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        }
      } else {
        const cx = W * (0.5 + Math.sin(S.ph * 0.4) * 0.05), cy = H * (0.5 + Math.cos(S.ph * 0.35) * 0.05), R = D * (0.75 + S.sub * 0.25 * amp + kick * 0.08);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        const n = 14; for (let k = 0; k <= n; k++) { const c = pal[((Math.floor(k - S.ph * 2.2) % 3) + 3) % 3], u = k / n; g.addColorStop(u, bsA(mix3(c, [0, 0, 0], 0.5 * (1 - Math.sin(u * 6.28 * 2 - S.ph * 3 - S.sub * 4) * 0.5 - 0.5)), 1)); }
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.globalCompositeOperation = "source-over";
      // soft vignette + beat flash
      const vg = ctx.createRadialGradient(W / 2, H / 2, D * 0.25, W / 2, H / 2, D * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.45)");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      if (kick > 0.4) { ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = bsA(pal[2], (kick - 0.4) * 0.12); ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "source-over"; }
      // highs: shimmering dust + grain
      ctx.globalCompositeOperation = "lighter";
      for (const d of S.dust) { d.y -= d.v * dt; if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); } const a = (0.05 + 0.6 * F.hi + 0.6 * F.hiT) * Math.max(0, Math.sin(clock * (1.5 + d.v * 40) + d.p)); if (a > 0.03) { ctx.fillStyle = bsA([255, 255, 255], Math.min(0.8, a)); const sz = 1 + F.hiT * 2; ctx.fillRect(d.x * W, d.y * H, sz, sz); } }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    }

    // =====================================================================
    // SCENE: Web Swing — first-person web-slinging through a city canyon.
    // Sub-bass = swing speed + camera surge, mids = web tension / building lights,
    // highs = web sparkle + thwip flashes. Comic-book halftone over the top.
    // =====================================================================
    const WS = { RW: 9, N: 14, SP: 9 };
    function wsBuild() {
      const bl = [];
      for (let side = -1; side <= 1; side += 2) for (let i = 0; i < WS.N; i++) bl.push({ side, z: i * WS.SP, w: 6 + Math.random() * 3.5, d: 6.5 + Math.random() * 1.5, h: 16 + Math.random() * 38, hue: Math.random(), web: Math.random() < 0.3, ph: Math.random() * 6.28 });
      const hp = document.createElement("canvas"); hp.width = hp.height = 8; const hc = hp.getContext("2d"); hc.fillStyle = "#000"; hc.beginPath(); hc.arc(4, 4, 1.6, 0, 6.283); hc.fill();
      return { bl, z: 0, sw: 0, sub: 0, anc: { x: 10, y: 40, z: 30, side: 1 }, shoot: 1, rings: [], sparks: [], hp, last: 1 };
    }
    function sceneWebSwing(t, dt) {
      const S = stateFor("ws", wsBuild), F = freqRanges(), amp = cfg.amp, kick = A.drive * cfg.beatPulse;
      const pal = pal3(), C0 = pal[0], C1 = pal[1], C2 = pal[2], bg = bgRgb();
      dt = Math.min(dt, 0.05);
      S.sub += (F.sub - S.sub) * (1 - Math.pow(0.9, dt * 60));
      const v = (9 + 16 * S.sub * amp + kick * 5) * cfg.speed * (playingNow ? 1 : 0.4);
      S.z += v * dt; S.sw += dt * (0.8 + 0.7 * S.sub + A.bpm / 220) * cfg.speed * (playingNow ? 1 : 0.5);
      const swing = Math.sin(S.sw), dirn = Math.cos(S.sw) >= 0 ? 1 : -1;
      // camera: pendulum between the two rows, rolling into the swing
      cam.x = swing * 5.5; cam.y = 20 + Math.cos(S.sw * 2) * 5 + kick * 0.6 * cfg.camShake; cam.z = S.z;
      cam.yaw = swing * -0.12; cam.pitch = -0.08 + Math.cos(S.sw * 2) * 0.04; cam.roll = -swing * 0.1 + F.sub * 0.02 * Math.sin(clock * 30) * cfg.camShake;
      camPrep(false);
      // a new web anchor on the side we swing towards
      if (dirn !== S.last) { S.last = dirn; S.anc = { x: dirn * (WS.RW + 1.5), y: 38 + Math.random() * 10, z: S.z + 24 + Math.random() * 10, side: dirn }; S.shoot = 0; S.rings.push({ x: S.anc.x, y: S.anc.y, z: S.anc.z, l: 1 }); }
      S.shoot = Math.min(1, S.shoot + dt / 0.16);
      // sky
      const fogc2 = mix3(C1, bg, 0.35), hor = bsRgb(mix3(C1, bg, 0.35)), g = ctx.createLinearGradient(0, 0, 0, H * 0.62);
      g.addColorStop(0, bsRgb(bg)); g.addColorStop(0.6, bsRgb(mix3(bg, C1, 0.4))); g.addColorStop(1, hor);
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const sunx = W / 2 - cam.yaw * W * 1.5; const sg = ctx.createRadialGradient(sunx, H * 0.55, 0, sunx, H * 0.55, H * 0.5); sg.addColorStop(0, bsA(C1, 0.55)); sg.addColorStop(1, bsA(C1, 0));
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      // buildings: recycle and draw far -> near
      const span = WS.N * WS.SP;
      for (const b of S.bl) while (b.z < S.z - 12) { b.z += span; b.h = 16 + Math.random() * 38; b.w = 6 + Math.random() * 3.5; b.hue = Math.random(); b.web = Math.random() < 0.3; }
      // street with a glowing centre line
      for (let k = 0; k < 14; k++) {
        const za = S.z - 4 + k * 9 - ((S.z + 4) % 9), zb = za + 9, fg = clamp((za - S.z) / 120, 0, 1);
        bsQuad(-WS.RW, 0, za, WS.RW, 0, za, WS.RW, 0, zb, -WS.RW, 0, zb, bsRgb(mix3(mix3(C0, [0, 0, 0], 0.55), fogc2, fg * 0.8)), null, 0);
        if (k % 2 === 0) bsQuad(-0.25, 0.02, za + 1, 0.25, 0.02, za + 1, 0.25, 0.02, zb - 2, -0.25, 0.02, zb - 2, bsA(C1, (1 - fg) * (0.6 + 0.4 * F.sub)), null, 0);
      }
      const order = S.bl.slice().sort((a, b) => b.z - a.z);
      const fogc = mix3(C1, bg, 0.35);
      const shadeBase = mix3(C0, [0, 0, 0], 0.3);
      for (const b of order) {
        const zf = b.z - cam.z, fog = clamp((zf - 20) / (span - 20), 0, 1) * 0.9, xin = b.side * WS.RW, xout = b.side * (WS.RW + b.w), z0 = b.z - b.d / 2, z1 = b.z + b.d / 2;
        const tone = mix3(shadeBase, C0, 0.35 + 0.4 * b.hue);
        const front = mix3(tone, fogc, fog), side = mix3(mix3(tone, [0, 0, 0], 0.3), fogc, fog * 1.0), top = mix3(mix3(tone, C1, 0.25), fogc, fog);
        // front face (toward the camera) and street-side face
        if (z0 > cam.z + 0.5) bsQuad(xin, 0, z0, xout, 0, z0, xout, b.h, z0, xin, b.h, z0, bsRgb(front), bsA(C2, 0.12 * (1 - fog)), 1);
        bsQuad(xin, 0, z0, xin, 0, z1, xin, b.h, z1, xin, b.h, z0, bsRgb(side), bsA(C2, 0.1 * (1 - fog)), 1);
        // lit windows on the street face
        if (fog < 0.75) {
          const rows = Math.floor(b.h / 4), cols = 2;
          for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) {
            const lit = Math.sin(b.ph + r * 7.3 + c * 3.1 + Math.floor(clock * 0.8 + r) * 0.9) > 0.15 - F.mid * 0.5;
            if (!lit) continue;
            const wy = r * 4 - 1, za = z0 + (c + 0.2) * b.d / cols, zb = z0 + (c + 0.8) * b.d / cols;
            bsQuad(xin, wy, za, xin, wy, zb, xin, wy + 1.7, zb, xin, wy + 1.7, za, bsA(mix3(C2, [255, 214, 120], 0.55), clamp(0.7 + 0.3 * F.mid, 0, 1) * (1 - fog)), null, 0);
          }
        }
        // spider-web in the corner of some buildings
        if (b.web && fog < 0.6 && z0 > cam.z + 4) {
          const L = 7, spokes = 5; ctx.strokeStyle = bsA([255, 255, 255], (0.35 + 0.5 * F.hi) * (1 - fog)); ctx.lineWidth = 1;
          const pt = (a, rr) => [xin, b.h - rr * Math.sin(a), z0 + rr * Math.cos(a) * 0.9];
          for (let k = 0; k < spokes; k++) { const a = k / (spokes - 1) * 1.5; const p0 = pt(a, 0), p1 = pt(a, L); if (proj(p0[0], p0[1], p0[2], P)) { const x0 = P.x, y0 = P.y; if (proj(p1[0], p1[1], p1[2], P)) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(P.x, P.y); ctx.stroke(); } } }
          for (let ring = 1; ring <= 3; ring++) { ctx.beginPath(); let ok = true; for (let k = 0; k < spokes; k++) { const q = pt(k / (spokes - 1) * 1.5, L * ring / 3.2 * (1 - 0.07 * Math.sin(clock * 20 + k) * F.mid)); if (!proj(q[0], q[1], q[2], P)) { ok = false; break; } if (k) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); } if (ok) ctx.stroke(); }
        }
        bsQuad(xin, b.h, z0, xout, b.h, z0, xout, b.h, z1, xin, b.h, z1, bsRgb(top), null, 0);
      }
      // street glow
      ctx.globalCompositeOperation = "lighter";
      // web line: from the "hand" to the anchor, humming with the mids
      const a = S.anc, ax = a.x, ay = a.y, az = a.z;
      if (proj(ax, ay, az, P)) {
        const tx = P.x, ty = P.y, hx = W * (0.5 + dirn * 0.1), hy = H * 1.03, e = S.shoot * S.shoot * (3 - 2 * S.shoot);
        const px = -(ty - hy), py = tx - hx, pl = Math.hypot(px, py) || 1, amp2 = (3 + F.mid * 16 * amp + F.hiT * 6) * (1 - e * 0.4);
        const seg = 16;
        for (const [lw, al] of [[7, 0.12], [2.4, 0.9]]) {
          ctx.strokeStyle = bsA(C2, al); ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath();
          for (let k = 0; k <= seg; k++) { const u = k / seg * e, w = Math.sin(k / seg * Math.PI) * Math.sin(clock * 55 + k * 0.9) * amp2; const x = hx + (tx - hx) * u + px / pl * w, y = hy + (ty - hy) * u + py / pl * w; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          ctx.stroke();
        }
        ctx.lineCap = "butt";
      }
      for (let i = S.rings.length - 1; i >= 0; i--) { const r = S.rings[i]; r.l -= dt * 2.2; if (r.l <= 0) { S.rings.splice(i, 1); continue; } if (proj(r.x, r.y, r.z, P)) { ctx.strokeStyle = bsA(C2, r.l * 0.9); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(P.x, P.y, P.s * (0.6 + (1 - r.l) * 3.5), 0, 6.283); ctx.stroke(); } }
      // sparks off the web on highs
      if (F.hiT > 0.2 && S.sparks.length < 80) for (let k = 0; k < 4; k++) S.sparks.push({ x: W * (0.2 + Math.random() * 0.6), y: H * (0.1 + Math.random() * 0.7), vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 60, l: 1 });
      for (let i = S.sparks.length - 1; i >= 0; i--) { const q = S.sparks[i]; q.l -= dt * 1.4; if (q.l <= 0) { S.sparks.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; ctx.fillStyle = bsA(C2, q.l * 0.8); ctx.fillRect(q.x, q.y, 2, 2); }
      ctx.globalCompositeOperation = "source-over";
      // comic-book halftone, heavier toward the edges and on bass hits
      ctx.save(); ctx.globalAlpha = 0.09 + 0.1 * S.sub; ctx.globalCompositeOperation = "multiply";
      const pat = ctx.createPattern(S.hp, "repeat"); ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); ctx.restore();
      const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.55)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      cam.roll = 0; cam.yaw = 0;
    }
    const SCENES = {
      galaxy: { draw: sceneGalaxy, opaque: false, additive: true },
      rubix: { draw: sceneRubix, opaque: false, additive: false },
      blackhole: { draw: sceneBlackHole, opaque: false, additive: false },
      sunrays: { draw: sceneSun, opaque: false, additive: true },
      slate: { draw: sceneSlate, opaque: false, additive: false },
      city: { draw: sceneCity, opaque: true, additive: false },
      brutalist: { draw: sceneBrutal, opaque: true, additive: false },
      bubble: { draw: sceneBubble, opaque: false, additive: true },
      liquidmetal: { draw: sceneLiquid, opaque: true, additive: false },
      drumbrass: { draw: sceneBandDrum, opaque: true, additive: false },
      surf: { draw: sceneSurf, opaque: true, additive: false },
      gradient: { draw: sceneGradient, opaque: true, additive: false },
      webswing: { draw: sceneWebSwing, opaque: true, additive: false },
    };

    // ----- background -----
    function bgTextString() {
      if (cfg.bgTextMode === "custom") return cfg.bgTextCustom || "";
      const item = currentItem();
      if (cfg.bgTextMode === "title") return itemTitle(item);
      if (cfg.bgTextMode === "artist") return itemArtists(item);
      return "";
    }
    function drawBgText() {
      if (cfg.bgTextMode === "off") return;
      let str = bgTextString();
      if (!str) return;
      if (cfg.scene === "brutalist") str = str.toUpperCase();
      ctx.save();
      ctx.shadowBlur = 0;
      if (cfg.textFront) { ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = Math.max(4, H * 0.012); }
      ctx.globalCompositeOperation = "source-over";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const maxW = W * 0.86;
      let size = Math.max(10, H * cfg.bgTextSize);
      const wrap = () => {
        ctx.font = `800 ${size}px system-ui, sans-serif`;
        const words = str.split(/\s+/), lines = [];
        let cur = "";
        for (const w of words) {
          const test = cur ? cur + " " + w : w;
          if (ctx.measureText(test).width <= maxW || !cur) cur = test;
          else { lines.push(cur); cur = w; }
        }
        if (cur) lines.push(cur);
        return lines;
      };
      let lines = wrap();
      // shrink until it fits the page (width per line, height for the block); never spill over
      for (let i = 0; i < 40; i++) {
        const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        if (widest <= maxW && lines.length * size * 1.08 <= H * 0.86) break;
        size = Math.max(8, size * 0.9);
        lines = wrap();
        if (size <= 8) break;
      }
      ctx.globalAlpha = clamp(cfg.bgTextOpacity * (1 + clamp(A.drive * cfg.beatPulse, 0, 1.2) * 0.5), 0, 1);
      ctx.fillStyle = col(0.7);
      const lh = size * 1.08, y0 = H / 2 - ((lines.length - 1) * lh) / 2;
      lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * lh));
      ctx.restore();
    }
    function paintBackground(opaque, tSec) {
      const a = opaque ? 1 : 1 - cfg.trail;
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = a;
      ctx.fillStyle = cfg.bgColor;
      ctx.fillRect(0, 0, W, H);
      if (cfg.scene === "city" && cityTheme().sky) {
        const T = cityTheme(), g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, T.sky[0]); g.addColorStop(1, T.sky[1]);
        ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        if (T.stars) {
          if (!cityStars) cityStars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random() * 0.6, p: Math.random() * 6, s: 0.8 + Math.random() * 1.4 }));
          ctx.fillStyle = "#fff";
          for (const st of cityStars) { ctx.globalAlpha = T.stars * (0.25 + 0.6 * Math.abs(Math.sin((tSec || 0) * 1.3 + st.p))); ctx.fillRect(st.x * W, st.y * H, st.s, st.s); }
        }
        if (cityFlash > 0.02) { ctx.globalAlpha = Math.min(0.6, cityFlash * 0.7); ctx.fillStyle = "#e8f0ff"; ctx.fillRect(0, 0, W, H); }
        ctx.globalAlpha = a;
      }
      if (cfg.albumBg && bgCanvas) {
        ctx.globalAlpha = a * cfg.albumBgOpacity;
        ctx.drawImage(bgCanvas, 0, 0, W, H);
      }
      ctx.restore();
      if (!cfg.textFront) { drawBgText(); drawLyrics(tSec || 0); }
    }

    // ----- loop -----
    function frame(now) {
      if (destroyed) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / cfg.fps - 1) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      A.dt = dt;
      frameNo++;
      if (now - lastCtl > 250) { lastCtl = now; updateCtl(); }

      const t = (Spicetify.Player.getProgress() || 0) / 1000;
      const playing = (cfg.audioSource === "live" && live.ok) || Spicetify.Player.isPlaying();
      playingNow = playing;
      computeTargets(t, playing);
      const N = cfg.bands;
      const sm = clamp(cfg.smooth, 0, 1), ka = 1 - Math.pow(1 - lerp(0.95, 0.25, sm), dt * 60), kd = 1 - Math.pow(1 - 0.4 * Math.pow(0.075, sm), dt * 60);
      for (let i = 0; i < N; i++) {
        const tg = targets[i], cur = bands[i];
        bands[i] = cur + (tg - cur) * (tg > cur ? ka : kd);
      }
      deriveSignals(dt, playing);
      A.dz = dt * cfg.speed * A.motion;
      clock += dt * cfg.speed;
      if (live.ok && cfg.audioSource === "live") { const k = live.tr.locked ? Math.round(live.tr.bpm) : -1; if (k !== liveShown) { liveShown = k; updateInfo(currentItem()); } }
      buildLut(now / 1000);

      if (cfg.scene !== "bubble") pokes.length = 0;
      if (dj.hype > 0.02) { A.drive = Math.max(A.drive, dj.hype * 1.3); A.pulse = Math.max(A.pulse, dj.hype * 1.2); A.low = Math.max(A.low, dj.hype); for (let i = 0; i < 256; i++) bands[i] = Math.max(bands[i], dj.hype * (1 - i / 300) * 0.9); }
      const scn = SCENES[cfg.scene] || SCENES.galaxy;
      paintBackground(scn.opaque, t);
      ctx.save();
      ctx.globalCompositeOperation = scn.additive ? "lighter" : "source-over";
      try {
        scn.draw(clock, dt);
      } catch (e) {
        if (!drawErrorShown) {
          drawErrorShown = true;
          console.error("[Visualizer] scene error", e);
          status = "Scene error: " + (e && e.message ? e.message : e);
          updateInfo(currentItem());
        }
      }
      ctx.restore();
      if (cfg.textFront) { drawBgText(); drawLyrics(t); } // in front of the scene
      try { drawDJ(dt); } catch (e) {}
      try { directorTick(dt); } catch (e) {}
      if (!fxFail) {
        try { postFX(); } catch (e) { fxFail = true; console.warn("[Visualizer] graphics effect unavailable (canvas is tainted)", e); }
      }
    }

    // ----- graphics styles (post-process on the low-res canvas) -----
    function postFX() {
      const g = cfg.gfx;
      if (g === "smooth" || g === "pixel") return;
      const cw = canvas.width, ch = canvas.height;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.shadowBlur = 0;
      if (g === "crt") {
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        for (let y = 1; y < ch; y += 2) ctx.fillRect(0, y, cw, 1);
        const vg = ctx.createRadialGradient(cw / 2, ch / 2, Math.min(cw, ch) * 0.35, cw / 2, ch / 2, Math.max(cw, ch) * 0.75);
        vg.addColorStop(0, "rgba(0,0,0,0)");
        vg.addColorStop(1, "rgba(0,0,0,0.55)");
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = `rgba(255,255,255,${0.012 + Math.random() * 0.012})`;
        ctx.fillRect(0, 0, cw, ch);
      } else {
        const img = ctx.getImageData(0, 0, cw, ch);
        const d = img.data;
        if (g === "gameboy") {
          for (let y = 0; y < ch; y++) {
            for (let x = 0; x < cw; x++) {
              const i = (y * cw + x) * 4;
              const lum = Math.pow((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255, 0.6);
              const th = (BAYER[((y & 3) << 2) | (x & 3)] / 16 - 0.5) * 0.3;
              const c = GB[clamp(Math.floor((lum + th) * 4), 0, 3)];
              d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
            }
          }
        } else {
          for (let y = 0; y < ch; y++) {
            for (let x = 0; x < cw; x++) {
              const i = (y * cw + x) * 4;
              const th = (BAYER[((y & 3) << 2) | (x & 3)] / 16 - 0.5) * 0.9;
              d[i] = clamp(Math.round((d[i] / 255) * 3 + th) / 3 * 255, 0, 255);
              d[i + 1] = clamp(Math.round((d[i + 1] / 255) * 3 + th) / 3 * 255, 0, 255);
              d[i + 2] = clamp(Math.round((d[i + 2] / 255) * 3 + th) / 3 * 255, 0, 255);
              d[i + 3] = 255;
            }
          }
        }
        ctx.putImageData(img, 0, 0);
      }
      ctx.restore();
    }

    // ----- settings panel -----
    function setCfg(key, value, rebuild) {
      if (!hist.busy) { clearTimeout(hist.t); hist.t = setTimeout(histPush, 600); }
      cfg[key] = value;
      saveSettings(cfg);
      if (key === "windowShape") applyShape();
      if (key === "albumBgBlur" || key === "albumBg") buildBackdrop();
      if (key === "showInfo" || key === "follow") updateInfo(currentItem());
      if (key === "gfx" || key === "pixelSize") resize();
      if (key === "scene") { canvas.style.cursor = cfg.scene === "surf" ? "pointer" : cfg.scene === "brutalist" ? "default" : "grab"; resetView(); sceneStateKey = ""; drawErrorShown = false; updateInfo(currentItem()); }
      if (VIEW_LOOK[key]) {
        sceneStateKey = ""; drawErrorShown = false;
        const lk = VIEW_LOOK[key][value];
        if (lk && !cfg.keepLook) { Object.assign(cfg, lk); saveSettings(cfg); lutKey = ""; renderPanel(); }
      }
      if (key === "lyrics") { loadLyrics(currentItem()); updateInfo(currentItem()); }
      if (key === "audioSource") { if (value === "live") startLive(); else { stopLive(); live.err = ""; updateInfo(currentItem()); } }
      if (key === "audioDevice") startLive();
      if (rebuild) renderPanel();
    }
    function renderLiveBox() {
      const box = document.createElement("div");
      box.style.cssText = "margin:6px 0 10px;padding:8px;border:1px solid rgba(255,255,255,.12);border-radius:8px;font-size:11px;line-height:1.45;opacity:.95";
      const st = document.createElement("div");
      st.style.cssText = "font-weight:700;margin-bottom:6px";
      if (live.busy) st.textContent = "… starting input";
      else if (live.ok) { st.textContent = "● Live input active"; st.style.color = "#1ed760"; }
      else if (live.err) { st.textContent = "✕ " + live.err; st.style.color = "#ff7a7a"; }
      else st.textContent = "Not started";
      box.appendChild(st);
      const sel = document.createElement("select");
      sel.style.cssText = "width:100%;background:#222;color:#eee;border:1px solid #444;border-radius:4px;padding:3px;margin-bottom:6px";
      const o0 = document.createElement("option");
      o0.value = ""; o0.textContent = "Default input device";
      sel.appendChild(o0);
      live.devices.forEach((d, i) => {
        const o = document.createElement("option");
        o.value = d.deviceId; o.textContent = d.label || "Input " + (i + 1);
        if (d.deviceId === cfg.audioDevice) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = () => setCfg("audioDevice", sel.value);
      box.appendChild(sel);
      const row = document.createElement("div");
      row.className = "spv-btnrow";
      const b = document.createElement("button");
      b.className = "spv-btn";
      b.textContent = live.ok ? "Restart input" : "Enable input";
      b.onclick = () => startLive();
      row.appendChild(b);
      box.appendChild(row);
      const help = document.createElement("div");
      help.style.cssText = "margin-top:8px;opacity:.65";
      help.textContent = "To capture what Spotify plays, pick a loopback device. Windows: enable “Stereo Mix” (Sound settings > Recording) or install VB-Cable. macOS: install BlackHole and route output through a Multi-Output device. A normal microphone also works.";
      box.appendChild(help);
      host.appendChild(box);
    }
    let panelTab = "look";
    function mkRow(item, rebuildKeys) {
      const row = document.createElement("div");
      row.className = "spv-row";
      const lab = document.createElement("label");
      lab.textContent = item.label;
      const ctl = document.createElement("div");
      ctl.className = "ctl";
      const rebuild = rebuildKeys.has(item.key);
      if (item.type === "range") {
        const inp = document.createElement("input");
        inp.type = "range";
        inp.min = item.min; inp.max = item.max; inp.step = item.step;
        inp.value = cfg[item.key];
        const val = document.createElement("span");
        val.className = "val";
        val.textContent = item.key === "smooth" ? (cfg.smooth < 0.34 ? "snappy" : cfg.smooth > 0.66 ? "smooth" : "mid") : cfg[item.key];
        inp.oninput = () => {
          const v = parseFloat(inp.value);
          val.textContent = item.key === "smooth" ? (v < 0.34 ? "snappy" : v > 0.66 ? "smooth" : "mid") : inp.value;
          setCfg(item.key, v);
        };
        ctl.append(inp, val);
      } else if (item.type === "select") {
        const sel = document.createElement("select");
        for (const [k, v] of Object.entries(item.options)) {
          const o = document.createElement("option");
          o.value = k; o.textContent = v;
          if (String(cfg[item.key]) === k) o.selected = true;
          sel.appendChild(o);
        }
        sel.onchange = () => setCfg(item.key, item.key === "fps" ? parseFloat(sel.value) : sel.value, rebuild);
        ctl.appendChild(sel);
      } else if (item.type === "color") {
        const inp = document.createElement("input");
        inp.type = "color";
        inp.value = cfg[item.key];
        inp.oninput = () => setCfg(item.key, inp.value);
        ctl.appendChild(inp);
      } else if (item.type === "check") {
        const inp = document.createElement("input");
        inp.type = "checkbox";
        inp.checked = !!cfg[item.key];
        inp.onchange = () => setCfg(item.key, inp.checked, rebuild);
        ctl.appendChild(inp);
      } else if (item.type === "text") {
        const inp = document.createElement("input");
        inp.type = "text";
        inp.value = cfg[item.key] || "";
        inp.placeholder = "Type something…";
        inp.style.cssText = "width:100%;background:#222;color:#eee;border:1px solid #444;border-radius:4px;padding:3px 6px;";
        inp.oninput = () => setCfg(item.key, inp.value);
        ctl.appendChild(inp);
      }
      row.dataset.key = item.key;
      const bv = baseFor()[item.key];
      if (bv !== undefined && item.type !== "text" && String(bv).toLowerCase() !== String(cfg[item.key]).toLowerCase()) {
        const rb = document.createElement("button");
        rb.className = "spv-rs"; rb.title = "Reset to default"; rb.textContent = "↺";
        rb.onclick = () => setCfg(item.key, bv, true);
        ctl.appendChild(rb);
      }
      row.append(lab, ctl);
      return row;
    }
    function pickScene(id) {
      const pre = PRESETS[SCENE_PRESET[id]] || { scene: id };
      applyPreset({ ...DEFAULTS, ...pre }, { keep: KEEP_KEYS.concat(cfg.keepLook ? LOOK_KEYS : []) });
    }
    function randomizeColors() {
      const rr = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
      const h = rr(0, 360), sat = rr(0.62, 0.92), scheme = pick(["analogous", "complement", "triad", "split", "mono"]);
      const off = { analogous: [0, 30, -30], complement: [0, 180, 24], triad: [0, 120, 240], split: [0, 150, 210], mono: [0, 8, -8] }[scheme];
      const hx = (hh, ss, ll) => { const c = hslToRgb(((hh % 360) + 360) % 360, ss, ll); return toHex(c[0], c[1], c[2]); };
      const mono = scheme === "mono";
      cfg.color1 = hx(h + off[0], sat, mono ? 0.42 : rr(0.5, 0.58));
      cfg.color2 = hx(h + off[1], sat, mono ? 0.62 : rr(0.58, 0.66));
      cfg.color3 = hx(h + off[2], sat * 0.9, mono ? 0.82 : rr(0.64, 0.76));
      if (!["city", "brutalist", "surf", "drumbrass", "webswing"].includes(cfg.scene) && !cfg.keepBg) cfg.bgColor = hx(h + 200, 0.45, 0.04);
      cfg.colorMode = "palette"; lutKey = ""; saveSettings(cfg); renderPanel(); histPush();
      say("New colours: " + scheme);
    }
    function surprise() {
      const rr = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];
      const id = cfg.lockScene ? cfg.scene : pick(VALID);
      const pre = { ...DEFAULTS, ...(PRESETS[SCENE_PRESET[id]] || { scene: id }) };
      const h = rr(0, 360), hx = (hh, ss, ll) => { const c = hslToRgb(((hh % 360) + 360) % 360, ss, ll); return toHex(c[0], c[1], c[2]); };
      const light = ["city"].includes(id), keepBg = light || id === "brutalist";
      Object.assign(pre, {
        color1: hx(h, 0.8, 0.55), color2: hx(h + rr(30, 70), 0.8, 0.62), color3: hx(h + 180, 0.75, 0.7),
        bgColor: keepBg ? pre.bgColor : hx(h + 200, 0.45, 0.04),
        follow: pick(["tempo", "highs", "lows", "overall"]),
        orbit: +rr(-0.2, 0.25).toFixed(2), amp: +rr(0.9, 1.5).toFixed(2), wobble: +rr(0.7, 1.8).toFixed(1),
        cityTheme: pick(["day", "dusk", "night", "nightclub", "stormy", "snow"]),
        bandCam: pick(["iso", "top", "major", "orbit"]), slateShape: pick(["ring", "line", "grid"]),
        brutalAccent: pick(["orange", "red", "acid"]), colorMode: pick(["palette", "palette", "rainbow", "album"]),
      });
      if (id === "brutalist") pre.color3 = pre.brutalAccent === "acid" ? "#b6ff00" : "#ff2a1a";
      if (id === "surf") Object.assign(pre, VIEW_LOOK.surfWeather[pre.surfWeather = pick(["sunny", "sunset", "storm", "night"])]);
      if (id === "brutalist") pre.color3 = pre.brutalAccent === "acid" ? "#b6ff00" : pre.brutalAccent === "red" ? "#ff2a1a" : "#ff6200";
      if (cfg.lockColors) for (const k of ["color1", "color2", "color3", "bgColor", "colorMode", "hueSpeed", "glow"]) pre[k] = cfg[k];
      if (cfg.lockMotion) for (const k of ["follow", "orbit", "amp", "wobble", "speed", "camShake", "beatPulse", "fov"]) if (cfg[k] !== undefined) pre[k] = cfg[k];
      applyPreset(pre, { keep: KEEP_KEYS });
      if (!hist.busy) say("Randomized" + (cfg.lockScene || cfg.lockColors || cfg.lockMotion ? " (locks kept)" : ""));
    }
    // ----- history (undo / redo), favourites, scene stepping -----
    const NOHIST = ["favs", "favSeq", "winRect", "menuDeep", "lockScene", "lockColors", "lockMotion", "volCurve"];
    const hist = { st: [], i: -1, t: 0, busy: false };
    const snapCfg = () => { const o = { ...cfg }; for (const k of NOHIST) delete o[k]; return JSON.stringify(o); };
    function histPush() {
      const sn = snapCfg(); if (hist.st[hist.i] === sn) return;
      hist.st.length = hist.i + 1; hist.st.push(sn); if (hist.st.length > 80) hist.st.shift();
      hist.i = hist.st.length - 1; updateDock();
    }
    function histGo(d) {
      clearTimeout(hist.t); histPush();
      const j = hist.i + d;
      if (j < 0 || j >= hist.st.length) { say(d < 0 ? "Nothing to undo" : "Nothing to redo"); return; }
      hist.i = j; hist.busy = true;
      try { applyPreset({ ...DEFAULTS, ...JSON.parse(hist.st[j]) }, { keep: NOHIST }); } finally { hist.busy = false; }
      updateDock(); say(d < 0 ? "Undo" : "Redo");
    }
    function stepScene(d) { const i = Math.max(0, VALID.indexOf(cfg.scene)); pickScene(VALID[(i + d + VALID.length) % VALID.length]); }
    function favSave() {
      const o = JSON.parse(snapCfg()); cfg.favSeq = (cfg.favSeq || 0) + 1;
      const n = (SCENE_NAMES[cfg.scene] || cfg.scene) + " " + cfg.favSeq;
      cfg.favs = (cfg.favs || []).concat([{ n, c: o }]).slice(-12); saveSettings(cfg); renderPanel(); say("Saved ★ " + n);
    }
    function favApply(i) { const f = (cfg.favs || [])[i]; if (!f) return; applyPreset({ ...DEFAULTS, ...f.c }, { keep: KEEP_KEYS }); say("★ " + f.n); }
    function favDel(i) { cfg.favs.splice(i, 1); saveSettings(cfg); renderPanel(); }
    const LOCKS = { lockScene: "scene", lockColors: "colours", lockMotion: "motion" };
    function toggleLock(k) { cfg[k] = !cfg[k]; saveSettings(cfg); renderPanel(); say((cfg[k] ? "Locked " : "Unlocked ") + LOCKS[k]); }

    // ----- command palette (Ctrl+K) -----
    const TAB_NAMES = { look: "Look", motion: "Motion", extras: "Extras" };
    const pal = document.createElement("div");
    pal.className = "spv-pal";
    pal.innerHTML = '<div class="box"><input class="pq" placeholder="Type a command, scene or setting…" spellcheck="false" autocomplete="off"><div class="pl"></div><div class="pf">↑↓ move · Enter run · Esc close</div></div>';
    stage.appendChild(pal);
    const palQ = pal.querySelector(".pq"), palL = pal.querySelector(".pl");
    let palSel = 0, palList = [];
    pal.addEventListener("pointerdown", (e) => { e.stopPropagation(); if (e.target === pal) closePalette(); });
    pal.addEventListener("wheel", (e) => e.stopPropagation());
    function togglePalette() { if (pal.classList.contains("open")) closePalette(); else openPalette(); }
    function openPalette() { pal.classList.add("open"); palQ.value = ""; palSel = 0; palRender(); setTimeout(() => palQ.focus(), 0); wake(); }
    function closePalette() { pal.classList.remove("open"); palQ.blur(); }
    function openSettingsAt(it) {
      panelTab = it.tab; cfg.menuDeep = true; panelQuery = ""; saveSettings(cfg);
      panel.classList.add("open"); wake(); renderPanel();
      const r = panel.querySelector('[data-key="' + it.key + '"]');
      if (r) { const d = r.closest("details.spv-adv"); if (d) { d.open = true; panel._advOpen = true; } r.scrollIntoView({ block: "center" }); r.classList.add("flash"); setTimeout(() => r.classList.remove("flash"), 1600); }
    }
    function palCommands() {
      const out = [], add = (k, t, sub, run) => out.push({ k, t, sub, run });
      add("Action", "Randomize everything", "respects your locks", () => surprise());
      add("Action", "Randomize colours only", "C", () => randomizeColors());
      add("Action", "Undo", "Ctrl+Z", () => histGo(-1));
      add("Action", "Redo", "Ctrl+Shift+Z", () => histGo(1));
      add("Action", "Save this look as a favourite", "★", () => favSave());
      add("Action", "Next scene", "]", () => stepScene(1));
      add("Action", "Previous scene", "[", () => stepScene(-1));
      for (const k of Object.keys(LOCKS)) add("Action", (cfg[k] ? "Unlock " : "Lock ") + LOCKS[k] + " when randomizing", cfg[k] ? "locked now" : "unlocked now", () => toggleLock(k));
      add("Action", cfg.director ? "Turn Director mode off" : "Turn Director mode on", "random look on the beat", () => elDir.click());
      add("Action", "Skip to the DJ", "Spotify DJ", () => skipToDJ());
      add("Action", "Play / pause", "", () => elPlay.click());
      add("Action", "Next track", "", () => $c(".next").click());
      add("Action", "Previous track", "", () => $c(".prev").click());
      add("Action", "Toggle shuffle", "", () => elShuf.click());
      add("Action", floating ? "Dock the floating window" : "Pop out into a floating window", "W", () => setWindow(!floating));
      add("Action", document.fullscreenElement ? "Exit fullscreen" : "Fullscreen", "F", () => toggleFullscreen());
      add("Action", panel.classList.contains("open") ? "Close settings" : "Open settings", "S", () => togglePanel());
      add("Action", "Reset camera", "R", () => resetView());
      for (const id of VALID) add("Scene", SCENE_NAMES[id], id === cfg.scene ? "current" : "switch scene", () => pickScene(id));
      (cfg.favs || []).forEach((f, i) => add("Favourite", "★ " + f.n, "apply saved look", () => favApply(i)));
      for (const it of SCHEMA) {
        if (it.type === "live" || !it.label) continue;
        if (it.showIf && !it.showIf(cfg)) continue;
        add("Setting", it.label, TAB_NAMES[it.tab] + (it.group ? " › " + it.group : it.adv ? " › Advanced" : ""), () => openSettingsAt(it));
      }
      return out;
    }
    function palRender() {
      const toks = palQ.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let list = palCommands();
      if (toks.length) {
        list = list.map((it) => { const h = (it.k + " " + it.t + " " + (it.sub || "")).toLowerCase(); if (!toks.every((t) => h.includes(t))) return null; const t0 = it.t.toLowerCase(); return { it, sc: t0.startsWith(toks[0]) ? 0 : t0.includes(toks[0]) ? 1 : 2 }; }).filter(Boolean);
        list.sort((a, b) => a.sc - b.sc); list = list.map((x) => x.it).slice(0, 40);
      } else list = list.slice(0, 16);
      palList = list; palSel = Math.min(palSel, Math.max(0, list.length - 1));
      palL.innerHTML = "";
      if (!list.length) { const e = document.createElement("div"); e.className = "pe"; e.textContent = "Nothing matches “" + palQ.value + "”"; palL.appendChild(e); return; }
      list.forEach((it, i) => {
        const r = document.createElement("div"); r.className = "pi" + (i === palSel ? " sel" : "");
        const k = document.createElement("span"), t = document.createElement("span"), sb = document.createElement("span");
        k.className = "pk"; k.textContent = it.k; t.className = "pt"; t.textContent = it.t; sb.className = "ps"; sb.textContent = it.sub || "";
        r.append(k, t, sb);
        r.onpointermove = () => { if (palSel !== i) { palSel = i; palL.querySelectorAll(".pi").forEach((n, j) => n.classList.toggle("sel", j === i)); } };
        r.onclick = () => palRun(i);
        palL.appendChild(r);
      });
    }
    function palRun(i) { const it = palList[i]; if (!it) return; closePalette(); it.run(); }
    palQ.addEventListener("input", () => { palSel = 0; palRender(); });
    palQ.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Escape") { e.preventDefault(); closePalette(); return; }
      if (e.key === "Enter") { e.preventDefault(); palRun(palSel); return; }
      const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (d && palList.length) {
        e.preventDefault(); palSel = (palSel + d + palList.length) % palList.length;
        const rows = palL.querySelectorAll(".pi"); rows.forEach((n, j) => n.classList.toggle("sel", j === palSel));
        if (rows[palSel]) rows[palSel].scrollIntoView({ block: "nearest" });
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); closePalette(); }
    });

    // ----- the panel: quick controls on top, everything else behind "All settings" -----
    let host = null, panelQuery = "";
    const DEPENDS = new Set(["surfWeather", "drumMode", "bubbleStyle", "gradMode", "slateShape", "scene", "colorMode", "albumBg", "bgTextMode", "gfx", "audioSource", "lyrics"]);
    function baseFor() { return { ...DEFAULTS, ...(PRESETS[SCENE_PRESET[cfg.scene]] || {}) }; }
    function updateDock() {
      dockName.textContent = SCENE_NAMES[cfg.scene] || cfg.scene;
      dockUndo.disabled = hist.i <= 0;
    }
    function drawLive(force) {
      if (force !== true && !panel.classList.contains("open")) return;
      const c = panel.querySelector(".spv-live"); if (!c) return;
      try {
        const g = c.getContext("2d"), cw = canvas.width, ch = canvas.height, k = Math.max(c.width / cw, c.height / ch), sw = c.width / k, sh = c.height / k;
        g.drawImage(canvas, (cw - sw) / 2, (ch - sh) / 2, sw, sh, 0, 0, c.width, c.height);
      } catch (e) {}
    }
    const liveTimer = setInterval(() => drawLive(), 600);
    function mkBtn(text, fn, cls) { const b = document.createElement("button"); b.className = "spv-btn" + (cls ? " " + cls : ""); b.textContent = text; b.onclick = fn; return b; }
    function renderPanel() {
      const keepScroll = panel.scrollTop;
      updateDock();
      panel.innerHTML = "";
      host = panel;
      const head = document.createElement("div");
      head.className = "spv-phead";
      head.innerHTML = '<h3>Visualizer</h3><input class="spv-q" type="search" placeholder="Search settings…" spellcheck="false" autocomplete="off"><button class="spv-x" title="Close settings (S)"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      panel.appendChild(head);
      head.querySelector(".spv-x").onclick = togglePanel;
      const qi = head.querySelector(".spv-q");
      qi.value = panelQuery;
      qi.oninput = () => { panelQuery = qi.value; renderPanel(); const n = panel.querySelector(".spv-q"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
      qi.onkeydown = (e) => { if (!(e.ctrlKey || e.metaKey)) e.stopPropagation(); if (e.key === "Escape" && panelQuery) { panelQuery = ""; renderPanel(); } };

      const q = panelQuery.trim().toLowerCase();
      if (q) {
        const toks = q.split(/\s+/);
        const sceneHits = VALID.filter((id) => toks.every((t) => (SCENE_NAMES[id] + " " + id).toLowerCase().includes(t)));
        if (sceneHits.length) {
          const r = document.createElement("div"); r.className = "spv-btnrow";
          for (const id of sceneHits) { const c = document.createElement("button"); c.className = "spv-chip" + (id === cfg.scene ? " on" : ""); c.textContent = SCENE_NAMES[id]; c.onclick = () => { pickScene(id); }; r.appendChild(c); }
          panel.appendChild(r);
        }
        let n = 0;
        for (const item of SCHEMA) {
          if (item.type === "live" || !item.label) continue;
          if (item.showIf && !item.showIf(cfg)) continue;
          const hay = (item.label + " " + (item.group || "") + " " + item.key + " " + TAB_NAMES[item.tab]).toLowerCase();
          if (!toks.every((t) => hay.includes(t))) continue;
          const bd = document.createElement("div"); bd.className = "spv-badge"; bd.textContent = TAB_NAMES[item.tab] + (item.group ? " › " + item.group : item.adv ? " › Advanced" : "");
          panel.appendChild(bd); panel.appendChild(mkRow(item, DEPENDS)); n++;
        }
        if (!n && !sceneHits.length) { const e = document.createElement("div"); e.className = "spv-sep"; e.style.textTransform = "none"; e.textContent = "Nothing matches. Press Ctrl+K for commands."; panel.appendChild(e); }
        panel.scrollTop = 0;
        return;
      }

      // scenes carousel (the current card is a live preview)
      const sp0 = document.createElement("div"); sp0.className = "spv-sep"; sp0.style.marginTop = "6px"; sp0.textContent = "Scenes"; panel.appendChild(sp0);
      const car = document.createElement("div"); car.className = "spv-car"; let curCard = null;
      for (const id of VALID) {
        const b = document.createElement("button");
        const on = cfg.scene === id;
        b.className = "spv-card" + (on ? " on" : "");
        b.title = SCENE_NAMES[id];
        b.innerHTML = '<span class="spv-thumb">' + (on ? '<canvas class="spv-live" width="160" height="78"></canvas>' : '<svg viewBox="0 0 120 58" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' + (THUMBS[id] || "") + '</svg>') + '</span><span class="spv-cn">' + SCENE_NAMES[id] + '</span>';
        b.onclick = () => pickScene(id);
        if (on) curCard = b;
        car.appendChild(b);
      }
      panel.appendChild(car);
      // quick actions
      const r1 = document.createElement("div"); r1.className = "spv-btnrow"; r1.style.marginTop = "0";
      r1.append(mkBtn("Randomize", surprise, "pri"), mkBtn("Colours", randomizeColors));
      const bu = mkBtn("↶ Undo", () => histGo(-1)); bu.disabled = hist.i <= 0; if (bu.disabled) bu.style.opacity = ".4";
      r1.append(bu, mkBtn("↷ Redo", () => histGo(1)), mkBtn("★ Save look", favSave));
      panel.appendChild(r1);
      const r2 = document.createElement("div"); r2.className = "spv-btnrow"; r2.style.alignItems = "center";
      const lb = document.createElement("span"); lb.className = "spv-lbl"; lb.textContent = "Lock"; r2.appendChild(lb);
      for (const k of Object.keys(LOCKS)) { const c = document.createElement("button"); c.className = "spv-chip" + (cfg[k] ? " on" : ""); c.textContent = (cfg[k] ? "🔒 " : "") + LOCKS[k]; c.title = "Keep the " + LOCKS[k] + " when you randomize or Director cuts"; c.onclick = () => toggleLock(k); r2.appendChild(c); }
      panel.appendChild(r2);
      if ((cfg.favs || []).length) {
        const r3 = document.createElement("div"); r3.className = "spv-btnrow";
        (cfg.favs || []).forEach((f, i) => {
          const w = document.createElement("span"); w.className = "spv-fav";
          const a1 = document.createElement("button"); a1.textContent = "★ " + f.n; a1.title = "Apply"; a1.onclick = () => favApply(i);
          const a2 = document.createElement("button"); a2.className = "d"; a2.textContent = "×"; a2.title = "Delete"; a2.onclick = () => favDel(i);
          w.append(a1, a2); r3.appendChild(w);
        });
        panel.appendChild(r3);
      }
      const kl = document.createElement("label"); kl.className = "spv-keep"; kl.style.marginTop = "10px";
      const kc = document.createElement("input"); kc.type = "checkbox"; kc.checked = !!cfg.keepLook; kc.onchange = () => setCfg("keepLook", kc.checked);
      kl.append(kc, " keep my colours when switching scenes");
      panel.appendChild(kl);

      // deep settings drawer
      const deep = document.createElement("details"); deep.className = "spv-deep"; deep.open = !!cfg.menuDeep;
      deep.ontoggle = () => { if (cfg.menuDeep !== deep.open) { cfg.menuDeep = deep.open; saveSettings(cfg); } };
      const dsum = document.createElement("summary"); dsum.textContent = "All settings"; deep.appendChild(dsum);
      host = deep;
      const tabs = document.createElement("div");
      tabs.className = "spv-tabs"; tabs.style.marginTop = "2px";
      for (const [k, nm] of Object.entries(TAB_NAMES)) {
        const b = document.createElement("button");
        b.className = "spv-tab" + (panelTab === k ? " on" : "");
        b.textContent = nm;
        b.onclick = () => { panelTab = k; renderPanel(); };
        tabs.appendChild(b);
      }
      deep.appendChild(tabs);
      let lastGroup = null, advBox = null;
      for (const item of SCHEMA) {
        if (item.tab !== panelTab) continue;
        if (item.showIf && !item.showIf(cfg)) continue;
        if (item.adv) {
          if (!advBox) {
            advBox = document.createElement("details");
            advBox.className = "spv-adv";
            advBox.open = !!panel._advOpen;
            advBox.ontoggle = () => { panel._advOpen = advBox.open; };
            const sm = document.createElement("summary");
            sm.textContent = "Advanced";
            advBox.appendChild(sm);
          }
          advBox.appendChild(mkRow(item, DEPENDS));
          continue;
        }
        if (item.group && item.group !== lastGroup) {
          lastGroup = item.group;
          const sp = document.createElement("div");
          sp.className = "spv-sep";
          sp.textContent = item.group;
          deep.appendChild(sp);
        }
        if (item.type === "live") { renderLiveBox(); continue; }
        deep.appendChild(mkRow(item, DEPENDS));
      }
      if (advBox) deep.appendChild(advBox);
      const io = document.createElement("div");
      io.className = "spv-btnrow";
      io.style.marginTop = "14px";
      io.append(
        mkBtn("Reset", () => { resetView(); applyPreset({ ...DEFAULTS }, { keep: ["favs", "favSeq", "menuDeep", "lockScene", "lockColors", "lockMotion", "volCurve"] }); }),
        mkBtn("Export", () => {
          const json = JSON.stringify(cfg);
          try { navigator.clipboard.writeText(json); Spicetify.showNotification("Visualizer settings copied"); }
          catch (e) { window.prompt("Copy your settings:", json); }
        }),
        mkBtn("Import", () => {
          const raw = window.prompt("Paste settings JSON:");
          if (!raw) return;
          try { applyPreset({ ...DEFAULTS, ...JSON.parse(raw) }, { keep: [] }); }
          catch (e) { Spicetify.showNotification("Invalid settings JSON", true); }
        })
      );
      deep.appendChild(io);
      panel.appendChild(deep);
      host = panel;

      const hint = document.createElement("div");
      hint.className = "spv-sep";
      hint.style.textTransform = "none";
      hint.textContent = "Ctrl+K commands · X randomize · [ ] scenes · Ctrl+Z undo · C colours · W window · F fullscreen · S settings · H hide UI";
      panel.appendChild(hint);
      panel.scrollTop = keepScroll;
      if (curCard) { car.scrollLeft = curCard.offsetLeft - car.clientWidth / 2 + curCard.offsetWidth / 2; drawLive(true); }
    }
    function resetView() { view.yawOff = 0; view.pitchOff = 0; view.zoom = 1; }
    function applyPreset(next, opts) {
      // audio source / device / live gain are never touched by presets; `keep` lists other settings that survive
      const keys = ["audioSource", "audioDevice", "liveGain"].concat((opts && opts.keep) || []);
      const keep = {};
      for (const k of keys) keep[k] = cfg[k];
      if (!(opts && opts.keep)) keep.lyrics = cfg.lyrics;
      Object.assign(cfg, next, keep);
      if (MIGRATE[cfg.scene]) cfg.scene = MIGRATE[cfg.scene];
      if (!VALID.includes(cfg.scene)) cfg.scene = "galaxy";
      saveSettings(cfg);
      sceneStateKey = "";
      drawErrorShown = false;
      lutKey = "";
      applyShape();
      resize();
      buildBackdrop();
      if (cfg.audioSource === "live" && !live.ok && !live.busy) startLive();
      updateInfo(currentItem());
      renderPanel();
      if (!hist.busy) histPush();
    }

    // ----- fullscreen / UI -----
    function toggleFullscreen() {
      if (document.fullscreenElement) document.exitFullscreen();
      else root.requestFullscreen && root.requestFullscreen().catch(() => {});
    }
    function onFsChange() {
      const fs = document.fullscreenElement === root;
      root.classList.toggle("spv-fs", fs);
      btnFs.textContent = fs ? "✕ Exit fullscreen" : "⛶ Fullscreen";
      applyShape();
      setTimeout(resize, 50);
      wake();
    }
    function wake() {
      root.classList.remove("spv-idle");
      clearTimeout(idleTimer);
      if (document.fullscreenElement && !panel.classList.contains("open")) {
        idleTimer = setTimeout(() => root.classList.add("spv-idle"), 2500);
      }
    }
    function togglePanel() {
      panel.classList.toggle("open");
      wake();
    }
    function onKey(e) {
      const tag = (e.target && e.target.tagName) || "";
      const cm = (e.ctrlKey || e.metaKey) && !e.altKey, kk = (e.key || "").toLowerCase();
      if (cm && kk === "k") { e.preventDefault(); togglePalette(); return; }
      if (cm && kk === "z" && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); histGo(e.shiftKey ? 1 : -1); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (pal.classList.contains("open")) return;
      const k = e.key.toLowerCase();
      if (cfg.scene === "surf" && (e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); if (e.key === " ") surfTrick(); else if (sceneStateKey === "surf" && sceneState) { surfHold(); sceneState.tx = clamp(sceneState.tx + (e.key === "ArrowLeft" ? -6 : 6), -17, 17); } return; }
      if (k === "f" && !floating) toggleFullscreen();
      else if (k === "s") togglePanel();
      else if (k === "h") root.classList.toggle("spv-idle");
      else if (k === "r") resetView();
      else if (k === "w") setWindow(!floating);
      else if (k === "c") randomizeColors();
      else if (k === "x") surprise();
      else if (k === "[") stepScene(-1);
      else if (k === "]") stepScene(1);
    }

    // camera drag (orbit around the subject) / wheel (zoom)
    let drag = null;
    function surfPt(e) { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, px: (e.clientX - r.left) * (W / r.width), py: (e.clientY - r.top) * (H / r.height) }; }
    function surfHold() { const S = sceneState; if (sceneStateKey !== "surf" || !S) return; if (S.steerT <= 0) { S.tx = S.sx; S.tu = S.u; } S.steerT = 6; }
    function surfTrick() {
      const S = sceneState; if (sceneStateKey !== "surf" || !S || S.air > 0) return;
      S.air = 0.001; S.spinDir = Math.random() < 0.5 ? -1 : 1; S.tricks++;
      for (let k = 0; k < 30; k++) S.sp.push({ x: S.sx, y: sfHero(S.sx, SF_CREST - S.u, 5, S.ph) + 0.3, z: SF_CREST - S.u, vx: (Math.random() - 0.5) * 7, vy: 3 + Math.random() * 6, vz: (Math.random() - 0.5) * 5, l: 1, s: 1 });
    }
    const onDown = (e) => {
      if (djPointerDown(e)) return;
      if (cfg.scene === "brutalist") { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, st: performance.now(), lock: true }; return; }
      if (cfg.scene === "surf") {
        drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, st: performance.now(), lock: true, steer: true, moved: false, base: (sceneStateKey === "surf" && sceneState) ? sceneState.sx : 0 };
        try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
        return;
      }
      drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, st: performance.now() };
      canvas.style.cursor = "grabbing";
      try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
    };
    const onMove = (e) => {
      if (djPointerMove(e)) return;
      if (drag && drag.steer) {
        const dx = e.clientX - drag.sx; if (Math.abs(dx) > 6) drag.moved = true;
        if (drag.moved && sceneStateKey === "surf" && sceneState) { surfHold(); const r = canvas.getBoundingClientRect(); sceneState.tx = clamp(drag.base + dx / r.width * 34, -17, 17); }
        return;
      }
      if (!drag || drag.lock) return;
      // drag right -> the object turns right (camera swings left); drag down -> look from above
      view.yawOff -= (e.clientX - drag.x) * 0.006;
      view.pitchOff = clamp(view.pitchOff + (e.clientY - drag.y) * 0.006, -1.3, 1.3);
      drag.x = e.clientX; drag.y = e.clientY;
    };
    const onUp = (e) => {
      if (djPointerUp(e)) return;
      if (drag && drag.steer && !drag.moved && e && e.type === "pointerup") surfTrick();
      if (drag && e && e.type === "pointerup" && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5 && performance.now() - drag.st < 400) {
        const r = canvas.getBoundingClientRect();
        pokes.push({ x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) });
        if (pokes.length > 6) pokes.shift();
      }
      drag = null; canvas.style.cursor = cfg.scene === "surf" ? "pointer" : cfg.scene === "brutalist" ? "default" : "grab";
    };
    const onWheel = (e) => {
      e.preventDefault();
      if (cfg.scene === "surf") { if (sceneStateKey === "surf" && sceneState) { surfHold(); sceneState.tu = clamp(sceneState.tu + e.deltaY * 0.004, 0.9, 5.4); } return; }
      if (cfg.scene === "brutalist") return;
      view.zoom = clamp(view.zoom * (e.deltaY > 0 ? 0.92 : 1.08), 0.4, 3);
    };

    btnSettings.onclick = togglePanel;
    btnFs.onclick = toggleFullscreen;
    canvas.ondblclick = (e) => {
      if (cfg.djMode !== "off" && dj.a > 0.3) { const q = surfPt(e); if (Math.hypot(q.px - dj.hit.x, q.py - dj.hit.y) <= dj.hit.R * 1.15) return; }
      if (performance.now() - (dj.hitT || -1e9) < 700) return; // the first click of the pair grabbed the DJ (and moved him), so the second one lands elsewhere
      if (!floating) toggleFullscreen();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("mousemove", wake);
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKey);
    Spicetify.Player.addEventListener("songchange", loadTrack);

    // init
    histPush();
    renderPanel();
    applyShape();
    resize();
    loadTrack();
    raf = requestAnimationFrame(frame);
    if (cfg.audioSource === "live") startLive();

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      try { if (floatEl) floatEl.remove(); if (home.ph) home.ph.remove(); if (window.__SPV_FLOAT && window.__SPV_FLOAT.destroy) window.__SPV_FLOAT = null; } catch (e) {}
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer); clearInterval(liveTimer); clearTimeout(hist.t);
      stopLive();
      ro.disconnect();
      try { const ec = document.getElementById("spv-extra-css"); if (ec) ec.remove(); } catch (e) {}
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKey);
      try { Spicetify.Player.removeEventListener("songchange", loadTrack); } catch (e) {}
      if (document.fullscreenElement === root) document.exitFullscreen();
    }
    // handy for diagnosing: __d.debug() in the devtools console
    destroy.debug = () => ({ scene: cfg.scene, source: cfg.audioSource, liveOk: live.ok, liveErr: live.err, bpm: Math.round(A.bpm), locked: live.tr.locked, conf: +live.tr.conf.toFixed(2), beatIdx: A.beatIdx, lyrics: lyr.state, lyricLines: lyr.lines.length, turns: (sceneState && sceneState.turns) || 0 });
    const unmount = () => { if (floating) return; destroy(); }; // React leaving the page keeps a floating window alive
    unmount.debug = destroy.debug; unmount.win = setWindow; unmount.destroy = destroy;
    return unmount;
  }

  function App() {
    const React = Spicetify.React;
    const ref = React.useRef(null);
    React.useEffect(() => {
      if (!ref.current) return;
      try {
        return mount(ref.current);
      } catch (e) {
        console.error("[Visualizer]", e);
        ref.current.style.color = "#fff";
        ref.current.style.padding = "24px";
        ref.current.textContent = "Visualizer failed to start: " + (e && e.message ? e.message : String(e));
      }
    }, []);
    return React.createElement("div", { ref, style: { width: "100%", height: "100%" } });
  }

  return {
    mount,
    render: function () { return Spicetify.React.createElement(App); },
  };
})();

function render() {
  return SPV.render();
}
