import React from "react";
import Badge from "../components/Badge";

function About() {
  return (
    <section
      className="max-w-5xl mx-auto px-3 py-3 md:px-4 md:py-8 scroll-fade"
      style={{ maxHeight: "100vh", overflowY: "auto" }}
    >
      <h1 className="pixel-pop-in text-center mb-4 md:mb-8 text-2xl md:text-4xl">
        About Me
      </h1>

      <div className="flex flex-col gap-4 md:gap-6">
        <div className="nes-container with-title bio-container">
          <p className="title pixel-pop-in">Bio</p>

          <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-6">
            {/* Bio Text */}
            <div className="flex-1">
              <p className="line-by-line-text text-xs md:text-sm leading-relaxed mb-4">
                I'm a budding full-stack developer with a growing focus on
                blockchain and Web3 technologies. I'm largely self-taught
                through online resources and books, and I'm currently completing
                the Codecademy Full-Stack Developer pathway to strengthen my
                core foundations before specialising further in Web3.
              </p>

              <p className="line-by-line-text text-xs md:text-sm leading-relaxed">
                I'm naturally creative and curious, and I built this portfolio
                as a single home for both my development work and my wider
                creative projects — a place to share progress, experiments, and
                ideas as they evolve.
              </p>
            </div>

            {/* Avatar */}
            <div className="w-48 aspect-square shrink-0">
              <img
                src="/avatar/day_avatar.png"
                alt="Pixel avatar of Jared Cave"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Skills, Recent Studies, and Objectives Row (Desktop) / Stacked (Mobile) */}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-4 md:gap-6 md:items-start">
          {/* Left Column: Skills + Recent Studies (Desktop) */}
          <div className="flex flex-col gap-4 md:gap-6 md:h-full">
            {/* Skills */}
            <div className="nes-container with-title flex flex-col">
              <p className="title pixel-pop-in">Skills</p>
              <div className="grid grid-cols-3 gap-2 text-xs justify-items-center">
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
            </div>

            {/* Recent Studies */}
            <div className="nes-container with-title flex flex-col md:flex-1">
              <p className="title pixel-pop-in">Recent Studies</p>
              <div className="flex flex-col gap-2 bg-gray-300 p-4 md:flex-1">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-2 md:gap-4 items-center">
                  <div className="text-xs text-center">
                    Web3
                    <br />
                    Intro
                  </div>
                  <div className="w-full">
                    <progress
                      className="nes-progress w-full h-6"
                      value="100"
                      max="100"
                    ></progress>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-2 md:gap-4 items-center">
                  <div className="text-xs text-center">Full-stack Engineer</div>
                  <div className="w-full">
                    <progress
                      className="nes-progress w-full h-6"
                      value="41"
                      max="100"
                    ></progress>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-2 md:gap-4 items-center">
                  <div className="text-xs text-center">UX Designer</div>
                  <div className="w-full">
                    <progress
                      className="nes-progress w-full h-6"
                      value="19"
                      max="100"
                    ></progress>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Objectives (Desktop) */}
          <div className="nes-container with-title flex flex-col md:h-full">
            <p className="title pixel-pop-in">Objectives</p>
            <p className="line-by-line-text text-xs md:text-sm leading-relaxed mb-4">
              My current priority is learning through hands on building. I am
              developing strong foundations in full stack development while
              exploring how blockchain and Web3 can be applied in practical,
              real world ways. I am especially drawn to work at the intersection
              of technology and people, with interests in diversity, inclusion,
              neurodiversity, and social mobility.
            </p>
            <p className="line-by-line-text text-xs md:text-sm leading-relaxed">
              Over time, my aim is to bring together my career experience gained
              in data recruitment, my growing development skillset, and my
              creative instincts to build thoughtful, human centred products
              while continuing to explore and evolve.
            </p>
          </div>
        </div>
      </div>

      <style>{`
          @keyframes pixelPopIn {
            0% {
              transform: scale(0);
              opacity: 0;
            }
            50% {
              transform: scale(1.1);
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes lineByLine {
            0% {
              opacity: 0;
              transform: translateY(10px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .pixel-pop-in {
            animation: pixelPopIn 0.4s ease-out forwards;
            opacity: 0;
          }

          .line-by-line-text {
            animation: lineByLine 0.6s ease-out forwards;
            opacity: 0;
          }

          .line-by-line-text:nth-of-type(1) {
            animation-delay: 0.1s;
          }

          .line-by-line-text:nth-of-type(2) {
            animation-delay: 0.3s;
          }

          .bio-container.with-title > .title {
            display: table;
            width: auto;
          }

          /* Mobile Bio Layout */
          .bio-content-mobile {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .bio-avatar-mobile {
            width: 150px;
            max-width: 200px;
            aspect-ratio: 1;
            margin-top: 1rem;
          }

          /* Desktop Bio Layout - 770px breakpoint */
          @media (min-width: 770px) {
            .bio-content-desktop {
              display: block;
              position: relative;
              overflow: hidden;
            }

            .bio-avatar-desktop {
              float: right;
              width: 200px;
              max-width: 250px;
              min-width: 200px;
              aspect-ratio: 1;
              margin-left: 1.5rem;
              margin-bottom: 1rem;
              margin-top: 0;
              shape-outside: margin-box;
            }
          }

          /* Override Tailwind md breakpoint for 770px */
          @media (min-width: 770px) {
            .md\\:grid {
              display: grid;
            }
            .md\\:grid-cols-2 {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .md\\:grid-cols-\\[1fr_2fr\\] {
              grid-template-columns: 1fr 2fr;
            }
            .md\\:gap-6 {
              gap: 1.5rem;
            }
            .md\\:px-4 {
              padding-left: 1rem;
              padding-right: 1rem;
            }
            .md\\:py-8 {
              padding-top: 2rem;
              padding-bottom: 2rem;
            }
            .md\\:text-sm {
              font-size: 0.875rem;
            }
            .md\\:text-4xl {
              font-size: 2.25rem;
            }
            .md\\:mb-8 {
              margin-bottom: 2rem;
            }
          }
        `}</style>
    </section>
  );
}

export default About;
