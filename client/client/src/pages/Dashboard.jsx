import { useEffect, useState } from "react"
import { useAuth } from "../Context/AuthContext"
import { useNavigate } from "react-router-dom";
import { UpdatesCardComponent } from "../Components/UpdatesCardComponent";
import { PlacementCardComponent } from "../Components/PlacementCardComponent";
export default function Dashboard(){
const [updates, setUpdates] = useState([]);
const [placements, setPlacements] = useState([]);
const navigate = useNavigate()
    
    const {user} = useAuth();
   

    useEffect(()=>{
        async function fetchDashboard() {
            const response = await fetch("http://localhost:8080/", {
                credentials:"include"
            });

            const data = await response.json();

            setUpdates(data.updates.slice(0,3))
            setPlacements(data.placements.slice(0,3))            
        }
         if (user) {
      fetchDashboard();
    }
  }, [user]);

  if (!user) return null;
  function removeUpdate(id){
    setUpdates((prev) => prev.filter((update) => update.id !== id))
  };

  function removePlacement(id){
    setPlacements((prev) => prev.filter((placement)=> placement.id!==id))
  }



    return (
       <div className="dashboard">
        <div className="dashboard-header">
            <h1>Welcome Back, {user.first_name}!</h1>
            {user.role==="student" &&
            <div className="user-info">
               <p>Semester {user.semester}</p>
               <p>Division {user.division}</p>
               </div>
            }
        </div>

        <div className="updates-container">
            <img src="/assets/updates.png" alt="update-image" />
            <h2>Latest Updates</h2>
            
            <p>Latest announcements, lectures, and assignment deadlines.</p>
            {updates.map((update) =>{
                return (
                    <div className="update-card-component" key={update.id}>
                          <UpdatesCardComponent update={update} removeUpdate={removeUpdate}/>
                    </div>
                
                )
            })}
          
            <button type="button" onClick={()=> navigate('/updates')}>More Updates</button>
        </div>

        <div className="placements-container">
             <img src="/assets/work.png" alt="placement-image"/>
             
            <h2>Latest Placements</h2>
           
            <p>Upcoming placement opportunities for your semester.</p>
            {placements.map((placement) => {
                return (
                    <div className="placement-card-component" key={placement.id}>
                         <PlacementCardComponent placement={placement} removePlacement={removePlacement}/>
                    </div>
                )
            })}
           
            <button type="button" onClick={()=> navigate('/placements')}>More Placements</button>
        </div>
       </div>
    )
}