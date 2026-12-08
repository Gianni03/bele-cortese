import { pages } from "@/content/pages";
import SiteNav from "@/components/SiteNav";
import SocialLinks from "@/components/SocialLinks";

export default function TrayectoriaPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pages.trayectoria.style }} />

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
          <SiteNav />
        </div>
      </header>

      <main className="page" id="contenido">
        <section className="hero" id="trayectoria" aria-labelledby="trayectoria-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker">Trayectoria · María Belén Cortese</p>
              <h1 id="trayectoria-title">Una práctica que une clínica, accesibilidad y formación.</h1>
              <p className="hero-lede">Licenciada en Terapia Ocupacional. Más de 20 años de trabajo en neurodesarrollo, integración sensorial, neurodiversidad e inclusión, integrando la práctica clínica con la gestión institucional, la coordinación de equipos y el desarrollo de programas.</p>
              <div className="actions">
                <a className="btn btn-primary" href="/#areas">Conocer las áreas</a>
                <a className="btn btn-ghost" href="/contacto?area=general">Contacto</a>
              </div>
            </div>
            <aside className="hero-card">
              <span className="status-badge">Trayectoria</span>
              <h2>María Belén Cortese</h2>
              <p className="role">Licenciada en Terapia Ocupacional</p>
              <p>Clínica, gestión institucional, coordinación de equipos, accesibilidad y formación.</p>
              <p className="card-note">Experiencia en salud, educación, organizaciones y proyectos de inclusión.</p>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby="bio-title">
          <div className="section-head">
            <p className="eyebrow">Sobre mí</p>
            <h2 id="bio-title">Una práctica que se mueve entre la clínica y la gestión.</h2>
          </div>
          <div className="note">
            <p>Soy María Belén Cortese, Bele para casi todos, licenciada en Terapia Ocupacional. Hace más de 20 años trabajo en neurodesarrollo, integración sensorial, neurodiversidad e inclusión, y en ese recorrido integré la práctica clínica con la gestión institucional, la coordinación de equipos y el desarrollo de programas.</p>
            <p>Lo que más disfruto es crear y dirigir programas, sobre todo cuando abren oportunidades que antes no existían. Me desempeñé en salud, educación y organizaciones, acompañando procesos de autonomía y participación. Lideré equipos interdisciplinarios, gestioné instituciones y articulé con organismos públicos, privados y comunitarios.</p>
            <p>En los últimos años sumé la accesibilidad, el diseño de experiencias inclusivas y la transformación de entornos. Me interesa lo que todavía no está resuelto: cómo se enseña, cómo se diseña un espacio, cómo se sostiene un cambio. Otra manera de mirar, y también de hacer.</p>
          </div>
        </section>

        <section className="section" aria-labelledby="enfoque-title">
          <div className="section-head">
            <p className="eyebrow">Enfoque</p>
            <h2 id="enfoque-title">Rigor, calidez y conversación.</h2>
            <p>La práctica se sostiene en decisiones claras y en un vínculo que no infantiliza. La inclusión se vive en la experiencia, no solo en la declaración.</p>
          </div>
          <ul className="values">
            <li><strong>Rigor</strong><span>Decisiones fundamentadas, límites claros y revisión antes de publicar.</span></li>
            <li><strong>Calidez</strong><span>Un trato cercano y respetuoso, sin simplificar de más ni prometer de menos.</span></li>
            <li><strong>Conversación</strong><span>Espacios para preguntar, disentir y construir criterios en conjunto.</span></li>
            <li><strong>Inclusión</strong><span>Accesibilidad en el lenguaje, los espacios y las formas de trabajar.</span></li>
          </ul>
        </section>

        <section className="section" aria-labelledby="areas-title">
          <div className="section-head">
            <p className="eyebrow">Áreas de trabajo</p>
            <h2 id="areas-title">Cuatro formas de acompañar y trabajar.</h2>
            <p>Las áreas comparten una misma mirada y tienen públicos, alcances y conversaciones distintas.</p>
          </div>
          <div className="cards cards--two">
            <article className="card">
              <h3>Clínica</h3>
              <p>Atención de Terapia Ocupacional para niñas, niños y adolescentes; evaluación de perfil sensorial en adultos.</p>
              <p className="meta"><a href="/clinica">Ver Clínica</a></p>
            </article>
            <article className="card">
              <h3>Accesibilidad e inclusión</h3>
              <p>Diagnóstico, acompañamiento en producción e inclusión laboral para organizaciones.</p>
              <p className="meta"><a href="/accesibilidad-inclusion">Ver Accesibilidad</a></p>
            </article>
            <article className="card">
              <h3>Formación y experiencias</h3>
              <p>Conferencias, talleres, jornadas, programas y encuentros para distintos públicos.</p>
              <p className="meta"><a href="/formacion">Ver Formación</a></p>
            </article>
            <article className="card">
              <h3>We Love TO</h3>
              <p>Supervisión y comunidad para terapeutas ocupacionales y estudiantes de Latinoamérica.</p>
              <p className="meta"><a href="/we-love-to">Ver We Love TO</a></p>
            </article>
          </div>
        </section>

        <section className="section" aria-labelledby="experiencia-title">
          <div className="section-head">
            <p className="eyebrow">Experiencia</p>
            <h2 id="experiencia-title">Instituciones, equipos y proyectos.</h2>
            <p>Una selección de experiencias autorizadas para publicar. No se incluyen datos de residentes, pacientes, clientes ni proyectos confidenciales.</p>
          </div>
          <div className="cards cards--two">
            <article className="card">
              <h3>Directora Institucional</h3>
              <p><strong>Hogar con Centro de Día San Maximiliano</strong> · Roldán, Santa Fe · 2023–2025</p>
              <p>Servicio residencial y centro de día para adultos con discapacidad. Dirigí equipos interdisciplinarios y diseñé programas de inclusión social orientados a la vida independiente de las personas que vivían allí.</p>
            </article>
            <article className="card">
              <h3>Fundadora y Directora Ejecutiva</h3>
              <p><strong>Focus On Kids</strong> · Comodoro Rivadavia, Neuquén y Rosario · 2018–2024</p>
              <p>Centro especializado en neurodiversidad y desarrollo infantil. Creé y dirigí el centro desde cero, diseñé un programa itinerante de atención para familias en situación de vulnerabilidad en pueblos patagónicos y coordiné equipos interdisciplinarios.</p>
            </article>
            <article className="card">
              <h3>Manager y Terapeuta Ocupacional</h3>
              <p><strong>Joy Center (Amy Zier and Associates)</strong> · Nápoles, Italia · 2016–2018</p>
              <p>Clínica internacional bajo estándares OTAN, con sede central en Chicago. Coordiné equipos multiculturales y remotos, aseguré el cumplimiento normativo y la experiencia de las familias, y supervisé y formé estudiantes internacionales.</p>
            </article>
            <article className="card">
              <h3>Asesora en accesibilidad e inclusión</h3>
              <p>Clubes deportivos, productoras de eventos, organismos públicos y programas de deporte adaptado · 2025–actualidad</p>
              <p>Diseño criterios de accesibilidad y acompaño equipos de producción desde la planificación hasta la ejecución. En la Patagonia participo del diseño de programas de inclusión a través del deporte adaptado, que combinan arte, movimiento, deporte e integración sensorial.</p>
            </article>
          </div>
          <p className="note">Licenciada en Terapia Ocupacional. La experiencia institucional se publica con autorización y contexto.</p>
        </section>

        <section className="section" aria-labelledby="faq-title">
          <div className="section-head">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 id="faq-title">Sobre la trayectoria y la información pública.</h2>
          </div>
          <div className="faq">
            <details><summary>¿Quién es María Belén Cortese?</summary><p>Es licenciada en Terapia Ocupacional, con más de 20 años de experiencia en neurodesarrollo, integración sensorial, neurodiversidad e inclusión. Su trabajo reúne práctica clínica, gestión institucional, coordinación de equipos, accesibilidad y formación.</p></details>
            <details><summary>¿Cómo se verifican las credenciales?</summary><p>La formación y la experiencia institucional se publican con autorización y contexto. No se publican datos de residentes, pacientes, clientes ni proyectos confidenciales.</p></details>
            <details><summary>¿Se publican métricas o nombres de proyectos?</summary><p>No se publican métricas, premios ni resultados. Solo se nombran instituciones cuando existe autorización; los proyectos alcanzados por confidencialidad se publican cuando la institución los anuncie.</p></details>
            <details><summary>¿Dónde se ven las áreas de trabajo?</summary><p>En las páginas de Clínica, Accesibilidad e inclusión, Formación y experiencias, y We Love TO.</p></details>
          </div>
        </section>

        <footer className="site-footer">
          <div>
            <p className="eyebrow" style={{ color: "var(--neon)" }}>Bele Cortese</p>
            <h2>Una marca, cuatro recorridos.</h2>
            <p>Trayectoria es transversal: aporta contexto a las cuatro áreas sin convertirse en una quinta oferta.</p>
          </div>
          <div>
            <nav className="footer-links" aria-label="Enlaces del sitio">
              <a href="/#inicio">Inicio</a>
              <a href="/clinica">Clínica</a>
              <a href="/accesibilidad-inclusion">Accesibilidad</a>
              <a href="/formacion">Formación</a>
              <a href="/we-love-to">We Love TO</a>
              <a href="#trayectoria">Trayectoria</a>
              <a href="/contacto?area=general">Contacto</a>
              <a href="/accesibilidad-del-sitio">Accesibilidad del sitio</a>
              <a href="/privacidad">Privacidad</a>
              <SocialLinks />
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
