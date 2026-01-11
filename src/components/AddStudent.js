import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentApi from '../list_files/api';

const AddStudent = () => {
    const [student, setStudent] = useState({ name: '', course: '', email: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        StudentApi.createStudent(student)
            .then(() => {
                alert('Student added successfully!');
                navigate('/'); // Redirect to list page
            })
            .catch(error => {
                console.error("There was an error creating the student!", error);
                alert('Failed to add student.');
            });
    };

    return (
        <div className="card w-50 mx-auto mt-5">
            <div className="card-header bg-primary text-white">
                <h3 className="mb-0">Add New Student</h3>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Enter Name" 
                            name="name"
                            value={student.name}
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
                            value={student.course}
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
                            value={student.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success w-100">Save Student</button>
                </form>
            </div>
        </div>
    );
};

export default AddStudent;