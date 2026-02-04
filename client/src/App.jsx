import React from "react";
import Sidebar from "./components/Sidebar.jsx";
import ChatPanel from "./components/ChatPanel.jsx";
import ProfilePanel from "./components/ProfilePanel.jsx";

const App = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <ChatPanel />
      <ProfilePanel />
    </div>
  );
};

export default App;
