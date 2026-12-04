import P1SectionHeader from './P1SectionHeader';

const STRATEGY_ROWS = [
  {
    category: '탐색 경로',
    asIs: ['예약 기능 페이지까지 4단계 이상의', '복잡한 이동 경로 존재'],
    toBe: ['메인 중앙에 4대 핵심', '퀵 메뉴 카드 배치'],
    effect: ['핵심 기능 도달', '시간 대폭 단축'],
  },
  {
    category: '서비스 명칭',
    asIs: ["고유 명사('책나루') 사용으로", '서비스 목적 인지 모호'],
    toBe: ["'지하철 무인 대출'로", '직관적인 기능명 사용'],
    effect: ['서비스 인지', '시간 단축'],
  },
  {
    category: '안내 가이드',
    asIs: ['이용 안내 및 사전 정보 제공', '부재로 진입 장벽 존재'],
    toBe: ["하단 '이용 안내", "가이드 배너' 상시 노출"],
    effect: ['초심자 진입 장벽', '완화 및 이탈률 감소'],
  },
  {
    category: '메뉴 레이블',
    asIs: ["'모바일 도서관' 표기로 인해", '특정 기기 전용 웹으로 오인 가능'],
    toBe: ["'수원시 통합 도서관'으로", '명칭 변경'],
    effect: ['기기 이용에 대한', '혼선 해소'],
  },
];

function renderLines(lines) {
  return lines.map((line, index) => (
    <span key={line}>
      {index > 0 && <br />}
      {line}
    </span>
  ));
}

function P1Page09Strategy() {
  return (
    <section
      id="p1-strategy"
      className="p1-section p1-strategy"
      aria-labelledby="p1-strategy-title"
    >
      <P1SectionHeader subtitle="핵심 기능 명세 및 UI/UX 전략" pageNumber="08" />

      <div className="p1-strategy__inner">
        <h2 id="p1-strategy-title" className="p1-strategy__heading">
          개선 방향을 <strong>기능 단위로 정의</strong>하고{' '}
          <strong>As-Is 와 To-Be 를 비교</strong>했습니다.
        </h2>

        <div
          className="p1-strategy__table-wrap"
          role="region"
          aria-labelledby="p1-strategy-title"
          tabIndex={0}
        >
          <table className="p1-strategy__table">
            <caption className="p1-sr-only">
              수원시 도서관 포털 기능 단위 기존(As-Is) 대비 개선(To-Be) 및 기대 효과 비교
            </caption>
            <colgroup>
              <col className="p1-strategy__col-category" />
              <col className="p1-strategy__col-asis" />
              <col className="p1-strategy__col-tobe" />
              <col className="p1-strategy__col-effect" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">기존(As-Is)</th>
                <th scope="col">개선(To-Be)</th>
                <th scope="col">기대 효과</th>
              </tr>
            </thead>
            <tbody>
              {STRATEGY_ROWS.map((row) => (
                <tr key={row.category}>
                  <th scope="row">{row.category}</th>
                  <td>{renderLines(row.asIs)}</td>
                  <td>{renderLines(row.toBe)}</td>
                  <td>{renderLines(row.effect)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default P1Page09Strategy;
