/** Lets other parts of the page run a command in the terminal. */
const EVENT = "playground:run";

export const runInPlayground = (command: string) =>
  window.dispatchEvent(new CustomEvent(EVENT, { detail: command }));

export function onPlaygroundRun(handler: (command: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
