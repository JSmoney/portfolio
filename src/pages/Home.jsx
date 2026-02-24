import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
  return (
    <div
      className="home-page"
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "1rem",
        position: "relative",
      }}
    >
      {/* Theme Toggle - Center Screen */}
      <div
        style={{
          position: "absolute",
          top: "1rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <ThemeToggle />
      </div>
      <div
        className="home-content"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.5rem",
          maxWidth: "800px",
          width: "100%",
          padding: "1rem",
        }}
      >
        {/* Main Title */}
        <h1
          className="pixel-pop-in home-title mb-4 md:mb-8"
          style={{
            fontSize: "2.5rem",
            lineHeight: "1.2",
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          <span>JARED</span>
          <span>CAVE</span>
        </h1>

        {/* Subtitle/Tagline */}
        <p
          className="line-by-line-text home-subtitle"
          style={{
            margin: 0,
            fontSize: "0.9rem",
            fontFamily: "var(--font-header)",
            opacity: 0.8,
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          Full Stack Blockchain Developer
        </p>

        {/* Navigation Buttons */}
        <div
          className="button-row home-buttons"
          style={{
            marginTop: "0",
            width: "100%",
            maxWidth: "100%",
            marginBottom: "0",
          }}
        >
          <Link
            to="/about"
            className="btn-8bit line-by-line"
            style={{ animationDelay: "0.2s" }}
          >
            About me
          </Link>
          <Link
            to="/projects"
            className="btn-8bit line-by-line"
            style={{ animationDelay: "0.3s" }}
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className="btn-8bit line-by-line"
            style={{ animationDelay: "0.4s" }}
          >
            Contact
          </Link>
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

        .line-by-line {
          animation: lineByLine 0.5s ease-out forwards;
          opacity: 0;
        }

        .line-by-line-text {
          animation: lineByLine 0.6s ease-out forwards;
          opacity: 0;
        }

        /* Mobile-first responsive styles */
        .home-page {
          width: 100%;
          max-width: 100vw;
          padding: 1rem;
          padding-bottom: 0.5rem;
        }

        .home-content {
          padding: 1rem;
          gap: 1.5rem;
          padding-bottom: 0;
        }

        /* Make sure the title doesn't add extra margin so gap controls spacing */
        .home-title {
          margin: 0;
        }

        .home-title {
          font-size: clamp(1.5rem, 8vw, 2.5rem);
          white-space: nowrap;
          text-align: center;
          display: inline-flex;
          align-items: center;
          gap: 0.375em;
        }

        .home-subtitle {
          font-size: clamp(0.7rem, 2.5vw, 0.9rem);
          white-space: nowrap;
          text-align: center;
        }

        .home-buttons {
          width: 100%;
          max-width: 100%;
          gap: 2rem;
          margin-bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: stretch;
        }

        .home-buttons .btn-8bit {
          width: 70%;
          max-width: 70%;
          margin-left: 15%;
          margin-right: 15%;
          min-height: fit-content;
          height: auto;
        }

        /* Tablet styles */
        @media (min-width: 481px) {
          .home-content {
            padding: 1.5rem;
            gap: 2rem;
            padding-bottom: 0;
          }

          .home-title {
            font-size: clamp(2rem, 6vw, 3.5rem);
            white-space: nowrap;
          }

          .home-subtitle {
            font-size: clamp(0.8rem, 2vw, 1rem);
            white-space: nowrap;
          }

          .home-buttons {
            width: auto;
            max-width: none;
            gap: 1em;
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }

          .home-buttons .btn-8bit {
            width: 70%;
            max-width: 70%;
            margin-left: 15%;
            margin-right: 15%;
            min-height: fit-content;
            height: auto;
          }
        }

        /* Desktop styles */
        @media (min-width: 768px) {
          .home-page {
            padding: 2rem;
            padding-bottom: 1rem;
          }

          .home-content {
            padding: 2rem;
            gap: 2rem;
            padding-bottom: 0;
          }

          .home-title {
            font-size: clamp(2.5rem, 5vw, 4.5rem);
            white-space: nowrap;
          }

          .home-subtitle {
            font-size: clamp(0.9rem, 1.5vw, 1.2rem);
            white-space: nowrap;
          }

          .home-buttons {
            /* When buttons are horizontal (desktop), increase spacing */
            gap: 2em;
            flex-direction: row;
            justify-content: center;
            align-items: center;
          }

          /* Center home content vertically at desktop and nudge title slightly lower */
          .home-content {
            /* Make the content take a large portion of the viewport and center children */
            min-height: 60vh;
            justify-content: center;
            padding-bottom: 0;
            /* Nudge the whole content up slightly using margin instead of transform */
            margin-top: -5vh;
          }

          /* Nudge the title slightly lower for visual balance */
          .home-title {
            margin-top: 0.5rem;
          }

          .home-buttons .btn-8bit {
            width: auto;
            max-width: none;
            margin-left: 0;
            margin-right: 0;
            min-width: 140px;
            flex: 0 0 auto;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;
