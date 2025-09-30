import { Link, Outlet } from "react-router";
import "./header.css";
// function Navbar(){
//     return (
//         <div>
//             <Link to="/">Home</Link>
//     <Link to="/about">About</Link>
//     <Link to="/login">Login</Link>

//         </div>
//     );
// }
// export default Navbar;
function Navbar() {
  return (
    <div>
    <div className="header">
        <div>
      <Link to="/"><h3>Logo</h3></Link>
      </div>
      <div>
        <ul>
          <li>
            <Link to="/" className="link">Home</Link>
          </li>
          {/* <br></br> */}
          <li>
            <Link to="/about" className="link">About</Link>
          </li>
          <li>
            <Link to="/login" className="link">Login</Link>
          </li>
          <li>
            <Link to="/college" className="link">College</Link>
          </li>
          <li>
            <Link to="/user" className="link">User</Link>
          </li>
          <li>
            <Link to="/user" className="link">List</Link>
          </li>
        </ul>
      </div>
    </div>
    <Outlet/>
    </div>
  
  );
}
export default Navbar;
