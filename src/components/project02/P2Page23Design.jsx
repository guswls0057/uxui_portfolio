import P2SectionHeader from './P2SectionHeader';

const WALLET_ITEMS = [
  {
    key: 'pink',
    src: '/images/project02/p2-04-wallet-pink.png',
    alt: '핑크 스타 지갑',
  },
  {
    key: 'black',
    src: '/images/project02/p2-04-wallet-black.png',
    alt: '블랙 스타 지갑',
  },
  {
    key: 'white',
    src: '/images/project02/p2-04-wallet-white.png',
    alt: '화이트 스타 지갑',
  },
  {
    key: 'mint',
    src: '/images/project02/p2-04-wallet-mint.png',
    alt: '민트 스타 지갑',
  },
  {
    key: 'yellow',
    src: '/images/project02/p2-04-wallet-yellow.png',
    alt: '옐로우 스타 지갑',
  },
];

function P2Page23Design() {
  return (
    <section id="p2-design" className="p2-section p2-design" aria-label="완성된 디자인">
      <P2SectionHeader subtitle="완성된 디자인" variant="default" />

      <div className="p2-design__canvas">
        <div className="p2-design__wave-wrap">
          <div className="p2-design__wave-inner">
            <div className="p2-design__wave-stage">
              <div className="p2-design__wave-motion">
                <img
                  src="/images/project02/p2-04-wave-banner.png"
                  alt="BYUL 완성된 랜딩 페이지 전체 화면 구성"
                  className="p2-design__wave-img"
                />
                <div className="p2-design__wave-sheen" aria-hidden="true" />
                <div className="p2-design__cursor" aria-hidden="true">
                  <img
                    src="/images/project02/p2-04-cursor.png"
                    alt=""
                    className="p2-design__cursor-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p2-design__sparkle" aria-hidden="true">
          <div className="p2-design__sparkle-inner">
            <img
              src="/images/project02/p2-04-sparkle.png"
              alt=""
              className="p2-design__sparkle-img"
            />
          </div>
        </div>

        <div className="p2-design__logo">
          <img
            src="/images/project02/p2-04-logo-byul.png"
            alt="BYUL 크롬 3D 로고"
            className="p2-design__logo-img"
          />
        </div>

        <div className="p2-design__wallets">
          {WALLET_ITEMS.map((wallet) => (
            <div
              key={wallet.key}
              className={`p2-design__wallet p2-design__wallet--${wallet.key}`}
            >
              <img
                src={wallet.src}
                alt={wallet.alt}
                className={`p2-design__wallet-img p2-design__wallet-img--${wallet.key}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default P2Page23Design;
