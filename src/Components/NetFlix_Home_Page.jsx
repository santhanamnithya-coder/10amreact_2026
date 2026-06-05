import React from "react";
import "../App.css";

function App() {
  const profiles = [
    {
      name: "Nithya",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png",
    },
    {
      name: "Kids",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png",
    },
    {
      name: "Guest",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png",
    },
  ];

  return (
    <div className="container">
      <h1>Who's watching?</h1>

      <div className="profiles">
        {profiles.map((profile, index) => (
          <div key={index} className="profile">
            <img src={profile.image} alt={profile.name} />
            <p>{profile.name}</p>
          </div>
        ))}
      </div>

      <button className="manage-btn">Manage Profiles</button>
    </div>
  );
}

export default App;