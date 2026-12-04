import P2SectionHeader from './P2SectionHeader';

const TECH_ACHIEVEMENTS = [
  {
    main: 'Scroll Reveal 적용 요소 2개 구현',
    sub: '(스크롤 반응형 컬러 지갑 순차 노출, 데일리 매칭 텍스트 오토 타이핑)',
  },
  {
    main: 'Custom Cursor 및 호버 인터랙션 5개 구현',
    sub: '(핑크 커스텀 커서 적용, 로고 텍스트 회전, 별 지갑 핑크 안개 효과, 코디 컷 레이어드, 구매 버튼 채움)',
  },
  {
    main: 'Vibe Coding 활용 개발 시간 단축',
  },
  {
    main: 'GitHub 배포 완료 : 실제 동작하는 결과물 확인 가능',
  },
];

const UX_EFFECTS = [
  '시각적 피드백 제공으로 첫 화면에서의 이탈률을 낮추고 호기심 유발',
  'Scroll Reveal을 통한 콘텐츠 집중도 향상 기대',
  'Custom Cursor로 상품에 대한 흥미와 클릭(주문) 유도율 개선 기대',
];

function P2Page25Result() {
  return (
    <section
      id="p2-result"
      className="p2-section p2-result"
      aria-label="성과 회고 - 기술 성과 및 기대 효과"
    >
      <P2SectionHeader subtitle="성과 회고" variant="default" pageNumber="24" />

      <div className="p2-result__inner">
        <article className="p2-result__card p2-result__card--tech">
          <header className="p2-result__card-header">
            <img
              src="/images/project02/p2-icon-medal.svg"
              alt=""
              aria-hidden="true"
              className="p2-result__card-icon"
            />
            <h2 className="p2-result__card-title">정량적 기술 성과</h2>
          </header>

          <ul className="p2-result__list p2-result__list--tech">
            {TECH_ACHIEVEMENTS.map((item) => (
              <li key={item.main} className="p2-result__item">
                <span className="p2-result__item-main">{item.main}</span>
                {item.sub && <p className="p2-result__item-sub">{item.sub}</p>}
              </li>
            ))}
          </ul>
        </article>

        <article className="p2-result__card p2-result__card--ux">
          <header className="p2-result__card-header">
            <img
              src="/images/project02/p2-icon-ai-spark.svg"
              alt=""
              aria-hidden="true"
              className="p2-result__card-icon"
            />
            <h2 className="p2-result__card-title">UX 기대 효과</h2>
          </header>

          <ul className="p2-result__list p2-result__list--ux">
            {UX_EFFECTS.map((text) => (
              <li key={text} className="p2-result__item">
                <span className="p2-result__item-main">{text}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default P2Page25Result;
