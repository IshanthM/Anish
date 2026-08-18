import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button, Chip } from '../components/Button';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { PinnedSlides } from '../components/PinnedSlides';
import { StatStrip } from '../components/StatStrip';
import { Accordion } from '../components/Accordion';
import { useCalmMotion } from '../motion/useCalmMotion';

const WHAT_WE_RUN = [
  {
    title: 'Sport, adapted properly',
    lede: 'Sessions built around the people in the room, not squeezed into someone else’s rulebook.',
    points: [
      'Seated, walking, wheelchair and full-tilt formats',
      'Rules bent on the spot when bending them makes it better',
      'Come to compete or come to mess about — both count',
      'No trial, no tryout, no minimum fitness',
    ],
  },
  {
    title: 'Socials and games nights',
    lede: 'The bit that is not sport at all, which for a lot of people is the whole point.',
    points: [
      'Board games, quizzes and film afternoons',
      'A quiet room, always, with the door open',
      'Food that accounts for actual dietary needs',
      'Turn up, stay ten minutes, leave. Still counts.',
    ],
  },
  {
    title: 'Meetups and days out',
    lede: 'Getting out of the hall together, with the access work done in advance.',
    points: [
      'Venues checked in person before we book them',
      'Step-free routes and toilet locations shared up front',
      'Travel planned as a group so nobody is stranded',
      'Plans published early enough to actually prepare',
    ],
  },
  {
    title: 'Family, friends and carers',
    lede: 'Whoever comes with you is welcome, whether they want to join in or not.',
    points: [
      'Join the session or put your feet up — both fine',
      'Somewhere comfortable to wait, with decent tea',
      'No expectation to explain or advocate for anyone',
      'Carers never charged to come along',
    ],
  },
];

const ACTIVITIES = [
  { name: 'Five-a-side', meta: ['Weekly', 'Indoor hall'], blurb: 'Mixed teams, rolling substitutions, and a rematch you will absolutely be asked about next week.' },
  { name: 'Boccia and bowls', meta: ['Weekly', 'Seated'], blurb: 'Precise, tactical and quietly ruthless. One of the easiest sessions to walk into cold.' },
  { name: 'Table tennis', meta: ['Fortnightly', 'Standing or seated'], blurb: 'Fast when you want it fast. Several tables, so nobody is stuck waiting their turn.' },
  { name: 'Games night', meta: ['Monthly', 'Low sensory'], blurb: 'Board games, cards and quizzes. Lights down, volume down, no whistle anywhere near it.' },
  { name: 'Walk and roll', meta: ['Monthly', 'Outdoors'], blurb: 'A flat, step-free route at whatever pace the slowest person feels like going.' },
  { name: 'Sunday social', meta: ['Monthly', 'Cafe'], blurb: 'No sport at all. Just a long table, a lot of tea, and people who saved you a seat.' },
];

const PROCESS = [
  { t: 'Get in touch, or just turn up', d: 'Message us first if you would rather know exactly what you are walking into. Or arrive on the night. Both are completely normal here.' },
  { t: 'We tell you the practical things', d: 'Where the step-free entrance is, where the accessible toilet is, how loud it gets, and who to look for when you arrive.' },
  { t: 'Someone meets you at the door', d: 'A named person, not a general welcome desk. They stay with you until you would rather they did not.' },
  { t: 'You do as much or as little as you like', d: 'Play, watch, sit with a cup of tea. Nobody will coax you onto the pitch and nobody keeps a register of who joined in.' },
  { t: 'Come back whenever', d: 'No membership to maintain, no attendance to keep up. Vanish for three months and someone will still say hello like you were here last week.' },
];

const FAQ = [
  { q: 'Do I need to be sporty, or good at any of this?', a: 'No. A good share of our regulars had not played anything in years before they came, and some never play at all — they come for the company and stay for the tea.' },
  { q: 'Is the venue actually accessible?', a: 'We will tell you exactly what a venue is like before you commit — entrances, toilets, lighting, noise, and the bits that are not great. If somewhere does not work for you, we would rather know than have you find out on the night.' },
  { q: 'Can I bring someone with me?', a: 'Always. Friends, family and carers are welcome to join in or to sit it out, and carers are never charged to come along.' },
  { q: 'What if I need to leave early, or go quiet for a bit?', a: 'Then you leave early or go quiet. There is a quiet space at every session and you never need to ask permission or explain yourself.' },
  { q: 'How much does it cost?', a: 'Costs are still being worked out and we will publish them here honestly once they are settled. We would rather say "not decided yet" than post a number we might have to change.' },
];

const STATS = [
  { value: '—', label: 'Sessions each month', note: 'Figure to be confirmed' },
  { value: '—', label: 'Regular members', note: 'Figure to be confirmed' },
  { value: '—', label: 'Volunteers on the rota', note: 'Figure to be confirmed' },
];

export function Home({ navigate }) {
  const { calm } = useCalmMotion();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
    layoutEffect: false,
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="hero" ref={heroRef} aria-labelledby="home-title">
        <motion.div
          className="hero-media"
          style={calm ? undefined : { y: heroY, opacity: heroFade }}
          aria-hidden="true"
        >
          {/* TODO: replace with a real photograph of a session (pass src + alt) */}
          <PlaceholderImage label="Hero photo — a session in progress" ratio="16 / 9" rounded="none" className="hero-ph" />
          <span className="hero-scrim" />
        </motion.div>

        <div className="shell hero-inner">
          <RevealGroup className="hero-copy" gap={0.09}>
            <RevealItem>
              <Chip>Everyone plays &middot; Everyone belongs</Chip>
            </RevealItem>
            <RevealItem>
              <h1 className="display" id="home-title" tabIndex={-1}>
                A club built for fun, and built for you.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="lede hero-lede">
                For Fun FC is a safe, welcoming community for disabled people &mdash; a place to
                play sport, try things, and spend time with people who are glad you came.
              </p>
            </RevealItem>
            <RevealItem className="hero-actions">
              <Button href="#volunteering" variant="solid">Volunteer with us</Button>
              <Button href="#contact" variant="ghost">Get in touch</Button>
            </RevealItem>
          </RevealGroup>
        </div>

        <div className="shell">
          <StatStrip stats={STATS} />
        </div>
      </section>

      {/* ============================ MISSION ============================ */}
      <section className="section section-hairline" aria-labelledby="mission-title">
        <div className="shell mission">
          <Reveal className="mission-head">
            <p className="mono eyebrow-accent">Our mission</p>
          </Reveal>
          <Reveal>
            <h2 className="display display-md" id="mission-title">
              We build the room, and then we get out of the way.
            </h2>
            <div className="mission-body">
              <p className="lede">
                For Fun FC exists to build a safe, welcoming community for disabled people, and to
                give that community a proper place to enjoy sport and recreation. Not a programme to
                be enrolled in. A club to belong to.
              </p>
              <p className="mission-note">
                We are not here to talk about what anyone has &ldquo;overcome.&rdquo; We are here for
                the five-a-side, the terrible music, the rematch you demanded last week, and the
                people who save you a seat.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== PINNED: WHAT WE RUN ==================== */}
      <PinnedSlides
        slides={WHAT_WE_RUN}
        label="What we run"
        eyebrow="What we run"
        title="Four things we do, properly."
      />

      {/* ============================ ACTIVITIES ============================ */}
      <section className="section section-hairline" aria-labelledby="act-title">
        <div className="shell">
          <div className="section-head">
            <Reveal><p className="mono eyebrow">On the schedule</p></Reveal>
            <Reveal><h2 className="display display-md" id="act-title">What is actually on</h2></Reveal>
          </div>

          <RevealGroup as="ul" className="act-grid" gap={0.07}>
            {ACTIVITIES.map((a) => (
              <RevealItem as="li" className="act-card" key={a.name}>
                {/* TODO: replace with a real photograph (pass src + alt) */}
                <PlaceholderImage label={a.name} ratio="4 / 3" />
                <div className="act-body">
                  <h3 className="act-name">{a.name}</h3>
                  <p className="act-blurb">{a.blurb}</p>
                  <ul className="act-meta">
                    {a.meta.map((m) => (
                      <li className="mono" key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="act-note">
            <p className="mono">
              Days and times are still being finalised &mdash; ask us and we will tell you what is
              confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================ CTA BAND ============================ */}
      <section className="cta-band" aria-labelledby="cta-title">
        <div className="shell">
          <Reveal className="cta-inner">
            <p className="mono eyebrow-accent">Come along</p>
            <h2 className="display display-md" id="cta-title">
              Two good ways to start.
            </h2>
            <p className="lede cta-lede">
              Give some time, or just ask a question. Neither one commits you to anything.
            </p>
            <div className="cta-actions">
              <Button href="#volunteering" variant="solid">See volunteering</Button>
              <Button href="#contact" variant="ghost">Contact us</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================ PROCESS ============================ */}
      <section className="section" aria-labelledby="proc-title">
        <div className="shell">
          <div className="section-head">
            <Reveal><p className="mono eyebrow">Your first session</p></Reveal>
            <Reveal>
              <h2 className="display display-md" id="proc-title">
                What actually happens when you turn up.
              </h2>
            </Reveal>
          </div>

          <RevealGroup as="ol" className="proc" gap={0.08}>
            {PROCESS.map((p, i) => (
              <RevealItem as="li" className="proc-step" key={p.t}>
                <span className="proc-num mono">{String(i + 1).padStart(2, '0')}</span>
                <div className="proc-text">
                  <h3 className="proc-title">{p.t}</h3>
                  <p className="proc-desc">{p.d}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="section section-hairline" aria-labelledby="faq-title">
        <div className="shell faq-wrap">
          <div className="faq-aside">
            <Reveal><p className="mono eyebrow">Questions</p></Reveal>
            <Reveal>
              <h2 className="display display-md" id="faq-title">
                The things people ask first.
              </h2>
            </Reveal>
            <Reveal>
              <p className="faq-note">
                Not answered here? Ask us directly &mdash; no question is too small and you will get
                a real person.
              </p>
            </Reveal>
            <Reveal>
              <Button href="#contact" variant="ghost">Ask a question</Button>
            </Reveal>
          </div>

          <Reveal className="faq-main">
            <Accordion items={FAQ} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
