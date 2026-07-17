import { Link, useLocation } from 'react-router-dom';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SocialLinks from '../ui/SocialLinks';
import { getContactTo } from '../../utils/connect';

const COPY = {
  pageIntro:
    'Follow Manoranjana Gupta across social media, video, and publishing platforms — or send a direct message below.',
  articleIntro: 'Follow official channels or send a direct message.',
  formTitle: 'Send a Message',
  formDesc: 'For columns, commentary, speaking engagements, and editorial inquiries.',
};

function ContactForm({ className = '' }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message!');
  };

  return (
    <form className={`contact-form ${className}`.trim()} onSubmit={handleSubmit}>
      <input type="text" placeholder="Your Name" required aria-label="Your Name" />
      <input type="email" placeholder="Your Email" required aria-label="Your Email" />
      <input type="text" placeholder="Subject" aria-label="Subject" />
      <textarea placeholder="Your Message" rows={4} required aria-label="Your Message" />
      <button type="submit" className="btn btn--primary">Send Message</button>
    </form>
  );
}

/**
 * Platform connect UI — rendered once per page.
 * context: 'page'   — AppShell footer strip (follow + contact form)
 * context: 'article' — blog post sidebar (follow + contact link only; share lives on content)
 */
export default function ConnectSection({ context = 'page' }) {
  const { pathname } = useLocation();
  const contactTo = getContactTo(pathname);

  if (context === 'article') {
    return (
      <div className="connect-aside">
        <section className="connect-panel" aria-label="Connect">
          <h2 className="connect-panel__title">Connect</h2>
          <div className="connect-panel__body">
            <p className="connect-panel__desc">{COPY.articleIntro}</p>

            <div className="connect-group">
              <h3 className="connect-group__label">Follow</h3>
              <SocialLinks variant="icons" />
            </div>

            <div className="connect-group connect-group--cta">
              <Link to={contactTo} className="btn btn--primary btn--sm connect-aside__cta">
                Write to Me
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="connect-section" id="contact">
      <div className="container">
        <section className="connect-section__panel" aria-label="Connect">
          <AnimateOnScroll variant="up">
            <header className="connect-section__header">
              <span className="connect-section__eyebrow">Get in touch</span>
              <h2 className="connect-section__title">{COPY.formTitle}</h2>
              <p className="connect-section__intro">{COPY.formDesc}</p>
            </header>
          </AnimateOnScroll>

          <AnimateOnScroll variant="up" delay={80}>
            <div className="connect-section__form-wrap">
              <ContactForm className="connect-section__form" />
            </div>
          </AnimateOnScroll>
        </section>
      </div>
    </div>
  );
}
