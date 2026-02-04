import { useEffect, useState } from "react";
import Login from "./login";

const API_URL = "http://localhost:5000/api/projects";

function App() {
  const [projects, setProjects] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
const [newUrl, setNewUrl] = useState("");

  const token = localStorage.getItem("token");

  const fetchProjects = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProjects(data);
  };

  useEffect(() => {
    if (token) setIsAdmin(true);
    fetchProjects();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setIsAdmin(false);
  };

  const startEdit = (project) => {
    setEditingProject(project);
    setTitle(project.title);
    setDescription(project.description);
    setUrl(project.url);
  };

  const updateProject = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/${editingProject.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, description, url }),
    });

    setEditingProject(null);
    setTitle("");
    setDescription("");
    setUrl("");
    fetchProjects();
  };

 const deleteProject = async (id) => {
  const ok = window.confirm("Are you sure you want to delete this project?");
  if (!ok) return;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    fetchProjects(); // refresh list
  } catch (err) {
    console.error("Delete failed", err);
  }
};
const addProject = async (e) => {
  e.preventDefault();

  if (!newTitle || !newDescription || !newUrl) {
    alert("All fields required");
    return;
  }

  await fetch("http://localhost:5000/api/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({
      title: newTitle,
      description: newDescription,
      url: newUrl,
    }),
  });

  setNewTitle("");
  setNewDescription("");
  setNewUrl("");

  fetchProjects();
};


  return (
    <div style={{ padding: 20 }}>
      <h1>My Portfolio Projects</h1>
{isAdmin && (
  <form onSubmit={addProject} style={{ marginBottom: 20 }}>
    <h2>Add New Project</h2>

    <input
      placeholder="Project title"
      value={newTitle}
      onChange={(e) => setNewTitle(e.target.value)}
    />
    <br />

    <input
      placeholder="Project description"
      value={newDescription}
      onChange={(e) => setNewDescription(e.target.value)}
    />
    <br />

    <input
      placeholder="Project URL"
      value={newUrl}
      onChange={(e) => setNewUrl(e.target.value)}
    />
    <br />

    <button type="submit">Add Project</button>
  </form>
)}
{isAdmin ? (
  <button onClick={logout}>Logout</button>
) : (
  <p style={{ color: "gray" }}>Viewing as Guest</p>
)}

      {!isAdmin && <Login onLogin={() => setIsAdmin(true)} />}

      {editingProject && (
        <form onSubmit={updateProject} style={{ marginTop: 20 }}>
          <h2>Edit Project</h2>

          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <br />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <br />
          <input value={url} onChange={(e) => setUrl(e.target.value)} />
          <br />

          <button type="submit">Update</button>
        </form>
      )}

      {projects.map((project) => (
        <div
          key={project.id}
          style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}
        >
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a href={project.url} target="_blank">Visit Project</a>

          {isAdmin && (
            <>
              <br /><br />
              <button onClick={() => startEdit(project)}>Edit</button>{" "}
              <button onClick={() => deleteProject(project.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
