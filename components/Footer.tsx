import CopyEmail from '@/components/home/CopyEmail';
import { personalInfo } from '@/data/personal';

export default function Footer() {
  return (
    <div className="sitio">
      <footer className="in">
        <section className="end" id="contacto">
          <h2>¿Hablamos?</h2>
          <a className="mail" href={`mailto:${personalInfo.email}`}>
            {personalInfo.email}
          </a>
          <div className="act">
            <CopyEmail email={personalInfo.email} />
            <a className="txt" href={personalInfo.linkedin}>
              LinkedIn
            </a>
            <a className="txt" href={personalInfo.github}>
              GitHub
            </a>
          </div>
        </section>
      </footer>
    </div>
  );
}
