/** Blog article pages render their own inline connect panel. */
export function isBlogArticlePath(pathname) {
  return /^\/blog\/[^/]+$/.test(pathname);
}

export function isAboutPath(pathname) {
  return pathname === '/about';
}

/**
 * Platform connect placement — one connect UI per page, never stacked.
 * - shell: AppShell footer strip (social cards + contact form)
 * - inline: page-owned sidebar (blog articles only)
 */
export function getConnectPlacement(pathname) {
  if (isBlogArticlePath(pathname) || isAboutPath(pathname)) {
    return 'inline';
  }
  return 'shell';
}

export function shouldRenderShellConnect(pathname) {
  return getConnectPlacement(pathname) === 'shell';
}

/** React Router target for the on-page Connect section. */
export function getContactTo(pathname) {
  if (isBlogArticlePath(pathname)) {
    return { pathname: '/', hash: '#contact' };
  }
  return { pathname, hash: '#contact' };
}

/** Plain href string fallback (e.g. anchor tags outside Router). */
export function getContactHref(pathname) {
  const { pathname: path, hash } = getContactTo(pathname);
  return `${path}${hash}`;
}
