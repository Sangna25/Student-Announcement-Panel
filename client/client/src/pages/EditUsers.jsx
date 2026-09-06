import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

export function EditUsers(){
 const {id} = useParams();
 const [user, setUser] = useState(null);
 const navigate = useNavigate()
    useEffect(()=>{
        async function getUser() {
            const response= await fetch(`http://localhost:8080/admin/${id}`, {
                credentials:'include'
            })

            const data = await response.json();
            if(response.ok){
                setUser(data.user)
            } else{
                alert(data.message);
            }
            
        }
        getUser();

    },[id]);

    function handleChange(e) {
         const { name, value } = e.target;
  setUser((prev) => ({
    ...prev,
    [name]: value,
    ...(name === "role" && value !== "student"
      ? { semester: null, division: null }
      : {}),
  }));
}
async function handleSubmit(event){
    event.preventDefault();
      
        const response = await fetch(`http://localhost:8080/admin/${id}`,{
            method:'PUT',
            headers:{
                "Content-Type": "application/json",
            },
             credentials: "include",
             body: JSON.stringify(user),

        })
        
        const result = await response.json();
          if(response.ok){
            console.log(result.message);
            navigate("/admin/manage-users");
         } else{
            alert(result.message)
         }
}
if (!user) {
  return <h2>Loading user...</h2>;
}

    return (
        <div className="edit-users-container">
            <h1>Edit User</h1>
           <form onSubmit={handleSubmit}>
  <div className="form-row">
    <label htmlFor="first_name">
      First Name
      <input
        type="text"
        id="first_name"
        name="first_name"
        value={user.first_name}
        onChange={handleChange}
        required
      />
    </label>
  </div>

  <div className="form-row">
    <label htmlFor="last_name">
      Last Name
      <input
        type="text"
        id="last_name"
        name="last_name"
        value={user.last_name}
        onChange={handleChange}
        required
      />
    </label>
  </div>

  <div className="form-row">
    <label htmlFor="username">
      Username
      <input
        type="text"
        id="username"
        name="username"
        value={user.username}
        onChange={handleChange}
        minLength={3}
        required
      />
    </label>
  </div>

  <div className="form-row">
    <label htmlFor="role">
      Role
    </label>

    <select
      id="role"
      name="role"
      value={user.role}
      onChange={handleChange}
      required
    >
      <option value="student">Student</option>
      <option value="teacher">Teacher</option>
      <option value="admin">Admin</option>
    </select>
  </div>

  {user.role === "student" && (
    <>
      <div className="form-row">
        <label htmlFor="semester">
          Semester
        </label>

        <select
          id="semester"
          name="semester"
          value={user.semester ?? ""}
          onChange={handleChange}
          required
        >
          <option value={1}>Semester 1</option>
          <option value={2}>Semester 2</option>
          <option value={3}>Semester 3</option>
          <option value={4}>Semester 4</option>
          <option value={5}>Semester 5</option>
          <option value={6}>Semester 6</option>
          <option value={7}>Semester 7</option>
          <option value={8}>Semester 8</option>
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="division">
          Division
          <input
            type="text"
            id="division"
            name="division"
            value={user.division}
            onChange={handleChange}
            required
          />
        </label>
      </div>
    </>
  )}

  <button type="submit">Save Changes</button>
</form>
        </div>
    )
}