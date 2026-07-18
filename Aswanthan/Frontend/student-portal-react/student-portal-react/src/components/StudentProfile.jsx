import { useState } from "react";

function StudentProfile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    semester: "",
  });

  function handleChange(event) {
    setProfile({
      ...profile,
      [event.target.name]: event.target.value,
    });
  }

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        margin: "15px",
        borderRadius: "8px",
      }}
    >
      <h2>Student Profile</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={profile.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={profile.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="semester"
        placeholder="Enter Semester"
        value={profile.semester}
        onChange={handleChange}
      />

      <h3>Preview</h3>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <p>Semester: {profile.semester}</p>
    </div>
  );
}

export default StudentProfile;