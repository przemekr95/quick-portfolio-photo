import { Link, NavLink } from 'react-router-dom'
import logo from '@/assets/logo.png'
import type { NavItem } from '@/types'
import styles from './Header.module.scss'

interface HeaderProps {
  authorName: string
  navigation: NavItem[]
}

export default function Header({ authorName, navigation }: HeaderProps) {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.header__logo}>
        <img src={logo} alt={authorName} width={296} height={123} />
      </Link>
      <nav className={styles.header__nav} aria-label="Główna nawigacja">
        {navigation.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `${styles.header__link} ${isActive ? styles['header__link--active'] : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
