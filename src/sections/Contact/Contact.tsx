import type { Author, ContactSection as ContactData } from '@/types'
import styles from './Contact.module.scss'

interface ContactProps {
  author: Author
  contact: ContactData
}

export default function Contact({ author, contact }: ContactProps) {
  const fields = [
    { label: 'E-mail', value: author.email, href: `mailto:${author.email}` },
    { label: 'Telefon', value: author.phone, href: `tel:${author.phone}` },
    { label: 'Instagram', value: author.instagram, href: '#' },
    { label: 'Lokalizacja', value: author.location, href: null },
  ]

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.contact__inner}>
        <header className={styles.contact__header}>
          <h2 className={styles.contact__heading}>{contact.heading}</h2>
          <div className={styles.contact__line} aria-hidden="true" />
          <p className={styles.contact__description}>{contact.description}</p>
        </header>

        <ul className={styles.contact__list}>
          {fields.map(({ label, value, href }) => (
            <li key={label} className={styles.contact__item}>
              <span className={styles.contact__label}>{label}</span>
              {href ? (
                <a href={href} className={styles.contact__value}>
                  {value}
                </a>
              ) : (
                <span className={styles.contact__value}>{value}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
