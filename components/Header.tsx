import Link from 'next/link';

export default function Header() {
  return (
    <div className="sitio">
      <nav className="in" aria-label="Principal">
        <Link href="/">Luis Giménez Real</Link>
        <Link href="/#ejemplo">Un ejemplo</Link>
        <Link href="/#trayectoria">Trayectoria</Link>
        <Link href="/#proyectos">Proyectos</Link>
        <a href="#contacto">Contacto</a>
      </nav>
    </div>
  );
}
