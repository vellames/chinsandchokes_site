/** Opens an address from the server, with nothing kept. Apart, so a spec can watch it: jsdom does not navigate. */
export function goTo(address: string) {
  window.location.assign(address);
}
