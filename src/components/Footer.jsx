import { motion } from 'framer-motion'
import { ArrowUp, Code2, Link, Mail, MapPin } from 'lucide-react'
import { profile, navLinks } from '../data/portfolio'

const socialLinks = [
  { icon: Code2, label: 'GitHub', href: profile.github },
  { icon: Link, label: 'LinkedIn', href: profile.linkedin },
  { icon: Mail, label: 'Email', href: `mailto:${profile.email}` },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer__bg" aria-hidden="true">
        <span className="footer__orb footer__orb--1" />
        <span className="footer__orb footer__orb--2" />
        <span className="footer__grid-pattern" />
      </div>

      <p className="footer__watermark" aria-hidden="true">
        {profile.name}
      </p>

      <div className="container footer__content">
        <motion.div
          className="footer__cta"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="footer__cta-text">
            <span className="footer__cta-eyebrow">Ready to collaborate?</span>
            <h2 className="footer__cta-title">
              Let&apos;s create something
              <em> exceptional.</em>
            </h2>
          </div>
          <motion.a
            href="#contact"
            className="footer__cta-btn"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Start a Project
            <span aria-hidden="true">→</span>
          </motion.a>
        </motion.div>

        <div className="footer__divider" aria-hidden="true" />

        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-dot" />
              <span className="footer__logo-text">{profile.logo}</span>
            </a>
            <p className="footer__tagline">{profile.tagline}</p>
            <p className="footer__role">{profile.title}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <h3 className="footer__heading">Navigate</h3>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <h3 className="footer__heading">Get in touch</h3>
            <a href={`mailto:${profile.email}`} className="footer__email">
              {profile.email}
            </a>
            <p className="footer__location">
              <MapPin size={16} aria-hidden="true" />
              Available for remote & on-site
            </p>
          </div>

          <div className="footer__connect">
            <h3 className="footer__heading">Connect</h3>
            <div className="footer__social">
              {socialLinks.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="footer__social-link"
                  target={item.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="footer__social-icon">
                    <item.icon size={18} />
                  </span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </div>
            <span className="footer__badge">
              <span className="footer__badge-dot" />
              Open to opportunities
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} {profile.name}. Crafted with care.
          </p>
          <p className="footer__credit">React & Framer Motion</p>
          <motion.button
            type="button"
            className="footer__top"
            onClick={scrollTop}
            aria-label="Back to top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={18} />
            <span>Top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
