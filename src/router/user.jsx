import { Link } from "react-router";
function User() {
  const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
    { id: 3, name: "C" },
  ];
  return (
    <div style={{ margin: "10px" }}>
      <h1>UserList page</h1>
      {users.map((item) => (
        <div>
          <h2>
            <Link to={"/user/" +item.id}>{item.name}</Link>
          </h2>
        </div>
      ))}
     
      <div style={{ margin: "10px" }}>
        <h1>UserList page</h1>
        {users.map((item) => (
          <div>
            <h2>
              <Link to={"/user/" + item.id+"/"+item.name}>{item.name}</Link>
            </h2>
          </div>
        ))}
      </div>
     
    </div>
  );
}
export default User;
