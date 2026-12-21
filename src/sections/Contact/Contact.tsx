import Picture from '@/components/ui/Picture/Picture'
import type { Author, ContactSection, Photo } from '@/types'
import styles from './Contact.module.scss'

interface ContactProps {
  author: Author
  contact: ContactSection
  photo?: Photo
}

export default function Contact({ author, contact, photo }: ContactProps) {
  const { labels } = contact
  const links = [
    { label: labels.email, value: author.email, href: `mailto:${author.email}` },
    { label: labels.phone, value: author.phone, href: `tel:${author.phone.replace(/\s/g, '')}` },
    {
      label: labels.instagram,
      value: author.instagram,
      href: `https://www.instagram.com/${author.instagram.replace('@', '')}/`,
    },
  ].filter(({ value }) => value)

  return (
    <section className={styles.contact}>
      <div className={styles.contact__content}>
        <h1 className={styles.contact__heading}>{contact.heading}</h1>
        <p className={styles.contact__description}>{contact.description}</p>
        <dl>
          {links.map(({ label, value, href }) => (
            <div key={label} className={styles.contact__item}>
              <dt className={styles.contact__label}>{label}</dt>
              <dd>
                <a href={href} className={styles.contact__link}>
                  {value}
                </a>
              </dd>
            </div>
          ))}
          {author.location && (
            <div className={styles.contact__item}>
              <dt className={styles.contact__label}>{labels.location}</dt>
              <dd className={styles.contact__value}>{author.location}</dd>
            </div>
          )}
        </dl>
      </div>
      {photo && (
        <figure className={styles.contact__photo}>
          <Picture photo={photo} sizes="(min-width: 1024px) 56vw, 100vw" isPriority />
        </figure>
      )}
    </section>
  )
}
