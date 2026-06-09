const CLEAR_TIMEOUT_MS = 30_000;
let clearTimer = null;

export async function copyToClipboard(text) {
  await navigator.clipboard.writeText(text);

  if (clearTimer) {
    clearTimeout(clearTimer);
  }

  clearTimer = setTimeout(async () => {
    try {
      const current = await navigator.clipboard.readText();
      if (current === text) {
        await navigator.clipboard.writeText('');
      }
    } catch {
      // Clipboard read may be denied; auto-clear is best-effort only.
    }
    clearTimer = null;
  }, CLEAR_TIMEOUT_MS);
}
