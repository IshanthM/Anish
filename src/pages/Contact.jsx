import { Button, Chip } from '../components/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';

export function Contact({ navigate }) {
  return (
    <>
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="shell">
          <RevealGroup className="page-hero-copy" gap={0.09}>
            <RevealItem><Chip>Contact</Chip></RevealItem>
            <RevealItem>
              <h1 className="display" id="contact-title" tabIndex={-1}>
                Ask us anything at all.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="lede">
                Questions about access, what a session is actually like, bringing a friend or carer,
                or volunteering &mdash; no question is too small, and you will get a real person.
              </p>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="section" aria-label="How to reach us">
        <div className="shell">
          <RevealGroup as="ul" className="contact-grid" gap={0.1}>
            <RevealItem as="li" className="contact-card">
              <span className="contact-key mono">Email</span>
              <a className="contact-link" href="mailto:itsmesupermanontheddm@gmail.com">
                itsmesupermanontheddm@gmail.com
              </a>
              <p className="contact-hint">
                Best for longer questions, and for anything you would rather write down and think
                about first.
              </p>
            </RevealItem>

            <RevealItem as="li" className="contact-card">
              <span className="contact-key mono">Phone</span>
              <a className="contact-link" href="tel:9843024627">984-302-4627</a>
              <p className="contact-hint">
                Happy to talk it through if that is easier than typing. Leave a message and we will
                call you back.
              </p>
            </RevealItem>
          </RevealGroup>

          <div className="page-foot">
            <Button as="button" variant="solid" onClick={() => navigate('home')} aria-label="Back to the home page">
              <span className="back-arrow" aria-hidden="true">&larr;</span> Back to home
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
