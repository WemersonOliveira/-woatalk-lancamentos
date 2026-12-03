
import {
  createCampaignAttribution,
  getCampaignAttribution,
} from "./campaign-attribution.mjs";

export const PIXEL_ID = "2168410580211263";
export const CONSENT_KEY = "woa-ad-consent-v1";

// Factory also permits deterministic tests without contacting Meta or a database.
export function createPixelController(
  win,
  doc,
  attribution = createCampaignAttribution(win, doc),
) {
  let initialized = false;
  let owned = false;
  let loading;
  let sdkLoaded = false;
  let lastPath;
  let choice;

  function consent() {
    if (choice !== undefined) return choice === "granted";

    try {
      return win.localStorage.getItem(CONSENT_KEY) === "granted";
    } catch {
      return false;
    }
  }

  function safePage() {
    return attribution.prepare({ navigate: false });
  }

  function conflict() {
    return (
      (!owned && (win.fbq || win._fbq)) ||
      win.google_tag_manager ||
      doc.querySelector(
        'script[src*="googletagmanager.com"],script[src*="fbevents.js"]:not([data-woa-pixel])',
      )
    );
  }

  function initialize() {
    if (initialized || !consent() || !safePage()) return false;

    win.fbq("consent", "revoke");
    win.fbq("set", "autoConfig", false, PIXEL_ID);

    // Advanced matching is deliberately not enabled.
    win.fbq("init", PIXEL_ID);
    win.fbq("consent", "grant");

    initialized = true;
    return true;
  }

  function ready() {
    if (!consent() || !safePage() || conflict()) {
      return Promise.resolve(false);
    }

    if (initialized) return Promise.resolve(true);

    if (sdkLoaded) {
      return Promise.resolve(initialize());
    }

    if (loading) return loading;

    const fbq = function (...args) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    };

    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.disablePushState = true;

    win.fbq = win._fbq = fbq;
    owned = true;

    const script = doc.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.dataset.woaPixel = "true";

    loading = new Promise((resolve) => {
      script.onload = () => {
        sdkLoaded = true;

        const success = consent() && safePage()
          ? initialize()
          : false;

        loading = undefined;
        resolve(success);
      };

      script.onerror = () => {
        script.remove();

        if (win.fbq === fbq) delete win.fbq;
        if (win._fbq === fbq) delete win._fbq;

        owned = false;
        sdkLoaded = false;
        initialized = false;
        loading = undefined;

        resolve(false);
      };

      doc.head.appendChild(script);
    });

    return loading;
  }

  async function pageView() {
    if (!await ready() || !consent() || !safePage()) {
      return false;
    }

    const path = win.location.pathname;

    if (lastPath === path) return false;

    lastPath = path;

    win.fbq("trackSingle", PIXEL_ID, "PageView", {});

    return true;
  }

  async function lead() {
    if (!consent() || !safePage()) return false;

    let timer;

    const loaded = await Promise.race([
      ready(),
      new Promise((resolve) => {
        timer = win.setTimeout(() => resolve(false), 1800);
      }),
    ]);

    if (timer !== undefined) {
      win.clearTimeout(timer);
    }

    if (!loaded || !consent() || !safePage()) {
      return false;
    }

    win.fbq("trackSingle", PIXEL_ID, "Lead", {});

    // Give the SDK a brief opportunity to dispatch before a full-page redirect.
    await new Promise((resolve) => win.setTimeout(resolve, 150));

    return true;
  }

  function choose(value) {
    choice = value === "granted" ? "granted" : "denied";

    try {
      win.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Consent remains available for this controller session only.
    }

    if (choice === "denied") {
      if (owned && initialized) {
        win.fbq("consent", "revoke");
      }

      // Remove first-party Pixel cookies at host and parent-domain scopes.
      const parts = win.location.hostname.split(".");

      for (const name of ["_fbp", "_fbc"]) {
        doc.cookie = `${name}=; Max-Age=0; path=/`;

        for (let i = 0; i < parts.length - 1; i++) {
          doc.cookie =
            `${name}=; Max-Age=0; path=/; domain=.${parts.slice(i).join(".")}`;
        }
      }

      return;
    }

    if (owned && initialized) {
      win.fbq("consent", "grant");
    }

    void pageView();
  }

  return { pageView, lead, choose };
}

let controller;

export function getPixel() {
  if (typeof window === "undefined") return undefined;

  return (
    controller ??=
      createPixelController(
        window,
        document,
        getCampaignAttribution(),
      )
  );
}

export async function trackSavedLead() {
  try {
    await getPixel()?.lead();
  } catch {
    // Analytics must never block a saved signup.
  }
}
