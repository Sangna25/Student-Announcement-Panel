import { useEffect, useState } from "react";
import { useAuth } from "../Context/AuthContext"
import { UpdatesCardComponent } from "../Components/UpdatesCardComponent";
import { useNavigate } from "react-router-dom";

export function Updates(){
    const {user} = useAuth();
    const [filter, setFilter] = useState('all');
    const [updates, setUpdates] = useState([]);

    useEffect(()=>{
        async function fetchAllUpdates(){
            let url ="http://localhost:8080/updates";
            const response = await fetch(url,{
                credentials :"include"
            });
           
          if (response.ok) {
  const data = await response.json();
  setUpdates(data.updates);
}
        }
        fetchAllUpdates();
    },[]

)

const filteredUpdates = filter==="all" ? updates : updates.filter((update)=> update.category === filter);
const navigate = useNavigate()
    return (
        <div className="main-updates-container">
            <div className="updates-filter-container">
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("lecture")}>Lecture</button>
                <button onClick={() => setFilter("assignment")}>Assignment</button>
                <button onClick={() => setFilter("announcement")}>Announcement</button>
            </div>

            {user.role === "teacher" && 
                <div className="new-update">
                    <button type="button" onClick={()=> navigate('/new-Updates')}>New Update</button>
                </div>
            }

            {
                filteredUpdates.map((update) =>{
                    
                    return <UpdatesCardComponent key={update.id} update={update} />
                })
            }
        </div>
    )
}