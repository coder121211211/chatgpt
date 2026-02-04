import React from "react";

const threads = [
  {
    id: "thread-1",
    name: "Weekend Plans",
    message: "Saturday brunch?",
    time: "2m"
  },
  {
    id: "thread-2",
    name: "Design Team",
    message: "Shared the new mockups.",
    time: "18m"
  },
  {
    id: "thread-3",
    name: "Maya",
    message: "Uploading the photos now.",
    time: "1h"
  }
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div>
          <p className="sidebar__title">ChatWave</p>
          <p className="sidebar__subtitle">Secure social chat</p>
        </div>
        <button className="pill">New Chat</button>
      </div>

      <div className="sidebar__search">
        <input placeholder="Search messages" />
      </div>

      <div className="sidebar__list">
        {threads.map((thread) => (
          <button key={thread.id} className="thread">
            <div className="thread__avatar">{thread.name[0]}</div>
            <div className="thread__meta">
              <div className="thread__row">
                <span className="thread__name">{thread.name}</span>
                <span className="thread__time">{thread.time}</span>
              </div>
              <p className="thread__message">{thread.message}</p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
