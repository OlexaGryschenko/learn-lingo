import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { logoutUser } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Header.module.css";
import ThemeDot from "../ThemeDot/ThemeDot";


const Header = ({ onOpenLogin, onOpenRegister }) => {
  const { user, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
      closeMenu();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLoginClick = () => {
    closeMenu();
    onOpenLogin?.();
  };

  const handleRegisterClick = () => {
    closeMenu();
    onOpenRegister?.();
  };

  const getNavLinkClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerWrapper}`}>
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <svg className={styles.logoIcon} aria-hidden="true">
            <use href="/icons.svg#icon-ukraine" />
          </svg>
          <span>LearnLingo</span>
        </Link>

        <button
          type="button"
          className={`${styles.burgerBtn} ${isMenuOpen ? styles.burgerOpen : ""}`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}>
          <nav className={styles.nav} aria-label="Main navigation">
            <NavLink to="/" className={getNavLinkClass} onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink
              to="/teachers"
              className={getNavLinkClass}
              onClick={closeMenu}
            >
              Teachers
            </NavLink>
            {user && (
              <NavLink
                to="/favorites"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Favorites
              </NavLink>              
            )}
            <ThemeDot/>
          </nav>

          <div className={styles.authGroup}>
            {!isLoading &&
              (user ? (
                <>
                  <span className={styles.userEmail}>
                    {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    className={styles.registerBtn}
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={styles.loginBtn}
                    onClick={handleLoginClick}
                  >
                    <svg className={styles.loginIcon} aria-hidden="true">
                      <use href="/icons.svg#icon-log-in" />
                    </svg>
                    <span>Log in</span>
                  </button>
                  <button
                    type="button"
                    className={styles.registerBtn}
                    onClick={handleRegisterClick}
                  >
                    Registration
                  </button>
                </>
              ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
