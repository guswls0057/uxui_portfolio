import { useEffect, useRef } from 'react';
import P2Page20Cover from '../components/project02/P2Page20Cover';
import P2Page21Background from '../components/project02/P2Page21Background';
import P2Page22Interaction from '../components/project02/P2Page22Interaction';
import P2Page23Design from '../components/project02/P2Page23Design';
import P2Page24Responsive from '../components/project02/P2Page24Responsive';
import P2Page25Result from '../components/project02/P2Page25Result';
import P2Page26Review from '../components/project02/P2Page26Review';
import './Project02.css';

function Project02() {
  const pageRef = useRef(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return;

    const targets = pageEl.querySelectorAll('#p2-design, #p2-review');
    if (targets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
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
        threshold: 0.25,
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="p2-page">
      {/* =====================================================================
          Part 1: Pages 20~23 (Cover, Background, Interaction, Design)
         ===================================================================== */}
      <P2Page20Cover />
      <P2Page21Background />
      <P2Page22Interaction />
      <P2Page23Design />

      {/* =====================================================================
          Part 2: Pages 24~26 (Responsive, Result, Review)
         ===================================================================== */}
      <P2Page24Responsive />
      <P2Page25Result />
      <P2Page26Review />
    </main>
  );
}

export default Project02;
