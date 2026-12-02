import VideoPlayer from '../VideoPlayer';
import P3MeshBackdrop from './P3MeshBackdrop';
import P3SectionHeader from './P3SectionHeader';

const PROJECT_LINKS = [
  {
    label: 'Figma',
    href: 'https://www.figma.com/design/2Gt6acDFzjigPB8MwGKGvt/%EB%8C%80%EC%8B%9C%EB%B3%B4%EB%93%9C?node-id=0-1&t=NAlv2aLI3YY5IORt-1',
  },
  {
    label: 'GitHub',
    href: 'https://guswls0057.github.io/dashboard/',
  },
];

const PROJECT_META = [
  { label: 'PERIOD', value: '2026. 05 (1 Week)', isEnglish: true },
  { label: 'My Role', value: 'UI/UX 기획 및 퍼블리싱 100%', isEnglish: false },
  {
    label: 'Tech & Tools',
    value: 'Figma, Weather API, Gemini API, Generative AI(Gemini), Vibe Coding',
    isEnglish: true,
  },
  { label: 'Focus', value: 'Open API 연동 & AI 프롬프트 엔지니어링', isEnglish: false },
];

function P3Page27Cover() {
  return (
    <section
      id="p3-cover"
      className="p3-section p3-cover"
      aria-labelledby="p3-cover-title"
    >
      <P3MeshBackdrop variant="cover" />
      <P3SectionHeader variant="cover" />

      <div className="p3-cover__layout">
        <div className="p3-cover__info">
          <div className="p3-cover__main">
            <div className="p3-cover__title-group">
              <h1 id="p3-cover-title" className="p3-cover__title">
                Daily Focus Dashboard
              </h1>
              <p className="p3-cover__subtitle">
                사용자의 아침을 여는 빠르고 직관적인 개인화 화면 구축
              </p>
            </div>

            <div className="p3-cover__links">
              {PROJECT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p3-glass p3-cover__link-btn"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <dl className="p3-cover__meta">
            {PROJECT_META.map((item) => (
              <div key={item.label} className="p3-cover__meta-row">
                <dt className="p3-cover__meta-label">{item.label}</dt>
                <dd
                  className={
                    item.isEnglish
                      ? 'p3-cover__meta-value p3-cover__meta-value--en'
                      : 'p3-cover__meta-value'
                  }
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p3-cover__media">
          <div className="p3-cover__video-frame">
            <VideoPlayer
              src="/videos/page27-dashboard-cover.mp4"
              className="p3-cover__video"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Daily Focus Dashboard 시연 영상"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default P3Page27Cover;
