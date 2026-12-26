/* =========================================================
   PALETTE (accent color)
   shared-ui switches palettes but does not remember the choice.
   This saves it in localStorage; index.html re-applies it before
   first paint, and this re-syncs the buttons once the DOM exists.
   ========================================================= */
const KEY = "palette";

function read() {
    try {
        return localStorage.getItem(KEY);
    } catch {
        return null;
    }
}

export function initPalette() {
    const saved = read();
    if (saved && window.SharedUI) window.SharedUI.setPalette(saved);

    document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-palette-set]");
        if (!btn) return;
        try {
            localStorage.setItem(KEY, btn.getAttribute("data-palette-set"));
        } catch {
            /* ignore storage errors (private mode, etc.) */
        }
    });
}
