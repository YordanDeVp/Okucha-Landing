import { ContactForm, Film, Motion, SearchDemo } from './experience';
import { ProductViewer } from './product-viewer';

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="shell flex items-center justify-between gap-4">
          <a className="brand" href="#inicio" aria-label="UKUCHA, inicio"><img src="/media/ukucha-logo.svg" width="30" height="30" alt="" /> UKUCHA</a>
          <nav className="flex items-center" aria-label="Navegación principal">
            <a href="#diseno">Diseño</a><a href="#tecnologia">Tecnología</a><a className="nav-contact" href="#contacto">Contáctanos</a>
          </nav>
        </div>
      </header>
      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="shell hero-content">
            <div className="hero-copy">
              <h1 id="hero-title">Tecnología <span>para proteger.</span></h1>
              <p>Un robot compacto para inspeccionar espacios de difícil acceso antes de que ingrese el personal de rescate o seguridad minera.</p>
              <div className="hero-actions">
                <a className="button primary" href="#contacto">Solicitar una demo</a>
                <a className="text-link" href="#busqueda">Ver cómo ayudaría</a>
              </div>
              <p className="hero-note">Prototipo en desarrollo y validación</p>
            </div>
            <ProductViewer />
          </div>
        </section>

        <section className="light design" id="diseno" aria-labelledby="design-title">
          <div className="shell design-grid">
            <div className="design-copy">
              <h2 id="design-title">Donde el espacio se acaba.</h2>
              <p>La forma inspirada en un ratón y la cámara frontal responden al mismo reto: dar al equipo una primera mirada dentro de espacios estrechos.</p>
            </div>
            <div className="detail-window">
              <img src="/media/ukucha-hero.webp" width="1521" height="1034" alt="Detalle de la cámara frontal, la carrocería y las ruedas de UKUCHA" loading="lazy" />
            </div>
          </div>
        </section>

        <section className="shell section search-section" id="busqueda" aria-labelledby="search-title">
          <div className="search-copy">
            <h2 id="search-title">Una primera mirada en un rescate.</h2>
            <p>La cámara frontal permitiría explorar el entorno a distancia. Una señal de posible presencia humana orientaría la búsqueda y quedaría a revisión del operador.</p>
            <a className="text-link" href="#tecnologia">Ver cámara y sensores <span aria-hidden="true">↓</span></a>
          </div>
          <SearchDemo />
        </section>

        <section className="tech section" id="tecnologia" aria-labelledby="tech-title">
          <div className="shell tech-grid">
            <div className="tech-intro">
              <h2 id="tech-title">Información antes de entrar.</h2>
              <p>Video, sonido y lecturas ambientales para apoyar una primera evaluación a distancia.</p>
            </div>
            <figure className="tech-art">
              <img src="/media/ukucha-exploded.webp" width="1536" height="1024" alt="Representación del despiece de UKUCHA, con la carcasa, las ruedas y la electrónica separadas" loading="lazy" />
              <figcaption>Despiece conceptual</figcaption>
            </figure>
            <div className="tech-details">
              <dl className="specs" aria-label="Funciones previstas">
              <div><dt>Cámara frontal</dt><dd>Observación remota del entorno.</dd></div>
              <div><dt>Micrófono</dt><dd>Captación del sonido de la zona.</dd></div>
              <div><dt>Sensores ambientales</dt><dd>Lecturas previstas de gases, temperatura y partículas.</dd></div>
              <div><dt>Plataforma web</dt><dd>Consulta de la información recopilada.</dd></div>
              </dl>
              <p className="spec-note">Funciones previstas, pendientes de validación técnica.</p>
            </div>
          </div>
        </section>

        <section className="shell section film-section" aria-labelledby="film-title">
          <h2 id="film-title">UKUCHA en movimiento.</h2>
          <Film />
        </section>

        <section className="project section" id="proyecto" aria-labelledby="project-title">
          <div className="shell">
            <h2 id="project-title">Dos entornos. Un primer vistazo.</h2>
            <div className="project-uses">
              <div><div className="use-image"><img className="use-scene" src="/media/rescate-escenario.webp" alt="Representación de un espacio reducido entre escombros" loading="lazy" /><img className="use-robot" src="/media/ukucha-hero.webp" alt="" loading="lazy" /></div><h3>Rescate</h3><p>Exploración preliminar de escombros y espacios reducidos.</p></div>
              <div><div className="use-image"><img className="use-scene" src="/media/mineria-escenario.webp" alt="Representación de un túnel minero" loading="lazy" /><img className="use-robot" src="/media/ukucha-hero.webp" alt="" loading="lazy" /></div><h3>Seguridad minera</h3><p>Apoyo a la inspección de zonas antes del ingreso del personal.</p></div>
            </div>
          </div>
        </section>
        <section className="light contact section" id="contacto" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div className="contact-copy">
              <h2 id="contact-title">Contáctanos.</h2>
              <p>Cuéntanos dónde te gustaría probar UKUCHA y conversemos sobre una demostración del prototipo.</p>
              <a className="text-link" href="https://www.instagram.com/hamutaytech/">@hamutaytech en Instagram <span aria-hidden="true">↗</span></a>
              <div className="contact-demo"><a className="button contact-submit" href="#busqueda">Probar Demo <span aria-hidden="true">↗</span></a></div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="shell site-footer flex flex-wrap items-center justify-between gap-3"><a className="brand" href="#inicio"><img src="/media/ukucha-logo.svg" width="30" height="30" alt="" />UKUCHA</a></footer>
      <Motion />
    </>
  );
}
