import React, { useState, useEffect } from "react";
import "./CreateNewGroup.css";

const colorOptions = [
  { name: "color1", value: "#B38BFA" },
  { name: "color2", value: "#FF79F2" },
  { name: "color3", value: "#43E6FC" },
  { name: "color4", value: "#F19576" },
  { name: "color5", value: "#0047FF" },
  { name: "color6", value: "#6691FF" },
];

export default function CreateNewGroup({ isOpen, onClose, onCreateGroup }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("colour1");
  const [initials, setInitials] = useState("");

  useEffect(() => {
    if (!name.trim()) {
      setInitials("");
      return;
    }

    const words = name.trim().split(" ");
    if (words.length === 1) {
      setInitials(words[0][0].toUpperCase());
    } else {
      setInitials((words[0][0] + words[1][0]).toUpperCase());
    }
  }, [name]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    onCreateGroup({ name, initials, color });
    setName("");
    setColor("colour1");
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("overlay")) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={handleOverlayClick}>
      <div className="content">
        <div className="header">
          <h2 className="title">Create New Group</h2>
        </div>

        <div className="form-group">
          <label className="form-label">Group Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter group name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Choose Color</label>
          <div className="color-options">
            {colorOptions.map((c) => (
              <div
                key={c.name}
                className={`color-option ${color === c.name ? "selected" : ""}`}
                style={{ backgroundColor: c.value }}
                onClick={() => setColor(c.name)}
              ></div>
            ))}
          </div>
        </div>

        <div className="actions">
          <button className="btn" onClick={handleSubmit}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}