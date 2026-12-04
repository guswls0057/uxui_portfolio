import P1SectionHeader from './P1SectionHeader';

function P1Page12Components() {
  return (
    <section
      id="p1-components"
      className="p1-section p1-comp"
      aria-label="컴포넌트"
    >
      <P1SectionHeader subtitle="컴포넌트" pageNumber="11" />

      <div className="p1-comp__layout">
        {/* Left Main Showcase: 인기/추천도서 캐러셀 */}
        <figure className="p1-comp__item p1-comp__item--carousel">
          <img
            src="/images/project01/p1-08-comp-carousel.png"
            alt="인기도서 및 추천도서 도서 표지 캐러셀 컴포넌트 세트"
            className="p1-comp__img"
          />
        </figure>

        {/* Right Showcase Stack */}
        <div className="p1-comp__right">
          <div className="p1-comp__right-top">
            <figure className="p1-comp__item p1-comp__item--subway">
              <img
                src="/images/project01/p1-08-comp-subway-card.png"
                alt="소장도서관 목록 및 지하철 무인 대출 예약 카드 컴포넌트"
                className="p1-comp__img"
              />
            </figure>

            <div className="p1-comp__right-controls">
              <figure className="p1-comp__item p1-comp__item--buttons">
                <img
                  src="/images/project01/p1-08-comp-buttons.png"
                  alt="지하철역 선택 버튼 및 예약 확정·되돌아가기 상태별 버튼 컴포넌트"
                  className="p1-comp__img"
                />
              </figure>
              <figure className="p1-comp__item p1-comp__item--search">
                <img
                  src="/images/project01/p1-08-comp-search.png"
                  alt="도서 검색 돋보기 버튼 컴포넌트"
                  className="p1-comp__img"
                />
              </figure>
            </div>
          </div>

          <figure className="p1-comp__item p1-comp__item--detail">
            <img
              src="/images/project01/p1-08-comp-book-detail.png"
              alt="도서 상세 정보 카드 접힘 상태 및 소장정보 펼침 상태 컴포넌트"
              className="p1-comp__img"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default P1Page12Components;
