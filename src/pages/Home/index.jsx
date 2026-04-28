import { useUsers } from "../../context/UserContext";
import { useTheme } from "../../context/ThemeContext";
import { useState } from "react";
import "./index.css";

import UserCard from "../../components/UserCard";
import SearchBar from "../../components/SearchBar";
import SortDropdown from "../../components/SortDropdown";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import Pagination from "../../components/Pagination";

function Home() {
  const { filteredUsers, loading, error } = useUsers();
  const { toggleTheme, dark } = useTheme();

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4;

  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);

  const paginate = (num) => setCurrentPage(num);

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    <div className="container">
      <h1>User Dashboard</h1>

      <button onClick={toggleTheme}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="controls">
        <SearchBar />
        <SortDropdown />
      </div>

      {filteredUsers.length === 0 ? (
        <p className="no-users-found">No users found</p>
      ) : (
        <>
          <div className="grid">
            {currentUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>

          <Pagination
            usersPerPage={usersPerPage}
            totalUsers={filteredUsers.length}
            paginate={paginate}
            currentPage={currentPage}
          />
        </>
      )}
    </div>
  );
}

export default Home;