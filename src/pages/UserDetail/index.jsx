import { useParams, useNavigate } from "react-router-dom";
import { useUsers } from "../../context/UserContext";
import "./index.css";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = useUsers();

  const user = users.find((u) => u.id === Number(id));

  if (!user) return <p>User not found</p>;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>Go Back</button>

      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company.name}</p>
      <p>Website: {user.website}</p>
    </div>
  );
}

export default UserDetail;