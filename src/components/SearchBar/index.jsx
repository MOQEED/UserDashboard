import { useUsers } from "../../context/UserContext";
import "./index.css";

function SearchBar() {
  const { search, setSearch } = useUsers();

  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;