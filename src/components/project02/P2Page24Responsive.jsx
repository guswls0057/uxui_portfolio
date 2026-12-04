import P2SectionHeader from './P2SectionHeader';

function P2Page24Responsive() {
  return (
    <section
      id="p2-responsive"
      className="p2-section p2-responsive"
      aria-label="반응형 웹"
    >
      <P2SectionHeader subtitle="반응형 웹" variant="default" pageNumber="23" />

      <div className="p2-responsive__inner">
        <div className="p2-responsive__grid">
          <div className="p2-responsive__col p2-responsive__col--mobile">
            <span className="p2-responsive__badge p2-responsive__badge--mobile">
              Mobile
            </span>
            <img
              src="/images/project02/p2-05-mockup-mobile.png"
              alt="BYUL 모바일 반응형 웹 화면"
              className="p2-responsive__mockup-img"
            />
          </div>

          <div className="p2-responsive__col p2-responsive__col--desktop">
            <span className="p2-responsive__badge p2-responsive__badge--desktop">
              Tablet &amp; Desktop
            </span>
            <img
              src="/images/project02/p2-05-mockup-desktop.png"
              alt="BYUL 태블릿 및 데스크탑 반응형 웹 화면"
              className="p2-responsive__mockup-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default P2Page24Responsive;
