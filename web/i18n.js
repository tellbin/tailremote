export const I18N_VERSION = '9cac4ecc71ea';

export const SUPPORTED_LOCALES = [
  'en',
  'zh-Hans',
  'zh-Hant',
  'ja',
  'ko',
  'de',
  'fr',
  'es',
  'pt',
];

const SUPPORTED_SET = new Set(SUPPORTED_LOCALES);
const DEFAULT_CDN_BASE = 'https://dl.tailremote.com/i18n';
const DEFAULT_FETCH_TIMEOUT_MS = 4000;
const STORAGE_PREFIX = 'tailremote.i18n.';

const EN_DICT = {
  "stage.aria": "Remote desktop",
  "hud.connecting": "Connecting…",
  "hud.waiting": "Waiting…",
  "hud.loss": "{pct}% loss",
  "net.slowHint": "Slow connection",
  "net.slowHintCheckRelay": "Slow connection · Check relay in Stream",
  "net.switchedH264": "Switched to H.264 for smoother playback.",
  "toast.dismiss": "Dismiss",
  "drop.downloads.title": "Downloads",
  "drop.desktop.title": "Desktop",
  "drop.clipboard.title": "Clipboard",
  "drop.default": "Default",
  "drop.copyToDesktop": "Copy to Desktop",
  "drop.copyToFolder": "Copy to {name}",
  "drop.copyToDownloads": "Copy to Downloads",
  "drop.pasteInto": "Drop to paste into {name}",
  "mouse.controls": "Mouse controls",
  "mouse.left.aria": "Left click or hold to drag",
  "mouse.mid.aria": "Middle click or hold to drag",
  "mouse.right.aria": "Right click or hold to drag",
  "keys.special": "Special keys",
  "keys.hide": "Hide keyboard",
  "conn.connecting": "Connecting to your desktop…",
  "conn.connectingTo": "Connecting to {name}…",
  "conn.authPrompt": "Enter access code to connect",
  "conn.authPlaceholder": "Access code",
  "conn.connect": "Connect",
  "conn.badToken": "Incorrect passcode.",
  "conn.switchDirection": "Disconnect and switch",
  "conn.cancel": "Cancel",
  "conn.reconnect": "Reconnect",
  "conn.failed": "Couldn’t connect to the remote desktop.",
  "ai.copy": "Copy for AI",
  "ai.copied": "Copied · Paste to AI",
  "conn.enableDataSaver": "Enable Data Saver",
  "conn.tryH264": "Switch to H.264",
  "conn.diagIce": "Connecting to host…",
  "conn.diagNoVideo": "Connected · waiting for video…",
  "conn.diagDecode": "Connected · starting video…",
  "conn.addVirtual": "Add virtual display",
  "conn.sameDevice": "This is your own desktop. Choose another desktop from the TailRemote menu.",
  "conn.displayGone": "This display is no longer connected.",
  "conn.needScreenPerm": "Enable Screen Recording on the host to view its desktop.",
  "conn.noDisplay": "No display connected on this device.",
  "conn.desktopUnavailable": "Sign in to your Linux desktop to start streaming.",
  "conn.desktopRoot": "Sign in to your Linux desktop and run TailRemote as your regular user instead of root.",
  "conn.activeOtherTab": "This display is active in another tab.",
  "conn.noWebRTC": "This browser cannot show the remote desktop. Try another browser.",
  "conn.directionSwitched": "Control switched to the other desktop.",
  "conn.lost": "Connection lost.",
  "unlock.title": "Unlock your desktop",
  "unlock.password": "Password",
  "unlock.submit": "Unlock",
  "unlock.incorrect": "Incorrect password. Try again.",
  "unlock.limited": "Too many attempts. Try again in a minute.",
  "unlock.failed": "Could not unlock. Try again.",
  "unlock.unavailable": "Unlock this desktop on the host.",
  "conn.sessionLocked": "The host is locked. Unlock it on the host, then reconnect.",
  "conn.reverseControl": "{name} is controlling this device. Switching will disconnect its remote desktop sessions with this device.",
  "conn.kept": "Existing connection kept.",
  "toolbar.aria": "Desktop controls",
  "toolbar.pin": "Pin toolbar",
  "toolbar.pinTitle": "Pin toolbar (keep visible)",
  "toolbar.unpinTitle": "Unpin toolbar (auto-hide)",
  "toolbar.display": "Display",
  "toolbar.displayTitle": "Display & resolution",
  "toolbar.stream": "Stream",
  "toolbar.streamTitle": "Stream & connection",
  "toolbar.sound": "Sound",
  "toolbar.mute": "Mute remote sound",
  "toolbar.unmute": "Unmute remote sound",
  "toolbar.mouse": "Mouse",
  "toolbar.mouseAria": "Toggle mouse buttons",
  "toolbar.keys": "Keys",
  "toolbar.fullscreen": "Full screen",
  "toolbar.exitFullscreen": "Exit full screen",
  "toolbar.fullscreenAria": "Toggle full screen",
  "toolbar.showControls": "Show controls",
  "toolbar.remoteInput": "Remote text input",
  "toolbar.viewOnly": "View only",
  "toolbar.viewOnlyAria": "Toggle view-only mode",
  "toolbar.viewOnlyEnableTitle": "Enable view-only mode (block remote input)",
  "toolbar.viewOnlyDisableTitle": "Exit view-only mode (restore remote control)",
  "viewOnly.badgeAria": "View-only mode active, show controls",
  "viewOnly.badgeTitle": "View-only mode · Click to show controls",
  "viewOnly.enabledToast": "View-only mode enabled",
  "viewOnly.disabledToast": "Remote control restored",
  "viewOnly.displayNotice": "Display resolution changes and virtual display management are disabled in view-only mode.",
  "panel.displays": "Displays",
  "panel.scale": "Scale",
  "panel.fit": "Fit",
  "panel.actual": "1:1",
  "panel.openNewTab": "Open in new tab",
  "panel.openNamedNewTab": "Open {name} in new tab",
  "panel.removeVirtual": "Remove virtual display",
  "panel.addVirtualRow": "+ Add virtual display",
  "panel.addingVirtualDriver": "Setting up virtual display… approve any Windows driver prompt if shown",
  "panel.addVirtualTitle": "Create a virtual display matched 1:1 to this screen",
  "panel.streamMode": "Mode",
  "panel.auto": "Maxxing",
  "panel.dataSaver": "Data Saver",
  "panel.streamModeDesc": "Sharp image with best smoothness when possible. Data Saver uses less bandwidth.",
  "panel.statsHud": "Stats HUD",
  "panel.off": "Off",
  "panel.on": "On",
  "panel.sendCad": "Send Ctrl+Alt+Del",
  "sas.requiresUnlock": "Enable Remote Unlock in the Windows TailRemote app to send Ctrl+Alt+Del.",
  "panel.advanced": "Advanced & diagnostics",
  "panel.swapCtrlCmd": "Swap Ctrl / Cmd",
  "panel.relayFixAction": "Copy AI fix prompt",
  "panel.relayFixCopied": "Copied",
  "panel.relayFixPrompt": "Read https://tailremote.com/SKILL.md and diagnose why TailRemote on {host} is relayed via {path}{detail}, then help me switch to a direct P2P connection.",
  "mode.retina": "Retina",
  "mode.retinaAria": "Retina scaling",
  "mode.retinaNote": "macOS uses 1× or 2× scaling.",
  "mode.match": "Match my screen",
  "mode.matchSize": "Match my screen ({size})",
  "mode.matchedSize": "Matched ({size})",
  "mode.matchVirtualTitle": "Apply this resolution to the virtual display",
  "mode.matchPhysicalTitle": "Change the resolution on the host Mac’s monitor",
  "mode.restore": "Restore",
  "mode.useVirtual": "Use a virtual display",
  "mode.noPhysicalMonitor": "No physical monitor detected. Add a virtual display to match this screen.",
  "mode.hostResolution": "Host resolution",
  "transfer.uploadFailed": "Upload failed.",
  "transfer.networkError": "Network error during upload.",
  "transfer.copiedOn": "Copied on {name}",
  "transfer.copy": "Copy",
  "transfer.pasteTo": "Paste to {name}",
  "transfer.paste": "Paste",
  "transfer.downloadLabel": "Download \"{name}\" ({size})",
  "transfer.download": "Download",
  "transfer.fileCount": "{count} files",
  "transfer.queueAria": "File transfers",
  "transfer.queueTitle": "Transfers ({active} active)",
  "transfer.queueDone": "Transfers",
  "transfer.collapse": "Collapse",
  "transfer.expand": "Expand",
  "transfer.cancel": "Cancel",
  "transfer.cancelled": "Cancelled",
  "transfer.emptyFolder": "No files found in dropped folder.",
  "transfer.savedToDownloads": "Saved to Downloads",
  "transfer.savedToDesktop": "Saved to Desktop",
  "transfer.copiedToClipboard": "Copied to remote clipboard",
  "transfer.toastSavedDownloads": "Saved to Downloads · {summary}",
  "transfer.toastSavedDesktop": "Saved to Desktop · {summary}",
  "transfer.toastCopiedClipboard": "Copied to remote clipboard · {summary}",
  "transfer.savedToFolder": "Saved to {name}",
  "transfer.toastSavedFolder": "Saved to {name} · {summary}",
  "transfer.toastPastedInto": "Pasted into {name} · {summary}",
  "transfer.toastPasteManual": "Copied to remote clipboard — press {shortcut}",
  "transfer.etaSeconds": "{s}s left",
  "transfer.etaMinutes": "{m}m {s}s left",
  "transfer.folderProgress": "{name}/ ({done}/{total} files)",
  "transfer.multiProgress": "{count} items ({done}/{total} files)",
  "update.buttonAria": "Update host",
  "update.buttonTitle": "Update host to v{version}",
  "update.panelTitle": "New Version",
  "update.action": "Update Host",
  "update.downloading": "Downloading v{version}… {pct}%",
  "update.verifying": "Verifying update…",
  "update.installing": "Installing & restarting…",
  "update.reconnectingTitle": "Updating host to v{version}…",
  "update.reconnectingSub": "Reconnecting automatically once the host restarts.",
  "update.completedToast": "Host updated to v{version}",
  "update.failed": "Host update failed.",
};

const packs = Object.create(null);
const inFlight = new Map();
const listeners = new Set();
let localeOverride = null;
let currentLang = 'en';
let languageListenerBound = false;

function storageKey(lang) {
  return STORAGE_PREFIX + lang + '.' + I18N_VERSION;
}

function validatePack(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  const proto = Object.getPrototypeOf(obj);
  if (proto !== Object.prototype && proto !== null) return null;
  const out = Object.create(null);
  let count = 0;
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v !== 'string') return null;
    if (!Object.prototype.hasOwnProperty.call(EN_DICT, k)) continue;
    out[k] = v;
    count++;
  }
  return count > 0 ? out : null;
}

function readCachedPack(lang) {
  try {
    if (typeof localStorage === 'undefined') return null;
    const key = storageKey(lang);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const valid = validatePack(JSON.parse(raw));
    if (!valid) {
      localStorage.removeItem(key);
      return null;
    }
    return valid;
  } catch {
    return null;
  }
}

function writeCachedPack(lang, pack) {
  try {
    if (typeof localStorage === 'undefined') return;
    const prefix = STORAGE_PREFIX + lang + '.';
    const key = storageKey(lang);
    const stale = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix) && k !== key) stale.push(k);
    }
    for (const k of stale) localStorage.removeItem(k);
    localStorage.setItem(key, JSON.stringify(pack));
  } catch {}
}

function resolveBaseUrl() {
  const custom = typeof globalThis !== 'undefined' ? globalThis.__TAILREMOTE_I18N_BASE__ : null;
  if (typeof custom === 'string' && custom.trim()) {
    return custom.trim().replace(/\/+$/, '');
  }
  return DEFAULT_CDN_BASE;
}

function resolveTimeoutMs() {
  const custom = typeof globalThis !== 'undefined' ? globalThis.__TAILREMOTE_I18N_TIMEOUT_MS__ : null;
  return Number.isFinite(custom) && custom > 0 ? custom : DEFAULT_FETCH_TIMEOUT_MS;
}

function fetchPack(lang) {
  if (typeof fetch !== 'function') return Promise.resolve(null);
  const existing = inFlight.get(lang);
  if (existing) return existing;
  const url = resolveBaseUrl() + '/' + encodeURIComponent(lang) + '.json?v=' + encodeURIComponent(I18N_VERSION);
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let timer = null;
  const promise = (async () => {
    try {
      if (controller) {
        timer = setTimeout(() => controller.abort(), resolveTimeoutMs());
      }
      const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!res || !res.ok) return null;
      return validatePack(await res.json());
    } catch {
      return null;
    } finally {
      if (timer !== null) clearTimeout(timer);
      inFlight.delete(lang);
    }
  })();
  inFlight.set(lang, promise);
  return promise;
}

function matchSupportedLanguage(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const s = raw.trim();
  if (!s) return null;
  if (SUPPORTED_SET.has(s)) return s;
  const lower = s.toLowerCase();
  if (lower.startsWith('zh')) {
    if (lower.includes('hant') || lower.includes('tw') || lower.includes('hk') || lower.includes('mo')) {
      return 'zh-Hant';
    }
    return 'zh-Hans';
  }
  const base = lower.split(/[-_]/)[0];
  return SUPPORTED_SET.has(base) ? base : null;
}

export function normalizeLanguage(raw) {
  return matchSupportedLanguage(raw) ?? 'en';
}

export function detectBrowserLanguage() {
  if (typeof navigator === 'undefined') return 'en';
  const list = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : (navigator.language ? [navigator.language] : []);
  for (const raw of list) {
    const matched = matchSupportedLanguage(raw);
    if (matched) return matched;
  }
  return 'en';
}

currentLang = detectBrowserLanguage();
if (currentLang !== 'en') {
  const cached = readCachedPack(currentLang);
  if (cached) packs[currentLang] = cached;
}

// 为 fork 新增文案提供本地兜底，避免离线或上游 CDN 语言包缺少这些键时回退为英文。
const LOCAL_FALLBACKS = {
  'zh-Hans': {
    'toolbar.viewOnly': '仅查看',
    'toolbar.viewOnlyAria': '切换仅查看模式',
    'toolbar.viewOnlyEnableTitle': '开启仅查看模式（禁止远程操作）',
    'toolbar.viewOnlyDisableTitle': '退出仅查看模式（恢复远程控制）',
    'viewOnly.badgeAria': '当前为仅查看模式，点击显示控制栏',
    'viewOnly.badgeTitle': '仅查看模式 · 点击显示控制栏',
    'viewOnly.enabledToast': '已开启仅查看模式',
    'viewOnly.disabledToast': '已恢复远程控制',
    'viewOnly.displayNotice': '仅查看模式下不可修改分辨率或虚拟显示器。',
  },
  'zh-Hant': {
    'toolbar.viewOnly': '僅檢視',
    'toolbar.viewOnlyAria': '切換僅檢視模式',
    'toolbar.viewOnlyEnableTitle': '開啟僅檢視模式（禁止遠端操作）',
    'toolbar.viewOnlyDisableTitle': '退出僅檢視模式（恢復遠端控制）',
    'viewOnly.badgeAria': '目前為僅檢視模式，點擊顯示控制列',
    'viewOnly.badgeTitle': '僅檢視模式 · 點擊顯示控制列',
    'viewOnly.enabledToast': '已開啟僅檢視模式',
    'viewOnly.disabledToast': '已恢復遠端控制',
    'viewOnly.displayNotice': '僅檢視模式下不可變更解析度或虛擬顯示器。',
  },
  ja: {
    'toolbar.viewOnly': '閲覧のみ',
    'toolbar.viewOnlyAria': '閲覧のみモードを切り替え',
    'toolbar.viewOnlyEnableTitle': '閲覧のみモードを有効化（リモート操作を無効化）',
    'toolbar.viewOnlyDisableTitle': '閲覧のみモードを終了（リモート操作を再開）',
    'viewOnly.badgeAria': '閲覧のみモード中。クリックしてコントロールを表示',
    'viewOnly.badgeTitle': '閲覧のみモード · クリックしてコントロールを表示',
    'viewOnly.enabledToast': '閲覧のみモードを有効にしました',
    'viewOnly.disabledToast': 'リモート操作を再開しました',
    'viewOnly.displayNotice': '閲覧のみモード中は解像度変更や仮想ディスプレイ管理は無効です。',
  },
  ko: {
    'toolbar.viewOnly': '보기 전용',
    'toolbar.viewOnlyAria': '보기 전용 모드 전환',
    'toolbar.viewOnlyEnableTitle': '보기 전용 모드 켜기(원격 제어 차단)',
    'toolbar.viewOnlyDisableTitle': '보기 전용 모드 끄기(원격 제어 복원)',
    'viewOnly.badgeAria': '보기 전용 모드 활성, 클릭하여 제어 모음 표시',
    'viewOnly.badgeTitle': '보기 전용 모드 · 클릭하여 제어 모음 표시',
    'viewOnly.enabledToast': '보기 전용 모드를 켰습니다',
    'viewOnly.disabledToast': '원격 제어를 복원했습니다',
    'viewOnly.displayNotice': '보기 전용 모드에서는 해상도 변경 및 가상 디스플레이 관리가 비활성화됩니다.',
  },
  de: {
    'toolbar.viewOnly': 'Nur Ansicht',
    'toolbar.viewOnlyAria': 'Nur-Ansicht-Modus umschalten',
    'toolbar.viewOnlyEnableTitle': 'Nur-Ansicht aktivieren (Steuerung blockieren)',
    'toolbar.viewOnlyDisableTitle': 'Nur-Ansicht beenden (Steuerung wiederherstellen)',
    'viewOnly.badgeAria': 'Nur-Ansicht aktiv, Steuerung anzeigen',
    'viewOnly.badgeTitle': 'Nur Ansicht · Klicken, um Steuerung anzuzeigen',
    'viewOnly.enabledToast': 'Nur-Ansicht aktiviert',
    'viewOnly.disabledToast': 'Remote-Steuerung wiederhergestellt',
    'viewOnly.displayNotice': 'Auflösungsänderungen und virtuelle Bildschirme sind im Nur-Ansicht-Modus deaktiviert.',
  },
  fr: {
    'toolbar.viewOnly': 'Lecture seule',
    'toolbar.viewOnlyAria': 'Activer/désactiver le mode lecture seule',
    'toolbar.viewOnlyEnableTitle': 'Activer la lecture seule (bloquer le contrôle)',
    'toolbar.viewOnlyDisableTitle': 'Quitter la lecture seule (reprendre le contrôle)',
    'viewOnly.badgeAria': 'Mode lecture seule actif, afficher les contrôles',
    'viewOnly.badgeTitle': 'Lecture seule · Cliquer pour afficher les contrôles',
    'viewOnly.enabledToast': 'Mode lecture seule activé',
    'viewOnly.disabledToast': 'Contrôle à distance rétabli',
    'viewOnly.displayNotice': 'La modification de résolution et les écrans virtuels sont désactivés en lecture seule.',
  },
  es: {
    'toolbar.viewOnly': 'Solo lectura',
    'toolbar.viewOnlyAria': 'Alternar modo solo lectura',
    'toolbar.viewOnlyEnableTitle': 'Activar solo lectura (bloquear control)',
    'toolbar.viewOnlyDisableTitle': 'Salir de solo lectura (restaurar control)',
    'viewOnly.badgeAria': 'Modo solo lectura activo, mostrar controles',
    'viewOnly.badgeTitle': 'Solo lectura · Clic para mostrar controles',
    'viewOnly.enabledToast': 'Modo solo lectura activado',
    'viewOnly.disabledToast': 'Control remoto restaurado',
    'viewOnly.displayNotice': 'Cambios de resolución y pantallas virtuales desactivados en solo lectura.',
  },
  pt: {
    'toolbar.viewOnly': 'Somente ver',
    'toolbar.viewOnlyAria': 'Alternar modo somente visualização',
    'toolbar.viewOnlyEnableTitle': 'Ativar somente visualização (bloquear controle)',
    'toolbar.viewOnlyDisableTitle': 'Sair de somente visualização (restaurar controle)',
    'viewOnly.badgeAria': 'Modo somente visualização ativo, mostrar controles',
    'viewOnly.badgeTitle': 'Somente ver · Clique para mostrar controles',
    'viewOnly.enabledToast': 'Modo somente visualização ativado',
    'viewOnly.disabledToast': 'Controle remoto restaurado',
    'viewOnly.displayNotice': 'Alterações de resolução e telas virtuais ficam desativadas no modo somente visualização.',
  },
};

export function t(key, vars) {
  const table = packs[currentLang];
  const fallback = LOCAL_FALLBACKS[currentLang];
  let text = (table && table[key]) ?? (fallback && fallback[key]) ?? (Object.prototype.hasOwnProperty.call(EN_DICT, key) ? EN_DICT[key] : key);
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll('{' + k + '}', String(v));
    }
  }
  return text;
}

const appliedText = new WeakMap();
const appliedTitle = new WeakMap();
const appliedPlaceholder = new WeakMap();
const appliedAria = new WeakMap();

export function applyDomI18n(root = document) {
  for (const el of root.querySelectorAll('[data-i18n]')) {
    if (appliedText.has(el) && el.textContent !== appliedText.get(el)) continue;
    const next = t(el.dataset.i18n);
    el.textContent = next;
    appliedText.set(el, next);
  }
  for (const el of root.querySelectorAll('[data-i18n-title]')) {
    if (appliedTitle.has(el) && el.title !== appliedTitle.get(el)) continue;
    const next = t(el.dataset.i18nTitle);
    el.title = next;
    appliedTitle.set(el, next);
  }
  for (const el of root.querySelectorAll('[data-i18n-placeholder]')) {
    if (appliedPlaceholder.has(el) && el.placeholder !== appliedPlaceholder.get(el)) continue;
    const next = t(el.dataset.i18nPlaceholder);
    el.placeholder = next;
    appliedPlaceholder.set(el, next);
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    const cur = typeof el.getAttribute === 'function' ? el.getAttribute('aria-label') : undefined;
    if (appliedAria.has(el) && cur !== undefined && cur !== appliedAria.get(el)) continue;
    const next = t(el.dataset.i18nAria);
    el.setAttribute('aria-label', next);
    appliedAria.set(el, next);
  }
}

export function getLanguage() {
  return currentLang;
}

export function onLanguageChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notifyListeners(lang) {
  for (const fn of listeners) {
    try { fn(lang); } catch {}
  }
}

function applyDom(lang) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    applyDomI18n(document);
  }
}

function applyTargetLanguage(next) {
  const prev = currentLang;
  currentLang = next;
  if (next === 'en') {
    applyDom('en');
    if (prev !== 'en') notifyListeners('en');
    return Promise.resolve(true);
  }
  if (!packs[next]) {
    const cached = readCachedPack(next);
    if (cached) packs[next] = cached;
  }
  if (packs[next]) {
    applyDom(next);
    if (prev !== next) notifyListeners(next);
    return Promise.resolve(true);
  }
  applyDom('en');
  if (prev !== next) notifyListeners(next);
  return fetchPack(next).then((pack) => {
    if (!pack) return false;
    packs[next] = pack;
    writeCachedPack(next, pack);
    if (currentLang !== next) return false;
    applyDom(next);
    notifyListeners(next);
    return true;
  });
}

export function setLocale(lang) {
  if (lang === null || lang === undefined || lang === '') {
    localeOverride = null;
    return applyTargetLanguage(detectBrowserLanguage());
  }
  localeOverride = normalizeLanguage(lang);
  return applyTargetLanguage(localeOverride);
}

export function initLanguage() {
  const apply = () => applyTargetLanguage(localeOverride || detectBrowserLanguage());
  const pending = apply();
  if (!languageListenerBound && typeof window !== 'undefined') {
    languageListenerBound = true;
    window.addEventListener('languagechange', () => {
      if (!localeOverride) apply();
    });
  }
  return pending;
}

export function localizeError(raw, code, status) {
  if (code?.startsWith('unlock-')) {
    const key = code.slice(7);
    return t('unlock.' + (key === 'password' ? 'password' : ['incorrect', 'limited', 'unavailable'].includes(key) ? key : 'failed'));
  }
  if (code === 'no-physical-monitor') return t('mode.noPhysicalMonitor');
  if (code === 'vdd-not-installed') {
    return "Virtual display isn't installed yet. Add it in TailRemote on Windows.";
  }
  if (code === 'reverse-control') {
    return 'Another device is already controlling this host.';
  }
  if (code === 'session-locked') {
    return t('conn.sessionLocked');
  }
  const msg = typeof raw === 'string' ? raw.trim() : '';
  if (/^could not identify physical monitor\.?$/i.test(msg)) {
    return t('mode.noPhysicalMonitor');
  }
  if (!msg) return status ? 'Request failed. Please try again.' : 'File upload failed.';
  if (/\bsha-?256\b/i.test(msg) || /\b[0-9a-f]{64}\b/i.test(msg)) {
    return 'Could not verify the downloaded file. Please try again.';
  }
  if (
    /\bhttp(?:\s+status(?:\s+code)?)?\s+\d{3}\b/i.test(msg) ||
    /\bstatus(?:\s+code)?\s*[:=]?\s*\d{3}\b/i.test(msg)
  ) {
    return 'The host could not complete the request. Please try again.';
  }
  const cleaned = msg
    .replace(/\s*\(\s*(?:-?\d+|0x[0-9a-f]+)\s*\)/gi, '')
    .replace(/\s+\./g, '.')
    .trim();
  if (
    !cleaned ||
    /\b(?:coregraphics|cgerror|kcgerror|osstatus|hresult|nserror|nscocoaerrordomain|errno|webrtc|ice|sdp|hevc|h26[45]|decoder|decode|gpu|domexception|typeerror|invalidstateerror|operationerror|notallowederror|networkerror)\b/i.test(cleaned) ||
    /\b0x[0-9a-f]{4,}\b/i.test(cleaned)
  ) {
    return 'The host could not complete the request. Please try again.';
  }
  return cleaned;
}

export function localizeUnexpectedResponse() {
  return 'Host returned an unexpected response.';
}
