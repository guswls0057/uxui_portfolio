import P2Page20Cover from '../components/project02/P2Page20Cover';
import P2Page21Background from '../components/project02/P2Page21Background';
import P2Page22Interaction from '../components/project02/P2Page22Interaction';
import P2Page23Design from '../components/project02/P2Page23Design';
import P2Page24Responsive from '../components/project02/P2Page24Responsive';
import P2Page25Result from '../components/project02/P2Page25Result';
import P2Page26Review from '../components/project02/P2Page26Review';
import './Project02.css';

function Project02() {
  return (
    <main className="p2-page">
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
