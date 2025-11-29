
import './HobbyList.css';

function HobbyList({ hobbies, onDelete }) {
  return (
    <div className="hobby-container">
      <h3>My Hobbies</h3>
      <ul className="hobby-list">
        {hobbies.map((hobby, index) => (
          <li key={index} className="hobby-item">
            <span>{hobby}</span>
            {/* Delete button jo parent se aya function chalaye ga */}
            <button onClick={() => onDelete(index)} className="delete-btn">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HobbyList;