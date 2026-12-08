export default function SocialLinks() {
  return (
    <div className="social-links" role="group" aria-label="Redes y contacto">
      <a
        className="social-link"
        href="https://www.instagram.com/to.belencortese/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
        </svg>
      </a>
      <a
        className="social-link"
        href="mailto:belencortese.to@gmail.com"
        aria-label="Email: belencortese.to@gmail.com"
        title="Email"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      </a>
      <a
        className="social-link"
        href="https://wa.me/5493413812727"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.4L3 20l1.3-4.5A8.5 8.5 0 1 1 20.5 11.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.7c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.3 0 .5-.2.7l-.5.6c-.1.2-.3.4-.1.7.3.5.8 1.1 1.4 1.5.6.4 1 .6 1.3.7.2.1.4 0 .6-.2l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.2-.6 1.4-.4.3-1.2.4-2 .2-1.2-.3-2.7-1.1-4-2.4-1.1-1.1-1.8-2.4-2-3.4-.2-.8 0-1.6.2-2Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
