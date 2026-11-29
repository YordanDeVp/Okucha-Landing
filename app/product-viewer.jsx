'use client';

import { useRef, useState } from 'react';

const views = [
  { name: 'Frontal', file: 'front', height: '79%' },
  { name: 'Tres cuartos', file: 'hero', height: '92%' },
  { name: 'Lateral', file: 'side', height: '77%' },
  { name: 'Posterior', file: 'rear', height: '76%' },
];

const pixelsPerView = 48;
const limit = (index) => Math.min(views.length - 1, Math.max(0, index));

function Arrow({ left }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={left ? 'M14.5 6.5 9 12l5.5 5.5' : 'm9.5 6.5 5.5 5.5-5.5 5.5'} />
  </svg>;
}

export function ProductViewer() {
  const [index, setIndex] = useState(1);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);

  function begin(event) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, index };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function move(event) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    setIndex(limit(start.index + Math.round((event.clientX - start.x) / pixelsPerView)));
  }

  function end(event) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  function navigate(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    setIndex((current) => limit(current + step));
  }

  return (
    <figure className="product-viewer" id="perspectivas" aria-label="Vistas del prototipo UKUCHA">
      <div className="product-axis" tabIndex={0} aria-label="Producto interactivo. Usa las flechas izquierda y derecha para cambiar el ángulo."
        data-dragging={dragging} onKeyDown={navigate} onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        {views.map((view, position) => (
          <img key={view.file} className="product-view" data-active={position === index}
            src={`/media/ukucha-${view.file}.webp`} style={{ '--view-height': view.height }}
            alt={position === index ? `UKUCHA, vista ${view.name.toLowerCase()}` : ''}
            aria-hidden={position !== index} draggable={false} fetchPriority={position === 1 ? 'high' : 'auto'} />
        ))}
      </div>
      <figcaption className="product-controls">
        <button type="button" className="icon-button" aria-label="Vista anterior" disabled={index === 0} onClick={() => setIndex((current) => limit(current - 1))}><Arrow left /></button>
        <div className="product-position">
          <span aria-live={dragging ? 'off' : 'polite'}>{views[index].name}</span>
          <span className="position-dots" aria-hidden="true">{views.map((view, position) => <span key={view.file} data-active={position === index} />)}</span>
        </div>
        <button type="button" className="icon-button" aria-label="Vista siguiente" disabled={index === views.length - 1} onClick={() => setIndex((current) => limit(current + 1))}><Arrow /></button>
        <p>Arrastra o usa las flechas para girar</p>
      </figcaption>
    </figure>
  );
}
