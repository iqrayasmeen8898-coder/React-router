
import { Link, useParams } from "react-router";
function UserDetail(){
    const paramsData=useParams();
    console.log(paramsData.id);
    return (
        <div>
            <h1>User Detail page</h1>
            <h2>User Id: {paramsData.id}</h2>
            <h2><Link to="/user">Go Back</Link></h2>
        </div>
    );
}
export default UserDetail;