import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import type { NavItem } from '@/types'
import styles from './Header.module.scss'

interface HeaderProps {
  authorName: string
  navigation: NavItem[]
}

export default function Header({ authorName, navigation }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={`${styles.header} ${scrolled ? styles['header--scrolled'] : ''}`}>
      <div className={styles.header__inner}>
        <NavLink to="/" className={styles.header__logo} onClick={() => setMenuOpen(false)}>
          {authorName}
        </NavLink>

        <nav className={`${styles.header__nav} ${menuOpen ? styles['header__nav--open'] : ''}`}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.header__link} ${isActive ? styles['header__link--active'] : ''}`
              }
              onClick={() => setMenuOpen(false)}
              end={item.path === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          className={`${styles.header__burger} ${menuOpen ? styles['header__burger--open'] : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
