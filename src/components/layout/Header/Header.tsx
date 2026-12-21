import { Link, NavLink } from 'react-router-dom'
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
        {authorName}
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
