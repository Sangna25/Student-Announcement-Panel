import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
export function PlacementDetail(){
    const {id} = useParams()
    const [placement , setPlacement] = useState(null);
    const {user} = useAuth();
    useEffect(()=>{
        async function fetchPlacement(){
            const response= await fetch(`http://localhost:8080/placements/${id}`, {
                credentials:"include"
            });
            const data = await response.json();
            if(response.ok){
                setPlacement(data.placement)
            } else {
                alert(data.message)
            }
        }
        fetchPlacement()
    },[id])
    if (!placement) {
  return <h2>Loading placement...</h2>;
}
      const formattedDate = new Date(placement.created_at).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

   const formattedDeadline =
  placement.deadline &&
  new Date(placement.deadline).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  async function handleDelete(event,id){
      event.preventDefault();
  event.stopPropagation();
    const response = await fetch (`http://localhost:8080/placements/${id}`,{
        method:"DELETE",
        credentials:"include"
    })
    if(response.ok && removePlacement){
        removePlacement(id)
    }
}
    return (
        <div className="placement-detail-container">
            <div className="placement-header">
                 <h2>{placement.company}</h2>
                <h3>{placement.role_name}</h3>
                <p>Semester: {placement.semester}</p>
            </div>
            <div className="placement-timeline">
                <div className="posted-div">
                <img src="/assets/calendar.png" alt="posted-date-image" />
                <p>Posted: {formattedDate}</p>
                </div>

                <div className="deadline-div">
                    <img src="/assets/clock.png" alt="deadline-date-image" />
                <p>Deadline: {formattedDeadline}</p>
                </div>
            </div>

            <div className="description-container">
                <h3>Description</h3>
                <p>{placement.description}</p>
            </div>

            <div className="eligibility-container">
                <h3>Eligibility</h3>
                <p>{placement.eligibility}</p>
            </div>

            {user.role==="admin" && <div className="delete-btn">
                
                 <button onClick={(e) => handleDelete(e, placement.id)} >
                    <img src="/assets/delete.png" alt="delete-btn" />Delete</button>
            </div>} 

        </div>
    )
}