import { useNavigate } from "react-router-dom"

export function StudentRegister(){
    const navigate = useNavigate();
    async function handleStudentRegister(event){
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        const response = await fetch("http://localhost:8080/auth/register/student", {
            method : "POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data),
            credentials:"include"
        })
        const result = await response.json();
        if(response.ok){
            console.log(result.message);
            navigate('/login')
        } else {
            alert(result.message)
        }

    }
    return (
        
        <div className="student-register-container">
            <h1>Student Registration </h1>
            <form onSubmit={handleStudentRegister}>
                <div className="form-row">
                <label htmlFor="first_name">
                    First Name
                    <input type="text" id="first_name" name="first_name"  minLength={1} maxLength={10} placeholder="First name" required />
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
                    <input type="text" id="username" name="username" minLength={3}  maxLength={10} placeholder="username"  required />
                </label>
                </div>
                <div className="form-row">
                <label htmlFor="password">
                    Password
                    <input type="password" id="password" name="password" placeholder="Password" required />
                </label>
                </div>
                <div className="form-row">
              <label htmlFor="semester">
                Semester
                <select id="semester" name="semester" required>
                <option value="">Select Semester</option>
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
                <option value="3">Semester 3</option>
                <option value="4">Semester 4</option>
                <option value="5">Semester 5</option>
                <option value="6">Semester 6</option>
                <option value="7">Semester 7</option>
                <option value="8">Semester 8</option>
                </select>
                 </label>
                </div>
                <div className="form-row">
                <label htmlFor="division">
                    Division
                    <input type="text" id="division" name="division" placeholder="division" required />
                </label>
                </div>

                <button type="submit" >Register</button>
            </form>
        </div>
    )
}