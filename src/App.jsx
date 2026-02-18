import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);

  // If no user, show landing/auth page
  if (!user) return <LandingPage setUser={setUser} />;

  // Otherwise show dashboard
  return <Dashboard user={user} setUser={setUser} />;
}
