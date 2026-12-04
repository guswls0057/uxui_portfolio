import P2SectionHeader from './P2SectionHeader';

const REVIEW_CARDS = [
  {
    id: 'good',
    title: '잘된 것',
    text: '다채로운 인터랙션 요소들을 의도한 대로 웹에 매끄럽게 구현했으며, Vibe Coding을 적극 활용해 기획부터 퍼블리싱까지의 전체 제작 기간을 효율적으로 단축했습니다.',
  },
  {
    id: 'challenge',
    title: '도전한 것',
    text: '가상 제품의 기획과 디자인부터 주도적으로 참여했으며, Vibe Coding을 활용한 직접적인 트러블슈팅을 통해 인터랙션 중심의 웹페이지를 자체 구축했습니다.',
  },
  {
    id: 'regret',
    title: '아쉬운 것',
    text: (
      <>
        초기 디자인 구조 설계와 모바일 반응형 대응 과정에서 다소 헤맸고, 특정 코드를 추적하고
        수정하는 과정에서 효율성이 다소 부족했던 점이{' '}
        <span className="p2-nowrap">아쉽습니다.</span>
      </>
    ),
  },
  {
    id: 'improve',
    title: '다음에 개선할 것',
    text: (
      <>
        제품 상세 페이지 연결 및 결제 플로우 등 실질적인 커머스 기능을 연동하고, 이를 바탕으로
        한층 더 창의적이고 역동적인 인터랙티브 웹으로{' '}
        <span className="p2-nowrap">고도화하겠습니다.</span>
      </>
    ),
  },
];

function P2Page26Review() {
  return (
    <section
      id="p2-review"
      className="p2-section p2-review"
      aria-label="성과 회고 - 상세 회고"
    >
      <P2SectionHeader subtitle="성과 회고" variant="default" pageNumber="25" />

      <div className="p2-review__animals" aria-hidden="true">
        <img
          src="/images/project02/p2-07-animals.png"
          alt=""
          className="p2-review__animals-img"
        />
      </div>

      <div className="p2-review__grid">
        {REVIEW_CARDS.map((card) => (
          <article
            key={card.id}
            className={`p2-review__card p2-review__card--${card.id}`}
          >
            <header className="p2-review__card-header">
              <img
                src="/images/project02/p2-icon-hashtag.svg"
                alt=""
                aria-hidden="true"
                className="p2-review__card-icon"
              />
              <h2 className="p2-review__card-title">{card.title}</h2>
            </header>
            <p className="p2-review__card-text">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default P2Page26Review;
