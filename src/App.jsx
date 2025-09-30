import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import './App.css'
import Home from "./router/home";
import About from "./router/about";
import Login from "./router/login";
import College from "./router/college";
import Student from "./router/student";
import Department from "./router/department";
import Collegedetail from "./router/collegeDetail";
import User from "./router/user";
import UserDetail from "./router/userDetail";
import List from "./router/list";
import Pagenotfound from "./router/pagenotfound";
import { Route, Routes } from "react-router";
import Navbar from "./router/navbar";
import { Navigate } from "react-router";

// function App() {

//   return (

//     <>
//     <Navbar />
//     {/* <Link to="/">Home</Link>
//     <Link to="/about">About</Link>
//     <Link to="/login">Login</Link> */}
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/login" element={<Login />} />
//     </Routes>

//     </>

//   );
// }

// export default App;

// function App(){
//   return(
//     <>
//     <Navbar/>
//        {/* <h1>Header Navbar </h1> */}
//        <Routes>
//      <Route path="/" element={<Home />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/login" element={<Login />} />

//          <Route path="/college" element={<College />} >
//          <Route path="student" element={<Student />} />
//          <Route path="department" element={<Department/>} />
//          <Route path="collegeDetail" element={<Collegedetail />} />
//          </Route>
//              {/* <Route path="/*" element={<Pagenotfound />} /> */}
//          {/* <Route path="/*" element={< Navigate to="/login"/>} /> */}

// </Routes>

//     </>
//   );
// }
// export default App;

// function App(){
//     return(
//       <>
//       {/* <Navbar/> */}
//       <Routes>
//          <Route element={<Navbar/>}>
//          <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/login" element={<Login />} />
//          </Route>
//          </Routes>
//          <Routes>

//            <Route path="/college" element={<College />} >
//            <Route index element={<Student />} />
//            <Route path="department" element={<Department/>} />
//            <Route path="collegeDetail" element={<Collegedetail />} />
//            </Route>
//            </Routes>
//            </>
//            );
//            }
//            export default App;

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />

        <Route path="/college" element={<College />}>
          <Route path="student" element={<Student />} />
          <Route path="department" element={<Department />} />
          <Route path="collegeDetail" element={<Collegedetail />} />
        </Route>
        <Route path="/user" element={<User />} />
        <Route path="/user/:id/:abc" element={<UserDetail />} />
        <Route path="/list" element={<List/>} />

        {/* <Route path="/*" element={<Pagenotfound />} /> */}
      </Routes>
    </>
  );
}
export default App;
