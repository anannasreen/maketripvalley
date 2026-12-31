import React from "react";

const invitationImage = "/housewarming-invitation.jpeg";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v3M16.5 3.5v3M4 9.5h16M8 13h2m4 0h2M8 16.5h2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function App() {
  return (
    <main className="page-shell" id="top">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> WITH JOY IN OUR HEARTS <span />
          </div>
          <p className="intro">
            A new home.
            <br />A new beginning.
            <br />
            <em>A blessing to share.</em>
          </p>

          <div className="title-block">
            <h1 id="page-title">
              House
              <br className="mobile-break" /> Warming
            </h1>
            <div className="title-of">
              <span /> of <span />
            </div>
            <p className="couple-names">
              Abdul Latheef Ettol
              <br />
              <span>&amp;</span> Shamna Abdul Latheef
            </p>
          </div>

          <p className="invitation-line">
            Cordially invited to celebrate
            <br />
            the warmth of a new home.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#details">
              JOIN THE CELEBRATION <span>↓</span>
            </a>
            <a
              className="text-link"
              href={invitationImage}
              download="housewarming-invitation.jpeg"
            >
              VIEW INVITATION <span>↗</span>
            </a>
          </div>
          <div className="hero-footnote">
            <span className="footnote-star">✳</span> A day made brighter by your
            presence
          </div>
        </div>

        <figure className="invitation-frame">
          <div className="frame-corner frame-corner-top" aria-hidden="true" />
          <img
            src={invitationImage}
            alt="Housewarming invitation for Abdul Latheef Ettol and Shamna Abdul Latheef, at Mattool St 36, Shamna Nivas, on 30 May 2026 at 7:00 PM."
          />
          <figcaption>
            <span>THE INVITATION</span>
            <span>30 · 05 · 2026</span>
          </figcaption>
        </figure>
        <span className="side-caption" aria-hidden="true">
          A NEW CHAPTER BEGINS &nbsp;·&nbsp; MATTOOL
        </span>
      </section>

      <section
        className="details-section"
        id="details"
        aria-labelledby="details-title"
      >
        <div className="section-heading">
          <span className="section-kicker">PLEASE JOIN US</span>
          <h2 id="details-title">A little more about the day</h2>
          <div className="ornament-divider" aria-hidden="true">
            <span />✳<span />
          </div>
        </div>

        <div className="detail-grid">
          <article className="detail-card">
            <span className="detail-icon">
              <CalendarIcon />
            </span>
            <p className="detail-label">THE DATE &amp; TIME</p>
            <h3>30 May 2026</h3>
            <p className="detail-subtitle">At 7:00 in the evening</p>
          </article>
          <div className="detail-divider" aria-hidden="true" />
          <article className="detail-card">
            <span className="detail-icon">
              <PinIcon />
            </span>
            <p className="detail-label">OUR NEW HOME</p>
            <h3>Mattool St 36</h3>
            <p className="detail-subtitle">Shamna Nivas</p>
          </article>
        </div>

        <div className="details-actions">
          <a
            className="button button-outline"
            href="/housewarming.ics"
            download="housewarming.ics"
          >
            ADD TO CALENDAR <span>↗</span>
          </a>
          <a
            className="map-link"
            href="https://www.google.com/maps/search/?api=1&query=Mattool%20St%2036%2C%20Shamna%20Nivas"
            target="_blank"
            rel="noreferrer"
          >
            OPEN IN MAPS <span>↗</span>
          </a>
        </div>
        <p className="closing-note">
          Your presence will make our new home feel complete.
        </p>
      </section>

      <footer className="site-footer">
        <span>WITH LOVE, ABDUL LATHEEF &amp; SHAMNA</span>
      </footer>
    </main>
  );
}

export default App;
