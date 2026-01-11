import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StudentApi from '../list_files/api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = () => {
        StudentApi.getAllStudents()
            .then(response => {
                setStudents(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("There was an error fetching the students!", error);
                setLoading(false);
            });
    };

    const deleteStudent = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            StudentApi.deleteStudent(id)
                .then(() => {
                    alert('Student deleted successfully!');
                    fetchStudents(); // Refresh the list
                })
                .catch(error => {
                    console.error("There was an error deleting the student!", error);
                    alert('Failed to delete student.');
                });
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-center mb-4">Student List</h2>
            <Link to="/add" className="btn btn-primary mb-3">Add New Student</Link>
            <table className="table table-striped table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.course}</td>
                            <td>{student.email}</td>
                            <td>
                                <Link to={`/edit/${student.id}`} className="btn btn-sm btn-info me-2">Edit</Link>
                                <button 
                                    className="btn btn-sm btn-danger" 
                                    onClick={() => deleteStudent(student.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentList;