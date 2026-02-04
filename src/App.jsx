import React, {useState} from "react"
import person from "./assets/person-f-3.webp";

// import DemoProps from "./DemoProps";
// import MyCount from "./MyCount";
// import Cards from "./Cards";
// import Practice from "./Practice"
import Message from "./Message"
import Sidebar from "./Sidebar"
import Header from "./Header"
import Dashboard from "./Dashboard"
import Form from "./Form"
import Tables from "./Tables"
import './App.css'
//import SimpleDropdown from "./SimpleDropdown";
//import MyCard from "./MyCard";

function App() {
   const [page, setPage] = useState('dashboard')
   const [rows, setRows] = useState([]);
  // const brand = { brandname: "Dell", color: "gray" };
    
  return (
   <>
   {/* <MyCard
        img={person}
        name="Rahul Sharma"
        company="TCS"
        role="Frontend Developer"
        email="rahul@tcs.com"
      />

      <MyCard
        img="https://via.placeholder.com/100"
        name="Anita Patel"
        company="Infosys"
        role="Backend Developer"
        email="anita@infosys.com"
      />

      <MyCard
        img="https://via.placeholder.com/100"
        name="Amit Verma"
        company="Wipro"
        role="UI Designer"
        email="amit@wipro.com"
      /> */}
  
      {/* <SimpleDropdown/> */}
      <div className="app">
      <Sidebar setPage={setPage} />

      <div className="main">
        <Header />

        {page === "dashboard" && <Dashboard />}

        {page === "tables" && (
          <Tables rows={rows} setPage={setPage} />
        )}

        {page === "form" && (
          <Form setRows={setRows} rows={rows} setPage={setPage} />
        )}
      </div>
    </div>




    {/* <DemoProps info={brand} />
    <MyCount /> */}
    {/* <Cards/> */}
     {/* <div className="layout">
      <Sidebar setPage={setPage} />

      <div className="content">
        {page === 'dashboard' && <Dashboard />}
      </div>
    </div>  */}
   
    {/* <Practice/>
    <Message/>  */}
   </>
  );
}

export default App;
