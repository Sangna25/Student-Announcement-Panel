import { useState } from "react"
import { useNavigate } from "react-router-dom";

export function NewUpdate(){
    const[category, setCategory] = useState('');
    const navigate = useNavigate()

    async function handleSubmit(event){
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        const response = await fetch("http://localhost:8080/updates", {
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
            navigate("/updates");
         } else{
            alert(result.message)
         }

    }
    return (
        <div className="new-update-container">
            <h1>New Update Form :</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-row">  
                  <label htmlFor="title">
                    Title
                    <input type="text" id="title" name="title" placeholder="Title for update" required />
                </label>
                </div>

                <div className="form-row">  
                  <label htmlFor="text">
                    Description
                    <textarea  id="text" name="text" placeholder="Description for update" rows={10} cols={10} required ></textarea>
                </label>
                </div>

                <div className="form-row">
                    <label htmlFor="category">Category</label>      
                     <select
                        id="category"
                        name="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                        >
                        <option value="">Select Category</option>
                        <option value="lecture">Lecture</option>
                        <option value="assignment">Assignment</option>
                        <option value="announcement">Announcement</option>
                        </select>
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


            {category === "assignment" && 
                (
                    
                <div className="form-row">  
                  <label htmlFor="deadline">
                    Deadline </label>
                    <input type="date" id="deadline" name="deadline" placeholder="Deadline" required />
                </div>
                )
            }

            <button type="submit">Submit</button>
                   
            </form>
        </div>
    )
}