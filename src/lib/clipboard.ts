export async function copyTextToClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the older textarea copy path. This is useful on mobile
    // browsers, embedded previews and pages without clipboard permission.
  }

  const textarea = document.createElement('textarea');
  const previous = document.activeElement;
  try {
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.fontSize = '16px';
    textarea.style.opacity = '0';
    // Outside an open modal the document is inert, so selection can silently fail.
    (document.querySelector('dialog[open]') ?? document.body).appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, value.length);
    return document.activeElement === textarea && textarea.selectionEnd === value.length &&
      textarea.selectionStart === 0 && document.execCommand('copy');
  } catch {
    return false;
  } finally {
    textarea.remove();
    if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
  }
}
