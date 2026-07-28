import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Nav.scss'

function Nav() {
  const [open, setOpen] = useState(false)

  const Pages = [
    { url: '/', name: 'HOME' },
    { url: '/category', name: 'CATEGORY' },
    { url: '/rating', name: 'RATING' }
  ]

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav__box">
    
          <Link to="/" className="nav__logo">
            <h1 className='Shop'>Shop.uz</h1>
          </Link>

          <ul className="nav__items">
            {Pages.map((page, i) => (
              <li key={i} className="nav__list">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'nav__link active' : 'nav__link'
                  }
                  to={page.url}
                >
                  {page.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="menu"
          >
            <span />
            <span />
            <span />
          </button>

        </div>
      </div>

      <div className={`nav__mobile ${open ? 'nav__mobile--open' : ''}`}>
        {Pages.map((page, i) => (
          <NavLink
            key={i}
            to={page.url}
            className={({ isActive }) =>
              isActive ? 'nav__mobile-link active' : 'nav__mobile-link'
            }
            onClick={() => setOpen(false)}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <span className="nav__mobile-num">0{i + 1}.</span>
            {page.name}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
export default Nav