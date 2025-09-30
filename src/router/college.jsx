import { Link, NavLink, Outlet } from "react-router";




function College(){
    return (
        <div  className="college"style={{textAlign:"center"}}>
            <h1>College page</h1>
            <h2><Link to="/"> Go Back to Home</Link></h2>
            <NavLink className="link" to="">Student</NavLink>
            <NavLink className="link" to="department">Departments</NavLink>
            <NavLink className="link" to="collegeDetail">College Details</NavLink>
            <Outlet/>
            
        </div>
    );
}
export default College;