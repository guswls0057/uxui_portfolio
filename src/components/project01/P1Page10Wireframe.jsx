import P1SectionHeader from './P1SectionHeader';

const WIREFRAME_PARTS = {
  1: {
    id: 'p1-wireframe-1',
    ariaLabel: '와이어프레임 1 — 탐색 및 도서 검색 흐름',
    badge: 'Flow 01 / 02',
    title: '핵심 서비스 탐색 및 도서 검색',
    image: '/images/project01/p1-06-wireframe-part1.png',
    alt: '수원시 도서관 포털 모바일 와이어프레임 1단계: 메인 화면에서 지하철 무인 대출 안내 화면과 도서 검색 결과 및 소장도서관 펼침 화면까지의 흐름',
    steps: [
      {
        num: '01',
        label: '메인 화면',
        desc: "메인 중앙 4대 퀵 메뉴에서 '지하철 무인 대출'로 바로 진입",
      },
      {
        num: '02',
        label: '지하철 무인 대출 안내',
        desc: '이용대상·시간·운영역 안내를 사전 확인한 뒤 도서 검색',
      },
      {
        num: '03',
        label: '도서 검색 결과',
        desc: "소장도서관 펼침 영역에서 '지하철 무인 대출 예약' 버튼 선택",
      },
    ],
  },
  2: {
    id: 'p1-wireframe-2',
    ariaLabel: '와이어프레임 2 — 대출 역 선택 및 예약 완료 흐름',
    badge: 'Flow 02 / 02',
    title: '대출 역 선택 및 예약 확정',
    image: '/images/project01/p1-06-wireframe-part2.png',
    alt: '수원시 도서관 포털 모바일 와이어프레임 2단계: 대출·반납 위치(역) 선택 화면에서 예약 최종 확인 팝업과 예약 완료 안내 화면까지의 흐름',
    steps: [
      {
        num: '04',
        label: '대출·반납 위치(역) 선택',
        desc: '이용할 지하철역(수원시청역 등)을 선택하고 예약 확정 클릭',
      },
      {
        num: '05',
        label: '예약 최종 확인 팝업',
        desc: '역·도서명·예상 수령일 및 미대출 시 제한 안내를 최종 확인',
      },
      {
        num: '06',
        label: '예약 완료 안내',
        desc: '예약 확정 완료 팝업으로 결과를 안내하고 메인 화면으로 복귀',
      },
    ],
  },
};

function P1Page10Wireframe({ part = 1 }) {
  const config = WIREFRAME_PARTS[part] ?? WIREFRAME_PARTS[1];

  return (
    <section
      id={config.id}
      className={`p1-section p1-wireframe p1-wireframe--part-${part}`}
      aria-label={config.ariaLabel}
    >
      <P1SectionHeader subtitle="와이어프레임" pageNumber="09" />

      <div className="p1-wireframe__inner">
        <div className="p1-wireframe__aside">
          <span className="p1-pill-badge p1-wireframe__badge">{config.badge}</span>
          <h2 className="p1-wireframe__title">{config.title}</h2>

          <ol className="p1-wireframe__steps">
            {config.steps.map((step) => (
              <li key={step.num} className="p1-wireframe__step">
                <span className="p1-wireframe__step-num">{step.num}</span>
                <div className="p1-wireframe__step-body">
                  <strong className="p1-wireframe__step-label">{step.label}</strong>
                  <p className="p1-wireframe__step-desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="p1-wireframe__figure">
          <img
            src={config.image}
            alt={config.alt}
            className="p1-wireframe__img"
          />
        </figure>
      </div>
    </section>
  );
}

export default P1Page10Wireframe;
