import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSafeBackNavigation } from "../../lib/useSafeBackNavigation";
import { usePersonaSfx } from "../../lib/usePersonaSfx";
import BackgroundVideo from "../../components/BackgroundVideo";
import MobileBackButton from "../../components/MobileBackButton";
import "./style.css"

// data
import { SOCIAL_LINKS, PROFILE } from "../../lib/portfolioData";

// asset
import bgVideo from "../../assets/main1.optimized.mp4"
import mainm from "../../assets/avatar/ibuki.gif"

const GITHUB_LINK = SOCIAL_LINKS.find((item) => item.label === "GitHub")?.href;

export default function AboutMe({ mediaMuted = true, sfxMuted = true }) {
  const { goBack } = useSafeBackNavigation("/");
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const { playHover, playConfirm, playBack } = usePersonaSfx({
    muted: sfxMuted,
  });

  const openGithub = () => {
    if (!GITHUB_LINK) return;
    playConfirm();
    window.open(GITHUB_LINK, "_blank", "noopener,noreferrer");
  };

  const openSocialHub = () => {
    playConfirm();
    navigate("/socials");
  };

  const handleBack = () => {
    playBack();
    goBack();
  };

  const scrollPanelBy = (distance) => {
    const panel = panelRef.current;
    if (!panel) return;
    playHover();
    panel.scrollBy({ top: distance, behavior: "smooth" });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (
        e.key === "Escape" ||
        e.key === "Backspace" ||
        key === "a" ||
        key === "q"
      ) {
        e.preventDefault();
        handleBack();
        return;
      }

      if (e.key === "ArrowUp" || key === "w" || key === "z") {
        e.preventDefault();
        scrollPanelBy(-120);
        return;
      }

      if (e.key === "ArrowDown" || key === "s") {
        e.preventDefault();
        scrollPanelBy(120);
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGithub();
        return;
      }

      if (key === "l") {
        e.preventDefault();
        openSocialHub();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goBack, navigate, playBack, playConfirm, playHover]);

  return (
    <div id="menu-screen" className="about-root">
      <BackgroundVideo src={bgVideo} muted={mediaMuted} />
      <MobileBackButton onBeforeBack={playBack} label="Back" />

      <div className="about-shell">
        <aside className="about-menu">
          <h2 className="about-menu-title">About</h2>
          <div className="about-menu-sub">Profile Dossier</div>
          <div className="about-menu-hint">Keyboard Controls</div>
          <div
            className="about-controls"
            role="list"
            aria-label="About page controls"
          >
            <div className="about-control" role="listitem">
              <span className="about-control-key">W/Z/S</span>
              <span>Scroll profile panel</span>
            </div>
            <div className="about-control" role="listitem">
              <span className="about-control-key">ENTER</span>
              <span>Open GitHub</span>
            </div>
            <div className="about-control" role="listitem">
              <span className="about-control-key">L</span>
              <span>Open Social Hub</span>
            </div>
            <div className="about-control" role="listitem">
              <span className="about-control-key">A/Q/ESC</span>
              <span>Go back</span>
            </div>
          </div>
        </aside>

        <section className="about-panel" ref={panelRef}>
          <div className="about-hero">
            <img
              className="about-portrait"
              src={mainm}
              alt="Profile portrait"
            />
            <div>
              <h1 className="about-name">{PROFILE.name}</h1>
              <div className="about-tagline">{PROFILE.tagline}</div>
              <p className="about-text">{PROFILE.bio}</p>
            </div>
          </div>

          <h3 className="about-section-title">Facts About Me</h3>
          <ul className="about-facts">
            {PROFILE.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

          <h3 className="about-section-title">Links</h3>
          <div className="about-links">
            {GITHUB_LINK ? (
              <button
                type="button"
                className="about-link"
                onMouseEnter={playHover}
                onClick={openGithub}
              >
                GitHub
              </button>
            ) : null}
            <button
              type="button"
              className="about-link"
              onMouseEnter={playHover}
              onClick={openSocialHub}
            >
              Open Social Hub
            </button>
            <button
              type="button"
              className="about-link"
              onMouseEnter={playHover}
              onClick={handleBack}
            >
              Back to Menu
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
