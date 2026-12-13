export default function CampaignHeader() {
  return (
    <header className="campaign-header">
      <a href="#oferta" aria-label="WOA Talk — início">
        <img
          src="/blacknovember/images/logo-woa-transparent.png"
          width="447"
          height="559"
          alt="WOA Talk"
          translate="no"
          className="notranslate"
        />
      </a>
      <div className="campaign-lockup">
        <b translate="no" className="notranslate">
          BLACK <mark>NOVEMBER</mark>
        </b>
        <span translate="no" className="notranslate">WOA TALK / 2026</span>
      </div>
      <a className="header-cta" href="#inscricao">
        Inscrição gratuita ↗
      </a>
    </header>
  );
}

