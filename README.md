Project IdeaMart Portfolio App

 Description

This is a simple React Single Page Application (SPA) that allows users to:

* View a list of projects
* Add new projects
* Search projects by title

All updates happen instantly without reloading the page.



Features

*  Display projects
*  Add new projects
*  Search/filter projects
*  Instant updates (no page refresh)
*  Styled using simple CSS


Project Structure

src/
│
├── App.jsx
├── main.jsx
│
├── components/
│   ├── ProjectList.jsx
│   ├── ProjectCard.jsx
│   ├── AddProjects.jsx
│   ├── SearchBar.jsx
│
├── data/
│   └── initialProjects.js
│
├── App.css




 How It Works

* **App.jsx** manages all data using React state
* **ProjectList** displays all projects
* **ProjectCard** shows individual project details
* **AddProjects** allows users to add new projects
* **SearchBar** filters projects based on user input


Technologies Used

- React (Vite)
- JavaScript (ES6)
- CSS



How to Run

    1. Install dependencies:

   ```
   npm install
   ```

    2. Start the development server:

   npm run dev

    3. Open in browser:

    http://localhost:5175/




Future Improvements

* Add delete/edit functionality
* Store data using localStorage or database
* Improve UI design


Author

Alvin Muthee

