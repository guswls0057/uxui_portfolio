import P3EdgeGlow from './P3EdgeGlow';
import P3SectionHeader from './P3SectionHeader';

function OrbBackdrop() {
  return (
    <div className="p3-hypothesis__orb-bg" aria-hidden="true">
      <div className="p3-hypothesis__orb-blob p3-hypothesis__orb-blob--blue" />
      <div className="p3-hypothesis__orb-blob p3-hypothesis__orb-blob--pink" />
      <div className="p3-hypothesis__orb-blob p3-hypothesis__orb-blob--amber" />
    </div>
  );
}

function P3Page29Hypothesis() {
  return (
    <section
      id="p3-hypothesis"
      className="p3-section p3-section--framed p3-hypothesis"
      aria-labelledby="p3-hypothesis-title"
    >
      <P3EdgeGlow />
      <P3SectionHeader subtitle="핵심 UX 가설" pageNumber="28" />

      <div className="p3-hypothesis__inner">
        <div className="p3-hypothesis__intro">
          <h2 id="p3-hypothesis-title" className="p3-hypothesis__title">
            “ 데이터 연동을 통한 정서적 교감 ”
          </h2>
          <p className="p3-hypothesis__desc">
            모든 사용자에게 일괄적으로 출력되는 명언은 반복 노출 시 주의를 끌지 못하고 동기부여
            효과가 떨어집니다. 사용자의 실시간 환경과 목표·감정 상태를 반영한 메시지가 전달된다면
            몰입감이 극대화될 것을 검증하기 위한 가설을 세웠습니다.
          </p>
        </div>

        <div className="p3-hypothesis__diagram">
          <article className="p3-hypothesis__orb">
            <OrbBackdrop />
            <div className="p3-hypothesis__orb-content">
              <h3 className="p3-hypothesis__orb-title">IF</h3>
              <p className="p3-hypothesis__orb-text">
                날씨, 시간, 요일 같은 환경 데이터와 함께, 사용자가 직접 입력한 오늘의 기분과 할
                일을 Gemini API에 전달해 맞춤 메시지와 배경색을 생성한다면?
              </p>
            </div>
          </article>

          <img
            src="/images/project03/p3-icon-arrow-right.svg"
            alt=""
            aria-hidden="true"
            className="p3-hypothesis__arrow"
          />

          <article className="p3-hypothesis__orb">
            <OrbBackdrop />
            <div className="p3-hypothesis__orb-content">
              <h3 className="p3-hypothesis__orb-title">THEN</h3>
              <p className="p3-hypothesis__orb-text">
                단순한 텍스트 출력을 넘어, 사용자가 대시보드에 접속하는 그 순간 &apos;지금 내
                상황과 목표를 위한 메시지&apos;라고 느끼게 되어, 서비스 체류 시간과 실질적인
                동기부여 체감도가 높아질 것입니다.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default P3Page29Hypothesis;
