import React from 'react';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import './ThankYouPage.css';

const ThankYouPage: React.FC = () => {
  return (
    <div className="flb-ty-root">
      <div className="flb-ty-topbar">
        <CheckCircle2 className="flb-ty-topbar-icon" aria-hidden="true" />
        <span className="flb-ty-topbar-text">¡Tu compra fue realizada con éxito!</span>
      </div>

      <main className="flb-ty-container" role="main">
        <div className="flb-ty-hero">
          <div className="flb-ty-hero-circle" aria-hidden="true">
            <CheckCircle2 className="flb-ty-hero-check" />
          </div>
        </div>

        <h1 className="flb-ty-headline">¡Felicidades! Tu acceso está confirmado.</h1>

        <section className="flb-ty-card" aria-labelledby="que-hacer-ahora">
          <h2 id="que-hacer-ahora" className="flb-ty-card-title">¿Qué hacer ahora?</h2>
          <ol className="flb-ty-steps">
            <li className="flb-ty-step">
              <span className="flb-ty-step-num" aria-hidden="true">1</span>
              <span className="flb-ty-step-text">
                Abre el email de Hotmart: tu acceso está allí. Revisa también las carpetas de spam y promociones.
              </span>
            </li>
            <li className="flb-ty-step">
              <span className="flb-ty-step-num" aria-hidden="true">2</span>
              <span className="flb-ty-step-text">
                Sigue las instrucciones del mensaje para acceder a tu protocolo completo.
              </span>
            </li>
            <li className="flb-ty-step">
              <span className="flb-ty-step-num" aria-hidden="true">3</span>
              <span className="flb-ty-step-text">
                Escucha tu primera frecuencia esta misma noche y deja que el proceso comience.
              </span>
            </li>
          </ol>
        </section>

        <aside className="flb-ty-notice" aria-live="polite">
          <div className="flb-ty-notice-icon">
            <Mail aria-hidden="true" />
          </div>
          <p className="flb-ty-notice-text">
            Abre el email de Hotmart con tu acceso. Si no lo ves en los próximos 5 minutos, revisa spam o promociones. Si aún así no aparece, escríbenos a <a className="flb-ty-email" href="mailto:correofdr@outlook.com">correofdr@outlook.com</a> y te lo reenviamos de inmediato.
          </p>
        </aside>

        <section className="flb-ty-actions" aria-label="Soporte">
          <a className="flb-ty-btn flb-ty-btn--email" href="mailto:correofdr@outlook.com" aria-label="Enviar email al soporte">
            <Mail aria-hidden="true" /> Email de soporte
          </a>
          <a
            className="flb-ty-btn flb-ty-btn--whatsapp"
            href="https://api.whatsapp.com/send/?phone=5511961093355&text=dudas+ou+reclames%3F+Clic+abajo+en+la+opci%C3%B3n+y+contactanos.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir WhatsApp de soporte"
          >
            <MessageCircle aria-hidden="true" /> WhatsApp
          </a>
        </section>

        <div className="flb-ty-message">
          <p className="flb-ty-quote">
            “Tu decisión de hoy fue el primer paso para recuperarlo. Confía en el proceso. Yo estoy contigo.”
          </p>
          <p className="flb-ty-sign">— Dra. Paola</p>
        </div>
      </main>

      <footer className="flb-ty-footer">
        Frecuencia Límbica · Todos los derechos reservados
      </footer>
    </div>
  );
};

export default ThankYouPage;
