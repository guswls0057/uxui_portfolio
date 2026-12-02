import VideoPlayer from '../VideoPlayer';
import P1SectionHeader from './P1SectionHeader';

const PROJECT_LINKS = [
  {
    label: 'Figma',
    href: 'https://www.figma.com/design/UIOFS7Z4EjLUzRHXWmopx4/%EA%B3%B5%EA%B3%B5%EC%82%AC%EC%9D%B4%ED%8A%B8-%EA%B0%9C%EC%84%A0?node-id=18-13&t=y96p0YnWd4azWKuf-1',
  },
  {
    label: 'GitHub',
    href: 'https://guswls0057.github.io/publicweb/',
  },
];

const PROJECT_META = [
  { label: 'PERIOD', value: '2026. 04 ~ 2026.05 (1 Month)' },
  { label: 'My Role', value: 'UI/UX 기획 및 퍼블리싱 100%' },
  { label: 'Tech & Tools', value: 'Figma, Generative AI(Gemini), Vibe Coding' },
  { label: 'Focus', value: '웹 접근성 & AI 기반 UX 개선' },
];

function P1Page05Cover() {
  return (
    <section
      id="p1-cover"
      className="p1-section p1-cover"
      aria-labelledby="p1-cover-title"
    >
      <P1SectionHeader />

      <div className="p1-cover__layout">
        <div className="p1-cover__info">
          <div className="p1-cover__hero">
            <div className="p1-cover__heading-group">
              <h1 id="p1-cover-title" className="p1-cover__title">
                수원시 도서관 포털 UX/UI
                <br />
                웹 접근성 및 사용성 개선
              </h1>
              <p className="p1-cover__subtitle">
                숨겨진 서비스를 첫 화면에서 바로 찾을 수 있는 수원시 도서관 포털 개선
              </p>
            </div>

            <div className="p1-cover__links">
              {PROJECT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p1-cover__link-btn"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <dl className="p1-cover__meta">
            {PROJECT_META.map((item) => (
              <div key={item.label} className="p1-cover__meta-row">
                <dt className="p1-cover__meta-label">{item.label}</dt>
                <dd className="p1-cover__meta-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p1-cover__media">
          <div className="p1-cover__video-frame">
            <VideoPlayer
              src="/videos/page05-suwon-cover.mp4"
              className="p1-cover__video"
              autoPlay
              muted
              loop
              playsInline
              aria-label="수원시 도서관 포털 개선 화면 시연 영상"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default P1Page05Cover;
