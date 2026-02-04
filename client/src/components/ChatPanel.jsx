import React from "react";

const messages = [
  {
    id: "msg-1",
    sender: "Alex",
    body: "Morning! We can lock in the brunch spot.",
    time: "09:41 AM",
    mine: false
  },
  {
    id: "msg-2",
    sender: "You",
    body: "Perfect. I'll book the table and send the invite.",
    time: "09:43 AM",
    mine: true
  },
  {
    id: "msg-3",
    sender: "Alex",
    body: "Adding the photo carousel for the venue!",
    time: "09:45 AM",
    mine: false
  }
];

const ChatPanel = () => {
  return (
    <main className="chat">
      <header className="chat__header">
        <div>
          <p className="chat__title">Weekend Plans</p>
          <p className="chat__status">4 members · End-to-end secured</p>
        </div>
        <div className="chat__actions">
          <button className="ghost">Call</button>
          <button className="ghost">Video</button>
          <button className="ghost">Details</button>
        </div>
      </header>

      <section className="chat__feed">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.mine ? "message--mine" : ""}`}
          >
            <div className="message__bubble">
              <p className="message__body">{message.body}</p>
              <span className="message__time">{message.time}</span>
            </div>
          </div>
        ))}
      </section>

      <footer className="chat__composer">
        <button className="ghost">+</button>
        <input placeholder="Write a message..." />
        <button className="pill">Send</button>
      </footer>
    </main>
  );
};

export default ChatPanel;
