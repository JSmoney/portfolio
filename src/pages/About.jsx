import React from "react";
import Badge from "../components/Badge";

function About() {
  return (
    <section
      style={{
        maxWidth: "1024px",
        margin: "0 auto",
        padding: "2rem 1rem",
      }}
    >
      <h1
        className="pixel-pop-in"
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          fontSize: "2em",
        }}
      >
        About Me
      </h1>

      <div
        className="about-me-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1.5rem",
        }}
      >
        {/* Top - Bio with Avatar (spans both columns) */}
        <div
          className="nes-container with-title about-me-bio"
          style={{ gridColumn: "span 2" }}
        >
          <p className="title pixel-pop-in nes-title-fix">Bio</p>

          <div className="bio-inner">
            <div className="bio-text">
              <p
                className="line-by-line-text"
                style={{
                  fontSize: "0.75em",
                  lineHeight: "1.6",
                  marginBottom: "1rem",
                }}
              >
                I'm a budding full-stack developer with a growing focus on
                blockchain and Web3 technologies. I'm largely self-taught
                through online resources and books, and I'm currently completing
                the Codecademy Full-Stack Developer pathway to strengthen my
                core foundations before specialising further in Web3.
              </p>

              <p
                className="line-by-line-text"
                style={{ fontSize: "0.75em", lineHeight: "1.6" }}
              >
                I'm naturally creative and curious, and I built this portfolio
                as a single home for both my development work and my wider
                creative projects — a place to share progress, experiments, and
                ideas as they evolve.
              </p>
            </div>

            <div className="bio-avatar">
              <img
                src="/avatar/day_avatar.png"
                alt="Pixel avatar of Jared Cave"
                style={{
                  width: "250px",
                  height: "250px",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Left - Skills (Desktop contains Recent Studies inside) */}
        <div className="nes-container with-title about-me-skills">
          <p className="title pixel-pop-in nes-title-fix">Skills</p>

          {/* Badge grid: 3 cols base, 4 cols when room */}
          <div className="skills-badge-grid">
            <Badge type="tech">JavaScript</Badge>
            <Badge type="tech">React</Badge>
            <Badge type="tech">CSS</Badge>
            <Badge type="tech">Tailwind</Badge>
            <Badge type="tech">HTML</Badge>
            <Badge type="tech">Node.js</Badge>
            <Badge type="tech">Full-stack</Badge>

            <Badge type="skill">UX</Badge>

            <Badge type="interpersonal">Sales</Badge>
            <Badge type="interpersonal">Recruitment</Badge>
            <Badge type="interpersonal">Negotiation</Badge>
            <Badge type="interpersonal">Leadership</Badge>
          </div>

          {/* Recent Studies (DESKTOP ONLY: inside Skills) */}
          <div className="recent-studies-container recent-studies-desktop">
            <div className="recent-studies-content">
              <h3 className="recent-studies-title pixel-pop-in">
                Recent Studies
              </h3>

              <div className="study-row">
                <div className="study-label">
                  Web3
                  <br />
                  Intro
                </div>
                <div className="study-progress">
                  <progress
                    className="nes-progress"
                    value="100"
                    max="100"
                  ></progress>
                </div>
              </div>

              <div className="study-row">
                <div className="study-label">Full-stack Engineer</div>
                <div className="study-progress">
                  <progress
                    className="nes-progress"
                    value="45"
                    max="100"
                  ></progress>
                </div>
              </div>

              <div className="study-row">
                <div className="study-label">UX Designer</div>
                <div className="study-progress">
                  <progress
                    className="nes-progress"
                    value="20"
                    max="100"
                  ></progress>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right - Objectives */}
        <div className="nes-container with-title about-me-objectives">
          <p className="title pixel-pop-in nes-title-fix">Objectives</p>

          <p
            className="line-by-line-text"
            style={{
              fontSize: "0.75em",
              lineHeight: "1.6",
              marginBottom: "1rem",
            }}
          >
            My current priority is learning through hands on building. I am
            developing strong foundations in full stack development while
            exploring how blockchain and Web3 can be applied in practical, real
            world ways. I am especially drawn to work at the intersection of
            technology and people, with interests in diversity, inclusion,
            neurodiversity, and social mobility.
          </p>

          <p
            className="line-by-line-text"
            style={{ fontSize: "0.75em", lineHeight: "1.6" }}
          >
            Over time, my aim is to bring together my career experience gained
            in data recruitment, my growing development skillset, and my
            creative instincts to build thoughtful, human centred products while
            continuing to explore and evolve.
          </p>
        </div>

        {/* Recent Studies (MOBILE ONLY: separate card once single column) */}
        <div className="nes-container with-title recent-studies-mobile">
          <p className="title pixel-pop-in nes-title-fix">Recent Studies</p>

          <div className="recent-studies-content">
            <div className="study-row">
              <div className="study-label">
                Web3
                <br />
                Intro
              </div>
              <div className="study-progress">
                <progress
                  className="nes-progress"
                  value="100"
                  max="100"
                ></progress>
              </div>
            </div>

            <div className="study-row">
              <div className="study-label">Full-stack Engineer</div>
              <div className="study-progress">
                <progress
                  className="nes-progress"
                  value="45"
                  max="100"
                ></progress>
              </div>
            </div>

            <div className="study-row">
              <div className="study-label">UX Designer</div>
              <div className="study-progress">
                <progress
                  className="nes-progress"
                  value="20"
                  max="100"
                ></progress>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pixelPopIn {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes lineByLine {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .pixel-pop-in {
          animation: pixelPopIn 0.4s ease-out forwards;
          opacity: 0;
        }

        .line-by-line-text {
          animation: lineByLine 0.6s ease-out forwards;
          opacity: 0;
        }

        .line-by-line-text:nth-of-type(1) { animation-delay: 0.1s; }
        .line-by-line-text:nth-of-type(2) { animation-delay: 0.3s; }

        /* ✅ Fix NES "border break" titles */
        .nes-title-fix {
          display: table;
          width: auto;
        }

        /* Bio layout */
        .bio-inner {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .bio-text { flex: 1; }

        .bio-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 250px;
          min-height: 250px;
          flex-shrink: 0;
        }

        /* ✅ Skills badge grid: always 3 per row in 2-col layout */
        .skills-badge-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: clamp(8px, 2vw, 16px); /* horizontal gap between badges */
          row-gap: 0.5em; /* small vertical gap */
          margin-top: 0.25rem;
        }

        /* On mobile/single column layout, keep 3 per row (no vertical stacking) */
        /* (No override: always 3 per row except if you want a different breakpoint) */

        /* Allow badges to shrink slightly while keeping gap */
        .skills-badge-grid > * {
          width: 100%;
          min-width: 0;
          display: flex;
          justify-content: center;
          font-size: clamp(0.65rem, 1.6vw, 0.75rem);
          padding-left: clamp(6px, 1.2vw, 10px);
          padding-right: clamp(6px, 1.2vw, 10px);
        }

        /* Prevent badge text from overflowing, use ellipsis */
        .skills-badge-grid .nes-badge > span {
          display: block;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          padding-left: 0.5em;
          padding-right: 0.5em;
        }

        /* (REMOVED: 4-column override to ensure 3 per row in 2-col layout) */

        /* Recent Studies */
        .recent-studies-container {
          margin-top: 1.5rem;
        }

        .recent-studies-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background-color: #a0a0a0;
          padding: 1rem;
          border-radius: 0;
          color: #0a0f1f;
          border: none;
        }

        .recent-studies-title {
          text-align: center;
          margin: 0 0 0.5rem 0;
          font-size: 0.85em;
          display: inline-block;
          color: #0a0f1f;
        }

        .study-row {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 1rem;
          align-items: center;
          justify-items: center;
        }

        .study-label {
          font-size: 0.75em;
          text-align: center;
          width: 100%;
          color: #0a0f1f;
        }

        .study-progress { width: 100%; }

        .study-progress .nes-progress {
          width: 100%;
          height: 1.5rem;
        }

        .study-progress .nes-progress::-webkit-progress-value {
          background-color: #000000 !important;
        }

        .study-progress .nes-progress {
          background-color: #cccccc !important;
        }

        /* Ensure progress bars are black in both light and dark modes */
        .study-progress .nes-progress::-moz-progress-bar {
          background-color: #000000 !important;
        }

        .dark .study-progress .nes-progress::-webkit-progress-value {
          background-color: #000000 !important;
        }

        .dark .study-progress .nes-progress::-moz-progress-bar {
          background-color: #000000 !important;
        }

        .dark .study-progress .nes-progress {
          background-color: #333333 !important;
        }

        /* Dark mode overrides for Recent Studies */
        .dark .recent-studies-content {
          background-color: #a0a0a0;
          color: #0a0f1f;
          border: none;
        }

        .dark .recent-studies-title {
          color: #0a0f1f;
        }

        .dark .study-label {
          color: #0a0f1f;
        }

        /* Desktop/mobile switching for Recent Studies */
        .recent-studies-mobile { display: none; }

        @media (max-width: 768px) {
          /* collapse overall layout to single column */
          .about-me-grid {
            display: flex !important;
            flex-direction: column;
            gap: 1.5rem;
          }

          /* Bio: avatar goes bottom + centered */
          .bio-inner {
            flex-direction: column;
            align-items: stretch;
          }

          .bio-avatar {
            min-width: 0;
            min-height: 0;
            width: 100%;
            justify-content: center;
            margin-top: 1rem;
          }

          .bio-avatar img {
            width: 200px;
            height: 200px;
          }

          /* Recent Studies moves OUT of Skills into its own card */
          .recent-studies-desktop { display: none; }
          .recent-studies-mobile { display: block; }

          /* Mobile progress rows */
          .study-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
}

export default About;
