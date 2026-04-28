import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    let updated = [...users];

    if (search) {
      updated = updated.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortOrder === "asc") {
      updated.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === "desc") {
      updated.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredUsers(updated);
  }, [search, sortOrder, users]);

  return (
    <UserContext.Provider
      value={{
        users,
        filteredUsers,
        loading,
        error,
        search,
        setSearch,
        sortOrder,
        setSortOrder,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);