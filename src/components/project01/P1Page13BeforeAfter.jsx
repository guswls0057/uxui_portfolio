import P1SectionHeader from './P1SectionHeader';

const BEFORE_ISSUES = ['정보 구조 파편화', '용어의 모호성', '사전 안내 부재'];

const QUICK_MENU_ITEMS = [
  {
    label: ['지하철 무인 대출'],
    icon: '/images/project01/p1-icon-subway-card.svg',
    isSvg: true,
  },
  {
    label: ['통합예약/신청'],
    icon: '/images/project01/p1-icon-reserve.png',
    isSvg: false,
  },
  {
    label: ['지역도서관', '통합검색'],
    icon: '/images/project01/p1-icon-region-search.png',
    isSvg: false,
  },
  {
    label: ['수원시 통합 도서관'],
    icon: '/images/project01/p1-icon-library.png',
    isSvg: false,
  },
];

function P1Page13BeforeAfter() {
  return (
    <section
      id="p1-before-after"
      className="p1-section p1-ba"
      aria-label="완성된 디자인 Before / After 비교"
    >
      <P1SectionHeader subtitle="완성된 디자인" pageNumber="12" />

      <div className="p1-ba__top-pill">
        <span className="p1-pill-badge p1-pill-badge--wide">Main page</span>
      </div>

      <div className="p1-ba__stage">
        {/* Left: Before Card */}
        <article className="p1-ba__before">
          <h2 className="p1-ba__compare-label p1-ba__compare-label--before">Before</h2>

          <div className="p1-ba__before-mockup" aria-hidden="true">
            <img
              src="/images/project01/p1-03-pain-01.png"
              alt=""
              className="p1-ba__before-mockup-img"
            />
          </div>

          <ul className="p1-ba__before-list" aria-label="기존 화면의 주요 문제점">
            {BEFORE_ISSUES.map((issue) => (
              <li key={issue} className="p1-ba__before-item">
                <img
                  src="/images/project01/p1-badge-minus.svg"
                  alt=""
                  aria-hidden="true"
                  className="p1-ba__minus-icon"
                />
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Middle-Left Callout: Quick Menu Card + Annotations ① ② */}
        <div className="p1-ba__callout-left">
          <div className="p1-ba__quick-card" aria-label="4대 핵심 퀵 메뉴 카드">
            {QUICK_MENU_ITEMS.map((item) => (
              <div key={item.label.join('')} className="p1-ba__quick-item">
                <div className="p1-ba__quick-icon-wrap">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className={`p1-ba__quick-icon${item.isSvg ? ' p1-ba__quick-icon--svg' : ''}`}
                  />
                </div>
                <p className="p1-ba__quick-label">
                  {item.label.map((line, idx) => (
                    <span key={line}>
                      {idx > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <ul className="p1-ba__notes p1-ba__notes--left">
            <li className="p1-ba__note">
              <img
                src="/images/project01/p1-badge-num-1.svg"
                alt="1"
                className="p1-ba__note-num"
              />
              <span>메인 중앙에 4대 핵심 퀵 메뉴 카드배치</span>
            </li>
            <li className="p1-ba__note">
              <img
                src="/images/project01/p1-badge-num-2.svg"
                alt="2"
                className="p1-ba__note-num"
              />
              <span>&apos;지하철 무인 대출&apos;로 직관적인 기능명 사용</span>
            </li>
          </ul>
        </div>

        {/* Connector Arrow: Quick Menu -> After */}
        <img
          src="/images/project01/p1-arrow-menu-to-after.svg"
          alt=""
          aria-hidden="true"
          className="p1-ba__arrow p1-ba__arrow--menu"
        />

        {/* Center: After Phone Mockup */}
        <article className="p1-ba__after">
          <div className="p1-ba__after-aura" aria-hidden="true" />
          <h2 className="p1-ba__compare-label p1-ba__compare-label--after">After</h2>
          <div className="p1-ba__after-mockup">
            <img
              src="/images/project01/p1-mockup-mobile-after.png"
              alt="개선된 수원시 도서관 포털 모바일 메인 화면"
              className="p1-ba__after-mockup-img"
            />
          </div>
        </article>

        {/* Connector Arrow: Library Rename -> After */}
        <img
          src="/images/project01/p1-arrow-library-to-after.svg"
          alt=""
          aria-hidden="true"
          className="p1-ba__arrow p1-ba__arrow--library"
        />

        {/* Right Top Callout: Library Highlight + Annotation ③ */}
        <div className="p1-ba__callout-right-top">
          <div className="p1-ba__highlight-tile">
            <img
              src="/images/project01/p1-icon-library.png"
              alt=""
              aria-hidden="true"
              className="p1-ba__highlight-icon"
            />
            <span className="p1-ba__highlight-label">수원시 통합 도서관</span>
          </div>

          <p className="p1-ba__note">
            <img
              src="/images/project01/p1-badge-num-3.svg"
              alt="3"
              className="p1-ba__note-num"
            />
            <span>&apos;수원시 통합 도서관&apos;으로 명칭 변경</span>
          </p>
        </div>

        {/* Connector Arrow: Guide Banner -> After */}
        <img
          src="/images/project01/p1-arrow-banner-to-after.svg"
          alt=""
          aria-hidden="true"
          className="p1-ba__arrow p1-ba__arrow--banner"
        />

        {/* Right Bottom Callout: Guide Banner + Annotation ④ */}
        <div className="p1-ba__callout-right-bottom">
          <div className="p1-ba__guide-banner">
            <div className="p1-ba__guide-copy">
              <div className="p1-ba__guide-text">
                <p className="p1-ba__guide-kicker">지하철 무인 대출이 무엇인가요?</p>
                <p className="p1-ba__guide-desc">
                  출퇴근길 도서관에 들릴 필요없이 역에서 대출, 반납 할 수 있어요.
                </p>
              </div>
              <span className="p1-ba__guide-more">자세히 알아보기→</span>
            </div>
            <img
              src="/images/project01/p1-icon-train-outline.svg"
              alt=""
              aria-hidden="true"
              className="p1-ba__guide-icon"
            />
          </div>

          <p className="p1-ba__note">
            <img
              src="/images/project01/p1-badge-num-4.svg"
              alt="4"
              className="p1-ba__note-num"
            />
            <span>하단 &apos;이용 안내 가이드 배너&apos; 상시 노출</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default P1Page13BeforeAfter;
