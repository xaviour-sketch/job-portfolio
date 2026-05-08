function SearchBar({ setSearch }) {
    // setSearch is a function passed down from App component to update the search state in App
  return (
    <input className="search-imput"
      placeholder="Search projects..."
      onChange={(e) => setSearch(e.target.value)}
        // onChange is an event handler that triggers when the user types in the search box
    />
  );
}

export default SearchBar;