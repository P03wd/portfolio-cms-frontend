import { useState } from "react";

function AddProject({ onProjectAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProject = {
      title,
      description,
      url,
    };

    const response = await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProject),
    });

    const data = await response.json();

    // inform parent (App.jsx)
    onProjectAdded(data.project);

    // clear form
    setTitle("");
    setDescription("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h2>Add New Project</h2>

      <input
        type="text"
        placeholder="Project title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ display: "block", marginBottom: "10px", width: "300px" }}
      />

      <textarea
        placeholder="Project description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        style={{ display: "block", marginBottom: "10px", width: "300px" }}
      />

      <input
        type="text"
        placeholder="Project URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        style={{ display: "block", marginBottom: "10px", width: "300px" }}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProject;
