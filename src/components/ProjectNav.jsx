import { Link, NavLink, useLocation } from 'react-router-dom';
import './ProjectNav.css';

const PROJECT_LINKS = [
  { id: '01', path: '/project/01', label: '01', ariaLabel: 'Project 01: 수원시 도서관 포털' },
  { id: '02', path: '/project/02', label: '02', ariaLabel: 'Project 02: BYUL Fashion Object' },
  { id: '03', path: '/project/03', label: '03', ariaLabel: 'Project 03: Daily Focus Dashboard' },
];

function ProjectNav() {
  const { pathname } = useLocation();
  const isProjectRoute = PROJECT_LINKS.some((item) => item.path === pathname);

  if (!isProjectRoute) {
    return null;
  }

  return (
    <header className="project-nav">
      <nav className="project-nav__inner" aria-label="프로젝트 내비게이션">
        <Link to="/" className="project-nav__logo" aria-label="ALIGN 메인으로 이동">
          ALIGN
        </Link>

        <ul className="project-nav__menu">
          {PROJECT_LINKS.map((item) => (
            <li key={item.id} className="project-nav__item">
              <NavLink
                to={item.path}
                aria-label={item.ariaLabel}
                className={({ isActive }) =>
                  [
                    'project-nav__link',
                    `project-nav__link--p${item.id}`,
                    isActive ? 'project-nav__link--active' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')
                }
                onClick={() => {
                  if (pathname === item.path) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default ProjectNav;
