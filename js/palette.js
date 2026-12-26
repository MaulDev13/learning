/* =========================================================
   PALETTE (accent color)
   shared-ui switches palettes but does not remember the choice.
   The sidebar <select data-palette-select> drives it; the choice is
   saved in localStorage and index.html re-applies it before first
   paint. The select lives in HTMX-loaded markup, so it is re-synced
   after every swap.
   ========================================================= */
const KEY = "palette";
const NAMES = ["teal", "ocean", "rose"];

function read() {
    try {
        const v = localStorage.getItem(KEY);
        return NAMES.includes(v) ? v : null;
    } catch {
        return null;
    }
}

function syncSelect() {
    const active = document.documentElement.getAttribute("data-palette") || "teal";
    document.querySelectorAll("[data-palette-select]").forEach(sel => {
        sel.value = active;
    });
}

export function initPalette() {
    const saved = read();
    if (saved && window.SharedUI) window.SharedUI.setPalette(saved);
    syncSelect();

    document.addEventListener("change", (e) => {
        const sel = e.target.closest("[data-palette-select]");
        if (!sel) return;

        if (window.SharedUI) window.SharedUI.setPalette(sel.value);
        try {
            localStorage.setItem(KEY, sel.value);
        } catch {
            /* ignore storage errors (private mode, etc.) */
        }
    });

    document.body.addEventListener("htmx:afterSwap", syncSelect);
}
