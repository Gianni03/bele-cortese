import { pages } from "@/content/pages";
import { FaqList } from "@/components/FaqList";
import SiteNav from "@/components/SiteNav";
import SiteCredit from "@/components/SiteCredit";
import SocialLinks from "@/components/SocialLinks";
import { faqsByPage } from "@/lib/faqs";
import { siteEmail, siteHours, siteLanguages, sitePhone, siteWhatsApp } from "@/lib/metadata";

const clinicImageStyles = `
  .hero-media { width: min(88%, 360px); aspect-ratio: 1; }
  .hero-media img { object-position: center 35%; }
  .clinic-gallery-grid { display: grid; gap: .8rem; }
  .clinic-photo { margin: 0; padding: .45rem; border: 1px solid var(--line); background: #fff; }
  .clinic-photo img { display: block; width: 100%; height: clamp(200px, 24vw, 280px); object-fit: cover; }
  .clinic-photo--wide { grid-column: auto; }
  .clinic-photo--wide img { height: clamp(200px, 24vw, 280px); }
  .clinic-photo figcaption { margin-top: .55rem; color: var(--muted); font-size: .78rem; line-height: 1.4; }
  @media (min-width: 760px) {
    .clinic-gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (min-width: 1000px) {
    .clinic-gallery-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (max-width: 760px) {
    .hero-media { width: min(78%, 270px); }
  }
`;

export default function ClinicaPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pages.clinica.style }} />
      <style dangerouslySetInnerHTML={{ __html: clinicImageStyles }} />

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
        <section className="hero dark" id="clinica" aria-labelledby="clinica-title">
          <div className="hero-copy">
            <p className="kicker">Clínica · Familias</p>
            <h1 id="clinica-title">Terapia ocupacional para niñas, niños y adolescentes en Rosario, Roldán y Funes.</h1>
            <p className="hero-lede">La base es Roldán; también atiendo en Funes y Rosario según zona y edad. Si tu familia vive en otra localidad y puede viajar, escribinos para evaluar la sede y la modalidad. Trabajo desde una mirada que integra desarrollo, sensorialidad y vida cotidiana, con objetivos claros, revisiones y un final acordado.</p>
            <div className="actions">
              <a className="btn btn-primary" href={siteWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
          <div className="hero-art">
            <span className="art-shape" aria-hidden="true" />
            <span className="art-ring" aria-hidden="true" />
            <div className="hero-media">
              <img
                src="/img/consul04.jpg"
                alt="María Belén Cortese en su espacio de trabajo."
                width="1229"
                height="1280"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </section>

        <section className="section" id="proceso" aria-labelledby="proceso-title">
          <div className="section-head">
            <p className="eyebrow">Un proceso claro</p>
            <h2 id="proceso-title">Empezar, revisar y cerrar.</h2>
            <p>El acompañamiento no es un circuito abierto: tiene un propósito, instancias de revisión y un final definido.</p>
          </div>
          <ol className="steps">
            <li><strong>Primera conversación</strong><span>Escucho el motivo de consulta y las prioridades de la familia.</span></li>
            <li><strong>Evaluación</strong><span>Observo las áreas que necesitan apoyo y qué hace falta para avanzar.</span></li>
            <li><strong>Objetivos y plan</strong><span>Acordamos qué se va a trabajar, con qué frecuencia y cómo se revisa.</span></li>
            <li><strong>Revisiones y cierre</strong><span>Evaluamos avances y definimos juntos el momento de terminar.</span></li>
          </ol>
        </section>

        <section className="section" aria-labelledby="servicios-title">
          <div className="section-head">
            <p className="eyebrow">Servicios de Clínica</p>
            <h2 id="servicios-title">Elegir por dónde empezar.</h2>
          </div>
          <div className="cards">
            <article className="card">
              <h3>Evaluación</h3>
              <p>Cinco encuentros con entrevista familiar, observación en la vida cotidiana y exploración del procesamiento sensorial, la praxis y la motricidad. Cierra con devolución, informe escrito y objetivos acordados.</p>
              <p className="meta">0 a 18 años · cinco encuentros</p>
            </article>
            <article className="card">
              <h3>Tratamiento</h3>
              <p>Frecuencia semanal, con inicio y fin definidos: revisión de objetivos cada seis meses y alta al cumplirlos. Incluye consultorio, escuela, plaza o club, y acompañamiento a la familia.</p>
              <p className="meta">0 a 18 años · frecuencia semanal</p>
            </article>
            <article className="card">
              <h3>Tratamiento intensivo</h3>
              <p>Diez sesiones continuas para familias del interior que no pueden sostener la frecuencia semanal. Mismo enfoque, en formato concentrado.</p>
              <p className="meta">0 a 18 años · diez sesiones</p>
            </article>
            <article className="card">
              <h3>Alimentación</h3>
              <p>Evaluación y tratamiento de la alimentación como proceso propio, con objetivos y tiempos claros. No es un complemento del tratamiento general.</p>
              <p className="meta">0 a 18 años · proceso propio</p>
            </article>
            <article className="card">
              <h3>Perfil sensorial en adultos</h3>
              <p>Evaluación del procesamiento sensorial en adultos, con informe.</p>
              <p className="meta">Solo evaluación en adultos</p>
            </article>
          </div>
          <p className="note">La integración sensorial es un abordaje dentro de Terapia Ocupacional, no un servicio aparte. Modalidad, cobertura y honorarios son datos informativos, no servicios.</p>
        </section>

        <section className="section clinic-gallery" aria-labelledby="espacio-title">
          <div className="section-head">
            <p className="eyebrow">El espacio de trabajo</p>
            <h2 id="espacio-title">Un entorno para explorar, moverse y aprender.</h2>
            <p>El juego, el movimiento y los materiales sensoriales forman parte del proceso. Estas imágenes muestran el espacio y la forma de acompañar.</p>
          </div>
          <div className="clinic-gallery-grid">
            <figure className="clinic-photo clinic-photo--wide">
              <img
                src="/img/consul01.png"
                alt="Sesión de terapia ocupacional con una niña en un columpio, rodeada de bloques y almohadones."
                width="851"
                height="654"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Juego, movimiento y equipo disponibles en la sala.</figcaption>
            </figure>
            <figure className="clinic-photo">
              <img
                src="/img/consul02.png"
                alt="Acompañamiento en una hamaca sensorial dentro de la sala de terapia ocupacional."
                width="522"
                height="684"
                loading="lazy"
                decoding="async"
              />
              <figcaption>El espacio se adapta a distintas propuestas sensoriales.</figcaption>
            </figure>
            <figure className="clinic-photo">
              <img
                src="/img/consul03.png"
                alt="Trabajo con bloques y superficies en el espacio de terapia ocupacional."
                width="821"
                height="762"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Materiales y apoyos para explorar con el cuerpo.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section" aria-labelledby="alcance-title">
          <div className="split">
            <div className="section-head">
              <p className="eyebrow">Alcance y coordinación</p>
            <h2 id="alcance-title">La atención se ajusta a cada situación.</h2>
            <p>Roldán es la base. También se atiende en Funes y Rosario según zona y edad; Rosario es la referencia para muchas familias que viajan desde otras localidades. La modalidad, la frecuencia y los horarios se acuerdan en la primera conversación.</p>
            </div>
            <aside className="info-card">
              <h3>Antes de escribir</h3>
              <ul>
                <li>Edad de la persona.</li>
                <li>Zona donde vive.</li>
                <li>Motivo general de consulta.</li>
              </ul>
              <p style={{ marginTop: ".7rem" }}>No compartas historias clínicas, diagnósticos ni datos sensibles en formularios.</p>
            </aside>
          </div>
        </section>

        <section className="section adult" aria-labelledby="adultos-title">
          <p className="badge">Oferta aparte · Solo evaluación</p>
          <div className="section-head">
            <h2 id="adultos-title">Perfil sensorial en adultos.</h2>
            <p>Es una evaluación, no un tratamiento. Está dirigida a personas adultas que quieren comprender su perfil sensorial y tiene alcance nacional. No se anuncia tratamiento para adultos ni se mezcla con la atención pediátrica.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-title">
          <div className="section-head">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id="faq-title">Lo que conviene saber antes de consultar.</h2>
          </div>
          <FaqList items={faqsByPage.clinica} />
        </section>

        <section className="cta-band" id="contacto" aria-labelledby="contacto-title">
          <div>
            <h2 id="contacto-title">Hablemos de tu consulta.</h2>
            <p>WhatsApp suele ser la vía más directa, pero también podés usar email o el formulario.</p>
            <small>WhatsApp: {sitePhone} · Email: {siteEmail} · {siteHours} · {siteLanguages}</small>
          </div>
          <a className="btn" href={siteWhatsApp} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
        </section>

        <footer className="site-footer">
          <div>
            <p className="eyebrow" style={{ color: "var(--neon)" }}>Bele Cortese</p>
            <h2>Una marca, cuatro recorridos.</h2>
            <p>Clínica es una de las cuatro áreas. Trayectoria, Contacto, Accesibilidad del sitio y Privacidad acompañan el recorrido sin competir con él.</p>
          </div>
          <div>
            <nav className="footer-links" aria-label="Enlaces utilitarios">
              <a href="/#inicio">Inicio</a>
              <a href="#clinica">Clínica</a>
              <a href="/accesibilidad-inclusion">Accesibilidad</a>
              <a href="/formacion">Formación</a>
              <a href="/we-love-to">We Love TO</a>
              <a href="/trayectoria">Trayectoria</a>
              <a href="/contacto?area=clinica">Contacto</a>
              <a href="/accesibilidad-del-sitio">Accesibilidad del sitio</a>
              <a href="/privacidad">Privacidad</a>
              <SocialLinks />
            </nav>
          </div>
        </footer>
        <SiteCredit />
      </main>
    </>
  );
}
