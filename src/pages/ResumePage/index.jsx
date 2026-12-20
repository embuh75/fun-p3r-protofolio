import { useEffect, useMemo, useRef, useState } from "react";
import { usePersonaSfx } from "../../lib/usePersonaSfx";
import { useSafeBackNavigation } from "../../lib/useSafeBackNavigation";
import BackgroundVideo from "../../components/BackgroundVideo";
import MobileBackButton from "../../components/MobileBackButton";
import "./style.css"

// data
import {
  TIMELINE_EVENTS,
  SKILLS_DATA,
  SKILL_DETAILS,
  PROJECTS_DATA,
} from "../../lib/portfolioData";

const EVENT_ROWS = TIMELINE_EVENTS.map((event) => ({
  title: event.title,
  meta: `${event.category} - ${event.timetext}`,
  description: event.text,
}));

const SKILL_ROWS = SKILLS_DATA.map((skill) => ({
  title: skill.title,
  meta: skill.description,
  description:
    SKILL_DETAILS[skill.title] ||
    `${skill.title} applied in practical ${skill.description.toLowerCase()} workflows.`,
}));

const PROJECT_ROWS = PROJECTS_DATA.map((project) => ({
  title: project.title,
  meta: "Open Link",
  description: project.description,
  href: project.liveUrl,
}));

const SECTIONS = [
  {
    id: "events",
    title: "Event List",
    subtitle: "Timeline With Dates",
    rows: EVENT_ROWS,
  },
  {
    id: "skills",
    title: "Skills",
    subtitle: "Technical And Creative Stack",
    rows: SKILL_ROWS,
  },
  {
    id: "projects",
    title: "Projects",
    subtitle: "Open Project Links",
    rows: PROJECT_ROWS,
  },
];

export default function ResumePage({
  src,
  mediaMuted = true,
  sfxMuted = true,
}) {
  const { goBack } = useSafeBackNavigation("/");
  const [activeSection, setActiveSection] = useState(0);
  const [activeRow, setActiveRow] = useState(0);
  const navContainerRef = useRef(null);
  const rowsContainerRef = useRef(null);
  const sectionButtonRefs = useRef([]);
  const rowButtonRefs = useRef([]);
  const { playHover, playConfirm, playBack } = usePersonaSfx({
    muted: sfxMuted,
  });

  const section = SECTIONS[activeSection];
  const rows = section.rows;
  const selectedRow = rows[activeRow] ?? rows[0];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveRow(0);
  }, [activeSection]);

  useEffect(() => {
    const target = sectionButtonRefs.current[activeSection];
    if (!target || !navContainerRef.current) return;
    target.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
  }, [activeSection]);

  useEffect(() => {
    const target = rowButtonRefs.current[activeRow];
    if (!target || !rowsContainerRef.current) return;
    target.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
  }, [activeSection, activeRow]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (e.key === "ArrowUp" || key === "w" || key === "z") {
        playHover();
        setActiveSection((value) => Math.max(0, value - 1));
      }

      if (e.key === "ArrowDown" || key === "s") {
        playHover();
        setActiveSection((value) => Math.min(SECTIONS.length - 1, value + 1));
      }

      if (e.key === "ArrowLeft" || key === "a" || key === "q") {
        playHover();
        setActiveRow((value) => Math.max(0, value - 1));
      }

      if (e.key === "ArrowRight" || key === "d") {
        playHover();
        setActiveRow((value) => Math.min(rows.length - 1, value + 1));
      }

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (selectedRow?.href) {
          playConfirm();
          window.open(selectedRow.href, "_blank");
        }
      }

      if (e.key === "Escape" || e.key === "Backspace") {
        playBack();
        goBack();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goBack, playConfirm, playHover, playBack, rows.length, selectedRow]);

  const helperText = useMemo(() => {
    if (section.id === "projects") {
      return "Select a project row and press Enter to open the link.";
    }
    if (section.id === "events") {
      return "Event timeline is unified here with dates and full details.";
    }
    return "Skills list comes from the original portfolio dataset.";
  }, [section.id]);

  return (
    <div id="menu-screen" className="resume-root">
      <BackgroundVideo src={src} muted={mediaMuted} />
      <MobileBackButton onBeforeBack={playBack} label="Back" />

      <div className="resume-shell">
        <aside
          className="resume-nav"
          aria-label="Resume sections"
          ref={navContainerRef}
        >
          <h2 className="resume-nav-title">Resume</h2>
          <div className="resume-nav-list">
            {SECTIONS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                ref={(el) => {
                  sectionButtonRefs.current[index] = el;
                }}
                className={`resume-nav-card${activeSection === index ? " active" : ""}`}
                onMouseEnter={() => {
                  playHover();
                  setActiveSection(index);
                }}
                onClick={() => {
                  playConfirm();
                  setActiveSection(index);
                }}
              >
                <div className="resume-nav-card-title">{item.title}</div>
                <div className="resume-nav-card-subtitle">{item.subtitle}</div>
              </button>
            ))}
          </div>
        </aside>

        <section className="resume-panel" aria-live="polite">
          <header className="resume-panel-head">
            <h3 className="resume-panel-title">{section.title}</h3>
            <p className="resume-panel-subtitle">{section.subtitle}</p>
          </header>

          <div className="resume-rows" ref={rowsContainerRef}>
            {rows.map((row, index) => (
              <button
                key={`${section.id}-${row.title}-${index}`}
                type="button"
                ref={(el) => {
                  rowButtonRefs.current[index] = el;
                }}
                className={`resume-row${activeRow === index ? " focused" : ""}`}
                onMouseEnter={() => {
                  playHover();
                  setActiveRow(index);
                }}
                onClick={() => {
                  setActiveRow(index);
                  if (row.href) {
                    playConfirm();
                    window.open(row.href, "_blank");
                  }
                }}
              >
                <div className="resume-row-main">
                  <div className="resume-row-title">{row.title}</div>
                  <div className="resume-row-meta">{row.meta}</div>
                </div>
                {row.href ? <span className="resume-row-cta">OPEN</span> : null}
              </button>
            ))}
          </div>

          <article className="resume-detail">
            <h4 className="resume-detail-title">Details</h4>
            <p className="resume-detail-text">
              {selectedRow?.description || "No details available."}
            </p>
          </article>

          <p className="resume-helper">{helperText}</p>
        </section>
      </div>
    </div>
  );
}
