import { contactEmail, whatsappDisplay, whatsappUrl } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="site-footer" id="contato-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <a className="site-footer__logo" href="#inicio" aria-label="PredictDT — início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/predictdt-symbol.png" alt="" width="38" height="38" />
            <span>Predict<b>DT</b></span>
          </a>
          <p>Inteligência industrial para entender ativos, antecipar desvios e apoiar decisões de manutenção.</p>
        </div>

        <nav className="site-footer__col" aria-label="Produto">
          <strong>Produto</strong>
          <a href="#digital-twin">Digital Twin</a>
          <a href="#edge">Predict Edge</a>
          <a href="#plataforma">Monitoramento</a>
          <a href="#alertas">Alertas e análise</a>
          <a href="#simulacao">Simulação</a>
        </nav>

        <div className="site-footer__col">
          <strong>Contato</strong>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp · {whatsappDisplay}</a>
        </div>

        <div className="site-footer__col">
          <strong>PredictDT</strong>
          <a href="#contato">Solicitar demonstração</a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 PredictDT</span>
        <span>Dados industriais transformados em decisões.</span>
      </div>
    </footer>
  );
}
