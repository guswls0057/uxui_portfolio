import VideoPlayer from '../VideoPlayer';
import P2SectionHeader from './P2SectionHeader';

const PROJECT_META = [
  { label: 'PERIOD', value: '2026. 05 ~ 2026.06 (1 Month)' },
  { label: 'My Role', value: 'UI/UX 기획 및 퍼블리싱 100%' },
  { label: 'Tech & Tools', value: 'Figma, Generative AI(Gemini), Vibe Coding' },
  {
    label: 'Focus',
    value: '마이크로 인터랙션 설계 & 바이브 코딩 워크플로우 학습, Acid Graphics Trend UI',
  },
];

function P2Page20Cover() {
  return (
    <section
      id="p2-cover"
      className="p2-section p2-cover"
      aria-labelledby="p2-cover-title"
    >
      <P2SectionHeader variant="cover" />

      <div className="p2-cover__layout">
        <div className="p2-cover__info">
          <div className="p2-cover__main">
            <div className="p2-cover__heading-group">
              <h1 id="p2-cover-title" className="p2-cover__title">
                BYUL : <span className="p2-cover__title-accent">Fashion Object</span>
              </h1>
              <p className="p2-cover__subtitle">
                Y2K 스트리트 감성의 모듈러 지갑 랜딩 페이지 디자인 및 바이브 코딩을 활용한 동적 UX 설계로
                사용성 집중도 강화
              </p>
            </div>

            <div className="p2-cover__links">
              <a
                href="https://guswls0057.github.io/byul/"
                target="_blank"
                rel="noopener noreferrer"
                className="p2-cover__github-link"
              >
                <img
                  src="/images/project02/p2-icon-github.svg"
                  alt=""
                  aria-hidden="true"
                  className="p2-cover__github-icon"
                />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <dl className="p2-cover__meta">
            {PROJECT_META.map((item) => (
              <div key={item.label} className="p2-cover__meta-row">
                <dt className="p2-cover__meta-label">{item.label}</dt>
                <dd className="p2-cover__meta-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p2-cover__media">
          <div className="p2-cover__video-stage">
            <div className="p2-cover__glow" aria-hidden="true" />
            <div className="p2-cover__video-frame">
              <VideoPlayer
                src="/videos/page20-byul-cover.mp4"
                className="p2-cover__video"
                autoPlay
                muted
                loop
                playsInline
                aria-label="BYUL 패션 오브제 랜딩 페이지 시연 영상"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default P2Page20Cover;
