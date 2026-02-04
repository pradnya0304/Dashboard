import { useState } from "react";

function Form({ rows, setRows, setPage }) {

  const [name,setName]=useState("");
  const [text,setText]=useState("");

  const submit=()=>{
    setRows([...rows,{name,text}]);
    setPage("tables");
  };

  return (
    <div className="p-4">

      <h5>Basic Element Form</h5>

      <input className="form-control mb-3" placeholder="Name"
      onChange={(e)=>setName(e.target.value)} />

      <input className="form-control mb-3" placeholder="Text"
      onChange={(e)=>setText(e.target.value)} />

      <button className="btn btn-info" onClick={submit}>Submit</button>

    </div>
  );
}

export default Form;
