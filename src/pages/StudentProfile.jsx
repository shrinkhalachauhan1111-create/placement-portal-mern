import "./StudentProfile.css";

function StudentProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>Student Profile</h1>

        {user ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Course:</strong> {user.course}</p>
            <p><strong>Skills:</strong> {user.skills}</p>
          </>
        ) : (
          <p>No user data found. Please login again.</p>
        )}
      </div>
    </div>
  );
}

export default StudentProfile;