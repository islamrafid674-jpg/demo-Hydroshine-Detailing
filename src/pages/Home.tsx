import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { Packages } from '../components/Packages';
import { Gallery } from '../components/Gallery';
import { About } from '../components/About';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Packages />
      <Gallery />
      <About />
      <Contact />
    </>
  );
}
