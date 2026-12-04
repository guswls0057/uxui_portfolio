import P1SectionHeader from './P1SectionHeader';

const UX_EFFECTS = [
  '메인 중앙에 ‘지하철 무인 대출’ 기능을 배치하여 박철수와 같은 초보 사용자가 서비스에 도달하는 시간 단축',
  'UI 직관성 향상으로 ‘지하철 무인 대출’ 서비스 완료율 상승',
];

function P1Page16Result() {
  return (
    <section
      id="p1-result"
      className="p1-section p1-result"
      aria-label="성과 회고 — 정량적 기술 성과 및 UX 기대 효과"
    >
      <P1SectionHeader subtitle="성과 회고" pageNumber="15" />

      <div className="p1-result__layout">
        <div className="p1-result__left">
          <div className="p1-result__tech-head">
            <h2 className="p1-result__heading">정량적 기술 성과</h2>
            <p className="p1-result__sub">Lighthouse 접근성 점수 100점</p>
          </div>

          <div className="p1-result__visual">
            <div className="p1-result__card">
              <div className="p1-result__card-bg" aria-hidden="true">
                <img
                  src="/images/project01/p1-12-lighthouse-bg.png"
                  alt=""
                  className="p1-result__card-bg-img"
                />
              </div>
              <div className="p1-result__hand">
                <img
                  src="/images/project01/p1-12-hand-iphone.png"
                  alt="개선된 수원시 도서관 포털 모바일 화면을 들고 있는 목업"
                  className="p1-result__hand-img"
                />
              </div>
            </div>

            <div className="p1-result__badge">
              <div className="p1-result__badge-clip">
                <img
                  src="/images/project01/p1-12-lighthouse-score.png"
                  alt="Lighthouse 접근성 점수 100점 결과"
                  className="p1-result__badge-img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p1-result__right">
          <h2 className="p1-result__heading">UX 기대 효과</h2>
          <ul className="p1-result__list">
            {UX_EFFECTS.map((effect) => (
              <li key={effect}>{effect}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default P1Page16Result;
