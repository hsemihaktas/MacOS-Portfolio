type StoreLinkApp = {
  appStoreUrl?: string;
  playStoreUrl?: string;
};

const isValidUrl = (url?: string): url is string =>
  Boolean(url && url.trim() !== "" && url.trim() !== "#");

export const hasStoreLink = (app?: StoreLinkApp | null): boolean =>
  Boolean(app && (isValidUrl(app.appStoreUrl) || isValidUrl(app.playStoreUrl)));

export const handleStoreRedirect = (
  app: StoreLinkApp,
  onUnavailable?: () => void,
) => {
  if (!app) return;

  const isAndroid =
    typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);

  const primaryUrl = isAndroid ? app.playStoreUrl : app.appStoreUrl;
  const fallbackUrl = isAndroid ? app.appStoreUrl : app.playStoreUrl;
  const targetUrl = isValidUrl(primaryUrl)
    ? primaryUrl
    : isValidUrl(fallbackUrl)
      ? fallbackUrl
      : null;

  if (targetUrl) {
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  } else {
    onUnavailable?.();
  }
};
