import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    course: "",
    email: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8080/api/students/${id}`)
        .then((res) => res.json())
        .then((data) => setStudent(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const saveStudent = async (e) => {
    e.preventDefault();

    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:8080/api/students/${id}`
      : "http://localhost:8080/api/students";

    await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">{id ? "Edit Student" : "Add Student"}</h2>

      <form
        onSubmit={saveStudent}
        className="mx-auto mt-4"
        style={{ maxWidth: "500px" }}
      >
        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Enter Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="course"
          className="form-control mb-3"
          placeholder="Enter Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <button className="btn btn-success w-100">
          {id ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
}


// import React from "react";

// export default function StudentForm() {
//   return <h1>Student Form Loaded!</h1>;
// }

// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { createStudent, getStudent, updateStudent } from '../api';

// export default function StudentForm() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const editing = Boolean(id);

//   const [form, setForm] = useState({ name: '', course: '', email: '' });
//   const [err, setErr] = useState(null);

//   useEffect(() => {
//     if (editing) {
//       getStudent(id).then(s => setForm({
//         name: s.name || '',
//         course: s.course || '',
//         email: s.email || ''
//       })).catch(e => setErr(e.message));
//     }
//   }, [editing, id]);

//   function onChange(e) {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   async function onSubmit(e) {
//     e.preventDefault();
//     try {
//       if (editing) {
//         await updateStudent(id, form);
//       } else {
//         await createStudent(form);
//       }
//       navigate('/');
//     } catch (e) {
//       setErr(e.message);
//     }
//   }

//   return (
//     <div>
//       <h2>{editing ? 'Edit Student' : 'Add Student'}</h2>
//       {err && <div style={{color:'red'}}>{err}</div>}
//       <form onSubmit={onSubmit} className="form">
//         <label>
//           Name
//           <input name="name" required value={form.name} onChange={onChange} />
//         </label>
//         <label>
//           Course
//           <input name="course" required value={form.course} onChange={onChange} />
//         </label>
//         <label>
//           Email
//           <input name="email" type="email" required value={form.email} onChange={onChange} />
//         </label>
//         <div style={{marginTop:10}}>
//           <button className="btn">{editing ? 'Update' : 'Create'}</button>
//           <button type="button" className="btn secondary" onClick={() => navigate(-1)} style={{marginLeft:8}}>Cancel</button>
//         </div>
//       </form>
//     </div>
//   );
// }
