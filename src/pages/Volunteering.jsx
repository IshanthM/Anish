import { Button, Chip } from '../components/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { PinnedSlides } from '../components/PinnedSlides';
import { PlaceholderImage } from '../components/PlaceholderImage';

/**
 * The four roles run through the same pinned slide sequence the reference uses
 * for its services — it is the natural fit for numbered, bulleted roles.
 */
const ROLES = [
  {
    title: 'Event Volunteering',
    lede: 'The set-up, the welcome desk and the pack-down. The reason a session feels effortless.',
    points: [
      'Set out kit and mark up the space before doors open',
      'Staff the welcome desk and meet people at the door',
      'Keep refreshments going through the session',
      'Pack down at the end — many hands, short job',
    ],
  },
  {
    title: 'Coaching Assistance',
    lede: 'Support a lead coach during sessions. No badge required, and none expected.',
    points: [
      'Run small groups while the lead coach works the room',
      'Demonstrate drills and adapt them on the fly',
      'Notice who has gone quiet and check in with them',
      'Learn from an experienced coach for your first few weeks',
    ],
  },
  {
    title: 'Community Outreach',
    lede: 'Help more people find us. Most of our members arrived because somebody told them.',
    points: [
      'Talk to local groups, schools and community centres',
      'Keep listings and noticeboards up to date',
      'Share what sessions are genuinely like, honestly',
      'Help us reach people who assume clubs are not for them',
    ],
  },
  {
    title: 'Administrative Support',
    lede: 'Quiet, off-pitch, and the thing that most often keeps a club alive.',
    points: [
      'Scheduling and keeping the rota straight',
      'Answering the inbox like a human being',
      'Record-keeping and the necessary paperwork',
      'Can be done from home, at hours that suit you',
    ],
  },
];

const REASONS = [
  { t: 'You will not be thrown in', d: 'You are paired with someone experienced for your first few sessions, and you are never the only person holding a whistle.' },
  { t: 'No badge, no background needed', d: 'You need to be reliable, patient, and happy to treat members as members — not as a good deed. We will teach you the rest.' },
  { t: 'Give what you can spare', d: 'An hour a month is genuinely useful. There is no minimum commitment and no guilt attached to a quiet stretch.' },
];

/**
 * One volunteering opportunity card.
 *
 * `href` defaults to the placeholder anchor. Passing a real URL flips the card
 * out of placeholder mode: no chip, no `data-placeholder` (so the global click
 * handler stops intercepting it), and no "not available yet" hint.
 */
function OppCard({ role, href = '#' }) {
  const isPlaceholder = !href || href === '#';

  return (
    <RevealItem as="li" className="opp">
      <PlaceholderImage label={role.title} ratio="3 / 2" />
      <div className="opp-body">
        <h3 className="opp-title">{role.title}</h3>
        <p className="opp-desc">{role.lede}</p>
        <a
          className="btn btn-ghost btn-block"
          href={href}
          data-placeholder={isPlaceholder ? 'true' : undefined}
          aria-describedby={isPlaceholder ? 'ph-hint' : undefined}
        >
          <span className="btn-label">{role.title}</span>
          {isPlaceholder && <span className="ph-flag mono">placeholder</span>}
        </a>
      </div>
    </RevealItem>
  );
}

export function Volunteering({ navigate }) {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="page-hero" aria-labelledby="vol-title">
        <div className="shell">
          <RevealGroup className="page-hero-copy" gap={0.09}>
            <RevealItem><Chip>Volunteering</Chip></RevealItem>
            <RevealItem>
              <h1 className="display display-md" id="vol-title" tabIndex={-1}>
                Volunteers are how this club stays open.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="lede">
                Every session that runs, runs because someone showed up early to set out the cones
                and stayed late to stack the chairs. That is the whole secret.
              </p>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* ============================ WHY ============================ */}
      <section className="section section-hairline" aria-labelledby="why-title">
        <div className="shell">
          <div className="section-head">
            <Reveal><p className="mono eyebrow">Why it matters</p></Reveal>
            <Reveal>
              <h2 className="display display-md" id="why-title">
                A welcoming space is not an accident.
              </h2>
            </Reveal>
          </div>

          <RevealGroup as="ul" className="reason-grid" gap={0.08}>
            {REASONS.map((r, i) => (
              <RevealItem as="li" className="reason" key={r.t}>
                <span className="reason-num mono">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="reason-title">{r.t}</h3>
                <p className="reason-desc">{r.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ==================== PINNED: THE ROLES ==================== */}
      <PinnedSlides
        slides={ROLES}
        label="Volunteering roles"
        eyebrow="The roles"
        title="Four ways to help."
      />

      {/* ============================ SIGN-UP ============================ */}
      <section className="section section-hairline" aria-labelledby="opps-title">
        <div className="shell">
          <div className="section-head">
            <Reveal><p className="mono eyebrow">Register interest</p></Reveal>
            <Reveal><h2 className="display display-md" id="opps-title">Pick a role</h2></Reveal>
          </div>

          <Reveal className="ph-note">
            <span className="ph-note-tag mono">Coming soon</span>
            <p>
              These roles are real, but the sign-up pages are still being built. The buttons below
              are placeholders for now &mdash; please use the{' '}
              <a href="#contact">contact page</a> to register interest and we will get back to you.
            </p>
          </Reveal>

          {/* Each card is written out separately so every placeholder link carries
              its own TODO right where an editor will be working. Give a card a real
              `href` and it stops being a placeholder automatically — the chip, the
              click-blocking and the screen-reader warning all fall away with it. */}
          <RevealGroup as="ul" className="opp-grid" gap={0.07}>
            {/* TODO: replace with real volunteering link */}
            <OppCard role={ROLES[0]} href="#" />

            {/* TODO: replace with real volunteering link */}
            <OppCard role={ROLES[1]} href="#" />

            {/* TODO: replace with real volunteering link */}
            <OppCard role={ROLES[2]} href="#" />

            {/* TODO: replace with real volunteering link */}
            <OppCard role={ROLES[3]} href="#" />
          </RevealGroup>
          <p className="visually-hidden" id="ph-hint">
            Placeholder link. Sign-up is not available yet.
          </p>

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
