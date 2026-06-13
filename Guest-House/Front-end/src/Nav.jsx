import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Nav({ theme, onToggleTheme, isAuthenticated, onLogout, isUserAuthenticated, user, onUserLogout }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
  
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: var(--navbar-bg);
          padding: 15px 30px;
          color: var(--navbar-text);
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 6px var(--shadow-strong);
        }

        .logo {
          font-size: 1.6rem;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .nav-links {
          list-style: none;
          display: flex;
          gap: 25px;
          margin: 0;
        }

        .nav-links li a {
          text-decoration: none;
          color: var(--navbar-text);
          font-size: 1rem;
          transition: color 0.3s ease, transform 0.2s ease;
        }

        .nav-links li a:hover {
          color: var(--navbar-accent);
          transform: scale(1.05);
        }

        .theme-toggle {
          border: 1px solid var(--toggle-border);
          background: var(--toggle-bg);
          color: var(--navbar-text);
          border-radius: 999px;
          padding: 8px 14px;
          cursor: pointer;
          font-size: 0.95rem;
          font-weight: 600;
          transition: background-color 0.3s ease, transform 0.2s ease, border-color 0.3s ease;
        }

        .theme-toggle:hover {
          transform: translateY(-1px);
          background: var(--toggle-hover);
        }

        .nav-admin-link,
        .nav-logout-btn,
        .nav-user-pill {
          border: 1px solid var(--toggle-border);
          background: transparent;
          color: var(--navbar-text);
          border-radius: 999px;
          padding: 8px 14px;
          cursor: pointer;
          font-size: 0.9rem;
          text-decoration: none;
        }

        .menu-toggle {
          display: none;
          font-size: 1.8rem;
          cursor: pointer;
          user-select: none;
        }

        @media (max-width: 768px) {
          .menu-toggle {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 65px;
            right: 0;
            width: 100%;
            background-color: var(--navbar-bg);
            flex-direction: column;
            align-items: center;
            gap: 20px;
            padding: 20px 0;
            display: none;
          }

          .nav-links.active {
            display: flex;
          }

          .navbar {
            padding: 15px 20px;
          }

          .nav-actions {
            gap: 10px;
          }

          .theme-toggle {
            padding: 7px 12px;
            font-size: 0.85rem;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="logo">🏠 GuestHouse</div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/rooms">Rooms</Link></li>
          <li><Link to="/food">Food</Link></li>
          <li><Link to="/booking">Booking</Link></li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>

        <div className="nav-actions">
          {isUserAuthenticated ? (
            <>
              <span className="nav-user-pill">{user?.name || "Guest"}</span>
              <button className="nav-logout-btn" type="button" onClick={onUserLogout}>
                User Logout
              </button>
            </>
          ) : (
            <Link className="nav-admin-link" to="/auth">
              User Login
            </Link>
          )}
          {isAuthenticated ? (
            <button className="nav-logout-btn" type="button" onClick={onLogout}>
              Admin Logout
            </button>
          ) : (
            <Link className="nav-admin-link" to="/admin/login">
              Admin Login
            </Link>
          )}
          <button className="theme-toggle" onClick={onToggleTheme} type="button">
            {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>

          <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </div>
        </div>
      </nav>
    </>
  )
}

export default Nav
