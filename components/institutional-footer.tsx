import { Facebook, Instagram, Mail, MessageCircle, Youtube } from "lucide-react";
import styles from "./institutional-footer.module.css";

type Props = {
  privacyHref: string;
  termsHref?: string;
  rulesHref?: string;
};

export function InstitutionalFooter({ privacyHref, termsHref, rulesHref }: Props) {
  return (
    <footer className={styles.footer} id="contato" aria-label="Rodapé institucional">
      <div className={styles.columns}>
        <div className={styles.column}>
          <h2><a href="/aulasaovivo" aria-label="WOA Talk — início" translate="no" className="notranslate">WOA TALK</a></h2>
          <div className={styles.companyDetails}>
            <img className={`${styles.logo} notranslate`} translate="no" src="/aulas-ao-vivo/images/woa-logo-header.webp" alt="WOA Talk" width="80" height="38" />
            <div className={styles.address}>
              <p>SQN 409, Bloco J, Sala 305</p>
              <p>Asa Norte, Brasília – DF</p>
              <p>CEP 70857-100</p>
              <p>CNPJ 54.717.782/0001-03</p>
            </div>
          </div>
        </div>
        <nav className={styles.column} aria-label="Páginas institucionais">
          <h2>Páginas</h2>
          <a href="/aulasaovivo">Aulas ao Vivo</a>
          <a href="/superaulas">Superaulas</a>
          <a href="/blacknovember" translate="no" className="notranslate">Black November</a>
          <a href={privacyHref}>Política de Privacidade</a>
        </nav>
        <div className={styles.column}>
          <h2>Enviar mensagem</h2>
          <p>Entre em contato conosco</p>
          <a className={styles.row} href="mailto:contato@woaeducacional.com.br" aria-label="E-mail: contato@woaeducacional.com.br">
            <Mail aria-hidden="true" /><span>E-mail</span>
          </a>
          <a className={styles.row} href="https://wa.me/556181176884" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp — Fale com Mr. Oliver">
            <MessageCircle aria-hidden="true" /><span>Fale com <span translate="no" className="notranslate">Mr. Oliver</span></span>
          </a>
        </div>
        <div className={styles.column}>
          <h2>Redes sociais</h2>
          <a className={styles.row} href="https://www.instagram.com/mroliverwoa/" target="_blank" rel="noopener noreferrer">
            <Instagram aria-hidden="true" /><span>Instagram · <span translate="no" className="notranslate">WOA Educacional</span></span>
          </a>
          <span className={styles.row}><Facebook aria-hidden="true" /><span>Facebook · <span translate="no" className="notranslate">WOA Educacional</span></span></span>
          <span className={styles.row}><Youtube aria-hidden="true" /><span>YouTube · <span translate="no" className="notranslate">WOA Talk</span></span></span>
        </div>
      </div>
      {(termsHref || rulesHref) && <nav className={styles.legal} aria-label="Documentos da campanha">
        {termsHref && <a href={termsHref}>Termos de Uso</a>}
        {rulesHref && <a href={rulesHref}>Regulamento</a>}
      </nav>}
      <p className={styles.copyright}>© 2026 <span translate="no" className="notranslate">WOA Educacional</span>. Todos os direitos reservados.</p>
    </footer>
  );
}
