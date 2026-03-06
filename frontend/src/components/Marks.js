import React, { useState, useEffect } from 'react';

const Marks = ({ token }) => {
    const [marks, setMarks] = useState([]);

    useEffect(() => {
        const fetchMarks = async () => {
            try {
                const res = await fetch('http://localhost:3000/marks', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                setMarks(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchMarks();
    }, [token]);

    return (
        <div className="dashboard-section">
            <h3>Marks</h3>
            <ul>
                {marks.map(mark => (
                    <li key={mark.id}>{mark.subject} - {mark.score}</li>
                ))}
            </ul>
        </div>
    );
};

export default Marks;