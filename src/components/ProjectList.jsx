import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
// { projects } receives data from App.jsx file

  return (
    <div>
      {projects.map((p) => (
        // goes through each project one by one
        <ProjectCard key={p.id} project={p} />
        //sends esach project to ProjectCard.jsx to display it
      ))}
    </div>
  );
}

export default ProjectList;