import { useNavigate } from "react-router-dom";

export function NewPlacement(){
    const navigate = useNavigate();

    async function handleSubmit(event){
        event.preventDefault();
         const formData = new FormData(event.currentTarget);
          const data = Object.fromEntries(formData.entries());
          const response = await fetch("http://localhost:8080/placements", {
            method:'POST',
            headers:{
                "Content-Type": "application/json",
            },
             credentials: "include",
             body: JSON.stringify(data),
        })
        const result = await response.json();
          if(response.ok){
            console.log(result.message);
            navigate("/placements");
         } else{
            alert(result.message)
         }



    }
    return (
        <div className="new-placement-form-container">

            <h1>New Placement Form</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <label htmlFor="company">Company Name</label>
                    <input type="text" id="company" name="company"  required />
                </div>
                <div className="form-row">
                    <label htmlFor="role_name">Role Name</label>
                    <input type="text" id="role_name" name="role_name" required />
                </div>
                <div className="form-row">
                    <label htmlFor="description">Description</label>
                    <textarea name="description" id="description" rows={10} cols={10} required />
                </div>
                <div className="form-row">
                    <label htmlFor="semester">Semester</label>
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
                </div>
                  <div className="form-row">
                    <label htmlFor="eligibility">Eligibility</label>
                    <textarea name="eligibility" id="eligibility" rows={10} cols={10} required ></textarea>
                </div>
                  <div className="form-row">
                    <label htmlFor="deadline">Deadline</label>
                    <input type="date" name="deadline" id="deadline" required />
                </div>
                    <button type="submit">Create Placement</button>
            </form>
        </div>
    )
}