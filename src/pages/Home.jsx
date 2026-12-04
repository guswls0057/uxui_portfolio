import { useState } from 'react';
import { Link } from 'react-router-dom';
import CurtainIntro, { shouldPlayCurtain } from '../components/CurtainIntro';
import VideoPlayer from '../components/VideoPlayer';
import './Home.css';

function Home() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [curtainPhase, setCurtainPhase] = useState(() =>
    shouldPlayCurtain() ? 'closed' : 'done'
  );

  return (
    <main className="home-page">
      <CurtainIntro
        onOpenStart={() => setCurtainPhase('opening')}
        onComplete={() => setCurtainPhase('done')}
      />

      {/* Section 1: Main_01_Hero (Page 1) */}
      <section
        id="hero"
        className={`home-section home-hero home-hero--curtain-${curtainPhase}`}
        aria-label="Hero"
      >
        <div className="home-hero__stage">
          <VideoPlayer
            src="/videos/page01-hero.mp4"
            className="home-hero__video"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="home-hero__content">
            <div className="home-hero__title-group">
              <h1 className="home-hero__title">ALIGN</h1>
              <p className="home-hero__subtitle">
                기획과 디자인의 기준을 지키면서 유연하게 합의점을 찾고,
                <br />
                AI 효율화로 확보한 시간으로 완성도 높은 화면을
                <br />
                구현하는 데 집중합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Main_02_About (Page 2) */}
      <section id="about" className="home-section home-about" aria-label="About and Skills">
        <img
          src="/images/main-02-about-bg.png"
          alt=""
          aria-hidden="true"
          className="home-about__bg"
        />
        <div className="home-about__inner">
          <div className="home-about__bio">
            <h2 className="home-about__heading">About</h2>
            <div className="home-about__body">
              <p>
                명확한 기준을 지키면서도 구체적인 대안을 제시해 합의점을 찾는 것이 저의
                강점입니다. 서류 오류가 잦은 협력사들에게 단순 반려 대신 원인과 해결 방법이
                담긴 체크리스트를 공유하며 자발적인 협조를 이끌어 낸 경험이 있습니다.
                일방적인 반려보다 중간점을 찾아 의견을 좁혔던 이런 유연한 조율 방식은 UXUI
                퍼블리싱 실무에서 기획, 디자인과의 협업을 매끄럽게 이어가는 힘이 되었습니다.
                중간점을 찾는 태도로 프로젝트의 완성도를 함께 높여갑니다.
              </p>
              <p>
                나아가 사용자가 느낄 만한 불편함을 AI로 예측하고 분석·검증하여 기획 시간을
                단축하는 대신, 실제 화면의 완성도에 온전히 몰입하고 있습니다.
              </p>
            </div>
          </div>

          <div className="home-about__skills">
            <h2 className="home-about__heading">Skill &amp; Tools</h2>
            <div className="home-about__tool-groups">
              <div className="home-about__tool-group home-about__tool-group--design">
                <p className="home-about__tool-label">UI / UX Design (디자인 에셋 관리)</p>
                <div className="home-about__tool-icons">
                  <div className="home-about__icon-box" title="Adobe Photoshop">
                    <img
                      src="/images/icon-photoshop.png"
                      alt="Adobe Photoshop"
                      className="home-about__icon-img home-about__icon-img--photoshop"
                    />
                  </div>
                  <div className="home-about__icon-box" title="Adobe Illustrator">
                    <img
                      src="/images/icon-illustrator.png"
                      alt="Adobe Illustrator"
                      className="home-about__icon-img home-about__icon-img--illustrator"
                    />
                  </div>
                </div>
              </div>

              <div className="home-about__tool-group home-about__tool-group--publishing">
                <p className="home-about__tool-label">
                  Publishing &amp; Interactive ( 퍼블리싱 및 인터랙션 )
                </p>
                <div className="home-about__tool-icons">
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="Figma"
                  >
                    <img
                      src="/images/icon-figma.png"
                      alt="Figma"
                      className="home-about__icon-img home-about__icon-img--figma"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--black"
                    title="Antigravity"
                  >
                    <img
                      src="/images/icon-antigravity.png"
                      alt="Antigravity"
                      className="home-about__icon-img home-about__icon-img--antigravity"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="HTML5"
                  >
                    <img
                      src="/images/icon-html5.png"
                      alt="HTML5"
                      className="home-about__icon-img home-about__icon-img--html5"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="CSS3"
                  >
                    <img
                      src="/images/icon-css3.png"
                      alt="CSS3"
                      className="home-about__icon-img home-about__icon-img--css3"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="GitHub"
                  >
                    <img
                      src="/images/icon-github.png"
                      alt="GitHub"
                      className="home-about__icon-img home-about__icon-img--cover"
                    />
                  </div>
                </div>
              </div>

              <div className="home-about__tool-group home-about__tool-group--collaboration">
                <p className="home-about__tool-label">Collaboration ( 협업 )</p>
                <div className="home-about__tool-icons">
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="Slack"
                  >
                    <img
                      src="/images/icon-slack.png"
                      alt="Slack"
                      className="home-about__icon-img home-about__icon-img--slack"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="Notion"
                  >
                    <img
                      src="/images/icon-notion.png"
                      alt="Notion"
                      className="home-about__icon-img home-about__icon-img--cover"
                    />
                  </div>
                  <div
                    className="home-about__icon-box home-about__icon-box--white"
                    title="Gemini"
                  >
                    <img
                      src="/images/icon-gemini.png"
                      alt="Gemini"
                      className="home-about__icon-img home-about__icon-img--cover"
                    />
                  </div>
                </div>
              </div>

              <div className="home-about__tool-group home-about__tool-group--video">
                <p className="home-about__tool-label">Video Editing (영상 및 소스 제작)</p>
                <div className="home-about__tool-icons">
                  <div className="home-about__icon-box" title="Adobe After Effects">
                    <img
                      src="/images/icon-after-effects.png"
                      alt="Adobe After Effects"
                      className="home-about__icon-img home-about__icon-img--cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Main_03_Index (Page 3) */}
      <section id="index" className="home-section home-index" aria-label="My Projects">
        {/* Layer 1: 통짜 배경 일러스트 */}
        <div className="home-index__bg" aria-hidden="true">
          <img
            src="/images/main-03-index-bg.png"
            alt=""
            className="home-index__bg-img"
          />
        </div>

        {/* Layer 2: 동적 비율 조정이 가능한 CSS Grid 격자 레이어 */}
        <div
          className="home-index__grid"
          data-active={activeIndex ?? undefined}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {/* Row 1 */}
          <div className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-01">
            <h2 className="home-index__heading">
              my
              <br />
              project
            </h2>
          </div>
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-02"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-03"
            aria-hidden="true"
          />
          <Link
            to="/project/02"
            className={`home-index__cell home-index__cell--bb home-index__project-btn home-index__project-btn--02${
              activeIndex === '02' ? ' home-index__project-btn--active' : ''
            }`}
            onMouseEnter={() => setActiveIndex('02')}
            onMouseLeave={() => setActiveIndex((prev) => (prev === '02' ? null : prev))}
            onFocus={() => setActiveIndex('02')}
            onBlur={() => setActiveIndex((prev) => (prev === '02' ? null : prev))}
            onMouseDown={() => setActiveIndex('02')}
          >
            <span className="home-index__project-meta">
              <span className="home-index__project-pages">19p - 25p</span>
              <span className="home-index__project-arrow" aria-hidden="true">
                →
              </span>
            </span>
            <span className="home-index__project-code">PROJECT - 02</span>
            <span className="home-index__project-name">
              마이크로 인터랙션 기반 몰입형 웹사이트
            </span>
          </Link>

          {/* Row 2 */}
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-05"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-06"
            aria-hidden="true"
          />
          <Link
            to="/project/01"
            className={`home-index__cell home-index__cell--br home-index__cell--bb home-index__project-btn home-index__project-btn--01${
              activeIndex === '01' ? ' home-index__project-btn--active' : ''
            }`}
            onMouseEnter={() => setActiveIndex('01')}
            onMouseLeave={() => setActiveIndex((prev) => (prev === '01' ? null : prev))}
            onFocus={() => setActiveIndex('01')}
            onBlur={() => setActiveIndex((prev) => (prev === '01' ? null : prev))}
            onMouseDown={() => setActiveIndex('01')}
          >
            <span className="home-index__project-meta">
              <span className="home-index__project-pages">04p - 18p</span>
              <span className="home-index__project-arrow" aria-hidden="true">
                →
              </span>
            </span>
            <span className="home-index__project-code">PROJECT - 01</span>
            <span className="home-index__project-name">
              수원시 도서관 UX/UI 웹 접근성 개선
            </span>
          </Link>
          <div
            className="home-index__cell home-index__cell--bb home-index__block-08"
            aria-hidden="true"
          />

          {/* Row 3 */}
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-09"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-10"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-11"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__cell--bb home-index__block-12"
            aria-hidden="true"
          />
          <Link
            to="/project/03"
            className={`home-index__cell home-index__cell--bb home-index__project-btn home-index__project-btn--03${
              activeIndex === '03' ? ' home-index__project-btn--active' : ''
            }`}
            onMouseEnter={() => setActiveIndex('03')}
            onMouseLeave={() => setActiveIndex((prev) => (prev === '03' ? null : prev))}
            onFocus={() => setActiveIndex('03')}
            onBlur={() => setActiveIndex((prev) => (prev === '03' ? null : prev))}
            onMouseDown={() => setActiveIndex('03')}
          >
            <span className="home-index__project-meta">
              <span className="home-index__project-pages">26p - 31p</span>
              <span className="home-index__project-arrow" aria-hidden="true">
                →
              </span>
            </span>
            <span className="home-index__project-code">PROJECT - 03</span>
            <span className="home-index__project-name">사용자 맞춤 AI 대시보드</span>
          </Link>

          {/* Row 4 */}
          <div
            className="home-index__cell home-index__cell--br home-index__block-14"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__block-15"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__block-16"
            aria-hidden="true"
          />
          <div
            className="home-index__cell home-index__cell--br home-index__block-17"
            aria-hidden="true"
          />
          <div className="home-index__cell home-index__block-18" aria-hidden="true" />
        </div>
      </section>

      {/* Section 4: Main_04_Contact (Page 4) */}
      <section id="contact" className="home-section home-contact" aria-label="Contact">
        <div className="home-contact__bg" aria-hidden="true">
          <img
            src="/images/main-04-contact-bg.png"
            alt=""
            className="home-contact__bg-img"
          />
        </div>
        <div className="home-contact__content">
          <h2 className="home-contact__heading">Thank you for watching</h2>
          <div className="home-contact__message">
            <p>감각적인 화면과 편리한 동선을 함께 고민하며,</p>
            <p>실제 구현까지 완성하겠습니다.</p>
          </div>
          <div className="home-contact__info">
            <p className="home-contact__info-title">Contact Info:</p>
            <ul className="home-contact__list">
              <li>
                Name: <span className="home-contact__kr">윤현진</span>
              </li>
              <li>
                Email:{' '}
                <a
                  href="mailto:guswls0057@gmail.com"
                  className="home-contact__link"
                >
                  guswls0057@gmail.com
                </a>
              </li>
              <li>
                Mobile:{' '}
                <a href="tel:010-8529-5135" className="home-contact__link">
                  010-8529-5135
                </a>
              </li>
              <li>
                GitHub:{' '}
                <a
                  href="https://github.com/guswls0057"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-contact__link"
                >
                  github.com/guswls0057
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
