import P1SectionHeader from './P1SectionHeader';

function P1Page10Wireframe() {
  return (
    <section
      id="p1-wireframe"
      className="p1-section p1-wireframe"
      aria-label="와이어프레임"
    >
      <P1SectionHeader subtitle="와이어프레임" />

      <div className="p1-wireframe__inner">
        <figure className="p1-wireframe__figure">
          <img
            src="/images/project01/p1-06-wireframe.png"
            alt="수원시 도서관 포털 모바일 와이어프레임 흐름도: 메인 화면에서 지하철 무인 대출 안내, 도서 검색 결과, 대출·반납 위치(역) 선택, 예약 확정 팝업, 예약 완료 안내까지의 화면 흐름"
            className="p1-wireframe__img"
          />
        </figure>
      </div>
    </section>
  );
}

export default P1Page10Wireframe;
