import React, { useState, useEffect } from 'react';

const Attendance = ({ token }) => {
    const [attendance, setAttendance] = useState([]);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const res = await fetch('http://localhost:3000/attendance', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                setAttendance(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAttendance();
    }, [token]);

    return (
        <div className="dashboard-section">
            <h3>Attendance</h3>
            <ul>
                {attendance.map(record => (
                    <li key={record.id}>{record.date} - {record.status}</li>
                ))}
            </ul>
        </div>
    );
};

export default Attendance;