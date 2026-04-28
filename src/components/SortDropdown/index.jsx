import { useUsers } from "../../context/UserContext";
import "./index.css";

function SortDropdown() {
  const { setSortOrder } = useUsers();

  return (
    <select
      className="sort-dropdown"
      onChange={(e) => setSortOrder(e.target.value)}
    >
      <option value="">Sort</option>
      <option value="asc">A → Z</option>
      <option value="desc">Z → A</option>
    </select>
  );
}

export default SortDropdown;