function P2SectionHeader({
  subtitle,
  eyebrow = 'PORTFOLIO CASE STUDY - 02',
  variant = 'default',
}) {
  return (
    <header className={`p2-header p2-header--${variant}`}>
      <p className="p2-header__eyebrow">{eyebrow}</p>
      {subtitle && <p className="p2-header__subtitle">{subtitle}</p>}
    </header>
  );
}

export default P2SectionHeader;
