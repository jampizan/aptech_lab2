
import './App.css'

function App() {
  const studentName = ["Jamaica Vildan Pizan"];
  const course = ["Bachelor of Science in Information Technology"];
  const isEnrolled = ["Student is enrolled"];
  const subjects = ["DBMWEB, APTECH, PROGIT2, NETCOM1"];

  return (
    <>
      <h1>{studentName}</h1>
      <p>{course}</p>
      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
    <ul>
      {subjects.map((subject, index) => (
      <li key={index}>{subject}</li>
        ))}
    </ul>
    </>
  )
}

export default App
