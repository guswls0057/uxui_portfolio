import P1SectionHeader from './P1SectionHeader';

function P1Page06Background() {
  return (
    <section
      id="p1-background"
      className="p1-section p1-background"
      aria-labelledby="p1-background-title"
    >
      <div className="p1-background__art" aria-hidden="true">
        <img
          src="/images/project01/p1-02-bg-pine.png"
          alt=""
          className="p1-background__art-img"
        />
      </div>

      <P1SectionHeader subtitle="프로젝트 배경" pageNumber="05" />

      <div className="p1-background__content">
        <h2 id="p1-background-title" className="p1-background__title">
          왜 정작 시민에게 필요한 &apos;지하철 대출&apos;은 숨겨져 있을까요?
        </h2>

        <div className="p1-background__body">
          <p>
            책을 빌리기 위해 &apos;수원시 도서관&apos;을 검색했을 때, 가장 먼저 마주한 것은
            도서 검색창이 아닌 행정 중심의 &apos;도서관 사업소&apos; 페이지였습니다. 정작
            시민들이 일상에서 편리하게 사용할 수 있는{' '}
            <strong>
              &apos;지하철 무인 대출&apos; 같은 핵심 서비스는 복잡한 정보 구조 뒤에 숨겨져
            </strong>{' '}
            있었습니다.
          </p>
          <p>
            아무리 유용한 공공 서비스라도 첫 화면에서 발견되지 않으면 존재하지 않는 것과
            같습니다.
            <br />
            공공 서비스의 본질은 모든 시민에게 열려 있어야 하기에,{' '}
            <strong>숨겨진 핵심 서비스를 누구나 직관적으로 찾을 수 있도록 돕고자</strong> 이
            프로젝트를 시작했습니다.
          </p>
        </div>
      </div>
    </section>
  );
}

export default P1Page06Background;
