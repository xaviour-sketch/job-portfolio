import { useState } from "react";

function AddProject({ addProject }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

// stores the new project title and description that the user types in the input fields

  function handleSubmit(e) {
    // e is an event representing the form submission
    e.preventDefault();
    //stops page reloading when updated

    addProject({
      id: Date.now(),
      title,
      desc
    
      // Creates an new project and sends it to App through the addProject function
    });

    setTitle("");
    setDesc("");

    // Resets the input fields to empty after submission
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProject;