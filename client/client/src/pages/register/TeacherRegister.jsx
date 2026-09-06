import { useNavigate } from "react-router-dom"

export function TeacherRegister(){
    const navigate = useNavigate();

    async function handleTeacherRegister(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        const response = await fetch ("http://localhost:8080/auth/register/teacher", {
            method:"POST",
            headers:{
                "Content-Type" :"application/json"
            },
            body: JSON.stringify(data),
            credentials:"include"
        })
        const result = await response.json();
        if(response.ok){
            console.log(result.message);
            navigate("/login");
        } else{
            alert(result.message)
        }

        
    }
    return (
        <div className="teacher-register-container">
            <h1>Teacher Registration</h1>
            <form onSubmit={handleTeacherRegister}>
                 <div className="form-row">
                <label htmlFor="first_name">
                    First Name
                    <input type="text" id="first_name" name="first_name" placeholder="First name"  minLength={1} maxLength={10} required />
                </label>
                </div>
                <div className="form-row">
                <label htmlFor="last_name">
                    Last Name
                    <input type="text" id="last_name" name="last_name" placeholder="Last name"  minLength={1} maxLength={10} required />
                </label>
                </div>
                <div className="form-row">
                <label htmlFor="username">
                    Username
                    <input type="text" id="username" name="username" minLength={3} maxLength={10}placeholder="username" required />
                </label>
                </div>
                <div className="form-row">
                <label htmlFor="password">
                    Password
                    <input type="password" id="password" name="password" placeholder="Password"  minLength={3} maxLength={10} required />
                </label>
                </div>
                <div className="form-row">
                    <label htmlFor="teacherSecret">
                        Secret Key 
                        <input type="text" name= "teacherSecret" id="teacherSecret" placeholder="teacher" required/>
                    </label>

                </div>
              
              <button type="submit">Register</button>

            </form>
        </div>
    )
}