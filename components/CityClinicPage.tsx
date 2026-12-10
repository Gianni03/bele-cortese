import { pages } from "@/content/pages";
import { FaqList } from "@/components/FaqList";
import ClinicZoneLinks from "@/components/ClinicZoneLinks";
import SiteNav from "@/components/SiteNav";
import SiteCredit from "@/components/SiteCredit";
import SocialLinks from "@/components/SocialLinks";
import { siteWhatsApp } from "@/lib/metadata";
import type { CityClinic } from "@/lib/clinic-cities";

export default function CityClinicPage({ content }: { content: CityClinic }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pages.clinica.style }} />

      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="/#inicio">
            <img src="/Diseños/logosolo.png" alt="" width="194" height="200" />
            <span>
              <span className="brand-name">
                <span className="brand-name-line">BELE</span>
                <span className="brand-name-line">CORTESE<span className="brand-slash" aria-hidden="true" /></span>
              </span>
              <span className="brand-role">Neurodiversidad · Inclusión · Accesibilidad</span>
            </span>
          </a>
          <SiteNav active="clinica" />
        </div>
      </header>

      <main className="page" id="contenido">
        <section className="hero dark" id={`clinica-${content.slug}`} aria-labelledby={`clinica-${content.slug}-title`}>
          <div className="hero-copy">
            <p className="kicker">{content.kicker}</p>
            <h1 id={`clinica-${content.slug}-title`}>{content.h1}</h1>
            <p className="hero-lede">{content.lede}</p>
            <div className="actions">
              <a className="btn btn-primary" href={siteWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a className="btn btn-ghost" href="/clinica/">Ver Clínica</a>
            </div>
          </div>
          <div className="hero-art">
            <span className="art-shape" aria-hidden="true" />
            <span className="art-ring" aria-hidden="true" />
            <div className="hero-media">
              <img
                src={content.image.src}
                alt={content.image.alt}
                width={content.image.width}
                height={content.image.height}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby={`${content.slug}-modalidades-title`}>
          <div className="section-head">
            <p className="eyebrow">Modalidades</p>
            <h2 id={`${content.slug}-modalidades-title`}>{content.modalitiesTitle}</h2>
          </div>
          <div className="cards">
            {content.modalities.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className="meta">{item.meta}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby={`${content.slug}-coordinacion-title`}>
          <div className="split">
            <div className="section-head">
              <p className="eyebrow">Coordinación</p>
              <h2 id={`${content.slug}-coordinacion-title`}>La sede y la modalidad se acuerdan.</h2>
              <p>{content.coordination}</p>
            </div>
            <aside className="info-card">
              <h3>Para empezar</h3>
              <ul>
                <li>Localidad donde vive la familia.</li>
                <li>Edad de la persona.</li>
                <li>Motivo general de consulta.</li>
              </ul>
              <p style={{ marginTop: ".7rem" }}>No compartas historias clínicas, diagnósticos ni datos sensibles en formularios.</p>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby={`${content.slug}-faq-title`}>
          <div className="section-head">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id={`${content.slug}-faq-title`}>Sobre la atención en {content.city}.</h2>
          </div>
          <FaqList items={content.faqs} />
        </section>

        <section className="cta-band" id="contacto" aria-labelledby={`${content.slug}-contacto-title`}>
          <div>
            <h2 id={`${content.slug}-contacto-title`}>¿Empezamos por una conversación?</h2>
            <p>Contanos dónde vive la familia, la edad y el motivo general de consulta.</p>
          </div>
          <a className="btn" href="/contacto/?area=clinica">Ir a Contacto</a>
        </section>

        <footer className="site-footer">
          <div>
            <p className="eyebrow" style={{ color: "var(--neon)" }}>Bele Cortese</p>
            <h2>Una marca, cuatro recorridos.</h2>
            <p>Clínica en {content.city} es una de las puertas de entrada a la atención. Trayectoria, Contacto, Accesibilidad del sitio y Privacidad acompañan el recorrido.</p>
          </div>
          <div>
            <nav className="footer-links" aria-label="Enlaces utilitarios">
              <a href="/#inicio">Inicio</a>
              <a href="/clinica/">Clínica</a>
              <a href={`#clinica-${content.slug}`}>Atención en {content.city}</a>
              <a href="/contacto/?area=clinica">Contacto</a>
              <a href="/privacidad/">Privacidad</a>
              <SocialLinks />
            </nav>
            <ClinicZoneLinks />
          </div>
        </footer>
        <SiteCredit />
      </main>
    </>
  );
}
