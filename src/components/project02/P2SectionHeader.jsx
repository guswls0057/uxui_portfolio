function renderEyebrow(text) {
  const match = text.match(/^(.*-\s*)(\d+)$/);
  if (!match) return text;
  return (
    <>
      {match[1]}
      <strong className="p2-header__num">{match[2]}</strong>
    </>
  );
}

function P2SectionHeader({
  subtitle,
  eyebrow = 'PORTFOLIO CASE STUDY - 02',
  variant = 'default',
  pageNumber,
}) {
  return (
    <header className={`p2-header p2-header--${variant}`}>
      <div className="p2-header__left">
        {eyebrow && <p className="p2-header__eyebrow">{renderEyebrow(eyebrow)}</p>}
        {subtitle && <p className="p2-header__subtitle">{subtitle}</p>}
      </div>
      {pageNumber && (
        <span className="p2-header__page" aria-label={`Page ${pageNumber}`}>
          {pageNumber}
        </span>
      )}
    </header>
  );
}

export default P2SectionHeader;
