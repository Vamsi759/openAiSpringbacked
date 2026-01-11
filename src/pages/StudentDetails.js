import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/students/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data));
  }, [id]);

  if (!student) return <h2 className="text-center">Loading...</h2>;

  return (
    <div className="container mt-4">
      <h2>Student Details</h2>

      <div className="card p-4 mt-3">
        <h5>Name: {student.name}</h5>
        <h6>Course: {student.course}</h6>
        <h6>Email: {student.email}</h6>
      </div>
    </div>
  );
}


// import React from "react";

// export default function StudentDetails() {
//   return <h1>Student Details Loaded!</h1>;
// }

// import React, { useEffect, useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { getStudent } from '../api';

// export default function StudentDetails() {
//   const { id } = useParams();
//   const [student, setStudent] = useState(null);
//   const [err, setErr] = useState(null);

//   useEffect(() => {
//     getStudent(id).then(setStudent).catch(e => setErr(e.message));
//   }, [id]);

//   if (err) return <div style={{color:'red'}}>Error: {err}</div>;
//   if (!student) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2>Student Details</h2>
//       <div className="card">
//         <p><strong>ID:</strong> {student.id}</p>
//         <p><strong>Name:</strong> {student.name}</p>
//         <p><strong>Course:</strong> {student.course}</p>
//         <p><strong>Email:</strong> {student.email}</p>
//       </div>
//       <Link to={`/edit/${student.id}`} className="btn">Edit</Link>
//       <Link to="/" className="btn secondary" style={{marginLeft:8}}>Back</Link>
//     </div>
//   );
// }
