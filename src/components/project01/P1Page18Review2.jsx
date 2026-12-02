import P1SectionHeader from './P1SectionHeader';

function P1Page18Review2() {
  return (
    <section
      id="p1-review-2"
      className="p1-section p1-review2"
      aria-label="성과 회고 — 도전한 것과 다음에 개선할 것"
    >
      <div className="p1-review2__bg" aria-hidden="true">
        <img
          src="/images/project01/p1-11-bg-clouds.png"
          alt=""
          className="p1-review2__bg-img"
        />
      </div>

      <P1SectionHeader subtitle="성과 회고" />

      <div className="p1-review__grid p1-review2__grid">
        <article className="p1-review__col">
          <h2 className="p1-review__title">도전한 것</h2>
          <p className="p1-review__text">
            단순히 주어진 시안을 그대로 코딩하는 단순 클론 작업을 넘어,{' '}
            <strong>
              타겟 사용자를 설정하고 UX 가설부터 퍼블리싱까지 직접 설계한 점
            </strong>
            입니다. 사용자가 진짜 필요로 하는 서비스가 무엇인지 고민한 끝에, 여러 단계를
            거쳐야만 겨우 찾을 수 있었던 기능을{' '}
            <strong>메인 한가운데로 전면 배치하는 화면 설계를 직접 시도</strong>해
            보았습니다. 기획 의도에 맞게 공공기관 사이트의 복잡한 구조를 걷어내고, 사용자
            시선에서 구조와 명칭을 단순화 하는 과정 전체를 스스로 끌고 갔습니다.
          </p>
        </article>

        <article className="p1-review__col">
          <h2 className="p1-review__title">다음에 개선할 것</h2>
          <p className="p1-review__text">
            이번 프로젝트를 통해 화면이 예쁜 것보다{' '}
            <strong>
              어떤 환경에서도 깨지지 않는 반응형 구현이 퍼블리셔에게 얼마나 중요한지 알게
              되었습니다.
            </strong>{' '}
            문제 해결을 위해 다음 프로젝트에서는 처음부터 고정 값을 지양하고 rem 단위와
            flex 같은 유연한 속성들을 적극 활용하여, 사용자가 어떤 웹을 사용하든 안전하게
            정렬되는 탄탄한 코드를 짜겠습니다.
          </p>
        </article>
      </div>
    </section>
  );
}

export default P1Page18Review2;
