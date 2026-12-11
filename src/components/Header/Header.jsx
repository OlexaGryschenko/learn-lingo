
import { Link, NavLink } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { useAuth } from '../../hooks/useAuth';
import styles from './Header.module.css';



// todo перевірте точні ID іконок у вашому файлі public/icons.svg
//  (наприклад, #icon-ukraine та #icon-log-in)
//  і за потреби підставте свої ідентифікатори.


const Header = () => {
  const { user, isLoading } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error(error);
    }
  };

  const getNavLinkClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <svg className={styles.logoIcon} aria-hidden="true">
            <use href="/icons.svg#icon-ukraine" />
          </svg>
          <span>LearnLingo</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/teachers" className={getNavLinkClass}>
            Teachers
          </NavLink>
          {user && (
            <NavLink to="/favorites" className={getNavLinkClass}>
              Favorites
            </NavLink>
          )}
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
                <button type="button" className={styles.loginBtn}>
                  <svg className={styles.loginIcon} aria-hidden="true">
                    <use href="/icons.svg#icon-log-in" />
                  </svg>
                  <span>Log in</span>
                </button>
                <button type="button" className={styles.registerBtn}>
                  Registration
                </button>
              </>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
