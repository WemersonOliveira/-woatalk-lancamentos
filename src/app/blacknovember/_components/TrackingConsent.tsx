"use client";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getCampaignAttribution } from "../_content/campaign-attribution.mjs";
import { CONSENT_KEY, getPixel } from "../_content/meta-pixel.mjs";
import styles from "./tracking-consent.module.css";

export default function TrackingConsent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const privacyButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prepared = getCampaignAttribution()?.prepare();
    if (prepared) void getPixel()?.pageView().catch(() => {});
  }, [pathname, searchParams]);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) {
        getPixel()?.choose(event.newValue === "granted" ? "granted" : "denied");
        setOpen(false);
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function choose(value: "granted" | "denied") {
    getPixel()?.choose(value);
    setOpen(false);
    privacyButton.current?.focus();
  }
  return (
    <aside className={`${styles.panel} ${open ? "" : styles.collapsed}`} aria-label="Cookies de publicidade">
      <button ref={privacyButton} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>Privacidade</button>
      <div id={panelId} hidden={!open}>
        <p>Podemos usar o Meta Pixel para medir visitas e cadastros e avaliar anúncios? A Meta poderá receber informações de navegação e identificadores de cookies. Não enviamos os campos do formulário. Recusar não impede seu cadastro.</p>
        <a href="/blacknovember/politica-de-privacidade">Política de Privacidade</a>
        <div className={styles.actions}>
          <button type="button" onClick={() => choose("denied")}>Recusar publicidade</button>
          <button type="button" onClick={() => choose("granted")}>Aceitar publicidade</button>
        </div>
      </div>
    </aside>
  );
}
