import "./index.css";

function Pagination({ usersPerPage, totalUsers, paginate, currentPage }) {
  const pages = [];

  for (let i = 1; i <= Math.ceil(totalUsers / usersPerPage); i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((num) => (
        <button
          key={num}
          onClick={() => paginate(num)}
          className={currentPage === num ? "active" : ""}
        >
          {num}
        </button>
      ))}
    </div>
  );
}

export default Pagination;