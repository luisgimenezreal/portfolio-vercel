import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const trabajo = [
  'Tarifas y disponibilidad',
  'Control de precios',
  'Análisis de la competencia',
  'Automatización con IA',
];

const trayectoria = [
  { puesto: 'Asistente de Revenue Manager', lugar: 'Open-ROOM', fechas: 'Desde abril de 2026' },
  { puesto: 'Técnico', lugar: 'Tragsatec', fechas: '2025 a 2026' },
  { puesto: 'Servicios Económicos', lugar: 'Ayuntamiento de Binissalem', fechas: '2024 a 2025' },
  {
    puesto: 'Máster en Data Science y Big Data',
    lugar: 'Universidad Complutense de Madrid',
    fechas: '2023 a 2024',
  },
  { puesto: 'Grado en Economía', lugar: 'Universitat de les Illes Balears', fechas: '2018 a 2023' },
];

const herramientas = ['Python', 'SQL', 'Tableau', 'IA'];

const proyectos = [
  {
    href: '/notebooks/mejor-modelo',
    titulo: 'Qué bombas de agua van a fallar',
    texto: 'Proyecto del máster. Modelo predictivo en Python.',
  },
  {
    href: '/projects/sql-bases-datos',
    titulo: 'Cómo reducir los impagos',
    texto: 'Proyecto del máster. Análisis en SQL de qué comercios tienen menos pedidos sin pagar.',
  },
  {
    href: '/notebooks/ejercicio-1-2',
    titulo: 'Detectar ciberacoso en tuits',
    texto: 'Proyecto del máster. Clasificación de textos.',
  },
];

export default function Home() {
  return (
    <>
      <div className="sitio portada">
        <Header />
        <div className="in top">
          <div>
            <h1>
              Automatizo el trabajo de <em>revenue en hoteles</em>
            </h1>
            <p>Soy economista y analista de datos, de Mallorca.</p>
            <div className="act">
              <a className="btn" href="#contacto">
                Escribirme
              </a>
              <a className="btn l" href="#ejemplo">
                Ver un ejemplo
              </a>
            </div>
          </div>
          <div className="pic">
            <Image
              src="/retrato.webp"
              width={800}
              height={687}
              alt="Retrato de Luis Giménez Real"
              priority
              unoptimized
            />
            <div className="tag">
              <b>Open-ROOM</b>
              Asistente de Revenue Manager
            </div>
          </div>
        </div>
      </div>
      <main className="sitio">
        <div className="in bento">
          <section className="ej" id="ejemplo">
            <h2>Una tarea repetitiva que ya no se hace a mano</h2>
            <p>
              Leer los comentarios de los huéspedes y clasificarlos por temas. Monté un proceso con IA
              que lo deja hecho.
            </p>
            <div className="nums">
              <b>6 a 8 horas</b>
              <span>ahorradas por cada hotel, aproximadamente</span>
            </div>
          </section>
          <section className="work">
            <h2>En qué trabajo</h2>
            <ul>
              {trabajo.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section className="tray" id="trayectoria">
            <h2>Trayectoria</h2>
            <ol>
              {trayectoria.map((t) => (
                <li key={t.puesto}>
                  <div>
                    <b>{t.puesto}</b>
                    <span>{t.lugar}</span>
                  </div>
                  <small>{t.fechas}</small>
                </li>
              ))}
            </ol>
          </section>
          <div className="side">
            <div>
              <h2>Herramientas</h2>
              <ul className="chips">
                {herramientas.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Idiomas</h2>
              <p>Castellano y catalán nativos (catalán con título B2). Inglés B2.</p>
            </div>
          </div>
          {proyectos.map((p, i) => (
            <Link key={p.href} className="p" href={p.href} id={i === 0 ? 'proyectos' : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 18 18 6M8 6h10v10" />
              </svg>
              <h2>{p.titulo}</h2>
              <p>{p.texto}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
