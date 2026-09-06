import { useEffect, useState } from "react"
import {PlacementCardComponent} from "../Components/PlacementCardComponent"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
export function Placements(){
    const [placements, setPlacements] = useState([]);
    const navigate = useNavigate();
    const {user} = useAuth()
    useEffect(()=>{
        async function fetchPlacements() {
             const response = await fetch ("http://localhost:8080/placements", {
                credentials:"include"
             });
             if (response.ok){
                const data = await response.json();
                console.log(data.placements)
                setPlacements(data.placements)
             }
             
        }
        fetchPlacements()
       
    },[])

    function removePlacement(id) {
  setPlacements((prev) =>
    prev.filter((placement) => placement.id !== id)
  );
}
    return (
        <div className="main-placements-container">
            <h2>Placements</h2>
            {user.role==="teacher" &&
            <div className="new-placement">
                <button onClick={()=> navigate('/new-placement')}>New Placement</button>
            </div>

            }
            
            {placements.length === 0 ? (
  <div className="no-results-card">
    <img src="/assets/work.png" alt="No placements" />
    <h3>No Placements Found</h3>
    <p>No placement opportunities are available for your semester right now.</p>
  </div>
) : (
  placements.map((placement) => (
    <PlacementCardComponent
      key={placement.id}
      placement={placement}
      removePlacement={removePlacement}
    />
  ))
)}
            
        </div>
    )
}