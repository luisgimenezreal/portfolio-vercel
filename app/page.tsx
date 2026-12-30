import Footer from '@/components/Footer';
import Header from '@/components/Header';
import AboutTabs from '@/components/home/AboutTabs';
import PriceCalendar from '@/components/home/PriceCalendar';

export default function Home() {
  return (
    <>
      <div className="sitio portada">
        <Header />
        <div className="in top">
          <div>
            <h1>Automatizo el trabajo de revenue en hoteles</h1>
            <p>Soy economista y analista de datos, de Mallorca.</p>
            <div className="act">
              <a className="btn" href="#contacto">
                Escribirme
              </a>
              <a className="txt" href="#sobre">
                Sobre mí
              </a>
            </div>
          </div>
          <PriceCalendar />
        </div>
      </div>
      <main className="sitio">
        <div className="more" id="sobre">
          <div className="in">
            <AboutTabs />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
