import P1SectionHeader from './P1SectionHeader';

const PAIN_POINTS = [
  {
    id: 'ia-fragmentation',
    title: '정보 구조 파편화',
    description:
      '메인에서 실제 예약 페이지까지 4단계 이상의 복잡한 경로가 존재하여 사용자 이탈을 유발',
    image: '/images/project01/p1-03-pain-01.png',
    alt: '기존 수원시 도서관 사업소 모바일 화면 — 복잡한 탐색 구조 예시',
  },
  {
    id: 'ambiguous-terms',
    title: '용어의 모호성',
    description:
      '‘책나루’는 무슨 뜻인지 바로 알기 어렵고, ‘모바일 도서관’은 스마트폰 전용으로 오해하기 쉬움',
    image: '/images/project01/p1-03-pain-02.png',
    alt: '기존 도서관 모바일 화면 — 책나루(무인) 도서관 용어 표시 예시',
  },
  {
    id: 'missing-guide',
    title: '사전 안내 부재',
    description:
      '‘오프라인 방문 인증’ 필수 조건이 사전에 고지되지 않아 사용자의 불필요한 헛걸음을 초래함',
    image: '/images/project01/p1-03-pain-03.png',
    alt: '기존 도서 상세 화면 — 사전 안내가 부족한 대출 및 예약 화면 예시',
  },
];

function P1Page07PainPoint() {
  return (
    <section
      id="p1-pain-point"
      className="p1-section p1-pain"
      aria-labelledby="p1-pain-title"
    >
      <P1SectionHeader subtitle="프로젝트 문제 정의" pageNumber="06" />

      <div className="p1-pain__inner">
        <div className="p1-pain__intro">
          <span className="p1-pill-badge">Pain Point</span>
          <h2 id="p1-pain-title" className="p1-pain__lead">
            직접 느낀 불편함을{' '}
            <strong>KWCAG(웹 접근성) 지침과 휴리스틱 원칙으로 학습시킨 AI 모델</strong>로
            교차 검증한 결과
            <br />
            다음 3가지 페인 포인트를 도출했습니다.
          </h2>
        </div>

        <div className="p1-pain__cards">
          {PAIN_POINTS.map((item) => (
            <article key={item.id} className="p1-pain__card">
              <div className="p1-pain__card-text">
                <h3 className="p1-pain__card-title">{item.title}</h3>
                <p className="p1-pain__card-desc">{item.description}</p>
              </div>
              <div className="p1-pain__mockup">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="p1-pain__mockup-img"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default P1Page07PainPoint;
