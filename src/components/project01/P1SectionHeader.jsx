function renderEyebrow(text) {
  const match = text.match(/^(.*-\s*)(\d+)$/);
  if (!match) return text;
  return (
    <>
      {match[1]}
      <strong className="p1-header__num">{match[2]}</strong>
    </>
  );
}

function P1SectionHeader({
  subtitle,
  eyebrow = 'PORTFOLIO CASE STUDY - 01',
  pageNumber,
}) {
  return (
    <header className="p1-header">
      <div className="p1-header__left">
        {eyebrow && <p className="p1-header__eyebrow">{renderEyebrow(eyebrow)}</p>}
        {subtitle && <p className="p1-header__subtitle">{subtitle}</p>}
      </div>
      {pageNumber && (
        <span className="p1-header__page" aria-label={`Page ${pageNumber}`}>
          {pageNumber}
        </span>
      )}
    </header>
  );
}

export default P1SectionHeader;
