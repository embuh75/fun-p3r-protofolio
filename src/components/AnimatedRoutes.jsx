import { AnimatePresence } from "framer-motion";
import { Routes, Route, useLocation } from "react-router-dom";
import PageTransition from "./PageTransition";

// asset
import main2 from "./../assets/main2.optimized.mp4";

// pages
import MenuScreen from "../pages/MenuScreen";
import AboutMe from "../pages/AboutMe";
import ResumePage from "../pages/ResumePage";
import Socials from "../pages/Socials"

export default function AnimatedRoutes({ mediaMuted, sfxMuted }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <MenuScreen mediaMuted={mediaMuted} sfxMuted={sfxMuted} />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition variant="about">
              <AboutMe mediaMuted={mediaMuted} sfxMuted={sfxMuted} />
            </PageTransition>
          }
        />
        <Route
          path="/resume"
          element={
            <PageTransition>
              <ResumePage
                src={main2}
                mediaMuted={mediaMuted}
                sfxMuted={sfxMuted}
              />
            </PageTransition>
          }
        />
        <Route
          path="/socials"
          element={
            <PageTransition variant="socials">
              <Socials mediaMuted={mediaMuted} sfxMuted={sfxMuted} />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
