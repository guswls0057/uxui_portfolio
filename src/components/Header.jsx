import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header>
      <nav aria-label="Main Navigation">
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/project/01">Project 01</NavLink>
          </li>
          <li>
            <NavLink to="/project/02">Project 02</NavLink>
          </li>
          <li>
            <NavLink to="/project/03">Project 03</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
