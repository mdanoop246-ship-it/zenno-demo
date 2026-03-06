import React, { useState, useEffect } from 'react';

const Assignments = ({ token }) => {
    const [assignments, setAssignments] = useState([]);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const res = await fetch('http://localhost:3000/assignments', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                setAssignments(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAssignments();
    }, [token]);

    return (
        <div className="dashboard-section">
            <h3>Assignments</h3>
            <ul>
                {assignments.map(assignment => (
                    <li key={assignment.id}>{assignment.title} - {assignment.dueDate}</li>
                ))}
            </ul>
        </div>
    );
};

export default Assignments;