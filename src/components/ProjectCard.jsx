function ProjectCard({ project }) {

// receives one project from ProjectList.jsx file

  return (
    <div className="card">
    <h3>{project.title}</h3>
    {/* {} inserts JS code into HTML */}
    <p>{project.desc}</p>
    {/* displays the description */}
    </div>
  );
}

export default ProjectCard;