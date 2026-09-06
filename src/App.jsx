import { useState } from "react";
import { CheckCircle2, FileText, Plus, Sparkles, X } from "lucide-react";
import "./App.css";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [task, setTask] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() && !description.trim()) return;

    const newTask = [...task];
    newTask.push({ title: title.trim() || "Untitled note", description: description.trim() });
    setTask(newTask);

    setTitle("");
    setDescription("");
  };

  const deleteTask = (idx) => {
    const newTask = [...task];
    newTask.splice(idx, 1);
    setTask(newTask);
  };

    return (
      <main className="app-shell">
        <header className="topbar">
          <div className="brand"><span className="brand-mark"><Sparkles size={17} /></span> memo</div>
          <div className="topbar-status"><span className="status-dot" /> Your quiet corner for ideas</div>
        </header>

        <div className="workspace">
          <section className="composer-panel">
            <div className="eyebrow"><span>01</span> Capture a thought</div>
            <h1 className="h1" >Make room for<br /><em>what matters.</em></h1>
            <p className="intro">A small place for the big ideas, passing thoughts, and everything in between.</p>

            <form onSubmit={handleSubmit} className="note-form">
              <label htmlFor="note-title">Title</label>
              <input id="note-title" type="text" placeholder="Give it a name..." value={title} onChange={(e) => setTitle(e.target.value)} />
              <label htmlFor="note-description">Your thought</label>
              <textarea id="note-description" placeholder="Write freely here..." value={description} onChange={(e) => setDescription(e.target.value)} />
              <button className="add-button" type="submit"><Plus size={19} /> Add to your notes</button>
            </form>

            <div className="composer-footer"><CheckCircle2 size={16} /> Nothing is saved anywhere but here.</div>
          </section>

          <section className="notes-panel">
            <div className="notes-heading">
              <div><div className="eyebrow"><span>02</span> Your collection</div><h2>Recent notes <small>{String(task.length).padStart(2, "0")}</small></h2></div>
              <FileText className="heading-icon" size={30} strokeWidth={1.5} />
            </div>
            {task.length === 0 ? (
              <div className="empty-state"><div className="empty-icon"><FileText size={27} /></div><h3>Your page is clear.</h3><p>Start with a thought on the left.<br />It will find a home here.</p></div>
            ) : (
              <div className="notes-grid">
                {task.map((elem, idx) => (
                  <article key={idx} className={`note-card note-color-${idx % 4}`}>
                    <button onClick={() => deleteTask(idx)} className="delete-button" aria-label={`Delete ${elem.title}`}><X size={17} /></button>
                    <span className="note-number">{String(idx + 1).padStart(2, "0")}</span>
                    <h3>{elem.title}</h3><p>{elem.description || "A note waiting for more detail."}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
  );
};

export default App;
