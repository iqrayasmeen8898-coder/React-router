import { Link } from "react-router";

 function Pagenotfound() {
    return (
      <div>
        <h1 style={{textAlign:"center"}}>page not found</h1>
        <div>
            <Link to="/">Go to home page</Link>
        </div>
        
        <img style={{width:"50%"}} src="https://http.cat/404"/>
      </div>
    );
  }
  
  export default Pagenotfound;