import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentApi from '../list_files/api';

const EditStudent = () => {
    const { id } = useParams(); // Get ID from URL
    const navigate = useNavigate();
    const [student, setStudent] = useState({ name: '', course: '', email: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        StudentApi.getStudentById(id)
            .then(response => {
                setStudent(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("There was an error fetching the student!", error);
                alert('Failed to load student data.');
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Send PUT request to the backend
        StudentApi.updateStudent(id, student)
            .then(() => {
                alert('Student updated successfully!');
                navigate('/'); // Redirect to list page
            })
            .catch(error => {
                console.error("There was an error updating the student!", error);
                alert('Failed to update student.');
            });
    };

    if (loading) return <div>Loading student data...</div>;

    return (
        <div className="card w-50 mx-auto mt-5">
            <div className="card-header bg-info text-white">
                <h3 className="mb-0">Edit Student (ID: {id})</h3>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Enter Name" 
                            name="name"
                            value={student.name || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Enter Course" 
                            name="course"
                            value={student.course || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="email" 
                            className="form-control" 
                            placeholder="Enter Email" 
                            name="email"
                            value={student.email || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-warning w-100">Update Student</button>
                </form>
            </div>
        </div>
    );
};

export default EditStudent;