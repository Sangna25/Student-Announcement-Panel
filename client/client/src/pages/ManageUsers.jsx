import { useEffect, useState } from "react"
import { useNavigate} from "react-router-dom";

export function ManageUsers(){

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate()

    useEffect(()=>{
        async function fetchAllUsers() {
            const response = await fetch("http://localhost:8080/admin", {
                credentials:"include"
            })

            const data = await response.json();
            if(response.ok){
                setUsers(data.users)
            } else{
                alert(data.message)
            }
            setLoading(false);
            
        }
        fetchAllUsers()
    },[])
if (loading) {
  return <h2>Loading users...</h2>;
}

async function handleDelete(id){
    
    const response = await fetch(`http://localhost:8080/admin/${id}`, {
        method:"DELETE",
        credentials:"include"
    })
     if (response.ok) {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

}
return (
    <div className="manage-users-list">
  {users.length === 0 ? (
    <div className="no-result">No Users Found</div>
  ) : (
    users.map((user) => (
      <div className="user-row" key={user.id}>
        <div className="user-info">
          <h3>{user.first_name} {user.last_name}</h3>
          <p>{user.role}</p>
        </div>

        <div className="user-actions">
          <button type="button" onClick={() => navigate(`/admin/manage-users/edit/${user.id}`)}>
            <img src="/assets/edit.png" alt="Edit" />
          </button>

          <button type="button" onClick={()=>handleDelete(user.id)}>
            <img src="/assets/delete.png" alt="Delete" />
          </button>
        </div>
      </div>
    ))
  )}
</div>
)
}