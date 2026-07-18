import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CourseCard from "./components/CourseCard";
import StudentProfile from "./components/StudentProfile";

function App() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function handleEnroll(course) {
    if (!enrolledCourses.find((c) => c.id === course.id)) {
      setEnrolledCourses([...enrolledCourses, course]);
    }
  }

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        const courseList = data.slice(0, 5).map((post) => ({
          id: post.id,
          name: post.title,
          code: "CS" + post.id,
          credits: 3,
          grade: "A",
        }));

        setCourses(courseList);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load courses.");
        setLoading(false);
      });
  }, []);

  // Runs whenever the courses state changes.
  // The dependency array ensures this effect runs only when 'courses' changes.
  useEffect(() => {
    console.log("Courses updated");
  }, [courses]);

  return (
    <>
      <Header
        siteName="Student Portal"
        enrolledCount={enrolledCourses.length}
      />

      <input
        type="text"
        placeholder="Search courses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading &&
        courses
          .filter((course) =>
            course.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((course) => (
            <CourseCard
              key={course.id}
              {...course}
              onEnroll={handleEnroll}
            />
          ))}

      <StudentProfile />

      <Footer />
    </>
  );
}

export default App;