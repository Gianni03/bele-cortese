import { pages } from "@/content/pages";
import SiteNav from "@/components/SiteNav";
import SiteCredit from "@/components/SiteCredit";
import ClinicZoneLinks from "@/components/ClinicZoneLinks";
import SocialLinks from "@/components/SocialLinks";
import { siteEmail, siteHours, siteLanguages, sitePhone, siteWhatsApp } from "@/lib/metadata";

export default function PrivacidadPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pages.privacidad.style }} />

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
        <section className="hero" id="privacidad" aria-labelledby="privacidad-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="kicker">Privacidad</p>
              <h1 id="privacidad-title">Qué datos se solicitan y cómo se cuidan.</h1>
              <p className="hero-lede">Esta política explica qué datos recibe el sitio, para qué se usan, quién los trata y cómo ejercer tus derechos. Podés usar el formulario, el email o WhatsApp para cualquier área; cada recorrido puede sugerir una vía preferida, pero ninguna consulta queda limitada a un canal.</p>
              <div className="actions">
                <a className="btn btn-ghost" href="/#inicio">Inicio</a>
              </div>
            </div>
            <aside className="hero-card">
              <span className="status-badge">Política de privacidad</span>
              <h2>Datos mínimos, canales abiertos.</h2>
              <p>Responsable: María Belén Cortese · CUIL 27-27318645-5.</p>
              <p className="card-note">Última actualización: diciembre de 2026.</p>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby="legal-title">
          <div className="section-head">
            <p className="eyebrow">Política de privacidad</p>
            <h2 id="legal-title">Qué hacemos con tus datos.</h2>
            <p>Esta política aplica al sitio belencortese.com.ar y a las consultas recibidas por sus canales de contacto.</p>
          </div>
          <div className="legal-layout">
            <aside className="legal-toc" aria-label="Índice de la política">
              <h2>En esta página</h2>
              <ol>
                <li><a href="#responsable">Responsable</a></li>
                <li><a href="#datos">Datos que se solicitan</a></li>
                <li><a href="#finalidad">Finalidades y base legal</a></li>
                <li><a href="#canales">Canales</a></li>
                <li><a href="#proveedores">Proveedores y transferencias</a></li>
                <li><a href="#no-solicita">Qué no se solicita</a></li>
                <li><a href="#conservacion">Conservación</a></li>
                <li><a href="#derechos">Derechos</a></li>
                <li><a href="#menores">Menores</a></li>
                <li><a href="#cookies">Cookies y analítica</a></li>
                <li><a href="#seguridad">Seguridad</a></li>
                <li><a href="#cambios">Cambios</a></li>
                <li><a href="#contacto-privacidad">Contacto</a></li>
              </ol>
            </aside>
            <div className="legal-content">
              <p className="legal-note"><strong>Última actualización: diciembre de 2026.</strong> Este texto describe el tratamiento actual del sitio. Las solicitudes de privacidad se reciben por el formulario de contacto.</p>

              <h2 id="responsable">Responsable</h2>
              <p>Responsable del tratamiento: María Belén Cortese, CUIL 27-27318645-5, con domicilio en Roldán, Santa Fe, Argentina. No hay un correo dedicado exclusivamente a privacidad; para consultas sobre esta política o para ejercer tus derechos, usá el formulario de contacto y elegí “Trayectoria o consulta general”, o escribí a {siteEmail}.</p>

              <h2 id="datos">Datos que se solicitan</h2>
              <ul>
                <li>Nombre, email y, si se brinda, teléfono o WhatsApp.</li>
                <li>Área de interés y contenido del mensaje.</li>
                <li>Datos específicos del área: edad, zona y motivo general en Clínica; organización, rol y servicio en Accesibilidad; institución, público, formato y fechas en Formación; país, rol e interés en We Love TO.</li>
                <li>Datos técnicos mínimos: IP transitoria para limitar envíos y preferencia de analítica guardada en el navegador.</li>
              </ul>
              <p>El formulario envía los datos por email a través de Resend; no se almacenan en una base de datos propia. No se solicitan historias clínicas, diagnósticos, estudios médicos ni otros datos sensibles. Si la consulta es clínica, podés usar WhatsApp, email o el formulario, pero no incluyas datos sensibles en el formulario.</p>

              <h2 id="finalidad">Finalidades y base legal</h2>
              <ul>
                <li>Responder consultas y coordinar servicios.</li>
                <li>Enviar información o avisos solo cuando exista consentimiento.</li>
                <li>Cumplir obligaciones legales aplicables.</li>
              </ul>
              <p>La base legal es el consentimiento que das al enviar el formulario y, cuando corresponda, el cumplimiento de obligaciones legales. Para la analítica, la base es tu consentimiento específico. Los datos no se venden ni se ceden para publicidad.</p>

              <h2 id="canales">Canales</h2>
              <p>Podés contactar cualquier área por el formulario, email o WhatsApp. La página de Contacto puede indicar una vía preferida —por ejemplo, WhatsApp para Clínica o email para organizaciones—, pero no limita la consulta a ese canal. Los canales disponibles son el formulario, {siteEmail} y WhatsApp {sitePhone}. Atención: {siteHours}, en {siteLanguages.toLowerCase()}.</p>

              <h2 id="proveedores">Proveedores y transferencias</h2>
              <p>Para operar el sitio usamos proveedores técnicos que procesan datos por cuenta de Bele Cortese:</p>
              <ul>
                <li>Vercel: hosting y ejecución del formulario.</li>
                <li>Resend: envío del email de contacto.</li>
                <li>Google: Google Analytics 4, solo si aceptás la analítica.</li>
              </ul>
              <p>Estos proveedores pueden procesar datos fuera de Argentina, incluido Estados Unidos, conforme a sus condiciones y medidas de seguridad. La analítica no se usa para publicidad ni para crear perfiles comerciales.</p>

              <h2 id="no-solicita">Qué no se solicita</h2>
              <p>No se solicitan historias clínicas, diagnósticos, estudios médicos ni otros datos sensibles para iniciar una consulta. No se solicitan datos de niñas, niños o adolescentes en formularios web ni se publican datos que permitan identificarlos.</p>

              <h2 id="conservacion">Conservación</h2>
              <p>Los mensajes de contacto se conservan hasta 12 meses desde la última interacción, salvo que exista una obligación legal de conservarlos por más tiempo. No se crea una base de datos comercial. La analítica se conserva según la configuración de la propiedad de Google Analytics 4.</p>

              <h2 id="derechos">Derechos</h2>
              <p>Podés solicitar acceso, rectificación, actualización, supresión u oposición al tratamiento de tus datos. Para ejercerlos, usá el formulario de contacto, área “Trayectoria o consulta general”, o escribí a belencortese.to@gmail.com, indicando el derecho que querés ejercer y el medio para responderte.</p>
              <p>También podés presentar un reclamo ante la Agencia de Acceso a la Información Pública (AAIP) de Argentina.</p>

              <h2 id="menores">Menores</h2>
              <p>Las consultas deben ser iniciadas por personas adultas responsables. No se solicitan datos de niñas, niños o adolescentes en formularios web ni se publican datos que permitan identificarlos.</p>

              <h2 id="cookies">Cookies y analítica</h2>
              <p>El sitio no usa cookies de publicidad. Si aceptás, se carga Google Analytics 4 después de tu elección; no se activa antes. Google Analytics puede usar cookies de medición como <code>_ga</code> y <code>_ga_*</code>. La elección se guarda en el almacenamiento local del navegador con la clave <code>bele-analytics-consent-v1</code>; podés aceptar, rechazar o cambiar la preferencia cuando quieras.</p>
              <p>La configuración de analítica desactiva las señales de publicidad y la personalización de anuncios. No usamos Google Ads, píxeles publicitarios ni GTM.</p>
              <p><button className="consent-open" type="button" data-consent-open="true">Cambiar preferencia de analítica</button></p>

              <h2 id="seguridad">Seguridad</h2>
              <p>El sitio se sirve por HTTPS. El formulario limita la cantidad de envíos por conexión, valida los campos y no permite adjuntos. No se almacenan datos sensibles ni se crea una base de datos propia. El acceso a los mensajes queda limitado a las personas responsables de responder las consultas.</p>

              <h2 id="cambios">Cambios</h2>
              <p>Esta política puede actualizarse cuando cambien los canales, las herramientas o la normativa aplicable. La fecha de la última actualización se publica en esta página. Si el cambio es sustancial, se informará por el sitio.</p>

              <h2 id="contacto-privacidad">Contacto</h2>
              <p>Para consultas sobre privacidad, usá el formulario de contacto con el área “Trayectoria o consulta general”, escribí a {siteEmail} o usá WhatsApp {sitePhone}. No hay un correo dedicado exclusivamente a privacidad.</p>
              <p><a href="/contacto/?area=general">Ir al formulario de contacto</a> · <a href="mailto:belencortese.to@gmail.com">{siteEmail}</a> · <a href={siteWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div>
            <p className="eyebrow" style={{ color: "var(--neon)" }}>Bele Cortese</p>
            <h2>Una marca, cuatro recorridos.</h2>
            <p>Privacidad es una utilidad transversal. La política se actualiza cuando cambian los canales o las herramientas del sitio.</p>
          </div>
          <div>
            <nav className="footer-links" aria-label="Enlaces del sitio">
              <a href="/#inicio">Inicio</a>
              <a href="/clinica/">Clínica</a>
              <a href="/accesibilidad-inclusion/">Accesibilidad</a>
              <a href="/formacion/">Formación</a>
              <a href="/we-love-to/">We Love TO</a>
              <a href="/trayectoria/">Trayectoria</a>
              <a href="/contacto/?area=general">Contacto</a>
              <a href="/accesibilidad-del-sitio/">Accesibilidad del sitio</a>
              <a href="#privacidad">Privacidad</a>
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
