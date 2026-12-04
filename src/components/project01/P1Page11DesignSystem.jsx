import P1SectionHeader from './P1SectionHeader';

const COLOR_GROUPS = [
  {
    name: 'SURFACE',
    swatches: [
      { token: 'surface-000', hex: '#f6f6f6', rgb: 'rgb(246, 246, 246)', bordered: true },
      { token: 'surface-100', hex: '#ededed', rgb: 'rgb(237, 237, 237)', bordered: true },
      { token: 'surface-200', hex: '#e6e6e6', rgb: 'rgb(230, 230, 230)', bordered: true },
      { token: 'surface-300', hex: '#888888', rgb: 'rgb(136, 136, 136)', bordered: true },
      { token: 'surface-400', hex: '#484848', rgb: 'rgb(72, 72, 72)', bordered: true },
    ],
  },
  {
    name: 'PRIMARY',
    swatches: [
      { token: 'primary-100', hex: '#c7e5ff', rgb: 'rgb(199, 229, 255)', bordered: false },
      { token: 'primary-200', hex: '#bfceee', rgb: 'rgb(191, 206, 238)', bordered: true },
      { token: 'primary-300', hex: '#2859c5', rgb: 'rgb(40, 89, 197)', bordered: true },
      { token: 'primary-400', hex: '#0b2692', rgb: 'rgb(11, 38, 146)', bordered: true },
    ],
  },
  {
    name: 'TEXT',
    swatches: [
      { token: 'main', hex: '#000000', rgb: 'rgb(0, 0, 0)', bordered: true },
      { token: 'white', hex: '#ffffff', rgb: 'rgb(255, 255, 255)', bordered: true },
    ],
  },
  {
    name: 'ERROR',
    swatches: [
      { token: 'error-500', hex: '#ad1212', rgb: 'rgb(173, 18, 18)', bordered: true },
    ],
  },
];

const TYPOGRAPHY_SCALES = [
  { size: '36px', label: 'Title Hero 36', modifier: 'hero-36' },
  { size: '30px', label: 'Title Hero 30', modifier: 'hero-30' },
  { size: '30px', label: 'Header 30', modifier: 'header-30' },
  { size: '28px', label: 'Header 28', modifier: 'header-28' },
  { size: '24px', label: 'Header 24', modifier: 'header-24' },
  { size: '20px', label: 'Header 20', modifier: 'header-20' },
  { size: '16px', label: 'Header 16', modifier: 'header-16' },
  { size: '20px', label: 'Body 20', modifier: 'body-20' },
  { size: '16px', label: 'Body 16', modifier: 'body-16' },
  { size: '14px', label: 'Body 14', modifier: 'body-14' },
  { size: '12px', label: 'Small 12', modifier: 'small-12' },
];

const RADIUS_ITEMS = [
  { label: 'card Radius 18px', radius: '18px' },
  { label: 'Button Radius 12px', radius: '12px' },
  { label: 'Button Radius 8px', radius: '8px' },
];

const EFFECT_ITEMS = [
  { label: 'title effect', modifier: 'title' },
  { label: 'card effect', modifier: 'card' },
  { label: 'book card', modifier: 'book' },
];

const DESIGN_SYSTEM_ICONS = [
  { src: '/images/project01/p1-icon-region-search.png', alt: '지역도서관 통합검색 아이콘' },
  { src: '/images/project01/p1-icon-subway.svg', alt: '지하철 무인 대출 아이콘' },
  { src: '/images/project01/p1-icon-reserve.png', alt: '통합예약 신청 아이콘' },
  { src: '/images/project01/p1-icon-library.png', alt: '수원시 통합 도서관 아이콘' },
  { src: '/images/project01/p1-icon-arrow-left.svg', alt: '이전 버튼 아이콘' },
  {
    src: '/images/project01/p1-icon-arrow-right.svg',
    alt: '다음 버튼 아이콘',
    flipX: true,
  },
  { src: '/images/project01/p1-icon-user.svg', alt: '사용자 프로필 아이콘' },
  { src: '/images/project01/p1-icon-menu.svg', alt: '전체 메뉴 아이콘', compact: true },
];

function P1Page11DesignSystem() {
  return (
    <section
      id="p1-design-system"
      className="p1-section p1-ds"
      aria-label="디자인 시스템"
    >
      <P1SectionHeader subtitle="디자인 시스템" pageNumber="10" />

      <div className="p1-ds__grid">
        {/* Column 1: COLOR */}
        <article className="p1-ds__card p1-ds__card--color">
          <h2 className="p1-ds__card-title">COLOR</h2>

          <div className="p1-ds__color-columns">
            {COLOR_GROUPS.map((group) => (
              <div
                key={group.name}
                className={`p1-ds__color-group p1-ds__color-group--${group.name.toLowerCase()}`}
              >
                <h3 className="p1-ds__group-label">{group.name}</h3>
                <ul className="p1-ds__swatch-list">
                  {group.swatches.map((swatch) => (
                    <li key={swatch.token} className="p1-ds__swatch">
                      <span
                        className={`p1-ds__swatch-chip${swatch.bordered ? ' p1-ds__swatch-chip--bordered' : ''}`}
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <div className="p1-ds__swatch-meta">
                        <span className="p1-ds__swatch-name">{swatch.token}</span>
                        <span className="p1-ds__swatch-code">{swatch.hex}</span>
                        <span className="p1-ds__swatch-code">{swatch.rgb}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>

        {/* Column 2: Typography */}
        <article className="p1-ds__card p1-ds__card--typo">
          <div className="p1-ds__typo-head">
            <h2 className="p1-ds__card-title">Typography</h2>
            <p className="p1-ds__typo-font">폰트명: Pretendard</p>
          </div>

          <ul className="p1-ds__typo-list">
            {TYPOGRAPHY_SCALES.map((item) => (
              <li key={item.modifier} className="p1-ds__typo-row">
                <span className="p1-ds__typo-size">{item.size}</span>
                <span className={`p1-ds__typo-sample p1-ds__typo-sample--${item.modifier}`}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* Column 3: Radius + Effect + Icons */}
        <div className="p1-ds__right-col">
          <div className="p1-ds__top-pair">
            <article className="p1-ds__card p1-ds__card--radius">
              <h2 className="p1-ds__card-title">Radius</h2>
              <ul className="p1-ds__radius-list">
                {RADIUS_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="p1-ds__radius-pill"
                    style={{ borderRadius: item.radius }}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </article>

            <article className="p1-ds__card p1-ds__card--effect">
              <h2 className="p1-ds__card-title">Effect</h2>
              <div className="p1-ds__effect-row">
                {EFFECT_ITEMS.map((item) => (
                  <div
                    key={item.modifier}
                    className={`p1-ds__effect-box p1-ds__effect-box--${item.modifier}`}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </article>
          </div>

          <article className="p1-ds__card p1-ds__card--icons">
            <h2 className="p1-ds__card-title">Icons</h2>

            <div className="p1-ds__icon-row">
              {DESIGN_SYSTEM_ICONS.map((icon) => (
                <span
                  key={icon.alt}
                  className={`p1-ds__icon-item${icon.compact ? ' p1-ds__icon-item--compact' : ''}`}
                >
                  <img
                    src={icon.src}
                    alt={icon.alt}
                    className={`p1-ds__icon-img${icon.flipX ? ' p1-ds__icon-img--flip' : ''}`}
                  />
                </span>
              ))}
              <span className="p1-ds__icon-search-btn" aria-label="검색 버튼 아이콘">
                <img
                  src="/images/project01/p1-icon-search.svg"
                  alt=""
                  className="p1-ds__icon-search-img"
                />
              </span>
            </div>

            <p className="p1-ds__icon-credit">출처: Iconify</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default P1Page11DesignSystem;
