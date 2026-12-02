import P1SectionHeader from './P1SectionHeader';

function P1Page17Review1() {
  return (
    <section
      id="p1-review-1"
      className="p1-section p1-review1"
      aria-label="성과 회고 — 잘된 것과 아쉬운 것"
    >
      <div className="p1-review1__bg" aria-hidden="true">
        <img
          src="/images/project01/p1-13-review1-bg-base.png"
          alt=""
          className="p1-review1__bg-img"
        />
        <img
          src="/images/project01/p1-13-review1-bg-illust.png"
          alt=""
          className="p1-review1__bg-img"
        />
      </div>

      <P1SectionHeader subtitle="성과 회고" />

      <div className="p1-review__grid p1-review1__grid">
        <article className="p1-review__col">
          <h2 className="p1-review__title">잘된 것</h2>
          <p className="p1-review__text">
            프로젝트 완성 후 가장 만족스러운 부분은 사이트 깊숙이{' '}
            <strong>
              숨겨져 있어서 찾기 어려웠던 핵심 메뉴를 메인 화면으로 꺼내 접근성을 높인 점
            </strong>
            입니다. 여러 단계를 거쳐야 했던 지하철 무인 대출 서비스를 4가지 퀵 메뉴 카드로
            재배치하고, &apos;책나루&apos; 대신 &apos;지하철 무인 대출&apos;이라는 직관적인
            단어로 변경하여 타겟 페르소나인 60대 이상 사용자도{' '}
            <strong>한눈에 원하는 서비스를 찾을 수 있도록 개선</strong>했습니다.
          </p>
        </article>

        <article className="p1-review__col">
          <h2 className="p1-review__title">아쉬운 것</h2>
          <p className="p1-review__text">
            웹 접근성을 고려해 폰트 크기를 키우거나 반응형 화면 조절을 했을 때, 일부
            영역에서 텍스트가 박스 바깥으로 넘치거나 flex 정렬이 어색해지는 현상이
            발생했습니다. 접근성 개선을 목표로 한 프로젝트였음에도 정작 다양한 사용자
            환경에 완벽히 대처하지 못했다는 점이 스스로 아쉬움으로 남았습니다.
          </p>
        </article>
      </div>
    </section>
  );
}

export default P1Page17Review1;
