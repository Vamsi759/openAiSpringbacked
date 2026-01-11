import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function StudentsList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  }, []);

  const deleteStudent = async (id) => {
    await fetch(`http://localhost:8080/api/students/${id}`, {
      method: "DELETE",
    });

    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Student List</h2>

      <Link to="/add" className="btn btn-success mb-3">
        + Add Student
      </Link>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Email</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.email}</td>
              <td className="text-center">
                <Link
                  to={`/edit/${s.id}`}
                  className="btn btn-primary btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteStudent(s.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>

                <Link
                  to={`/view/${s.id}`}
                  className="btn btn-info btn-sm ms-2"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


// import React from "react";

// export default function StudentsList() {
//   return <h1>Student List Loaded!</h1>;
// }


// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { getAllStudents, deleteStudent } from '../api';

// export default function StudentsList() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [err, setErr] = useState(null);

//   async function load() {
//     try {
//       setLoading(true);
//       const data = await getAllStudents();
//       setStudents(data);
//     } catch (e) {
//       setErr(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => { load(); }, []);

//   async function handleDelete(id) {
//     if (!window.confirm('Delete this student?')) return;
//     try {
//       await deleteStudent(id);
//       await load();
//     } catch (e) {
//       alert('Delete failed: ' + e.message);
//     }
//   }

//   if (loading) return <div>Loading students...</div>;
//   if (err) return <div style={{color:'red'}}>Error: {err}</div>;

//   return (
//     <div>
//       <h2>Students</h2>
//       {students.length === 0 ? <p>No students found.</p> : (
//         <table className="table">
//           <thead>
//             <tr><th>#</th><th>Name</th><th>Course</th><th>Email</th><th>Actions</th></tr>
//           </thead>
//           <tbody>
//             {students.map((s, idx) => (
//               <tr key={s.id ?? idx}>
//                 <td>{idx + 1}</td>
//                 <td>{s.name}</td>
//                 <td>{s.course}</td>
//                 <td>{s.email}</td>
//                 <td>
//                   <Link to={`/view/${s.id}`} className="btn small">View</Link>{' '}
//                   <Link to={`/edit/${s.id}`} className="btn small">Edit</Link>{' '}
//                   <button className="btn small danger" onClick={() => handleDelete(s.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

