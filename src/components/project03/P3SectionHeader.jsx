function P3SectionHeader({
  subtitle,
  eyebrow = 'PORTFOLIO CASE STUDY - 03',
  variant = 'default',
}) {
  return (
    <header className={`p3-header p3-header--${variant}`}>
      <p className="p3-header__eyebrow">{eyebrow}</p>
      {subtitle && <p className="p3-header__subtitle">{subtitle}</p>}
    </header>
  );
}

export default P3SectionHeader;
