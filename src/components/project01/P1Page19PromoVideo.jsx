import P1SectionHeader from './P1SectionHeader';
import VideoPlayer from '../VideoPlayer';

function P1Page19PromoVideo() {
  return (
    <section
      id="p1-promo-video"
      className="p1-section p1-promo"
      aria-labelledby="p1-promo-title"
    >
      <P1SectionHeader eyebrow="" pageNumber="18" />

      <div className="p1-promo__inner">
        <h2 id="p1-promo-title" className="p1-promo__title">
          수원시 도서관 사업소 홍보 영상
        </h2>

        <div className="p1-promo__video-frame">
          <VideoPlayer
            src="/videos/page19-suwon-promo.mp4"
            className="p1-promo__video"
            autoPlay={false}
            controls
            muted={false}
            loop={false}
            playsInline
            preload="metadata"
            aria-label="수원시 도서관 사업소 홍보 영상"
          />
        </div>
      </div>
    </section>
  );
}

export default P1Page19PromoVideo;
