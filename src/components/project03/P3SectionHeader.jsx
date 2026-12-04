function renderEyebrow(text) {
  const match = text.match(/^(.*-\s*)(\d+)$/);
  if (!match) return text;
  return (
    <>
      {match[1]}
      <strong className="p3-header__num">{match[2]}</strong>
    </>
  );
}

function P3SectionHeader({
  subtitle,
  eyebrow = 'PORTFOLIO CASE STUDY - 03',
  variant = 'default',
  pageNumber,
}) {
  return (
    <header className={`p3-header p3-header--${variant}`}>
      <div className="p3-header__left">
        {eyebrow && <p className="p3-header__eyebrow">{renderEyebrow(eyebrow)}</p>}
        {subtitle && <p className="p3-header__subtitle">{subtitle}</p>}
      </div>
      {pageNumber && (
        <span className="p3-header__page" aria-label={`Page ${pageNumber}`}>
          {pageNumber}
        </span>
      )}
    </header>
  );
}

export default P3SectionHeader;
