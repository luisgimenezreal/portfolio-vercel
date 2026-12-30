'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

const tabs: { name: string; content: ReactNode }[] = [
  {
    name: 'Experiencia',
    content: (
      <>
        <h2>Del presupuesto municipal al revenue hotelero</h2>
        <ul>
          <li>
            <b>Asistente de Revenue Manager</b>
            <span>Open-ROOM, consultora hotelera. Tarifas, disponibilidad y competencia.</span>
            <span>Desde abril de 2026</span>
          </li>
          <li>
            <b>Técnico</b>
            <span>Tragsatec. Revisión de expedientes de ayudas.</span>
            <span>2025 a 2026</span>
          </li>
          <li>
            <b>Servicios Económicos</b>
            <span>Ayuntamiento de Binissalem. Tributos y presupuesto.</span>
            <span>2024 a 2025</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    name: 'Un ejemplo',
    content: (
      <>
        <h2>Una tarea repetitiva que ya no se hace a mano</h2>
        <div className="save">
          <b>6 a 8 horas</b>
          ahorradas por cada hotel, aproximadamente
        </div>
        <p>
          Leer los comentarios de los huéspedes y clasificarlos por temas. Monté un proceso con IA que
          lo deja hecho.
        </p>
      </>
    ),
  },
  {
    name: 'Formación',
    content: (
      <>
        <h2>Economía primero, datos después</h2>
        <ul>
          <li>
            <b>Máster en Data Science, Big Data y Business Analytics</b>
            <span>Universidad Complutense de Madrid</span>
            <span>2023 a 2024</span>
          </li>
          <li>
            <b>Grado en Economía</b>
            <span>Universitat de les Illes Balears</span>
            <span>2018 a 2023</span>
          </li>
          <li>
            <b>Herramientas</b>
            <span>Python, SQL, Tableau e inteligencia artificial</span>
          </li>
          <li>
            <b>Idiomas</b>
            <span>Castellano y catalán nativos (catalán con título B2), inglés B2</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    name: 'Proyectos',
    content: (
      <>
        <h2>Tres trabajos del máster</h2>
        <ul>
          <li>
            <b>
              <Link href="/notebooks/mejor-modelo">Qué bombas de agua van a fallar</Link>
            </b>
            <span>Modelo predictivo con datos de Tanzania</span>
            <span>Python</span>
          </li>
          <li>
            <b>
              <Link href="/projects/sql-bases-datos">Cómo reducir los impagos</Link>
            </b>
            <span>Qué comercios tienen menos pedidos sin pagar</span>
            <span>SQL</span>
          </li>
          <li>
            <b>
              <Link href="/notebooks/ejercicio-1-2">Detectar ciberacoso en tuits</Link>
            </b>
            <span>Clasificación automática de textos</span>
            <span>Python</span>
          </li>
        </ul>
      </>
    ),
  },
];

export default function AboutTabs() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Sobre mí" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.name}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-controls={`panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {t.name}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <section
          key={t.name}
          className="pnl"
          role="tabpanel"
          id={`panel-${i}`}
          aria-labelledby={`tab-${i}`}
          hidden={i !== active}
        >
          {t.content}
        </section>
      ))}
    </>
  );
}
