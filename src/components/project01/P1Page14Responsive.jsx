import P1SectionHeader from './P1SectionHeader';

const DEVICES = [
  {
    id: 'mobile',
    label: 'Mobile',
    image: '/images/project01/p1-mockup-mobile-after.png',
    alt: '수원시 도서관 포털 반응형 모바일 화면 목업',
  },
  {
    id: 'tablet',
    label: 'Tablet',
    image: '/images/project01/p1-mockup-tablet.png',
    alt: '수원시 도서관 포털 반응형 태블릿 화면 목업',
  },
  {
    id: 'desktop',
    label: 'Desktop',
    image: '/images/project01/p1-mockup-desktop.png',
    alt: '수원시 도서관 포털 반응형 데스크톱 화면 목업',
  },
];

function P1Page14Responsive() {
  return (
    <section
      id="p1-responsive"
      className="p1-section p1-responsive"
      aria-label="반응형 웹 Mobile / Tablet / Desktop"
    >
      <P1SectionHeader subtitle="반응형 웹" pageNumber="13" />

      <div className="p1-responsive__top-pill">
        <span className="p1-pill-badge p1-pill-badge--wide">Responsive web</span>
      </div>

      <div className="p1-responsive__showcase">
        {DEVICES.map((device) => (
          <figure
            key={device.id}
            className={`p1-responsive__device p1-responsive__device--${device.id}`}
          >
            <figcaption className="p1-responsive__label">{device.label}</figcaption>
            <div className="p1-responsive__frame">
              <img
                src={device.image}
                alt={device.alt}
                className="p1-responsive__img"
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default P1Page14Responsive;
