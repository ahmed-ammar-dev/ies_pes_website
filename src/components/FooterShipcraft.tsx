import { ArrowRight, Compass, Globe, Instagram, Linkedin, Facebook, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { scrollToTarget } from '../lib/scroll';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import './FooterShipcraft.css';

export function FooterShipcraft() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [joinHint, setJoinHint] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onJoinIntent = () => {
      setJoinHint(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setJoinHint(false), 8000);
    };
    window.addEventListener('sbjc:join-intent', onJoinIntent);
    return () => {
      window.removeEventListener('sbjc:join-intent', onJoinIntent);
      window.clearTimeout(timer);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="ship-footer">
      <div className="ship-cta-band">
        <div className="ship-cta-left">
          <div className="ship-pill">
            <Compass size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Built in IEEE IES PES ENET&apos;Com SBJC</span>
          </div>
          <SplitText
            as="h2"
            text="Your next engineering journey starts now."
            className="ship-headline"
          />
          <p className="ship-sub">
            Join IEEE IES &amp; PES ENET&apos;Com SBJC—access robotics labs, clean
            energy workshops, Region 8 competitions, and a vibrant technical
            community in Sfax.
          </p>
          <Magnet strength={0.3}>
            <a
              href="#footer-contact"
              className="ship-gloss-btn"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#footer-contact');
                window.dispatchEvent(new CustomEvent('sbjc:join-intent'));
              }}
            >
              Become a Member
            </a>
          </Magnet>
        </div>

        <div className="ship-panel-wrap" aria-hidden="true">
          <SpotlightCard
            className="ship-panel-3d"
            spotlightColor="rgba(240, 162, 76, 0.28)"
          >
            <div className="panel-col panel-tree">
              <div className="panel-col-title">Chapter Tree</div>
              <div className="tree-item is-selected">ENET&apos;Com SBJC</div>
              <div className="tree-item is-ies">↳ IEEE IES Track</div>
              <div className="tree-item is-pes">↳ IEEE PES Track</div>
              <div className="tree-item">↳ Robotics &amp; IIoT Lab</div>
              <div className="tree-item">↳ Smart Grid Studio</div>
            </div>
            <div className="panel-col panel-code">
              <div className="panel-col-title">Mandate.tsx</div>
              <pre>
                <span className="c-amber">export const</span>{' '}
                <span className="c-teal">Chapter</span> = () =&gt; ({'\n'}
                {'  '}&lt;<span className="c-peach">JointChapter</span>
                {'\n    '}school=<span className="c-lilac">&quot;ENET&apos;Com&quot;</span>
                {'\n    '}societies=<span className="c-amber">[&quot;IES&quot;, &quot;PES&quot;]</span>
                {'\n    '}region=<span className="c-teal">&quot;R8-Tunisia&quot;</span>
                {'\n  '}/&gt;{'\n'});
              </pre>
            </div>
          </SpotlightCard>
        </div>
      </div>

      <div className="ship-cols">
        <div className="ship-brand-col">
          <div className="ship-brand-row">
            <span className="ship-sail-mark" />
            <strong>enet&apos;com sbjc</strong>
          </div>
          <p className="ship-brand-blurb">
            Route de Tunis, cité el Ons, Technopôle de Sfax – 3018 Sfax ·
            sbc-enetcom-pes@ieee.org
          </p>
          <div className="ship-socials">
            <a
              href="https://www.linkedin.com/company/pes-ieee-enet-com-student-branch-chapter/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://www.instagram.com/ieee.ies.pes.enetcom/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a href="mailto:sbc-enetcom-pes@ieee.org" aria-label="Email">
              <Globe size={16} />
            </a>
          </div>
        </div>

        <div className="ship-link-col">
          <h4>Chapter</h4>
          <a href="#chapter-intro" onClick={(e) => { e.preventDefault(); scrollToTarget('#chapter-intro'); }}>About SBJC</a>
          <a href="#team" onClick={(e) => { e.preventDefault(); scrollToTarget('#team'); }}>Executive Team</a>
          <a href="#events" onClick={(e) => { e.preventDefault(); scrollToTarget('#events'); }}>Mandate Events</a>
          <a href="#achievements" onClick={(e) => { e.preventDefault(); scrollToTarget('#achievements'); }}>Achievements</a>
        </div>

        <div className="ship-link-col">
          <h4>IEEE Societies</h4>
          <a href="#upcoming" onClick={(e) => { e.preventDefault(); scrollToTarget('#upcoming'); }}>What&apos;s Next</a>
          <a href="#archive" onClick={(e) => { e.preventDefault(); scrollToTarget('#archive'); }}>Photo Archive</a>
          <a href="https://www.ieee-ies.org/" target="_blank" rel="noreferrer">IEEE IES Global</a>
          <a href="https://www.ieee-pes.org/" target="_blank" rel="noreferrer">IEEE PES Global</a>
        </div>

        <div
          id="footer-contact"
          className={`ship-news-col ${joinHint ? 'is-highlighted' : ''}`}
        >
          {joinHint && (
            <div className="ship-join-callout" role="status">
              Want to become a member? Contact us via email or phone below.
            </div>
          )}
          <h4>Stay Updated</h4>
          <form className="ship-news-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="sbc-enetcom-pes@ieee.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={15} />
            </button>
          </form>
          <span className="ship-news-note">
            {subscribed
              ? 'Subscribed! Watch your inbox for upcoming events.'
              : 'Get notified for workshops & hackathons.'}
          </span>

          <div className="ship-contact-meta">
            <a href="tel:+21625339800" className="ship-contact-row">
              <Phone size={13} />
              <span>25339800</span>
            </a>
          </div>
        </div>
      </div>

      <div className="ship-bottom-stage">
        <div className="hand-glow hand-glow-left" aria-hidden="true" />
        <div className="hand-glow hand-glow-right" aria-hidden="true" />

        <img loading="lazy" decoding="async"
          src="/images/hand-left.webp"
          alt=""
          className="ship-hand hand-left"
          aria-hidden="true"
        />

        <div className="ship-copyright">
          ©2026
          <br />
          IEEE IES / PES ENET&apos;Com SBJC
          <br />
          Engineering the future together.
          <br />
          Made by Ahmed Ammar
        </div>

        <img loading="lazy" decoding="async"
          src="/images/hand-right.webp"
          alt=""
          className="ship-hand hand-right"
          aria-hidden="true"
        />

        <div className="ship-giant-wordmark" aria-hidden="true">
          IES PES SBJC
        </div>
      </div>
    </footer>
  );
}
