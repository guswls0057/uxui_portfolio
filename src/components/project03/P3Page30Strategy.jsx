import P3EdgeGlow from './P3EdgeGlow';
import P3SectionHeader from './P3SectionHeader';

const STRATEGY_COLUMNS = [
  { label: '설계 원칙', glow: 'blue' },
  { label: '문제 상황', glow: 'amber' },
  { label: '선택한 기법', glow: 'pink' },
  { label: '이유', glow: 'purple' },
];

const STRATEGY_ROWS = [
  {
    id: 'realtime-context',
    principle: (
      <>
        실시간 상황 반영과
        <br />
        사용자 입력 결합
      </>
    ),
    problem:
      '위치와 날씨는 자동 수집이 가능하지만, 오늘 집중할 일과·목표 기한·현재 기분은 시스템이 파악할 수 없고 사용자만 알 수 있음.',
    technique: (
      <>
        위치 정보 &amp; Weather API
        <br />+ 핵심 일과·D-day·기분 입력 UI
      </>
    ),
    reason:
      '위치·날씨는 자동으로 띄워 번거로움을 줄이고, 시스템이 알 수 없는 목표와 기분만 직접 입력받아 대시보드를 구성함.',
  },
  {
    id: 'context-quote',
    principle: (
      <>
        상황 맞춤
        <br />
        명언 자동 생성
      </>
    ),
    problem:
      '정해진 명언만 반복되면 금방 질리고, 지금 내가 집중하는 작업과 동떨어져 느껴짐.',
    technique: (
      <>
        Gemini API
        <br />+ 프롬프트 설계
      </>
    ),
    reason:
      '사용자가 직접 입력한 핵심 일과(TODAY FOCUS) 데이터를 프롬프트에 결합하여, 지금 진행 중인 작업에 딱 맞는 맞춤 명언을 생성함.',
  },
];

function P3Page30Strategy() {
  return (
    <section
      id="p3-strategy"
      className="p3-section p3-section--framed p3-strategy"
      aria-labelledby="p3-strategy-title"
    >
      <P3EdgeGlow />
      <P3SectionHeader subtitle="UX 전략 및 인터랙션 설계" pageNumber="29" />

      <div className="p3-strategy__inner">
        <div className="p3-strategy__intro">
          <h2 id="p3-strategy-title" className="p3-strategy__title">
            Open API와 AI 프롬프트 엔지니어링의 결합
          </h2>
          <p className="p3-strategy__desc">
            맥락 기반 맞춤 메시지를 실현하기 위해, 환경 데이터는 자동으로 수집하되, 핵심 일과와
            목표는 사용자가 직접 입력하는 구조를 설계하였습니다.
          </p>
        </div>

        <div className="p3-strategy__table-wrap">
          <table className="p3-strategy__table">
            <colgroup>
              <col className="p3-strategy__col--principle" />
              <col className="p3-strategy__col--problem" />
              <col className="p3-strategy__col--technique" />
              <col className="p3-strategy__col--reason" />
            </colgroup>
            <thead>
              <tr>
                {STRATEGY_COLUMNS.map((col) => (
                  <th key={col.label} scope="col" className="p3-strategy__th">
                    <span
                      className={`p3-strategy__th-glow p3-strategy__th-glow--${col.glow}`}
                      aria-hidden="true"
                    />
                    <span className="p3-strategy__th-label">{col.label}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STRATEGY_ROWS.map((row) => (
                <tr key={row.id} className="p3-strategy__tr">
                  <td className="p3-strategy__td" data-label="설계 원칙">
                    {row.principle}
                  </td>
                  <td className="p3-strategy__td" data-label="문제 상황">
                    {row.problem}
                  </td>
                  <td className="p3-strategy__td" data-label="선택한 기법">
                    {row.technique}
                  </td>
                  <td className="p3-strategy__td" data-label="이유">
                    {row.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default P3Page30Strategy;
