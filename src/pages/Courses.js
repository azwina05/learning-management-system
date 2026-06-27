import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [completedCourses, setCompletedCourses] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const getCourses = async () => {
    const res = await axios.get("http://localhost:5000/api/courses");
    setCourses(res.data);
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const markCompleted = async (courseId) => {
  try {
    await axios.post("http://localhost:5000/api/courses/complete", {
      userId: user?._id,
      courseId,
    });

    // 🔥 THIS LINE updates UI
    setCompletedCourses([...completedCourses, courseId]);

  } catch {
    alert("Error marking complete");
  }
};

  useEffect(() => {
    getCourses();
  }, []);

  return (
    <div>
        <nav className="navbar">
  <div className="nav-left">
    <button className="back-btn" onClick={() => navigate("/")}>
      ← Back
    </button>

    <div className="logo">🎓 LMS</div>
  </div>

  <div className="nav-links">
    <span>Hello, {user?.name}</span>
    <button className="logout-btn" onClick={logoutUser}>
      Logout
    </button>
  </div>
</nav>
      

      <div className="courses-page">
        <h1>All Courses</h1>
        <p>Explore and learn new skills</p>

        <div className="course-grid">
          {courses.map((course) => (
            <div className="course-card" key={course._id}>
              <img
                src={
                  course.imageUrl ||
                  "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                }
                alt={course.title}
              />

              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <span
  className={
    completedCourses.includes(course._id)
      ? "status completed"
      : "status"
  }
>
  {completedCourses.includes(course._id)
    ? "Completed"
    : "Not Completed"}
</span>

                <a href={course.videoUrl} target="_blank" rel="noreferrer">
                  Watch Course
                </a>

                <button
                  className="complete-btn"
                  onClick={() => markCompleted(course._id)}
                >
                  Mark as Completed
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;