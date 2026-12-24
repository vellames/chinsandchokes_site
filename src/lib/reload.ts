/** Loads the page again from the server. Apart, so a spec can watch it: jsdom does not navigate. */
export function reloadPage() {
  window.location.reload();
}
