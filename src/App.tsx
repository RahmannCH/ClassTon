import { useState } from "react";
import { currentProfile, touch } from "./lib/storage";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Learn from "./pages/Learn";
import Playground from "./pages/Playground";
import Guru from "./pages/Guru";

type View = "landing" | "onboarding" | "learn" | "playground" | "guru";

export default function App() {
  const [view, setView] = useState<View>(currentProfile() ? "learn" : "landing");
  const me = currentProfile();

  function enter() {
    touch();
    setView(me?.role === "guru" ? "guru" : "learn");
  }

  if (view === "landing") return <Landing onStart={me ? enter : () => setView("onboarding")} />;
  if (view === "onboarding") return <Onboarding onDone={enter} />;
  if (view === "learn") return <Learn />;
  if (view === "playground") return <Playground />;
  return <Guru />;
}
