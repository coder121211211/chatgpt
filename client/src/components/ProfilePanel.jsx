import React from "react";

const ProfilePanel = () => {
  return (
    <aside className="profile">
      <div className="profile__card">
        <div className="profile__avatar">JG</div>
        <h2>Jordan Green</h2>
        <p className="profile__role">@jordangreen</p>
        <div className="profile__stats">
          <div>
            <span className="profile__stat">128</span>
            <span className="profile__label">Connections</span>
          </div>
          <div>
            <span className="profile__stat">36</span>
            <span className="profile__label">Rooms</span>
          </div>
          <div>
            <span className="profile__stat">12</span>
            <span className="profile__label">Shared media</span>
          </div>
        </div>
        <button className="pill pill--outline">Edit profile</button>
      </div>

      <div className="profile__section">
        <h3>Story Highlights</h3>
        <div className="profile__stories">
          <div className="story">🏝️</div>
          <div className="story">🎧</div>
          <div className="story">📷</div>
          <div className="story">🌿</div>
        </div>
      </div>

      <div className="profile__section">
        <h3>Shared Media</h3>
        <div className="profile__media">
          <div className="media"></div>
          <div className="media"></div>
          <div className="media"></div>
          <div className="media"></div>
        </div>
      </div>
    </aside>
  );
};

export default ProfilePanel;
