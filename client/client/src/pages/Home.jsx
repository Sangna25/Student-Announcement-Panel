import { useNavigate } from "react-router-dom"

export function Home(){
    const navigate = useNavigate();
    return (
        <div className="home">
            <h1>Never miss an important college update.</h1>
            <p>Access announcements, lecture updates, assignment deadlines, and placement opportunities—all in one place.</p>

            <div className="login">
                <img src="/assets/login.png" alt="login-image" />
                <button type="button" className="login-btn" onClick={()=> navigate('/login')}>Login</button>
            </div>

            <div className="register-student">
                <img src="/assets/register.png" alt="resister-image" />
                <button type="button" className="resgister-student-btn" onClick={()=>navigate('/register/student')}>Register As Student</button>
            </div>

            <div className="register-teacher">
                <img src="/assets/teacher.png" alt="teacher-image" />
                <button type="button" className="resgister-teacher-btn" onClick={()=>navigate('/register/teacher')}>Register As Teacher</button>
            </div>
            

        </div>
    )
}