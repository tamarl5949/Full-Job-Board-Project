import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import JobList from './components/JobList.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import AddJob from './components/AddJob.jsx';

function App() {
  const [user, setUser] = useState(null);

  // טעינת המשתמש מהזיכרון כשהאפליקציה עולה או מתרעננת
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Error parsing user data", e);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#1a1a1a', color: 'white', fontFamily: 'Arial, sans-serif' }}>
        
        {/* סרגל ניווט עליון מובנה */}
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '15px 30px',
          backgroundColor: '#262626',
          borderBottom: '1px solid #333',
          direction: 'rtl'
        }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '18px' }}>לוח משרות</Link>
            {user && (
              <Link to="/add-job" style={{ color: '#4caf50', textDecoration: 'none', fontWeight: 'bold' }}>פרסום mשרה</Link>
            )}
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            {user ? (
              <>
                <span style={{ color: '#4caf50', fontWeight: 'bold' }}>שלום, {user.email}</span>
                <button onClick={handleLogout} style={{
                  backgroundColor: '#f44336', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px'
                }}>התנתק</button>
              </>
            ) : (
              <>
                <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>התחברות</Link>
                <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>הרשמה</Link>
              </>
            )}
          </div>
        </nav>

        {/* תוכן העמודים והניווט */}
        <div style={{ padding: '30px' }}>
          <Routes>
            <Route path="/" element={<JobList />} />
            <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/add-job" element={user ? <AddJob /> : <Navigate to="/login" />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;