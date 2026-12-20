import { useState, useEffect, useRef } from "react";
import BackgroundVideo from "../../components/BackgroundVideo";
import MobileBackButton from "../../components/MobileBackButton";
import { usePersonaSfx } from "../../lib/usePersonaSfx";
import { useSafeBackNavigation } from "../../lib/useSafeBackNavigation";
import "./style.css";

// data
import {
  ALL_LINKS,
  PROJECTS_DATA,
  SOCIAL_LINKS,
} from "../../lib/portfolioData";

// asset
import char1 from "../../assets/char1.png";
import char2 from "../../assets/char2.png";
import char3 from "../../assets/char3.png";
import bgVideo from "../../assets/main3.optimized.mp4";
import icon1 from "../../assets/icon1.png";
import icon2 from "../../assets/icon2.png";
import icon3 from "../../assets/icon3.png";

const CHARS = [char1, char2, char3];

const ROLES = [
  {
    text: "LEADER",
    color: "#e8c100",
    bg: "rgba(232,193,0,0.12)",
    border: "rgba(232,193,0,0.5)",
  },
  {
    text: "PARTY",
    color: "#4a8fff",
    bg: "rgba(74,143,255,0.12)",
    border: "rgba(74,143,255,0.5)",
  },
  {
    text: "PARTY",
    color: "#4a8fff",
    bg: "rgba(74,143,255,0.12)",
    border: "rgba(74,143,255,0.5)",
  },
];

const ITEMS = [
  {
    id: "profiles",
    label: "SOCIAL PROFILES",
    handle: "@wal-z1",
    href: SOCIAL_LINKS[0].href,
    icon: "DEV",
    barIcon: icon1,
    entries: SOCIAL_LINKS,
    counts: SOCIAL_LINKS.map(() => "OPEN"),
    newBars: [0, 1],
    stats: [
      { tag: "ALL", value: String(SOCIAL_LINKS.length), color: "#9147ff" },
      { tag: "TYPE", value: "SOCIAL", color: "#bf94ff" },
    ],
  },
  {
    id: "projects",
    label: "PROJECT LINKS",
    handle: "@projects",
    href: PROJECTS_DATA[0] ? PROJECTS_DATA[0].liveUrl : "",
    icon: "PRJ",
    barIcon: icon2,
    entries: PROJECTS_DATA?.map((item) => ({
      label: item.title,
      href: item.liveUrl,
    })),
    counts: PROJECTS_DATA?.map(() => "OPEN"),
    newBars: [0, 3, 5],
    stats: [
      { tag: "ALL", value: String(PROJECTS_DATA.length), color: "#e1306c" },
      { tag: "TYPE", value: "PROJECT", color: "#f77737" },
    ],
  },
  {
    id: "all",
    label: "ALL LINKS",
    handle: "@portfolio",
    href: ALL_LINKS[0].href,
    icon: "LNK",
    barIcon: icon3,
    entries: ALL_LINKS,
    counts: ALL_LINKS.map(() => "OPEN"),
    newBars: [0, 2, 4],
    stats: [
      { tag: "ALL", value: String(ALL_LINKS.length), color: "#00f2ea" },
      { tag: "TYPE", value: "MIXED", color: "#ff0050" },
    ],
  },
].map((item) => ({
  ...item,
  links: item.entries.map((entry) => entry.href),
  bars: item.entries.length,
}));

export default function Socials({ mediaMuted = true, sfxMuted = true }) {
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [activeInfoBar, setActiveInfoBar] = useState(0);
  const [focus, setFocus] = useState("left"); // "left" | "right"
  const { goBack } = useSafeBackNavigation("/");
  const { playHover, playConfirm, playBack, playInvalid } = usePersonaSfx({
    muted: sfxMuted,
  });
  const infoRowRefs = useRef([]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveInfoBar(0);
    infoRowRefs.current = [];
  }, [active]);

  useEffect(() => {
    const onKey = (e) => {
      const key = e.key.toLowerCase();
      const barCount = ITEMS[active].bars;

      if (focus === "left") {
        if (e.key === "ArrowUp" || key === "w" || key === "z") {
          playHover();
          setActive((i) => Math.max(0, i - 1));
          setActiveInfoBar(0);
        }
        if (e.key === "ArrowDown" || key === "s") {
          playHover();
          setActive((i) => Math.min(ITEMS.length - 1, i + 1));
          setActiveInfoBar(0);
        }
        if (e.key === "ArrowRight" || key === "d") {
          playHover();
          setFocus("right");
          setActiveInfoBar(0);
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playHover();
          setFocus("right");
          setActiveInfoBar(0);
        }
      } else {
        if (e.key === "ArrowUp" || key === "w" || key === "z") {
          playHover();
          setActiveInfoBar((i) => Math.max(0, i - 1));
        }
        if (e.key === "ArrowDown" || key === "s") {
          playHover();
          setActiveInfoBar((i) => Math.min(barCount - 1, i + 1));
        }
        if (e.key === "ArrowLeft" || key === "a" || key === "q") {
          playHover();
          setFocus("left");
        }
        if (e.key === "ArrowRight" || key === "d") {
          playInvalid();
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (!ITEMS[active].links[activeInfoBar]) {
            playInvalid();
            return;
          }
          playConfirm();
          const target = ITEMS[active].links[activeInfoBar];
          const href = /^(https?:\/\/|mailto:)/.test(target)
            ? target
            : `https://${target}`;
          window.open(href, "_blank");
        }
      }
      if (
        ((e.key === "ArrowLeft" || key === "a" || key === "q") &&
          focus === "left") ||
        e.key === "Escape" ||
        e.key === "Backspace"
      ) {
        playBack();
        goBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    active,
    goBack,
    focus,
    activeInfoBar,
    playHover,
    playConfirm,
    playBack,
    playInvalid,
  ]);

  useEffect(() => {
    if (focus !== "right") return;
    const row = infoRowRefs.current[activeInfoBar];
    if (!row) return;
    row.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focus, activeInfoBar, active]);

  return (
    <div id="menu-screen">
      <BackgroundVideo src={bgVideo} muted={mediaMuted} />
      <MobileBackButton onBeforeBack={playBack} label="Back" />
      <div className="sc-root" role="navigation">
        {ITEMS.map((item, i) => (
          <div
            key={item.id}
            className={`sc-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            onClick={() => {
              if (active !== i) playConfirm();
              else playHover();
              setActive(i);
              setFocus("left");
              setActiveInfoBar(0);
            }}
            onMouseEnter={() => {
              playHover();
              setActive(i);
            }}
          >
            <div className="sc-bar-red" />
            <div className="sc-bar">
              <img className="sc-char" src={CHARS[i]} alt="" />
              <div className="sc-bar-fill" />
              <div className="sc-bar-shade" />
              <div className="sc-bar-content">
                <div className="sc-role">{ROLES[i].text}</div>
                <div className="sc-main">
                  <div className="sc-main-top">
                    <div className="sc-icon">{item.icon}</div>
                    <div className="sc-label">{item.label}</div>
                  </div>
                </div>
                <div className="sc-stats">
                  {item.stats.map((s) => (
                    <div className="sc-stat" key={s.tag}>
                      <div className="sc-stat-top">
                        <span
                          className="sc-stat-tag"
                          style={{ color: s.color, borderColor: s.color }}
                        >
                          {s.tag}
                        </span>
                        <span className="sc-stat-num">{s.value}</span>
                      </div>
                      <div className="sc-stat-bars">
                        <div
                          className="sc-stat-bar-color"
                          style={{ background: s.color }}
                        />
                        <div className="sc-stat-bar-black" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mounted && (
        <div className="sc-mobile-cats" aria-label="Social categories">
          {ITEMS.map((item, i) => (
            <button
              key={`mobile-cat-${item.id}`}
              type="button"
              className={`sc-mobile-cat${active === i ? " active" : ""}`}
              onClick={() => {
                if (active !== i) playConfirm();
                else playHover();
                setActive(i);
                setActiveInfoBar(0);
                setFocus("right");
              }}
            >
              {item.icon}
            </button>
          ))}
        </div>
      )}

      {mounted && (
        <div className="sc-right-nav" key={active}>
          <span className="sc-nav-btn">&#8681;</span>
          <span className="sc-nav-label">{ITEMS[active].label}</span>
          <span className="sc-nav-btn">&#8679;</span>
        </div>
      )}

      {/* LIST */}
      {mounted && (
        <div className="sc-info-panel">
          {ITEMS[active].bars === 0 ? (
            <div className="sc-empty-state">
              <span className="sc-no-project" key="empty">
                COMMING SOON.
              </span>
            </div>
          ) : (
            Array.from({ length: ITEMS[active].bars }).map((_, i) => (
              <div
                className={`sc-info-bar-wrap${activeInfoBar === i ? " selected" : ""}`}
                key={`bar-${active}-${i}`}
                ref={(node) => {
                  infoRowRefs.current[i] = node;
                }}
                style={{ animationDelay: `${i * 50}ms` }}
                onClick={() => {
                  const target = ITEMS[active].links[i];
                  if (!target) {
                    playInvalid();
                    return;
                  }
                  playConfirm();
                  setActiveInfoBar(i);
                  setFocus("right");
                  const href = /^(https?:\/\/|mailto:)/.test(target)
                    ? target
                    : `https://${target}`;
                  window.open(href, "_blank");
                }}
                onMouseEnter={() => {
                  playHover();
                  setActiveInfoBar(i);
                  setFocus("right");
                }}
              >
                <div className="sc-info-bar">
                  <img
                    className="sc-info-bar-icon"
                    src={ITEMS[active].barIcon}
                    alt=""
                  />
                  <span className="sc-info-bar-text">
                    {ITEMS[active].entries[i].label}
                  </span>
                  <span className="sc-info-bar-box">
                    {ITEMS[active].links[i] ? "VIEWS" : "N/A"}
                  </span>
                  <span className="sc-info-bar-count">
                    {ITEMS[active].links[i] ? ITEMS[active].counts[i] : "---"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className={`sc-footer${mounted ? " mounted" : ""}`}>
        <div className="sc-footer-row">
          <span className="sc-footer-key">W/S or ↑↓</span>
          <span>SELECT CATEGORY OR ITEM</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">ENTER/SPACE</span>
          <span>MOVE TO RIGHT / OPEN SELECTED</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">A/Q</span>
          <span>BACK</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">ESC</span>
          <span>BACK</span>
        </div>
      </div>
    </div>
  );
}
