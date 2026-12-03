import { lockScroll, mount, unlockScroll } from "@cloudflare/nimbus-docs/client";

mount("[data-dialog]", (root) => {
  if (!(root instanceof HTMLDialogElement)) return () => {};
  const dialog = root;

  const sync = () => (dialog.open ? lockScroll() : unlockScroll());
  const observer = new MutationObserver(sync);
  observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });

  // `<dialog closedby="any">` (declared in Dialog.astro) lets the platform
  // handle backdrop clicks; older engines only close on Escape, so the
  // pointer-pair check below is a fallback, not a parallel implementation.
  const needsFallback = !("closedBy" in HTMLDialogElement.prototype);
  let pressedOn: EventTarget | null = null;
  const onPress = (e: PointerEvent) => {
    pressedOn = e.target;
  };
  const onBackdrop = (e: MouseEvent) => {
    // Close only when the press started on the backdrop too: a text selection
    // dragged out of the dialog also ends with a click on the backdrop.
    if (e.target === dialog && pressedOn === dialog) dialog.close();
    pressedOn = null;
  };
  if (needsFallback) {
    dialog.addEventListener("pointerdown", onPress);
    dialog.addEventListener("click", onBackdrop);
  }

  return () => {
    observer.disconnect();
    if (needsFallback) {
      dialog.removeEventListener("pointerdown", onPress);
      dialog.removeEventListener("click", onBackdrop);
    }
    // A swap while open never fires `close`; balance the scroll lock.
    if (dialog.open) unlockScroll();
  };
});
