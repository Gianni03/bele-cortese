export default function SiteCredit() {
  return (
    <div className="site-colophon">
      <p className="site-credit">
        Desarrollado por{" "}
        <a href="https://giannipasquinelli.com.ar/" target="_blank" rel="noopener noreferrer">
          Gianni Pasquinelli
        </a>
      </p>
      <p className="site-copyright">
        © {new Date().getFullYear()} Bele Cortese. Todos los derechos reservados.
      </p>
    </div>
  );
}
