
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Assignments from './components/Assignments';
import Attendance from './components/Attendance';
import Marks from './components/Marks';
import './App.css';

const App = () => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [showRegister, setShowRegister] = useState(false);

    const handleLogin = (token) => {
        setToken(token);
        localStorage.setItem('token', token);
    };

    const handleRegister = (token) => {
        setToken(token);
        localStorage.setItem('token', token);
        setShowRegister(false);
    };

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem('token');
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>School Management System</h1>
                {token && <button onClick={handleLogout}>Logout</button>}
            </header>
            <main>
                {!token ? (
                    showRegister ? (
                        <Register onRegister={handleRegister} onShowLogin={() => setShowRegister(false)} />
                    ) : (
                        <Login onLogin={handleLogin} onShowRegister={() => setShowRegister(true)} />
                    )
                ) : (
                    <div className="dashboard">
                        <Assignments token={token} />
                        <Attendance token={token} />
                        <Marks token={token} />
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
