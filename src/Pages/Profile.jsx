import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Profile() {
  const navigate = useNavigate();
  const { activeUser, displayName, setDisplayName } = useAuth();
  const [inputValue, setInputValue] = useState(displayName || "");

  const onSave = () => {
    setDisplayName(inputValue); //  just update local context
    alert(`Username saved: ${inputValue}`);
    navigate("/tweet");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "300px", margin: "0 auto" }}>
      <h2>Profile</h2>
      <p>
        Logged in as: <strong>{activeUser?.email}</strong>
      </p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter username"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />
      <button
        onClick={onSave}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#4cafef",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Save
      </button>
    </div>
  );
}

export default Profile;
