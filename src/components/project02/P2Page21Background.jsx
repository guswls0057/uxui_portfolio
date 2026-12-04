import P2SectionHeader from './P2SectionHeader';

function P2Page21Background() {
  return (
    <section
      id="p2-background"
      className="p2-section p2-bg"
      aria-labelledby="p2-bg-title"
    >
      <div className="p2-bg__backdrop" aria-hidden="true">
        <img
          src="/images/project02/p2-02-bg-slime.png"
          alt=""
          className="p2-bg__backdrop-img"
        />
      </div>

      <P2SectionHeader subtitle="프로젝트 배경 및 목표" variant="dark" pageNumber="20" />

      <div className="p2-bg__inner">
        <h2 id="p2-bg-title" className="p2-bg__quote">
          “첫눈에 사로잡는 힙한 인터랙션, 이탈을 넘어 브랜드 소비로 이어지다 ”
        </h2>

        <div className="p2-bg__cards">
          <article className="p2-bg__card p2-bg__card--why">
            <header className="p2-bg__card-header">
              <img
                src="/images/project02/p2-icon-star.svg"
                alt=""
                aria-hidden="true"
                className="p2-bg__card-icon"
              />
              <h3 className="p2-bg__card-title">Why I Chose BYUL</h3>
            </header>
            <div className="p2-bg__card-body">
              <p>
                정형화되고 지루한 레이아웃에서 벗어나, 최근 글로벌 패션 씬에서 주목받는 Y2K 애시드
                그래픽 감성을 바이브 코딩을 활용하여 웹 화면에 그대로 조화롭게 구현하고자 이
                프로젝트를 선택했습니다.
              </p>
              <p>
                페이지를 구석구석 둘러보며 사용자가 자연스럽게 &ldquo;힙하다&rdquo;는 인상을 강하게
                받도록 브랜딩 중심의 환경을 구축했습니다.
              </p>
            </div>
          </article>

          <article className="p2-bg__card p2-bg__card--goal">
            <header className="p2-bg__card-header">
              <img
                src="/images/project02/p2-icon-goal.svg"
                alt=""
                aria-hidden="true"
                className="p2-bg__card-icon"
              />
              <h3 className="p2-bg__card-title">Background &amp; Target Goal</h3>
            </header>
            <div className="p2-bg__card-body">
              <p>
                <strong>배경</strong>: 제품이 가진 트렌디함과 메탈릭한 별 참 등의 독특한 무드가
                정적인 텍스트 중심 레이아웃에 갇혀, 타겟 소비자의 흥미를 단번에 자극하지 못하고 빠른
                이탈을 초래하는 한계가 있었습니다.
              </p>
              <p>
                <strong>목표</strong>: 감각적인 물결 모션으로 눈을 사로잡고, 마우스 이동 시 발광하는
                컬러와 자유로운 컬렉션 배치를 통해 사용자의 탐색 경험을 흥미롭게 극대화하여 체류
                시간을 확보하고, 이 매력적인 오브제를 일상에 매칭하고 싶다는 소유욕과 소비 흐름으로
                자연스레 연결합니다.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default P2Page21Background;
