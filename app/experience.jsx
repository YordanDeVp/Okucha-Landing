'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function PlayIcon() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>;
}

export function ContactForm() {
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const preview = useRef(null);
  const nameInput = useRef(null);

  useEffect(() => {
    if (message) preview.current?.focus();
  }, [message]);

  function prepareRequest(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const email = form.get('email').trim();
    const details = form.get('details').trim();
    if (!name || !details) {
      setFeedback('Escribe tu nombre y cuéntanos dónde te gustaría probar UKUCHA.');
      return;
    }

    setMessage(`Hola, equipo UKUCHA. Me gustaría solicitar una demostración del prototipo.\n\nNombre: ${name}\nCorreo de contacto: ${email}\n\n${details}`);
    setFeedback('');
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback('Solicitud copiada. Abre Instagram y pégala en un mensaje al equipo.');
    } catch {
      preview.current?.select();
      setFeedback('Copia el texto seleccionado y pégalo en un mensaje al equipo.');
    }
  }

  return (
    <div className="contact-panel">
      {message ? (
        <div className="request-preview">
          <label htmlFor="demo-preview">Tu solicitud de demo</label>
          <textarea id="demo-preview" ref={preview} value={message} rows={6} readOnly />
          <p>Envíala como mensaje a @hamutaytech.</p>
          <div className="contact-actions">
            <button className="button contact-submit" type="button" onClick={copyRequest}>Copiar solicitud</button>
            <a className="text-link" href="https://www.instagram.com/hamutaytech/" target="_blank" rel="noreferrer">Abrir Instagram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      ) : null}
      <form className="demo-form" hidden={Boolean(message)} onSubmit={prepareRequest}>
        <div className="contact-fields">
          <label htmlFor="demo-name">Nombre<input id="demo-name" ref={nameInput} name="name" autoComplete="name" maxLength={100} required /></label>
          <label htmlFor="demo-email">Correo electrónico<input id="demo-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <label htmlFor="demo-details">¿Dónde te gustaría probarlo?<textarea id="demo-details" name="details" rows={4} maxLength={1000} required /></label>
        <button className="button contact-submit" type="submit">Preparar solicitud de demo <span aria-hidden="true">→</span></button>
        <p className="contact-hint">Podrás copiarla y enviarla por Instagram.</p>
      </form>
      {feedback && <p className="contact-feedback" role="status">{feedback}</p>}
      {message && <button className="text-link contact-edit" type="button" onClick={() => {
        setMessage('');
        setFeedback('');
        requestAnimationFrame(() => nameInput.current?.focus());
      }}>Editar mis datos</button>}
    </div>
  );
}

function VideoPresentation({ source, poster, label, buttonText, duration, muted = false }) {
  const [open, setOpen] = useState(false);
  const video = useRef(null);

  useEffect(() => {
    if (open) video.current?.focus();
  }, [open]);

  return (
    <div className="film-stage">
      {open ? (
        <video ref={video} tabIndex={0} aria-label={label} controls autoPlay playsInline muted={muted} preload="metadata" poster={poster} src={source} />
      ) : (
        <button className="film-cover" type="button" onClick={() => setOpen(true)}>
          <img src={poster} width="960" height="540" alt="" loading="lazy" />
          <span className="film-label"><span className="play-disc"><PlayIcon /></span><span>{buttonText}{duration && <small>{duration}</small>}</span></span>
        </button>
      )}
    </div>
  );
}

export function Film() {
  return <VideoPresentation source="/media/ukucha-film.mp4" poster="/media/ukucha-film-poster.webp"
    label="Presentación cinematográfica de UKUCHA" buttonText="Ver presentación" duration="1 min" />;
}

export function SearchDemo() {
  return (
    <figure className="search-demo">
      <VideoPresentation source="/media/ukucha-search-demo.mp4" poster="/media/ukucha-search-poster.webp"
        label="Simulación de una búsqueda con la cámara frontal y un aviso de posible presencia humana" buttonText="Ver simulación" muted />
      <figcaption>Demostración conceptual. La detección de personas está pendiente de validación.</figcaption>
    </figure>
  );
}

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add('(min-width: 850px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.detail-window img', { xPercent: 5 }, {
        xPercent: -5, ease: 'none',
        scrollTrigger: { trigger: '.design', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    return () => motion.revert();
  }, []);

  return null;
}
