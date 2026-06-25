import Hero from './Hero';
import Problem from './Problem';
import Operations from './Operations';
import Benefits from './Benefits';
import Differentiation from './Differentiation';
import FAQ from './FAQ';
import About from './About';
import CTASection from './CTASection';

interface HomeProps {
  onContactClick: () => void;
}

export default function Home({ onContactClick }: HomeProps) {
  return (
    <main>
      <Hero onContactClick={onContactClick} />
      <Problem />
      <Operations />
      <Benefits />
      <Differentiation />
      <FAQ onContactClick={onContactClick} />
      <About />
      <CTASection onContactClick={onContactClick} />
    </main>
  );
}
