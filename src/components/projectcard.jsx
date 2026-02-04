function ProjectCard({ project, onDelete, onEdit, isAdmin }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "12px",
        borderRadius: "6px",
      }}
    >
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <a href={project.url} target="_blank" rel="noreferrer">
        Visit Project
      </a>

      {isAdmin && (
        <>
          <br /><br />
          <button onClick={() => onEdit(project)}>Edit</button>{" "}
          <button
            onClick={() => onDelete(project.id)}
            style={{ background: "red", color: "white" }}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default ProjectCard;
