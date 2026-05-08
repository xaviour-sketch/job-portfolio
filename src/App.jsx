// App.jsx is the brains of the application
// import brings necessary components into this file 


import { useState } from "react";
// useState is a hook that allows us to manage state in a functional component.
// react is the library being used to build the UI

import ProjectList from "./components/ProjectList";
// ./--- means this is the location of the components in ProjectList.jsx file

import AddProject from "./components/AddProjects";
import SearchBar from "./components/SearchBar"; 
import initialProjects from "./data/initialProjects";
// This brings in the initial projects data from the initialProjects.js file 

import "./App.css";



// This is the main part of my app
function App() {
  const [projects, setProjects] = useState(initialProjects);
// projects is the current data
// setProjects is the function to update the data (projects state)
// useState(initialProjects) starts with default data from initialProjects.js file

  const [search, setSearch] = useState("");
// "" This is an empty string thus this stores what the user types in the search box

  const filteredProjects = projects.filter((p) =>
  // projects.filter goes through each project 
  // p is the current project being checked
  // p.title is the title of the current project
  // .toLowerCase() converts the title to lowercase for case-insensitive search
  // .includes(search.toLowerCase()) checks if the title includes the search term (also in lowercase)


    p.title.toLowerCase().includes(search.toLowerCase())
  );



  function addProject(newProject) {
// This function is used to add new data
// newProject is the data being added

    setProjects([...projects, newProject]);
    //...projects is a spread operator that copies the existing projects data
    // newProject is added to the end of the projects array
  }

  return (
    <div className="app-container"> 
      <h1>Welcome to IdeaMart official website</h1>
      <p>Discover our innovative projects and share your ideas with us!</p>
      <p>Use the search bar to find specific projects or add your own project to our collection.</p>

      <SearchBar setSearch={setSearch} />

      <AddProject addProject={addProject} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;