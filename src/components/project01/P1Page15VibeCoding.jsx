import P1SectionHeader from './P1SectionHeader';

const VIBE_CARDS = [
  {
    id: 'semantic',
    titleLines: ['컴포넌트 단위', '시맨틱 마크업'],
    description: 'React 환경에서 스크린 리더의 낭독 순서를 고려한 HTML 태그 설계',
  },
  {
    id: 'vibe-coding',
    titleLines: ['Figma MCP & AI', '협업 (바이브 코딩)'],
    description:
      '디자인 시스템과 AI를 연결하여 "고령층 및 디지털 취약계층을 위한 웹 접근성 마크업 가이드라인을 준수해줘"라는 구체적 프롬프팅 수행, 퍼블리싱 생산성 대폭 향상',
  },
  {
    id: 'wai-aria',
    titleLines: ['WAI-ARIA 적용'],
    description:
      '눈으로 보이지 않는 필터 버튼의 개폐 상태 등을 aria-label, aria-hidden으로 구현하여 스크린 리더 사용자도 막힘없이 서비스를 이용하도록 개선',
  },
];

function P1Page15VibeCoding() {
  return (
    <section
      id="p1-vibe-coding"
      className="p1-section p1-vibe"
      aria-label="마크업 및 바이브코딩 구현"
    >
      <div className="p1-vibe__bg" aria-hidden="true">
        <img
          src="/images/project01/p1-11-bg-clouds.png"
          alt=""
          className="p1-vibe__bg-img"
        />
      </div>

      <P1SectionHeader subtitle="마크업 및 바이브코딩 구현" pageNumber="14" />

      <div className="p1-vibe__inner">
        <div className="p1-vibe__cards">
          {VIBE_CARDS.map((card) => (
            <article key={card.id} className="p1-vibe__card">
              <div className="p1-vibe__scroll-bg" aria-hidden="true">
                <img
                  src="/images/project01/p1-11-scroll-card.png"
                  alt=""
                  className="p1-vibe__scroll-img"
                />
              </div>

              <div className="p1-vibe__card-body">
                <h2 className="p1-vibe__card-title">
                  {card.titleLines.map((line, index) => (
                    <span key={line}>
                      {index > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="p1-vibe__card-desc">{card.description}</p>
              </div>

              <div className="p1-vibe__scroll-rod" aria-hidden="true">
                <img
                  src="/images/project01/p1-11-scroll-card.png"
                  alt=""
                  className="p1-vibe__scroll-img"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default P1Page15VibeCoding;
