import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Link, Code2, Download, Send, MapPin, Loader2 } from 'lucide-react'
import { AnimatedSection, SectionHeading } from './AnimatedSection'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const hiddenFormRef = useRef(null)
  const pendingSubmit = useRef(false)

  const handleIframeLoad = () => {
    if (!pendingSubmit.current) return
    pendingSubmit.current = false
    setStatus('success')
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = hiddenFormRef.current
    if (!form) return

    setStatus('loading')
    pendingSubmit.current = true

    form.querySelector('input[name="name"]').value = formState.name
    form.querySelector('input[name="email"]').value = formState.email
    form.querySelector('textarea[name="message"]').value = formState.message
    form.querySelector('input[name="_subject"]').value = `Portfolio inquiry from ${formState.name}`
    form.querySelector('input[name="_replyto"]').value = formState.email

    form.submit()

    setTimeout(() => {
      if (pendingSubmit.current) {
        pendingSubmit.current = false
        setStatus('success')
        setFormState({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 4000)
      }
    }, 3000)
  }

  const links = [
    { icon: Mail, label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
    { icon: Link, label: 'LinkedIn', href: profile.linkedin, value: 'Connect on LinkedIn' },
    { icon: Code2, label: 'GitHub', href: profile.github, value: 'View my repositories' },
    { icon: Download, label: 'Resume', href: profile.resumeUrl, value: 'Download Resume' },
  ]

  const buttonLabel = {
    idle: 'Send Message',
    loading: 'Sending...',
    success: 'Message Sent!',
    error: 'Failed — try again',
  }[status]

  return (
    <AnimatedSection id="contact" className="section contact">
      <iframe
        title="Form submission"
        name="formsubmit-frame"
        className="contact__iframe"
        onLoad={handleIframeLoad}
      />

      <form
        ref={hiddenFormRef}
        action={`https://formsubmit.co/${profile.email}`}
        method="POST"
        target="formsubmit-frame"
        className="contact__hidden-form"
        aria-hidden="true"
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_subject" defaultValue="" />
        <input type="hidden" name="_replyto" defaultValue="" />
        <input type="text" name="name" tabIndex={-1} />
        <input type="email" name="email" tabIndex={-1} />
        <textarea name="message" tabIndex={-1} />
      </form>

      <div className="container">
        <SectionHeading
          label="Contact"
          title="Let's work together"
          subtitle="Have a project in mind? I'd love to hear from you."
        />

        <div className="contact__grid">
          <div className="contact__info">
            <p className="contact__intro">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="contact__links">
              {links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="contact__link"
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="contact__link-icon">
                    <link.icon size={20} />
                  </span>
                  <span className="contact__link-text">
                    <strong>{link.label}</strong>
                    <span className="contact__link-value">{link.value}</span>
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="contact__location">
              <MapPin size={18} />
              <span>Available for remote & on-site opportunities</span>
            </div>
          </div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                required
                disabled={status === 'loading'}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
                disabled={status === 'loading'}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                required
                disabled={status === 'loading'}
              />
            </div>

            {status === 'success' && (
              <p className="contact__feedback contact__feedback--success" role="status">
                Thanks! Your message was sent to {profile.email}.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__feedback contact__feedback--error" role="alert">
                Something went wrong. Please email me directly at {profile.email}.
              </p>
            )}

            <motion.button
              type="submit"
              className={`btn btn--primary btn--full${status === 'success' ? ' btn--success' : ''}${status === 'error' ? ' btn--error' : ''}`}
              whileHover={status === 'idle' ? { scale: 1.02 } : {}}
              whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'loading' ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
              {buttonLabel}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </AnimatedSection>
  )
}
