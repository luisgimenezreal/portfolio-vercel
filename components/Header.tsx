import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <div className="sitio">
      <nav className="in nav" aria-label="Principal">
        <Link href="/" className="yo">
          <Image src="/profle.jpeg" width={52} height={52} alt="" priority />
          <b>Luis Giménez Real</b>
        </Link>
        <a className="txt" href="#contacto">
          Contacto
        </a>
      </nav>
    </div>
  );
}
