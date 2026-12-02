function P1SectionHeader({ subtitle, eyebrow = 'PORTFOLIO CASE STUDY - 01' }) {
  return (
    <header className="p1-header">
      <p className="p1-header__eyebrow">{eyebrow}</p>
      {subtitle && <p className="p1-header__subtitle">{subtitle}</p>}
    </header>
  );
}

export default P1SectionHeader;
