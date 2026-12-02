import P3Page27Cover from '../components/project03/P3Page27Cover';
import P3Page28Background from '../components/project03/P3Page28Background';
import P3Page29Hypothesis from '../components/project03/P3Page29Hypothesis';
import P3Page30Strategy from '../components/project03/P3Page30Strategy';
import P3Page31MainDesign from '../components/project03/P3Page31MainDesign';
import P3Page32Review from '../components/project03/P3Page32Review';
import './Project03.css';

function Project03() {
  return (
    <main className="p3-page">
      {/* =====================================================================
          Project 03: Pages 27~32 (Cover, Background, Hypothesis, Strategy, Main Design, Review)
         ===================================================================== */}
      <P3Page27Cover />
      <P3Page28Background />
      <P3Page29Hypothesis />
      <P3Page30Strategy />
      <P3Page31MainDesign />
      <P3Page32Review />
    </main>
  );
}

export default Project03;
