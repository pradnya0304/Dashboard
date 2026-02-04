function Tables({ rows, setPage }) {

  return (
    <div className="p-4">

      <div className="d-flex justify-content-between mb-3">
        <h5>About Us Details</h5>
        <div className="form-btn" onClick={()=>setPage("form")}>Form</div>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Name</th>
            <th>Text</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{r.name}</td>
              <td>{r.text}</td>
              <td>-</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Tables;
