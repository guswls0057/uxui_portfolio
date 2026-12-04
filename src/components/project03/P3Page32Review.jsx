import P3MeshBackdrop from './P3MeshBackdrop';
import P3SectionHeader from './P3SectionHeader';

const TECH_ACHIEVEMENTS = [
  '외부 API 2종 연동: 위치·날씨 Weather API 실시간 자동 조회 및 Gemini API 프롬프트 결합으로 맞춤 명언 생성 구현',
  '글래스모피즘 UI 적용 및 대시보드 위젯 구현',
];

const UX_EXPECTATIONS = [
  "핵심 일과를 반영한 AI 맞춤 메시지로 '지금 내 상황을 위한 메시지'라는 체감도 및 동기부여 향상",
  '할 일 입력 + 25분 집중 타이머 결합으로 집중 세션 완료율과 몰입 효과 향상 기대',
  '오늘의 기분 선택과 핵심 일과·D-day 입력을 결합해 내 하루 흐름에 맞는 몰입 환경 조성 기대',
];

function P3Page32Review() {
  return (
    <section
      id="p3-review"
      className="p3-section p3-review"
      aria-label="성과 회고"
    >
      <P3MeshBackdrop variant="review" />
      <P3SectionHeader subtitle="성과 회고" variant="review" pageNumber="31" />

      <div className="p3-review__inner">
        <article className="p3-glass p3-review__card">
          <h2 className="p3-review__card-title">정량적 기술 성과</h2>
          <ul className="p3-review__list">
            {TECH_ACHIEVEMENTS.map((item) => (
              <li key={item} className="p3-review__list-item">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="p3-glass p3-review__card">
          <h2 className="p3-review__card-title">UX 가설 기대 효과</h2>
          <ul className="p3-review__list">
            {UX_EXPECTATIONS.map((item) => (
              <li key={item} className="p3-review__list-item">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="p3-glass p3-review__card">
          <h2 className="p3-review__card-title p3-review__card-title--en">
            Project Review
          </h2>
          <div className="p3-review__paragraphs">
            <p className="p3-review__paragraph">
              <strong>도전한 부분 &amp; 배운 점:</strong> 바이브 코딩으로 API 연동을 빠르게 구현할
              수 있음을 확인했습니다. 또한 코드 분실로 프로젝트가 초기화되었을 때, 기획부터 코드
              작성까지 처음부터 다시 진행해야 하는 상황 속에서도 AI를 활용해 기존 수준으로 복구해
              낸 점이 가장 뿌듯했습니다.
            </p>
            <p className="p3-review__paragraph">
              <strong>향후 개선점:</strong> 사용자 취향에 맞게 위젯을 추가·숨김할 수 있는
              커스터마이징 기능과 페이지 새로고침 없이 집중 타이머를 25분으로 리셋하는 기능을
              추가하면 완성도를 더 높일 수 있을 것입니다.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default P3Page32Review;
