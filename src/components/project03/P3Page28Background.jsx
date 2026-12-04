import P3EdgeGlow from './P3EdgeGlow';
import P3SectionHeader from './P3SectionHeader';

const BACKGROUND_ITEMS = [
  {
    label: '배경',
    text: '대다수의 대시보드 웹 서비스는 고정된 위젯과 단방향 정보 제공에 머물러 있어, 사용자의 실시간 환경 변화나 개별적인 목표 의식을 섬세하게 반영하지 못하는 한계가 있습니다.',
  },
  {
    label: '목표',
    text: '사용자의 현재 위치를 반영한 실시간 날씨 연동과 핵심 목표 달성을 위한 D-day 카운트다운 기능을 구축합니다. 나아가 사용자의 기분과 일과 데이터를 결합하여 Gemini API가 상황에 맞는 최적의 메시지를 실시간으로 생성하는 초개인화 대시보드 웹을 구현하는 것을 목표로 합니다.',
  },
];

function P3Page28Background() {
  return (
    <section
      id="p3-background"
      className="p3-section p3-section--framed p3-bg"
      aria-labelledby="p3-bg-title"
    >
      <P3EdgeGlow />
      <P3SectionHeader subtitle="프로젝트 배경 및 목표" pageNumber="27" />

      <div className="p3-bg__inner">
        <div className="p3-bg__quote-row">
          <img
            src="/images/project03/p3-icon-bracket-left.svg"
            alt=""
            aria-hidden="true"
            className="p3-bg__bracket"
          />
          <h2 id="p3-bg-title" className="p3-bg__quote">
            형식적인 명언 대신, 내가 진행하는 프로젝트와 상황에 맞는
            <br className="p3-br-desktop" /> 맞춤형 메시지를 받을 순 없을까?
          </h2>
          <img
            src="/images/project03/p3-icon-bracket-right.svg"
            alt=""
            aria-hidden="true"
            className="p3-bg__bracket p3-bg__bracket--right"
          />
        </div>

        <div className="p3-bg__content">
          <div className="p3-bg__reason">
            <h3 className="p3-bg__heading">내가 이 프로젝트를 고른 이유</h3>
            <p className="p3-bg__reason-body">
              기존 생산성 툴이나 대시보드에서 무작위로 반복 출력되는 형식적인 문구들에 아쉬움을
              느꼈습니다.
              <br className="p3-br-desktop" /> 단순한 정보 나열을 넘어, 사용자의 구체적인 목표와
              실시간 상황에 맞춤화된 메시지가 출력된다면
              <br className="p3-br-desktop" /> 훨씬 더 강력한 동기부여와 몰입감을 이끌어낼 수 있을
              것이라 생각하여 이 프로젝트를 기획하게 되었습니다.
            </p>
          </div>

          <dl className="p3-bg__list">
            {BACKGROUND_ITEMS.map((item) => (
              <div key={item.label} className="p3-bg__list-row">
                <dt className="p3-bg__heading">{item.label}</dt>
                <dd className="p3-bg__list-desc">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default P3Page28Background;
