import VideoPlayer from '../VideoPlayer';
import P2SectionHeader from './P2SectionHeader';

const INTERACTION_CARDS = [
  {
    id: 'spin',
    video: '/videos/page22-interaction-01.mp4',
    videoLabel: '메인 텍스트 스핀 효과 시연 영상',
    badge: '메인 텍스트 스핀 효과',
    title: '첫 인상의 강렬한 임팩트',
    description:
      '마우스가 닿는 순간 로고 앞 타이틀이 역동적으로 회전하여 즉각적인 반응을 제공해, 진입 단계부터 브랜드의 독창적인 아이덴티티를 뇌리에 인식시킵니다.',
  },
  {
    id: 'scroll-glow',
    video: '/videos/page22-interaction-02.mp4',
    videoLabel: '스크롤 순차 등장 및 발광 효과 시연 영상',
    badge: '스크롤 순차 등장 & 발광 효과',
    title: '지루하지 않게 탐색의 리듬감 부여',
    description:
      '다섯 가지 컬러 지갑을 한 번에 쏟아내지 않고 스크롤에 맞춰 차례로 보여주어, 보는 피로도를 덜고 제품 하나하나에 집중하게 만듭니다.',
  },
  {
    id: 'pink-mist',
    video: '/videos/page22-interaction-03.mp4',
    videoLabel: '비정형 사진 배치 및 핑크 안개 효과 시연 영상',
    badge: '비정형 사진 배치 및 핑크 안개 효과',
    title: '높은 스타일 활용도를 직관적으로 제안',
    description:
      '다양한 일상 코디 컷을 자유롭게 배치해 지갑의 활용도를 한눈에 보여주고, 마우스를 올렸을 때 번지는 핑크빛으로 감성적인 재미를 더합니다.',
  },
];

function P2Page22Interaction() {
  return (
    <section
      id="p2-interaction"
      className="p2-section p2-interaction"
      aria-labelledby="p2-interaction-title"
    >
      <P2SectionHeader subtitle="UX 전략 및 인터랙션 설계" variant="default" pageNumber="21" />

      <div className="p2-interaction__inner">
        <h2 id="p2-interaction-title" className="p2-interaction__title">
          찰나의 시선 유도, 몰입을 소비로 연결하는 설계
        </h2>

        <div className="p2-interaction__grid">
          {INTERACTION_CARDS.map((card) => (
            <article
              key={card.id}
              className={`p2-interaction__card p2-interaction__card--${card.id}`}
            >
              <div className="p2-interaction__video-wrap">
                <VideoPlayer
                  src={card.video}
                  className="p2-interaction__video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={card.videoLabel}
                />
              </div>

              <span className="p2-interaction__badge">{card.badge}</span>

              <div className="p2-interaction__copy">
                <h3 className="p2-interaction__card-title">{card.title}</h3>
                <p className="p2-interaction__card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default P2Page22Interaction;
