import React, { useState } from "react";
import sendpng from "./assets/images/send.png";
import bluesendpng from "./assets/images/sendblue.png";

import "./NotesDetailView.css";

export default function NotesDetailView({
  selectedGroup,
  notes = [],
  onAddNote,
  onBack,
  isMobileView,
}) {
  const [newNote, setNewNote] = useState("");

  const handleSubmit = () => {
    if (newNote.trim() && onAddNote) {
      const now = new Date();
      const noteData = {
        id: Date.now(),
        text: newNote.trim(),
        timestamp: now,
        groupId: selectedGroup.id,
      };
      onAddNote(noteData);
      setNewNote("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const day = date.getDate();
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    const minutesStr = minutes < 10 ? "0" + minutes : minutes;
    return {
      date: `${day} ${month} ${year}`,
      time: `${hours}:${minutesStr} ${ampm}`,
    };
  };

  if (!selectedGroup) return null;

  const groupNotes = notes.filter((note) => note.groupId === selectedGroup.id);

  return (
    <div className="detail-container">
      <div className="detail-header">
        {isMobileView && onBack && (
          <button className="back-button" onClick={onBack}>
            <img
              src="./assets/images/back-arrow.png"
              alt="Back"
              style={{ width: 24, height: 24 }}
            />
          </button>
        )}
        <div
          className="detail-avatar"
          style={{ backgroundColor: selectedGroup.color }}
        >
          {selectedGroup.initials}
        </div>
        <h2 className="detail-group-name">{selectedGroup.name}</h2>
      </div>

      <div className="notes-area">
        {groupNotes.map((note) => {
          const { date, time } = formatTimestamp(note.timestamp);
          return (
            <div key={note.id} className="note-card">
              <p className="note-text">{note.text}</p>
              <div className="note-timestamp">
                <span>{date}</span>
                <div className="timestamp-dot"></div>
                <span>{time}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            className="textarea"
            placeholder="Enter your text here........."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="send-button" onClick={handleSubmit}>
            <img
              src={newNote.trim() ? bluesendpng : sendpng}
              alt="Send"
              style={{ width: 28, height: 28 }}
            />
          </button>
        </div>
      </div>
    </div>
  );  
}
