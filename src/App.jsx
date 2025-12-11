import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);

  const addData = () => {
    if (!name || !age || !gender || !course || !email) {
      alert("Please fill all fields!");
      return;
    }

    const newStudent = { name, age, gender, course, email };
    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setGender("");
    setCourse("");
    setEmail("");
  };

  const removeRow = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div>
      <h2 style={{ color: "#543177ff",textAlign: "center", fontSize : 40 ,marginTop:8 }}>Student Form</h2>

      <div className="box">
        <label>Name:</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />

        <label>Age:</label>
        <input 
          type="number" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
        />

        <label>Gender:</label>
        <select 
          value={gender} 
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <label>Course:</label>
        <select 
          value={course} 
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">Select Course</option>
          <option value="Front End Development">Front End Development</option>
          <option value="Full Stack Development">Full Stack Development</option>
          <option value="UI/UX">UI/UX</option>
          <option value="Python">Python</option>
        </select>

        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />

        <button onClick={addData}>save</button>
      </div> <br />

      <table id="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>{student.gender}</td>
              <td>{student.email}</td>
              <td>
                <button 
                  className="delete-btn" 
                  onClick={() => removeRow(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
