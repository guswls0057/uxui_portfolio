import P1SectionHeader from './P1SectionHeader';

function P1Page08Persona() {
  return (
    <section
      id="p1-persona"
      className="p1-section p1-persona"
      aria-labelledby="p1-persona-title"
    >
      <P1SectionHeader subtitle="타겟 페르소나" pageNumber="07" />

      <div className="p1-persona__inner">
        <div className="p1-persona__intro">
          <span className="p1-pill-badge p1-pill-badge--wide">Persona</span>
          <h2 id="p1-persona-title" className="p1-persona__lead">
            발견한 접근성 문제가 실제로 누구에게 가장 크게 영향을 미치는지 구체화하기 위해서{' '}
            <strong>페르소나를 설정</strong>했습니다.
          </h2>
        </div>

        <div className="p1-persona__content">
          <div className="p1-persona__profile">
            <div className="p1-persona__avatar">
              <img
                src="/images/project01/p1-04-persona-park.png"
                alt="타겟 페르소나 박철수 일러스트"
                className="p1-persona__avatar-img"
              />
            </div>

            <div className="p1-persona__identity">
              <div className="p1-persona__name-group">
                <h3 className="p1-persona__name">박철수</h3>
                <p className="p1-persona__role">62세 , 은퇴 후 아파트 관리사무소 근무</p>
              </div>
              <span className="p1-persona__skill-tag">IT 숙련도 : 하</span>
            </div>
          </div>

          <div className="p1-persona__details">
            <div className="p1-persona__block">
              <span className="p1-persona__block-label">SITUATION</span>
              <div className="p1-persona__block-box">
                <p>
                  동료에게 &apos;지하철에서 책 빌릴 수 있다&apos;는 말을 듣고 퇴근길 지하철역에서{' '}
                  <strong>간편하게 책을 빌려보고 싶어 처음 접속</strong>함
                </p>
              </div>
            </div>

            <div className="p1-persona__block">
              <span className="p1-persona__block-label">PAIN POINT</span>
              <div className="p1-persona__block-box">
                <p>
                  퇴근길에 지하철로 책을 빌리려는데 메뉴 찾기가 너무 복잡해요.
                  <br />
                  &apos;책나루&apos;가 무슨 뜻인지 도무지 몰라서 헤매다가 결국 포기했어요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default P1Page08Persona;
