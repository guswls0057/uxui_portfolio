import P3EdgeGlow from './P3EdgeGlow';
import P3SectionHeader from './P3SectionHeader';

function P3Page31MainDesign({ step = 0 }) {
  return (
    <section
      id="p3-design"
      className="p3-section p3-section--framed p3-design"
      data-step={step}
      aria-label="메인 디자인"
    >
      <P3EdgeGlow />
      <P3SectionHeader subtitle="메인 디자인" pageNumber="30" />

      <div className="p3-design__canvas">
        <div className="p3-design__mockup-main">
          <img
            src="/images/project03/p3-05-mockup-main.png"
            alt="로그인 이후 Daily Focus Dashboard 메인 화면 목업"
            className="p3-design__img p3-design__img--main"
          />
        </div>

        <div className="p3-design__mockup-login">
          <img
            src="/images/project03/p3-05-mockup-login.png"
            alt="사용자 이름 입력 시작 화면 노트북 목업"
            className="p3-design__img p3-design__img--login"
          />
        </div>

        <img
          src="/images/project03/p3-05-connector-arrow.svg"
          alt=""
          aria-hidden="true"
          className="p3-design__connector"
        />

        <div className="p3-design__mockup-quote">
          <img
            src="/images/project03/p3-05-mockup-quote.png"
            alt="핵심 일과 입력 후 맞춤 명언이 생성된 대시보드 확대 화면"
            className="p3-design__img p3-design__img--quote"
          />
        </div>

        <p className="p3-design__caption">
          <strong className="p3-design__caption-lead">로그인 이후</strong>
          <br />
          핵심 업무와 오늘의 명언·할 일에 빠르게 집중하는 메인 대시보드
        </p>
      </div>
    </section>
  );
}

export default P3Page31MainDesign;
