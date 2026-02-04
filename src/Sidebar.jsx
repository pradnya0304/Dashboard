function Sidebar({ setPage }) {
  return (
    <div className="sidebar">

      <h4>Admire</h4>

      <ul>
        <li onClick={() => setPage("dashboard")}>Dashboard</li>
        <li onClick={() => setPage("tables")}>Tables</li>
      </ul>

    </div>
  );
}

export default Sidebar;
