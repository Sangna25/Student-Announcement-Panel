import { useAuth } from "../Context/AuthContext";
import { Link } from "react-router-dom";

export function PlacementCardComponent({placement, removePlacement}){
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
  const {user} = useAuth()

  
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
        
        <Link to={`/placements/${placement.id}`} className="placement-card-link">        <div className="placement-comp-container">
            
            <div className="placement-card-top">
                <h2>{placement.company}</h2>
                <p>{formattedDate}</p>
            </div>
            <div className="placement-card-info">
                <h3>{placement.role_name}</h3>
                <p>{placement.description}</p>
            </div>
            <div className="card-bottom">
                <span className="semester">Semester {placement.semester}</span>
                <span>Deadline: {formattedDeadline}</span>
            </div>

            {user.role==="admin" && <div className="delete-btn">
                
                 <button onClick={(e) => handleDelete(e, placement.id)} >
                    <img src="/assets/delete.png" alt="delete-btn" /> Delete</button>
            </div>} 
            
        </div>
        </Link>

    )

}