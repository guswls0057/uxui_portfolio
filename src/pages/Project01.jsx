import { useEffect, useRef } from 'react';
import P1Page05Cover from '../components/project01/P1Page05Cover';
import P1Page06Background from '../components/project01/P1Page06Background';
import P1Page07PainPoint from '../components/project01/P1Page07PainPoint';
import P1Page08Persona from '../components/project01/P1Page08Persona';
import P1Page09Strategy from '../components/project01/P1Page09Strategy';
import P1Page10Wireframe from '../components/project01/P1Page10Wireframe';
import P1Page11DesignSystem from '../components/project01/P1Page11DesignSystem';
import P1Page12Components from '../components/project01/P1Page12Components';
import P1Page13BeforeAfter from '../components/project01/P1Page13BeforeAfter';
import P1Page14Responsive from '../components/project01/P1Page14Responsive';
import P1Page15VibeCoding from '../components/project01/P1Page15VibeCoding';
import P1Page16Result from '../components/project01/P1Page16Result';
import P1Page17Review1 from '../components/project01/P1Page17Review1';
import P1Page18Review2 from '../components/project01/P1Page18Review2';
import P1Page19PromoVideo from '../components/project01/P1Page19PromoVideo';
import './Project01.css';

function Project01() {
  const pageRef = useRef(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return;

    const vibeEl = pageEl.querySelector('#p1-vibe-coding');
    if (!vibeEl) return;

    if (!('IntersectionObserver' in window)) {
      vibeEl.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      {
        root: null,
        threshold: 0.3,
      }
    );

    observer.observe(vibeEl);

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="p1-page">
      {/* =====================================================================
          Part 1: Pages 5~9 (Cover, Background, Pain Point, Persona, Strategy)
         ===================================================================== */}
      <P1Page05Cover />
      <P1Page06Background />
      <P1Page07PainPoint />
      <P1Page08Persona />
      <P1Page09Strategy />

      {/* =====================================================================
          Part 2: Pages 10~14 (Wireframe 1·2, Design System, Components, Before/After, Responsive)
         ===================================================================== */}
      <P1Page10Wireframe part={1} />
      <P1Page10Wireframe part={2} />
      <P1Page11DesignSystem />
      <P1Page12Components />
      <P1Page13BeforeAfter />
      <P1Page14Responsive />

      {/* =====================================================================
          Part 3: Pages 15~19 (Vibe Coding, Result, Review 1, Review 2, Promo Video)
         ===================================================================== */}
      <P1Page15VibeCoding />
      <P1Page16Result />
      <P1Page17Review1 />
      <P1Page18Review2 />
      <P1Page19PromoVideo />
    </main>
  );
}

export default Project01;
