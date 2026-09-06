import { useAuth } from "../Context/AuthContext";

export function UpdatesCardComponent({update, removeUpdate}){
      const formattedDate = new Date(update.created_at).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedDeadline =
  update.deadline &&
  new Date(update.deadline).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const {user}= useAuth();

async function handleDelete(id){
    const response = await fetch (`http://localhost:8080/updates/${id}`,{
        method:"DELETE",
        credentials:"include"
    })
    if(response.ok){
        removeUpdate(id)
    }
}
const categoryIcons = {
  lecture: "/assets/lecture.png",
  assignment: "/assets/assignment.png",
  announcement: "/assets/announcement.png",
};
    return(
        <div className="update-card-container">
            <div className="card-top">
        <div className={`category category-${update.category}`}>
                <img
                    src={categoryIcons[update.category]}
                    alt={update.category}
                    className="category-icon"
                />
                <span>{update.category}</span>
                </div>
            <div className="created_at">
                {formattedDate}
            </div>
            </div>
            <div className="card-info">
                <h2>{update.title}</h2>
                <p>{update.text}</p>
                {update.category==="assignment" && 
                <p>Deadline : {formattedDeadline}</p>}
            </div>
            {user.role ==="admin" && 
                <div className="delete-btn">
                     
                     <button onClick={() => handleDelete(update.id)} >
                        <img src="/assets/delete.png" alt="delete-btn" /> Delete</button>
                </div>
            }
        </div>

    )
}