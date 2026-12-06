const $ = (id) => document.getElementById(id);
const LANGUAGE = "en";
const STRINGS = {
  en: {
    appTitle: "Image Grid Composer",
    gallery: {
      title: "Gallery",
      addImages: "+ Add images",
      empty: "Upload images, then drag them onto the grid.",
    },
    canvas: {
      title: "Canvas",
      dimensions: "Canvas",
      preset: "Preset",
      custom: "Custom",
      presetSafe: "Instax Wide (safe edge)",
      presetEdge: "Instax Wide (up to edge)",
      widthPx: "Width px",
      heightPx: "Height px",
      widthMm: "Width mm",
      heightMm: "Height mm",
      lockPx: "🔓 Lock px",
      lockMm: "🔓 Lock mm",
      lockDpi: "🔓 Lock DPI",
      pxLocked: "🔒 px locked",
      mmLocked: "🔒 mm locked",
      dpiLocked: "🔒 DPI locked",
      dpi: "DPI",
      aspectRatio: "Aspect ratio",
      ratioHeight: "Keep height",
      ratioWidth: "Keep width",
      ratioHeightHelp: "When the ratio changes, adjust the height",
      ratioWidthHelp: "When the ratio changes, adjust the width",
      safeArea: "Safe area",
      top: "Top",
      left: "Left",
      bottom: "Bottom",
      right: "Right",
      safeUsage: "Safe area usage",
      overlay: "Overlay only",
      layout: "Respect in layout",
      aspectReadout: "Canvas aspect ratio: {ratio} ({decimal})",
      presetSummary: "{width}×{height} px · {widthMm}×{heightMm} mm",
      customDescription: "Set all parameters manually",
      status: "{width} × {height} px · {widthMm} × {heightMm} mm · {rows}×{columns} grid",
      statusDimensions: "{width} × {height} px · {widthMm} × {heightMm} mm",
      statusGrid: "· {rows}×{columns} grid",
    },
    grid: {
      title: "Grid",
      rows: "Rows",
      columns: "Columns",
      outerSpacing: "Outer space",
      imageSpacing: "Image gap",
      imageSpacingHelp: "Spacing between grid items only",
      background: "Background",
    },
    pattern: {
      title: "Spacing",
      texture: "Texture",
      none: "None",
      dots: "Dots",
      grid: "Grid",
      diagonal: "Diagonal",
      paper: "Paper",
      custom: "Custom",
      upload: "Upload texture",
      background: "Texture bg",
      color: "Pattern color",
      transparent: "Transparent bg",
      zoom: "Texture zoom",
      opacity: "Opacity",
      positionX: "Position X",
      positionY: "Position Y",
    },
    image: {
      title: "Image",
      selected: "Selected",
      empty: "No image assigned.",
      snap: "Snap to grid",
      infoSymbol: "ⓘ",
      snapHelp: "Align image edges with nearby grid edges",
      rowSpan: "Row span",
      columnSpan: "Column span",
      fit: "Fit",
      cover: "Cover",
      contain: "Contain",
      coverHelp: "Fills the cell; may crop",
      containHelp: "Shows the whole image",
      rotation: "Rotation",
      rotationValueLabel: "Rotation in degrees",
      zoom: "Zoom",
      zoomValueLabel: "Zoom level",
      resetRotation: "Reset rotation",
      resetZoom: "Reset zoom",
      resetImage: "Reset image",
      rotationControls: "Rotation controls",
      rotationSteps: "Step",
      rotationPresets: "Preset",
      stepMinus90: "↺ 90°",
      stepMinus45: "↺ 45°",
      stepPlus45: "↻ 45°",
      stepPlus90: "↻ 90°",
      stepMinus90Title: "Rotate counterclockwise by 90 degrees",
      stepMinus45Title: "Rotate counterclockwise by 45 degrees",
      stepPlus45Title: "Rotate clockwise by 45 degrees",
      stepPlus90Title: "Rotate clockwise by 90 degrees",
      preset0: "0°",
      preset180: "180°",
      preset270: "270°",
      preset0Title: "Set rotation to 0 degrees",
      preset180Title: "Set rotation to 180 degrees",
      preset270Title: "Set rotation to 270 degrees",
      zoomMinus5: "−5%",
      zoomPlus5: "+5%",
      zoomOut5: "Zoom out by 5%",
      zoomIn5: "Zoom in by 5%",
      panX: "Pan X",
      panY: "Pan Y",
      flipHorizontal: "Flip horizontal",
      flipVertical: "Flip vertical",
      remove: "Remove",
      selectedFile: "Image: {name}",
    },
    export: {
      title: "Export",
      format: "Format",
      quality: "Quality",
      download: "Download",
      clear: "Clear",
      clearFull: "Clear composition",
      resetApp: "Start over",
      resetAppHelp: "Reload without URL settings and clear all work",
      resetAppConfirm: "Start over without URL parameters? This clears images, placements, and settings.",
      png: "PNG",
      jpeg: "JPEG",
    },
    emptyContext: {
      title: "Choose a workspace",
      description: "Select a tab to open its controls here.",
      gallery: "Open gallery",
    },
    navigation: {
      gallery: "Gallery",
      canvas: "Canvas",
      grid: "Grid",
      spacing: "Spacing",
      image: "Image",
      export: "Export",
      main: "Main navigation",
    },
    zoom: {
      fitWidth: "Fit width",
      fitHeight: "Fit height",
      fitBoth: "Fit all",
      fitShortWidth: "Fit W",
      fitShortHeight: "Fit H",
      fitShortBoth: "Fit all",
      fit: "Fit",
      fitFull: "Fit canvas to view",
      fitMenuLabel: "Canvas fit options",
      zoomPresetsLabel: "Zoom levels",
      outSymbol: "−",
      inSymbol: "+",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      percent: "{value}%",
      currentPercent: "Current canvas zoom: {value}%",
      outSymbol: "−",
      inSymbol: "+",
      zoomOut: "Zoom out",
      zoomIn: "Zoom in",
      zoomPresetsLabel: "Zoom levels",
      fitMenuLabel: "Canvas fit options",
      preset50: "50%",
      preset75: "75%",
      preset100: "100%",
      preset125: "125%",
      preset150: "150%",
    },
    select: {
      choose: "Select this option",
      preset: ["Set size and safe area", "Custom"],
      safeMode: [
        "Guide only; does not affect layout",
        "Grid and spacing start at the safe area",
      ],
      fit: ["Fills the cell; may crop", "Shows the whole image"],
      format: ["Lossless with transparency", "Smaller file; quality adjustable"],
      pattern: ["No texture", "Dots", "Grid", "Diagonal", "Paper", "Uploaded texture"],
    },
    units: {
      px: "px",
      mm: "mm",
      dpi: "DPI",
      rows: "rows",
      columns: "columns",
      times: "×",
      range: "0–1",
      mmConversion: "≈ {value} mm",
      rotationValue: "{value}°",
      zoomValue: "{value}×",
      rotationInput: "°",
      zoomInput: "×",
    },
    actions: {
      decrease: "Decrease by {step}",
      increase: "Increase by {step}",
      minus: "−",
      plus: "+",
      reset: "Reset",
      restore: "Restore the initial value",
      selectOption: "Select {label}: {description}",
    },
    errors: {
      load: "Unable to load {name}",
      export: "Export failed.",
    },
  },
};
const t = (key, values = {}) => {
  let value = key
    .split(".")
    .reduce((entry, part) => entry?.[part], STRINGS[LANGUAGE]);
  return String(value ?? "").replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
};
function localizeMarkup(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-before]").forEach((el) => {
    let label = document.createElement("span");
    label.className = "control-label-text";
    label.textContent = t(el.dataset.i18nBefore);
    label.title = label.textContent;
    el.insertBefore(label, el.firstChild);
  });
  root.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  root.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
  });
  root.querySelectorAll("button[data-i18n]").forEach((button) => {
    if (!button.hasAttribute("title")) button.title = button.textContent;
    if (!button.hasAttribute("aria-label"))
      button.setAttribute("aria-label", button.textContent);
  });
}
const uid = () =>
  globalThis.crypto?.randomUUID?.() ||
  `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const canvas = $("canvas"),
  ctx = canvas.getContext("2d");
const presets = {
  "instax-safe": {
    w: 1434,
    h: 902,
    t: 51,
    l: 81,
    b: 50,
    r: 81,
    outer: 0,
    pad: 130,
    dpi: 367.92,
    mode: "layout",
  },
  "instax-edge": {
    w: 1434,
    h: 902,
    t: 44,
    l: 54,
    b: 43,
    r: 54,
    outer: 0,
    pad: 130,
    dpi: 367.92,
    mode: "layout",
  },
};
const zoomPresetButtons = Array.from(
  document.querySelectorAll("[data-view-zoom]"),
);
let renderedViewScale = 1;
let lastCanvasAspect = "";
const state = {
  viewZoom: 1,
  viewMode: "both",
  viewPanX: 0,
  viewPanY: 0,
  images: [],
  placements: [],
  texture: null,
  selectedImage: null,
  selectedPlacement: null,
  drag: null,
  settings: {
    w: 1434,
    h: 902,
    t: 51,
    l: 81,
    b: 50,
    r: 81,
    mode: "overlay",
    rows: 1,
    cols: 2,
    outer: 0,
    pad: 0,
    dpi: 96,
    mmLocked: false,
    dpiLocked: false,
    pxLocked: false,
    aspectMode: "height",
    snap: true,
    preset: "custom",
    bg: "#ffffff",
    textureBg: "#f5f1e8",
    textureFg: "#b8b0a0",
    textureTransparent: false,
    pattern: "none",
    patternScale: 1,
    patternOpacity: 1,
    patternX: 0,
    patternY: 0,
    format: "png",
    quality: 0.92,
  },
};
const controls = {
  snap: "snap",
  width: "w",
  height: "h",
  safeTop: "t",
  safeLeft: "l",
  safeBottom: "b",
  safeRight: "r",
  safeMode: "mode",
  rows: "rows",
  columns: "cols",
  outerPadding: "outer",
  imagePadding: "pad",
  bgColor: "bg",
  pattern: "pattern",
  textureBg: "textureBg",
  textureFg: "textureFg",
  textureTransparent: "textureTransparent",
  patternScale: "patternScale",
  patternOpacity: "patternOpacity",
  patternX: "patternX",
  patternY: "patternY",
  format: "format",
  quality: "quality",
};
function loadUrl() {
  const q = new URLSearchParams(location.search),
    preset = q.get("preset");
  if (presets[preset]) Object.assign(state.settings, presets[preset]);
  if (preset) state.settings.preset = presets[preset] ? preset : "custom";
  for (const [id, key] of Object.entries(controls)) {
    if (!q.has(key)) continue;
    let v = q.get(key);
    state.settings[key] = [
      "mode",
      "pattern",
      "format",
      "bg",
      "textureBg",
      "textureFg",
    ].includes(key)
      ? v
      : key === "textureTransparent" || key === "snap"
        ? v === "true"
        : Number(v);
  }
  if (q.has("dpi")) state.settings.dpi = Number(q.get("dpi"));
  if (q.has("mmLocked")) state.settings.mmLocked = q.get("mmLocked") === "true";
  if (q.has("dpiLocked"))
    state.settings.dpiLocked = q.get("dpiLocked") === "true";
  if (q.has("pxLocked"))
    state.settings.pxLocked = q.get("pxLocked") === "true";
  if (q.has("aspectMode")) state.settings.aspectMode = q.get("aspectMode");
  if (state.settings.pxLocked) {
    state.settings.mmLocked = false;
    state.settings.dpiLocked = false;
  } else if (state.settings.mmLocked) {
    state.settings.dpiLocked = false;
  }
  syncControls();
}
function syncControls() {
  for (const [id, key] of Object.entries(controls)) {
    if (key === "textureTransparent" || key === "snap")
      $(id).checked = !!state.settings[key];
    else $(id).value = state.settings[key];
  }
  $("preset").value = state.settings.preset || "custom";
  if (typeof refreshChoiceGroups === "function") refreshChoiceGroups();
}
function gcd(a, b) {
  return b ? gcd(b, a % b) : a;
}
function syncMetricUnits() {
  let dpi = Number(state.settings.dpi) || 96;
  document.querySelectorAll("[data-mm-for]").forEach((el) => {
    let input = $(el.dataset.mmFor),
      value = Number(input?.value);
    el.textContent = Number.isFinite(value)
      ? t("units.mmConversion", {
          value: ((value / dpi) * 25.4).toFixed(2),
        })
      : "";
  });
}
function syncMetrics(changed) {
  let s = state.settings,
    dpi = Number(s.dpi) || 96,
    w = Number(s.w),
    h = Number(s.h),
    mw = (w / dpi) * 25.4,
    mh = (h / dpi) * 25.4;
  if (s.pxLocked && changed && (changed === "widthMm" || changed === "heightMm")) {
    let fixedMm =
      changed === "widthMm"
        ? Number($("widthMm").value)
        : Number($("heightMm").value);
    if (fixedMm) dpi = ((changed === "widthMm" ? w : h) / fixedMm) * 25.4;
    s.dpi = dpi;
    mw = (w / dpi) * 25.4;
    mh = (h / dpi) * 25.4;
  }
  if (s.mmLocked && changed && (changed === "w" || changed === "h")) {
    let fixedMm =
      changed === "w"
        ? Number($("widthMm").value)
        : Number($("heightMm").value);
    if (changed === "w" && fixedMm) dpi = (w / fixedMm) * 25.4;
    if (changed === "h" && fixedMm) dpi = (h / fixedMm) * 25.4;
    s.dpi = dpi;
    mw = (w / dpi) * 25.4;
    mh = (h / dpi) * 25.4;
  }
  if (s.dpiLocked) {
    mw = (w / dpi) * 25.4;
    mh = (h / dpi) * 25.4;
  }
  $("widthMm").value = mw.toFixed(2);
  $("heightMm").value = mh.toFixed(2);
  $("dpi").value = Number(dpi).toFixed(2);
  let g = gcd(w, h);
  $("aspectRatio").value = `${w / g}:${h / g}`;
  syncMetricUnits();
  $("lockPx").textContent = s.pxLocked
    ? t("canvas.pxLocked")
    : t("canvas.lockPx");
  $("lockMm").textContent = s.mmLocked
    ? t("canvas.mmLocked")
    : t("canvas.lockMm");
  $("lockDpi").textContent = s.dpiLocked
    ? t("canvas.dpiLocked")
    : t("canvas.lockDpi");
  ["lockPx", "lockMm", "lockDpi"].forEach((id) => {
    $(id).title = $(id).textContent;
    $(id).setAttribute("aria-label", $(id).textContent);
  });
  let ratioHelp =
    s.aspectMode === "height"
      ? t("canvas.ratioHeightHelp")
      : t("canvas.ratioWidthHelp");
  $("aspectMode").textContent =
    s.aspectMode === "height"
      ? t("canvas.ratioHeight")
      : t("canvas.ratioWidth");
  $("aspectMode").title = ratioHelp;
  $("aspectMode").setAttribute("aria-label", ratioHelp);
  $("aspectModeHelp").textContent = ratioHelp;
  let presetLocked = s.preset !== "custom";
  $("width").disabled = presetLocked || s.pxLocked;
  $("height").disabled = presetLocked || s.pxLocked;
  $("aspectRatio").disabled = presetLocked || s.pxLocked || s.mmLocked;
  $("aspectMode").disabled = presetLocked || s.pxLocked || s.mmLocked;
  $("widthMm").disabled = presetLocked || s.mmLocked;
  $("heightMm").disabled = presetLocked || s.mmLocked;
  $("dpi").disabled = presetLocked || s.dpiLocked;
}
function metricEvents() {
  ["widthMm", "heightMm"].forEach((id) =>
    $(id).addEventListener("input", () => {
      let s = state.settings;
      if (s.pxLocked) {
        syncMetrics(id);
        updateUrl();
        render();
        return;
      }
      if (s.mmLocked) return;
      let dpi = Number(s.dpi) || 96;
      if (id === "widthMm")
        s.w = Math.max(1, Math.round((Number($(id).value) * dpi) / 25.4));
      else s.h = Math.max(1, Math.round((Number($(id).value) * dpi) / 25.4));
      syncControls();
      syncMetrics(id);
      updateUrl();
      render();
    }),
  );
  $("dpi").addEventListener("input", () => {
    let s = state.settings;
    if (s.dpiLocked) return;
    s.dpi = Math.max(1, Number($("dpi").value) || 96);
    syncMetrics("dpi");
    updateUrl();
    render();
  });
  $("aspectRatio").addEventListener("change", () => {
    let raw = $("aspectRatio").value.trim().replace("/", ":"),
      parts = raw.split(":").map(Number),
      ratio = parts[1] ? parts[0] / parts[1] : Number(parts[0]);
    if (!ratio || ratio <= 0) return;
    if (state.settings.aspectMode === "height")
      state.settings.h = Math.max(1, Math.round(state.settings.w / ratio));
    else state.settings.w = Math.max(1, Math.round(state.settings.h * ratio));
    syncControls();
    syncMetrics("aspect");
    updateUrl();
    render();
  });
  $("lockPx").onclick = () => {
    state.settings.pxLocked = !state.settings.pxLocked;
    if (state.settings.pxLocked) {
      state.settings.mmLocked = false;
      state.settings.dpiLocked = false;
    }
    syncMetrics();
    updateUrl();
  };
  $("lockMm").onclick = () => {
    state.settings.mmLocked = !state.settings.mmLocked;
    if (state.settings.mmLocked) {
      state.settings.pxLocked = false;
      state.settings.dpiLocked = false;
    }
    syncMetrics();
    updateUrl();
  };
  $("lockDpi").onclick = () => {
    state.settings.dpiLocked = !state.settings.dpiLocked;
    if (state.settings.dpiLocked) {
      state.settings.pxLocked = false;
      state.settings.mmLocked = false;
    }
    syncMetrics();
    updateUrl();
  };
  $("aspectMode").onclick = () => {
    state.settings.aspectMode =
      state.settings.aspectMode === "height" ? "width" : "height";
    syncMetrics();
    updateUrl();
  };
}

function updateUrl() {
  const q = new URLSearchParams();
  for (const [key, v] of Object.entries(state.settings)) q.set(key, v);
  history.replaceState(null, "", "?" + q);
}
function settingEvents() {
  for (const [id, key] of Object.entries(controls))
    $(id).addEventListener("input", () => {
      let s = state.settings,
        oldW = s.w,
        oldH = s.h,
        v = $(id).value;
      state.settings[key] = [
        "mode",
        "pattern",
        "format",
        "bg",
        "textureBg",
        "textureFg",
      ].includes(key)
        ? v
        : key === "textureTransparent" || key === "snap"
          ? $(id).checked
          : Number(v);
      if ((key === "w" || key === "h") && s.mmLocked) {
        if (key === "w" && oldW) s.h = Math.max(1, Math.round((s.w * oldH) / oldW));
        if (key === "h" && oldH) s.w = Math.max(1, Math.round((s.h * oldW) / oldH));
      }
      if (key === "w" || key === "h") syncMetrics(id);
      render();
      refreshChoiceGroups();
      updateUrl();
    });
  $("preset").onchange = () => {
    let value = $("preset").value;
    if (value === "custom") {
      state.settings.preset = "custom";
      setPresetLock(false);
      updateUrl();
      render();
      return;
    }
    let p = presets[value];
    if (!p) return;
    state.settings.preset = value;
    Object.assign(state.settings, {
      w: p.w,
      h: p.h,
      t: p.t,
      l: p.l,
      b: p.b,
      r: p.r,
      outer: p.outer,
      pad: p.pad,
      dpi: p.dpi,
      mode: p.mode,
    });
    setPresetLock(true);
    syncControls();
    syncMetrics();
    updateUrl();
    render();
  };
}
function addFiles(files) {
  [...files].forEach((file) => {
    let isImage =
      file.type.startsWith("image/") ||
      /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name);
    if (!isImage) return;
    let im = new Image(),
      src = URL.createObjectURL(file),
      entry = { id: uid(), name: file.name, el: im, loading: true };
    im.onload = () => {
      entry.loading = false;
      renderGallery();
    };
    im.onerror = () => {
      state.images = state.images.filter((x) => x !== entry);
      renderGallery();
      alert(t("errors.load", { name: file.name }));
    };
    im.src = src;
    state.images.push(entry);
    renderGallery();
    if (
      !document
        .querySelector("#menu-gallery")
        .classList.contains("menu-visible")
    )
      showMenu("gallery");
  });
}
$("files").onchange = (e) => {
  addFiles(e.target.files);
  e.target.value = "";
};
$("textureFile").onchange = (e) => {
  let file = e.target.files[0];
  if (!file) return;
  let im = new Image();
  im.onload = () => {
    state.texture = im;
    state.settings.pattern = "custom";
    $("pattern").value = "custom";
    render();
    updateUrl();
  };
  im.src = URL.createObjectURL(file);
};
function renderGallery() {
  let g = $("gallery");
  g.innerHTML = "";
  if (!state.images.length) {
    g.innerHTML =
      `<span class="muted">${t("gallery.empty")}</span>`;
    return;
  }
  state.images.forEach((im, i) => {
    let d = document.createElement("div");
    d.className = "thumb " + (state.selectedImage === im.id ? "selected" : "");
    d.innerHTML = `<img src="${im.el.src}"><span>${i + 1}</span>`;
    d.onclick = () => {
      state.selectedImage = im.id;
      state.selectedPlacement =
        state.placements.find((p) => p.imageId === im.id)?.id || null;
      renderGallery();
      renderInspector();
      render();
    };
    g.append(d);
  });
}
function layout() {
  let s = state.settings,
    x = s.mode === "layout" ? s.l + s.outer : s.outer,
    y = s.mode === "layout" ? s.t + s.outer : s.outer,
    w = s.w - (s.mode === "layout" ? s.l + s.r : 0) - s.outer * 2,
    h = s.h - (s.mode === "layout" ? s.t + s.b : 0) - s.outer * 2,
    cw = (w - (s.cols - 1) * s.pad) / s.cols,
    ch = (h - (s.rows - 1) * s.pad) / s.rows;
  return { x, y, w, h, cw, ch, stepX: cw + s.pad, stepY: ch + s.pad };
}
function cellAt(px, py) {
  let l = layout();
  return {
    c: Math.max(
      0,
      Math.min(state.settings.cols - 1, Math.floor((px - l.x) / l.stepX)),
    ),
    r: Math.max(
      0,
      Math.min(state.settings.rows - 1, Math.floor((py - l.y) / l.stepY)),
    ),
  };
}
function render(includeGuides = true) {
  let s = state.settings,
    wrap = $("canvas-wrap"),
    styles = wrap ? getComputedStyle(wrap) : null,
    paddingX = styles
      ? parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight)
      : 0,
    paddingY = styles
      ? parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom)
      : 0,
    availableW = Math.max(1, (wrap?.clientWidth || 730) - paddingX),
    availableH = Math.max(1, (wrap?.clientHeight || 500) - paddingY),
    fitW = availableW / s.w,
    fitH = availableH / s.h,
    fit =
      state.viewMode === "width"
        ? fitW
        : state.viewMode === "height"
          ? fitH
          : Math.min(fitW, fitH),
    scale = state.viewMode === "manual" ? state.viewZoom : Math.min(1, fit),
    fitBothScale = Math.min(1, fitW, fitH);
  let aspect = `${s.w} / ${s.h}`;
  if (aspect !== lastCanvasAspect) {
    lastCanvasAspect = aspect;
    document.documentElement.style.setProperty("--canvas-aspect", aspect);
    requestAnimationFrame(() => render());
  }
  renderedViewScale = scale;
  document.querySelector(".workspace").style.setProperty(
    "--view-pan-x",
    `${state.viewPanX}px`,
  );
  document.querySelector(".workspace").style.setProperty(
    "--view-pan-y",
    `${state.viewPanY}px`,
  );
  let zoomed =
    Math.abs(scale - fitBothScale) > 0.005 ||
    state.viewPanX !== 0 ||
    state.viewPanY !== 0;
  let workspace = document.querySelector(".workspace"),
    fitActive =
      (state.viewMode !== "manual" || Math.abs(scale - fitBothScale) < 0.005) &&
      state.viewPanX === 0 &&
      state.viewPanY === 0;
  workspace.classList.toggle("has-zoom", zoomed);
  $("fitCanvas").classList.toggle("active", fitActive);
  $("fitCanvas").setAttribute("aria-pressed", String(fitActive));
  document.querySelectorAll("[data-view-fit]").forEach((button) => {
    let active = state.viewMode === button.dataset.viewFit;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  let zoomPercent = Math.round(scale * 100);
  $("zoomReadout").textContent = t("zoom.percent", { value: zoomPercent });
  $("zoomReadout").title = t("zoom.currentPercent", { value: zoomPercent });
  let currentZoomLabel = t("zoom.currentPercent", { value: zoomPercent });
  $("zoomReadout").setAttribute("aria-label", currentZoomLabel);
  $("zoomMenuToggle").title = currentZoomLabel;
  $("zoomMenuToggle").setAttribute("aria-label", currentZoomLabel);
  zoomPresetButtons.forEach((button) => {
    let active = Math.abs(scale - Number(button.dataset.viewZoom)) < 0.005;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  canvas.width = s.w;
  canvas.height = s.h;
  canvas.style.width = `${s.w * scale}px`;
  canvas.style.height = `${s.h * scale}px`;
  ctx.clearRect(0, 0, s.w, s.h);
  ctx.fillStyle = s.bg;
  ctx.fillRect(0, 0, s.w, s.h);
  drawPattern();
  let l = layout();
  if (includeGuides) {
    ctx.save();
    ctx.strokeStyle = "#b8c0c9";
    ctx.lineWidth = 2;
    if (s.pad > 0) {
      for (let r = 0; r < s.rows; r++) {
        for (let c = 0; c < s.cols; c++) {
          ctx.strokeRect(l.x + c * l.stepX, l.y + r * l.stepY, l.cw, l.ch);
        }
      }
    } else {
      for (let r = 0; r <= s.rows; r++) {
        let gy = r === s.rows ? l.y + l.h : l.y + r * l.stepY;
        ctx.beginPath();
        ctx.moveTo(l.x, gy);
        ctx.lineTo(l.x + l.w, gy);
        ctx.stroke();
      }
      for (let c = 0; c <= s.cols; c++) {
        let gx = c === s.cols ? l.x + l.w : l.x + c * l.stepX;
        ctx.beginPath();
        ctx.moveTo(gx, l.y);
        ctx.lineTo(gx, l.y + l.h);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  state.placements.forEach((p) => drawPlacement(p, includeGuides));
  if (includeGuides) drawEmptySlotLabels();
  if (includeGuides && s.mode === "overlay") {
    ctx.save();
    ctx.strokeStyle = "rgba(64, 88, 200, 0.5)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.strokeRect(s.l, s.t, s.w - s.l - s.r, s.h - s.t - s.b);
    ctx.restore();
  }
  if (includeGuides && state.drag) drawDrag();
  let statusValues = {
    width: s.w,
    height: s.h,
    widthMm: ((s.w / (s.dpi || 96)) * 25.4).toFixed(1),
    heightMm: ((s.h / (s.dpi || 96)) * 25.4).toFixed(1),
    rows: s.rows,
    columns: s.cols,
  };
  $("canvasDimensionsInfo").textContent = t(
    "canvas.statusDimensions",
    statusValues,
  );
  $("canvasGridInfo").textContent = t("canvas.statusGrid", statusValues);
  $("canvasInfo").setAttribute("aria-label", t("canvas.status", statusValues));
  let gcd = (a, b) => (b ? gcd(b, a % b) : a),
    g = gcd(s.w, s.h);
  let aspectText = t("canvas.aspectReadout", {
    ratio: `${s.w / g}:${s.h / g}`,
    decimal: (s.w / s.h).toFixed(3),
  });
  $("canvasAspectChip").textContent = `${s.w / g}:${s.h / g}`;
  $("canvasAspectChip").title = aspectText;
  $("canvasAspectChip").setAttribute("aria-label", aspectText);
  syncMetricUnits();
}
function drawEmptySlotLabels() {
  let s = state.settings,
    l = layout(),
    occupied = new Set();
  state.placements.forEach((p) => {
    for (let r = p.row; r < p.row + p.rowSpan; r++)
      for (let c = p.col; c < p.col + p.colSpan; c++)
        occupied.add(`${r}:${c}`);
  });
  let freeNumber = 1;
  ctx.save();
  ctx.fillStyle = "#66758a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${Math.max(14, Math.min(36, Math.min(l.cw, l.ch) * 0.18))}px system-ui, sans-serif`;
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      if (occupied.has(`${r}:${c}`)) continue;
      ctx.fillText(
        String(freeNumber++),
        l.x + c * l.stepX + l.cw / 2,
        l.y + r * l.stepY + l.ch / 2,
      );
    }
  }
  ctx.restore();
}
function drawPattern() {
  let s = state.settings;
  if (s.pattern === "none") return;
  let source = state.texture;
  if (!source) {
    let p = document.createElement("canvas"),
      pc = p.getContext("2d"),
      z = Math.max(0.1, s.patternScale),
      size = 32 * z;
    p.width = p.height = size;
    pc.strokeStyle = s.textureFg;
    pc.fillStyle = s.textureFg;
    pc.lineWidth = 1;
    if (!s.textureTransparent) {
      pc.fillStyle = s.textureBg;
      pc.fillRect(0, 0, size, size);
      pc.fillStyle = s.textureFg;
    }
    if (s.pattern === "dots") pc.fillRect(size / 2, size / 2, 2, 2);
    if (s.pattern === "grid") {
      pc.strokeRect(0, 0, size, size);
    }
    if (s.pattern === "diagonal") {
      pc.beginPath();
      pc.moveTo(0, size);
      pc.lineTo(size, 0);
      pc.stroke();
    }
    if (s.pattern === "paper") {
      pc.fillRect(3, 3, 1, 1);
      pc.fillRect(size * 0.7, size * 0.3, 1, 1);
    }
    source = p;
  }
  ctx.save();
  ctx.globalAlpha = s.patternOpacity;
  ctx.translate(s.patternX, s.patternY);
  let pattern = ctx.createPattern(source, "repeat");
  if (state.texture && pattern?.setTransform && "DOMMatrix" in window)
    pattern.setTransform(new DOMMatrix().scale(s.patternScale));
  ctx.fillStyle = pattern;
  ctx.fillRect(-s.patternX, -s.patternY, s.w, s.h);
  ctx.restore();
}
function drawPlacement(p, showSelection = true) {
  let im = state.images.find((x) => x.id === p.imageId);
  if (!im) return;
  let l = layout(),
    x = l.x + p.col * l.stepX,
    y = l.y + p.row * l.stepY,
    w = p.colSpan * l.cw + (p.colSpan - 1) * state.settings.pad,
    h = p.rowSpan * l.ch + (p.rowSpan - 1) * state.settings.pad;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  let fit =
    p.fit === "contain"
      ? Math.min(w / im.el.width, h / im.el.height)
      : Math.max(w / im.el.width, h / im.el.height);
  fit *= p.zoom;
  ctx.translate(x + w / 2 + p.panX, y + h / 2 + p.panY);
  ctx.rotate((p.rotation * Math.PI) / 180);
  ctx.scale(p.mirrorX ? -1 : 1, p.mirrorY ? -1 : 1);
  ctx.drawImage(
    im.el,
    (-im.el.width * fit) / 2,
    (-im.el.height * fit) / 2,
    im.el.width * fit,
    im.el.height * fit,
  );
  ctx.restore();
  if (showSelection && p.id === state.selectedPlacement) {
    ctx.save();
    ctx.strokeStyle = "#4058c8";
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }
}
function drawDrag() {
  let l = layout(),
    d = state.drag;
  let x = l.x + Math.min(d.c, d.c2) * l.stepX,
    y = l.y + Math.min(d.r, d.r2) * l.stepY,
    w =
      (Math.abs(d.c2 - d.c) + 1) * l.cw +
      Math.abs(d.c2 - d.c) * state.settings.pad,
    h =
      (Math.abs(d.r2 - d.r) + 1) * l.ch +
      Math.abs(d.r2 - d.r) * state.settings.pad;
  ctx.save();
  ctx.fillStyle = "#3578e522";
  ctx.strokeStyle = "#3578e5";
  ctx.lineWidth = 3;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
}
function pointerPos(e) {
  let b = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - b.left) * canvas.width) / b.width,
    y: ((e.clientY - b.top) * canvas.height) / b.height,
  };
}
function snapPan(p) {
  if (!state.settings.snap) return;
  let im = state.images.find((x) => x.id === p.imageId);
  if (!im) return;
  let r = placementRect(p),
    fit =
      p.fit === "contain"
        ? Math.min(r.w / im.el.width, r.h / im.el.height)
        : Math.max(r.w / im.el.width, r.h / im.el.height);
  let iw = im.el.width * fit * p.zoom,
    ih = im.el.height * fit * p.zoom,
    a = Math.abs(Math.cos((p.rotation * Math.PI) / 180)),
    b = Math.abs(Math.sin((p.rotation * Math.PI) / 180)),
    bw = iw * a + ih * b,
    bh = iw * b + ih * a,
    t = 24;
  let xs = [-r.w / 2 + bw / 2, r.w / 2 - bw / 2],
    ys = [-r.h / 2 + bh / 2, r.h / 2 - bh / 2];
  let x = xs.reduce(
      (best, v) => (Math.abs(p.panX - v) < Math.abs(p.panX - best) ? v : best),
      xs[0],
    ),
    y = ys.reduce(
      (best, v) => (Math.abs(p.panY - v) < Math.abs(p.panY - best) ? v : best),
      ys[0],
    );
  if (Math.abs(p.panX - x) <= t) p.panX = x;
  if (Math.abs(p.panY - y) <= t) p.panY = y;
}
const pointers = new Map();
const viewPointers = new Map();
let gesture = null;
function placementRect(p) {
  let l = layout();
  return {
    x: l.x + p.col * l.stepX,
    y: l.y + p.row * l.stepY,
    w: p.colSpan * l.cw + (p.colSpan - 1) * state.settings.pad,
    h: p.rowSpan * l.ch + (p.rowSpan - 1) * state.settings.pad,
  };
}
function inRect(q, r) {
  return q.x >= r.x && q.x <= r.x + r.w && q.y >= r.y && q.y <= r.y + r.h;
}
function gestureInfo(points = pointers) {
  let a = [...points.values()];
  let dx = a[1].x - a[0].x,
    dy = a[1].y - a[0].y;
  return {
    distance: Math.hypot(dx, dy),
    angle: Math.atan2(dy, dx),
    mid: { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 },
  };
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  let q = pointerPos(e);
  pointers.set(e.pointerId, q);
  viewPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  let p = [...state.placements]
    .reverse()
    .find((placement) => inRect(q, placementRect(placement)));
  if (p) {
    state.selectedPlacement = p.id;
    state.selectedImage = p.imageId;
    renderGallery();
    renderInspector();
  }
  if (pointers.size === 2 && !p) {
    let base = gesture?.p ? gestureInfo(pointers) : gestureInfo(viewPointers);
    state.drag = null;
    if (gesture?.p) {
      let target = gesture.p;
      gesture.base = base;
      gesture.start = {
        zoom: target.zoom,
        rotation: target.rotation,
        panX: target.panX,
        panY: target.panY,
      };
    } else {
      gesture = {
        view: true,
        base,
        start: {
          zoom: renderedViewScale,
          panX: state.viewPanX,
          panY: state.viewPanY,
        },
      };
    }
    render();
    return;
  }
  if (p) {
    if (e.pointerType === "mouse" && pointers.size === 1) {
      gesture = {
        p,
        mouse: true,
        startPoint: q,
        start: {
          zoom: p.zoom,
          rotation: p.rotation,
          panX: p.panX,
          panY: p.panY,
        },
      };
    } else if (pointers.size === 1) gesture = { p, base: gestureInfo() };
    else if (pointers.size === 2) {
      gesture = {
        p,
        base: gestureInfo(),
        start: {
          zoom: p.zoom,
          rotation: p.rotation,
          panX: p.panX,
          panY: p.panY,
        },
      };
      state.drag = null;
    }
    render();
    return;
  }
  let cell = cellAt(q.x, q.y);
  state.drag = {
    ...cell,
    c2: cell.c,
    r2: cell.r,
    pointer: e.pointerId,
    start: q,
  };
  render();
};
canvas.onpointermove = (e) => {
  let q = pointerPos(e);
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, q);
  if (viewPointers.has(e.pointerId))
    viewPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (gesture?.view && pointers.size >= 2) {
    let now = gestureInfo(viewPointers),
      base = gesture.base,
      start = gesture.start,
      nextZoom = Math.max(
        0.1,
        Math.min(4, (start.zoom * now.distance) / base.distance),
      ),
      wrap = $("canvas-wrap"),
      style = getComputedStyle(wrap),
      availableW =
        wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      availableH =
        wrap.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom),
      maxPanX = Math.max(0, (state.settings.w * nextZoom - availableW) / 2),
      maxPanY = Math.max(0, (state.settings.h * nextZoom - availableH) / 2);
    state.viewMode = "manual";
    state.viewZoom = nextZoom;
    state.viewPanX = Math.max(
      -maxPanX,
      Math.min(maxPanX, start.panX + now.mid.x - base.mid.x),
    );
    state.viewPanY = Math.max(
      -maxPanY,
      Math.min(maxPanY, start.panY + now.mid.y - base.mid.y),
    );
    render();
    return;
  }
  if (gesture?.mouse && pointers.size === 1) {
    let p = gesture.p,
      q0 = gesture.startPoint,
      s = gesture.start;
    p.panX = s.panX + (q.x - q0.x);
    p.panY = s.panY + (q.y - q0.y);
    snapPan(p);
    render();
    return;
  }
  if (pointers.size >= 2 && gesture) {
    let now = gestureInfo(),
      p = gesture.p,
      base = gesture.base,
      s = gesture.start || {
        zoom: p.zoom,
        rotation: p.rotation,
        panX: p.panX,
        panY: p.panY,
      };
    p.zoom = Math.max(
      0.1,
      Math.min(4, (s.zoom * now.distance) / base.distance),
    );
    p.rotation = Math.max(
      -360,
      Math.min(360, s.rotation + ((now.angle - base.angle) * 180) / Math.PI),
    );
    p.panX = s.panX + (now.mid.x - base.mid.x);
    p.panY = s.panY + (now.mid.y - base.mid.y);
    snapPan(p);
    renderInspector();
    render();
    return;
  }
  if (!state.drag) return;
  let cell = cellAt(q.x, q.y);
  state.drag.c2 = cell.c;
  state.drag.r2 = cell.r;
  render();
};
canvas.onpointerup = (e) => {
  pointers.delete(e.pointerId);
  viewPointers.delete(e.pointerId);
  if (pointers.size < 2 && gesture) {
    gesture = null;
    if (!state.drag) {
      render();
      return;
    }
  }
  if (!state.drag) return;
  let d = state.drag;
  state.drag = null;
  let row = Math.min(d.r, d.r2),
    col = Math.min(d.c, d.c2),
    rowSpan = Math.abs(d.r2 - d.r) + 1,
    colSpan = Math.abs(d.c2 - d.c) + 1;
  if (state.selectedImage) {
    let existing = state.placements.find(
      (p) => p.imageId === state.selectedImage,
    );
    let occupied = state.placements.some(
      (p) =>
        p.id !== existing?.id &&
        p.row < row + rowSpan &&
        p.row + p.rowSpan > row &&
        p.col < col + colSpan &&
        p.col + p.colSpan > col,
    );
    if (!occupied) {
      let p = state.placements.find((p) => p.imageId === state.selectedImage);
      if (p) Object.assign(p, { row, col, rowSpan, colSpan });
      else {
        p = {
          id: uid(),
          imageId: state.selectedImage,
          row,
          col,
          rowSpan,
          colSpan,
          fit: "cover",
          rotation: 0,
          zoom: 1,
          panX: 0,
          panY: 0,
          mirrorX: false,
          mirrorY: false,
        };
        state.placements.push(p);
      }
      state.selectedPlacement = p.id;
      renderInspector();
    }
  }
  render();
};
canvas.onwheel = (e) => {
  let p = selected();
  if (!p) return;
  let q = pointerPos(e);
  if (!inRect(q, placementRect(p))) return;
  e.preventDefault();
  p.zoom = Math.max(0.1, Math.min(4, p.zoom * (e.deltaY < 0 ? 1.05 : 0.95)));
  renderInspector();
  render();
};
let activeMobilePopover = null;
let activeMobilePopoverToggle = null;
function closeMobilePopover(restoreFocus = false) {
  if (!activeMobilePopover) return;
  activeMobilePopover.hidden = true;
  activeMobilePopoverToggle?.setAttribute("aria-expanded", "false");
  let toggle = activeMobilePopoverToggle;
  activeMobilePopover = null;
  activeMobilePopoverToggle = null;
  if (restoreFocus) toggle?.focus();
}
function positionMobilePopover(toggle, popover) {
  let viewport = window.visualViewport,
    viewportTop = viewport?.offsetTop || 0,
    viewportHeight = viewport?.height || window.innerHeight,
    nav = $(".bottom-toolbar"),
    navVisible = getComputedStyle(nav).display !== "none",
    navTop = nav.getBoundingClientRect().top,
    safeTop = parseFloat(getComputedStyle(document.body).paddingTop) || 0,
    safeBottom = parseFloat(getComputedStyle(nav).paddingBottom) || 0,
    topLimit = Math.max(viewportTop + 8, safeTop + 8),
    bottomLimit = navVisible
      ? navTop - 8
      : viewportTop + viewportHeight - safeBottom - 8,
    rect = toggle.getBoundingClientRect(),
    maxWidth = Math.max(0, document.documentElement.clientWidth - 16),
    width = Math.min(Math.max(rect.width, 12 * 16), maxWidth);
  popover.style.width = `${width}px`;
  popover.style.maxHeight = `${Math.max(44, bottomLimit - topLimit)}px`;
  let height = Math.min(popover.scrollHeight, bottomLimit - topLimit),
    below = bottomLimit - rect.bottom - 8,
    above = rect.top - topLimit - 8,
    openBelow = below >= height || below >= above,
    top = openBelow ? rect.bottom + 8 : rect.top - height - 8;
  popover.style.top = `${Math.max(topLimit, Math.min(top, bottomLimit - height))}px`;
  popover.style.left = `${Math.max(8, Math.min(rect.left, maxWidth + 8 - width))}px`;
}
function openMobilePopover(toggle, popover) {
  closeMobilePopover();
  activeMobilePopover = popover;
  activeMobilePopoverToggle = toggle;
  popover.hidden = false;
  toggle.setAttribute("aria-expanded", "true");
  positionMobilePopover(toggle, popover);
  requestAnimationFrame(() => positionMobilePopover(toggle, popover));
}
function toggleMobilePopover(toggle, popover) {
  if (activeMobilePopover === popover) {
    closeMobilePopover();
    return;
  }
  openMobilePopover(toggle, popover);
}
$("zoomMenuToggle").onclick = () =>
  toggleMobilePopover($("zoomMenuToggle"), $("zoomPresetMenu"));
$("fitCanvas").onclick = () =>
  toggleMobilePopover($("fitCanvas"), $("fitMenuPopover"));
$("snapHelpToggle").onclick = () =>
  toggleMobilePopover($("snapHelpToggle"), $("snapHelpPopover"));
function adjustViewZoom(direction) {
  state.viewMode = "manual";
  state.viewZoom = Math.max(
    0.1,
    Math.min(4, renderedViewScale * (direction > 0 ? 1.1 : 1 / 1.1)),
  );
  render();
}
$("zoomOut").onclick = () => adjustViewZoom(-1);
$("zoomIn").onclick = () => adjustViewZoom(1);
document.querySelectorAll("[data-view-zoom]").forEach(
  (button) =>
    (button.onclick = () => {
      closeMobilePopover();
      state.viewMode = "manual";
      state.viewZoom = Number(button.dataset.viewZoom);
      state.viewPanX = 0;
      state.viewPanY = 0;
      render();
    }),
);
document.querySelectorAll("[data-view-fit]").forEach(
  (button) =>
    (button.onclick = () => {
      closeMobilePopover();
      state.viewMode = button.dataset.viewFit;
      state.viewZoom = 1;
      state.viewPanX = 0;
      state.viewPanY = 0;
      render();
    }),
);
document.addEventListener("pointerdown", (event) => {
  if (
    activeMobilePopover &&
    !activeMobilePopover.contains(event.target) &&
    !activeMobilePopoverToggle?.contains(event.target)
  )
    closeMobilePopover();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeMobilePopover) {
    event.preventDefault();
    closeMobilePopover(true);
  }
});
window.visualViewport?.addEventListener("resize", () => {
  if (activeMobilePopover)
    positionMobilePopover(activeMobilePopoverToggle, activeMobilePopover);
});
const menuElements = {
  gallery: $("menu-gallery"),
  canvas: $("canvasMenu"),
  grid: $("gridMenu"),
  pattern: $("patternMenu"),
  image: $("menu-image"),
  export: $("menu-export"),
};
const allMenus = Object.values(menuElements);
allMenus.forEach((m) => {
  if (m) m.classList.add("menu-hidden");
});
function hideMenus() {
  allMenus.forEach((m) => {
    m?.classList.remove("menu-visible");
    m?.classList.add("menu-hidden");
  });
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("mobile-open"));
  $("emptyContext").hidden = false;
  document.querySelectorAll("[data-menu]").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-pressed", "false");
  });
}
function showMenu(menu) {
  let target = menuElements[menu],
    alreadyOpen = target?.classList.contains("menu-visible");
  hideMenus();
  if (alreadyOpen) return;
  if (target) {
    $("emptyContext").hidden = true;
    target.classList.remove("menu-hidden");
    target.classList.add("menu-visible");
  }
  let button = document.querySelector(`[data-menu="${menu}"]`);
  button?.classList.add("active");
  button?.setAttribute("aria-pressed", "true");
  if (target && window.innerWidth > 700)
    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
  requestAnimationFrame(() => render());
}
document.querySelectorAll("[data-menu]").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.onclick = () => showMenu(button.dataset.menu);
});
$("emptyGalleryButton").onclick = () => showMenu("gallery");
window.addEventListener("resize", () => render());
function updateKeyboardVisibility() {
  let viewport = window.visualViewport,
    focused = document.activeElement?.matches("input, select, textarea"),
    keyboardOpen =
      focused &&
      viewport &&
      viewport.height < (window.screen?.availHeight || window.innerHeight) * 0.72;
  document.body.classList.toggle("keyboard-open", Boolean(keyboardOpen));
}
window.visualViewport?.addEventListener("resize", updateKeyboardVisibility);
document.addEventListener("focusin", (event) => {
  updateKeyboardVisibility();
  if (window.matchMedia("(max-width: 1099px)").matches) {
    requestAnimationFrame(() =>
      event.target.scrollIntoView({ block: "nearest", inline: "nearest" }),
    );
  }
});
document.addEventListener("focusout", updateKeyboardVisibility);
function selected() {
  return state.placements.find((p) => p.id === state.selectedPlacement);
}
function renderInspector() {
  let p = selected(),
    body = $("inspectorBody");
  $("emptyInspector").hidden = !!p;
  body.hidden = !p;
  if (!p) {
    $("selectedName").hidden = true;
    $("selectedThumbnail").hidden = true;
    $("selectedThumbnail").removeAttribute("src");
    return;
  }
  let im = state.images.find((x) => x.id === p.imageId);
  $("selectedName").textContent = im?.name || "";
  $("selectedName").hidden = !im;
  $("selectedThumbnail").hidden = !im;
  if (im) $("selectedThumbnail").src = im.el.src;
  $("selectedName").title = im?.name || "";
  $("selectedName").setAttribute(
    "aria-label",
    t("image.selectedFile", { name: im?.name || "" }),
  );
  $("rowSpan").max = Math.max(1, state.settings.rows - p.row);
  $("colSpan").max = Math.max(1, state.settings.cols - p.col);
  $("rowSpan").value = p.rowSpan;
  $("colSpan").value = p.colSpan;
  $("fit").value = p.fit;
  $("fitHelp").textContent = t(
    p.fit === "cover" ? "image.coverHelp" : "image.containHelp",
  );
  $("rotation").value = p.rotation;
  $("rotationOut").value = t("units.rotationValue", {
    value: p.rotation,
  });
  $("rotationValue").value = p.rotation;
  $("imageZoom").value = p.zoom;
  $("imageZoomOut").value = t("units.zoomValue", { value: p.zoom });
  $("imageZoomValue").value = p.zoom;
  $("panX").value = p.panX;
  $("panY").value = p.panY;
}
function inspectorEvents() {
  [
    ["rowSpan", "rowSpan"],
    ["colSpan", "colSpan"],
    ["fit", "fit"],
    ["rotation", "rotation"],
    ["rotationValue", "rotation"],
    ["imageZoom", "zoom"],
    ["imageZoomValue", "zoom"],
    ["panX", "panX"],
    ["panY", "panY"],
  ].forEach(
    ([id, key]) =>
      ($(id).oninput = () => {
        let p = selected();
        if (!p) return;
        let nextValue = key === "fit" ? $(id).value : Number($(id).value);
        if (key === "rotation") nextValue = Math.max(-360, Math.min(360, nextValue));
        if (key === "zoom") nextValue = Math.max(0.1, Math.min(4, nextValue));
        if (key === "rowSpan" || key === "colSpan") {
          let maximum =
            key === "rowSpan"
              ? state.settings.rows - p.row
              : state.settings.cols - p.col;
          nextValue = Math.max(1, Math.min(maximum, Math.round(nextValue)));
          let candidate = { ...p, [key]: nextValue };
          let collides = state.placements.some(
            (other) =>
              other.id !== p.id &&
              other.row < candidate.row + candidate.rowSpan &&
              other.row + other.rowSpan > candidate.row &&
              other.col < candidate.col + candidate.colSpan &&
              other.col + other.colSpan > candidate.col,
          );
          if (collides) nextValue = p[key];
        }
        p[key] = nextValue;
        renderInspector();
        render();
      }),
  );
  $("mirrorX").onclick = () => {
    let p = selected();
    if (p) {
      p.mirrorX = !p.mirrorX;
      render();
    }
  };
  $("mirrorY").onclick = () => {
    let p = selected();
    if (p) {
      p.mirrorY = !p.mirrorY;
      render();
    }
  };
  $("resetTransform").onclick = () => {
    let p = selected();
    if (p) {
      Object.assign(p, {
        rotation: 0,
        zoom: 1,
        panX: 0,
        panY: 0,
        mirrorX: false,
        mirrorY: false,
      });
      renderInspector();
      render();
    }
  };
  $("deletePlacement").onclick = () => {
    state.placements = state.placements.filter(
      (p) => p.id !== state.selectedPlacement,
    );
    state.selectedPlacement = null;
    renderInspector();
    render();
  };
}
function presetDescription(value) {
  if (value === "custom") return t("canvas.customDescription");
  let p = presets[value];
  if (!p) return "";
  return t("canvas.presetSummary", {
    width: p.w,
    height: p.h,
    widthMm: ((p.w / p.dpi) * 25.4).toFixed(0),
    heightMm: ((p.h / p.dpi) * 25.4).toFixed(0),
  });
}
function refreshChoiceGroups() {
  document.querySelectorAll(".choice-group").forEach((g) => {
    let s = $(g.dataset.select);
    g.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("active", b.dataset.value === s.value),
    );
  });
}
function setPresetLock(locked) {
  let ids = [
    "width",
    "height",
    "lockPx",
    "widthMm",
    "heightMm",
    "lockMm",
    "dpi",
    "lockDpi",
    "aspectRatio",
    "aspectMode",
    "safeTop",
    "safeLeft",
    "safeBottom",
    "safeRight",
    "safeMode",
    "bgColor",
    "pattern",
    "textureFile",
    "textureBg",
    "textureFg",
    "textureTransparent",
    "patternScale",
    "patternOpacity",
    "patternX",
    "patternY",
  ];
  ids.forEach((id) => {
    let el = $(id);
    if (el) el.disabled = locked;
  });
  document.querySelectorAll(".choice-group").forEach((g) => {
    if (["safeMode", "pattern"].includes(g.dataset.select))
      g.querySelectorAll("button").forEach((b) => (b.disabled = locked));
  });
  $("canvasMenu").classList.toggle("preset-locked", locked);
}
function enhanceSelects() {
  let descriptions = STRINGS[LANGUAGE].select;
  document.querySelectorAll("select").forEach((s) => {
    let g = document.createElement("div");
    g.className = "choice-group";
    g.dataset.select = s.id;
    [...s.options].forEach((o, i) => {
      let b = document.createElement("button");
      b.type = "button";
      b.dataset.value = o.value;
      let description =
        s.id === "preset"
          ? presetDescription(o.value)
          : descriptions[s.id]?.[i] || t("select.choose");
      if (s.id === "fit") {
        let icon =
          o.value === "cover"
            ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7 16l4-4 3 3 3-5"/></svg>'
            : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M8 15l3-3 2 2 3-4"/></svg>';
        b.innerHTML = `${icon}<strong>${o.textContent}</strong>`;
      } else {
        b.innerHTML = `<strong>${o.textContent}</strong><small>${description}</small>`;
      }
      b.title = t("actions.selectOption", {
        label: o.textContent,
        description,
      });
      b.setAttribute("aria-label", b.title);
      if (s.id === "pattern" && o.value !== "none")
        b.classList.add("pattern-choice", `pattern-${o.value}`);
      b.onclick = () => {
        s.value = o.value;
        s.dispatchEvent(new Event("input", { bubbles: true }));
        s.dispatchEvent(new Event("change", { bubbles: true }));
        refreshChoiceGroups();
      };
      g.append(b);
    });
    s.hidden = true;
    s.parentNode.insertBefore(g, s);
  });
  refreshChoiceGroups();
}
function enhanceNumbers() {
  let steps = {
    width: [1, 5, 50],
    height: [1, 5, 50],
    widthMm: [0.1, 1, 10],
    heightMm: [0.1, 1, 10],
    dpi: [1, 5, 10],
    safeTop: [1, 5, 50],
    safeLeft: [1, 5, 50],
    safeBottom: [1, 5, 50],
    safeRight: [1, 5, 50],
    rows: [1],
    columns: [1],
    outerPadding: [1, 5, 50],
    imagePadding: [1, 5, 50],
    patternScale: [0.1],
    patternOpacity: [0.05],
    patternX: [1, 5, 50],
    patternY: [1, 5, 50],
    quality: [0.05],
    rowSpan: [1],
    colSpan: [1],
    rotationValue: [1, 5, 15],
    imageZoomValue: [0.05, 0.1, 0.5],
    panX: [5, 10, 50],
    panY: [5, 10, 50],
  };
  let units = {
    width: t("units.px"),
    height: t("units.px"),
    widthMm: t("units.mm"),
    heightMm: t("units.mm"),
    dpi: t("units.dpi"),
    safeTop: t("units.px"),
    safeLeft: t("units.px"),
    safeBottom: t("units.px"),
    safeRight: t("units.px"),
    rows: t("units.rows"),
    columns: t("units.columns"),
    outerPadding: t("units.px"),
    imagePadding: t("units.px"),
    patternScale: t("units.times"),
    patternOpacity: t("units.range"),
    patternX: t("units.px"),
    patternY: t("units.px"),
    quality: t("units.range"),
    rowSpan: t("units.rows"),
    colSpan: t("units.columns"),
    rotationValue: t("units.rotationInput"),
    imageZoomValue: t("units.zoomInput"),
    panX: t("units.px"),
    panY: t("units.px"),
  };
  let defaults = {
    width: 1434,
    height: 902,
    widthMm: 379.39,
    heightMm: 238.65,
    dpi: 96,
    safeTop: 51,
    safeLeft: 81,
    safeBottom: 50,
    safeRight: 81,
    rows: 1,
    columns: 2,
    outerPadding: 0,
    imagePadding: 0,
    patternScale: 1,
    patternOpacity: 1,
    patternX: 0,
    patternY: 0,
    quality: 0.92,
    rowSpan: 1,
    colSpan: 1,
    rotationValue: 0,
    imageZoomValue: 1,
    panX: 0,
    panY: 0,
  };
  document.querySelectorAll("input[type=number]").forEach((input) => {
    let box = document.createElement("div");
    box.className = "number-tools";
    input.parentNode.insertBefore(box, input);
    let line = document.createElement("span");
    line.className = "number-line";
    line.dataset.numberField = input.id;
    input.inputMode = ["rows", "columns", "rowSpan", "colSpan"].includes(
      input.id,
    )
      ? "numeric"
      : "decimal";
    line.append(input);
    let unit = document.createElement("small");
    unit.className = "input-unit";
    unit.textContent = units[input.id] || "";
    line.append(unit);
    if (units[input.id] === "px") {
      let mm = document.createElement("small");
      mm.className = "input-mm";
      mm.dataset.mmFor = input.id;
      line.append(mm);
    }
    box.append(line);
    let buttons = document.createElement("div");
    buttons.className = "step-buttons";
    (steps[input.id] || [1, 5, 50]).forEach((step) => {
      for (let sign of [-1, 1]) {
        let b = document.createElement("button");
        b.type = "button";
        b.textContent = `${t(sign < 0 ? "actions.minus" : "actions.plus")}${step}`;
        b.title = t(sign < 0 ? "actions.decrease" : "actions.increase", {
          step,
        });
        b.setAttribute("aria-label", b.title);
        b.onclick = () => {
          input.value = Number(input.value || 0) + sign * step;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        };
        buttons.append(b);
      }
    });
    let reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = t("actions.reset");
    reset.title = t("actions.restore");
    reset.setAttribute("aria-label", reset.title);
    reset.onclick = () => {
      input.value = defaults[input.id] ?? 0;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    buttons.append(reset);
    box.append(buttons);
  });
}
function quickControls() {
  document.querySelectorAll(".quick-buttons").forEach((group) => {
    let target = $(group.dataset.target);
    if (!target) return;
    group.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () => {
          let action = b.dataset.action;
          if (action === "reset")
            target.value = target.id === "imageZoom" ? 1 : 0;
          else if (group.dataset.values) {
            target.value = group.dataset.values.split(",")[i];
          } else if (group.dataset.steps) {
            target.value =
              Number(target.value) + Number(group.dataset.steps.split(",")[i]);
          } else if (group.dataset.delta) {
            target.value = Math.max(
              0.1,
              Math.min(
                4,
                Number(target.value) +
                  (action === "minus" ? -1 : 1) * Number(group.dataset.delta),
              ),
            );
          }
          target.dispatchEvent(new Event("input", { bubbles: true }));
        }),
    );
  });
}
$("download").onclick = () => {
  let type = state.settings.format === "png" ? "image/png" : "image/jpeg",
    name = `composition.${state.settings.format}`;
  render(false);
  canvas.toBlob(
    (b) => {
      render();
      if (!b) {
        alert(t("errors.export"));
        return;
      }
      let url = URL.createObjectURL(b),
        a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    type,
    state.settings.quality,
  );
};
$("clear").onclick = () => {
  state.placements = [];
  state.selectedPlacement = null;
  renderInspector();
  render();
};
$("resetApp").onclick = () => {
  if (window.confirm(t("export.resetAppConfirm")))
    window.location.replace(window.location.pathname);
};
localizeMarkup();
enhanceSelects();
enhanceNumbers();
quickControls();
loadUrl();
$("preset").value = state.settings.preset || "custom";
setPresetLock(state.settings.preset !== "custom");
settingEvents();
metricEvents();
syncMetrics();
inspectorEvents();
renderGallery();
renderInspector();
showMenu("canvas");
render();
