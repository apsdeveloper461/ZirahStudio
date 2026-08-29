type Listener = (pending: boolean) => void;

const listeners = new Set<Listener>();
let pending = false;

export function startRouteProgress() {
  if (pending) return;
  pending = true;
  listeners.forEach((fn) => fn(true));
}

export function stopRouteProgress() {
  if (!pending) return;
  pending = false;
  listeners.forEach((fn) => fn(false));
}

export function subscribeRouteProgress(fn: Listener) {
  listeners.add(fn);
  fn(pending);
  return () => {
    listeners.delete(fn);
  };
}

export function pushRoute(router: { push: (href: string) => void }, href: string) {
  startRouteProgress();
  router.push(href);
}

export function replaceRoute(
  router: { replace: (href: string) => void },
  href: string,
) {
  startRouteProgress();
  router.replace(href);
}
