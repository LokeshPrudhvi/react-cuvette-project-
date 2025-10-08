import React, { useState, useEffect } from "react";
import CreateNewGroup from "./CreateNewGroup";
import NotesDetailView from "./NotesDetailView";
import welcomeImg from "./assets/images/image.png";
import plusImg from "./assets/images/plus.png";
import "./app.css";

const avatarColors = {
  color1: "#B38BFA",
  color2: "#FF79F2",
  color3: "#43E6FC",
  color4: "#F19576",
  color5: "#0047FF",
  color6: "#6691FF",
};

export default function PocketNotesApp() {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [notes, setNotes] = useState([]);
  const [isMobileView, setIsMobileView] = useState(false);

  const STORAGE_KEYS = { PROJECTS: "pocketNotes_projects", NOTES: "pocketNotes_notes" };

  useEffect(() => {
    const savedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (savedProjects) setProjects(JSON.parse(savedProjects));
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  useEffect(() => {
    const updateView = () => setIsMobileView(window.innerWidth <= 768);
    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  const getInitials = (name) => {
    if (!name) return "";
    const words = name.trim().split(" ");
    return words.length === 1 ? words[0][0].toUpperCase() : (words[0][0] + words[1][0]).toUpperCase();
  };

  const handleCreateGroup = (groupData) => {
    const newProject = {
      id: projects.length ? Math.max(...projects.map((p) => p.id)) + 1 : 1,
      name: groupData.name,
      initials: getInitials(groupData.name),
      color: avatarColors[groupData.color] || avatarColors.color1,
    };
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updatedProjects));
    setSelectedGroup(newProject);
  };

  const handleAddNote = (noteData) => {
    const updatedNotes = [...notes, noteData];
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(updatedNotes));
  };

  return (
    <div className="app-container">
      <aside className={`sidebar ${isMobileView && selectedGroup ? "mobile-hidden" : ""}`}>
        <header className="sidebar-header">
          <h1>Pocket Notes</h1>
        </header>
        <div className="notes-list">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`note-item ${selectedGroup?.id === project.id ? "selected" : ""}`}
              onClick={() => setSelectedGroup(project)}
            >
              <div className="note-avatar" style={{ backgroundColor: project.color }}>
                <span className="note-initials">{project.initials}</span>
              </div>
              <span className="note-name">{project.name}</span>
            </div>
          ))}
        </div>
        <div className="add-button-container">
          <button className="add-button" onClick={() => setIsModalOpen(true)}>
            <img src={plusImg} alt="Add Group" style={{ width: 18, height: 18 }} />
          </button>
        </div>
      </aside>

      <main className={`main-content ${isMobileView && !selectedGroup ? "mobile-hidden" : ""}`}>
        {selectedGroup ? (
          <NotesDetailView
            selectedGroup={selectedGroup}
            notes={notes}
            onAddNote={handleAddNote}
            onBack={() => setSelectedGroup(null)}
            isMobileView={isMobileView}
          />
        ) : (
          <div className="welcome-container">
            <div className="welcome-image-placeholder">
              <img src={welcomeImg} alt="Welcome" />
            </div>
            <h2>Welcome to Pocket Notes</h2>
            <p>Select a group or create a new one to start taking notes. Your notes will appear here and you can easily access them anytime.</p>
          </div>
        )}
      </main>

      <CreateNewGroup
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateGroup={handleCreateGroup}
      />
    </div>
  );
}
