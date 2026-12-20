import { useState } from "react";
import MediaControls from "./components/MediaControls";
import AnimatedRoutes from "./components/AnimatedRoutes"; // routes
import "./App.css";

export default function App() {
  const [mediaMuted, setMediaMuted] = useState(false);

  return (
    <>
      <MediaControls
        muted={mediaMuted}
        onToggleMuted={() => setMediaMuted((value) => !value)}
      />
      <AnimatedRoutes mediaMuted={mediaMuted} sfxMuted={mediaMuted}/>
    </>
  );
}
