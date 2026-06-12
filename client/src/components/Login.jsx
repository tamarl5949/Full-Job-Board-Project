import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault(); // מונע רענון ושליחה אוטומטית של הטופס
    setError(''); // מאפס שגיאות קודמות

    try {
        // מעבר ל-POST מסודר - מונע לולאות רינדור מה-URL
        const response = await api.post('/advertiser/login', {
            email: email,
            password: password
        });
        
        if (response.data === "משתמש לא קיים") {
            setError("פרטי ההתחברות שגויים או משתמש לא קיים");
        } else {
            const token = typeof response.data === 'string' ? response.data : response.data.token || response.data.jwt;
            localStorage.setItem('token', token);
            
            const userData = { email: email };
            localStorage.setItem('user', JSON.stringify(userData));
            
            onLoginSuccess(userData);
            navigate('/');
        }
    } catch (err) {
        console.error("Login error detail:", err);
        // מציג שגיאה יציבה מבלי להפעיל רינדור חוזר אוטומטי
        if (!err.response) {
            setError("השרת כבוי. אנא ודא שה-Backend רץ בטרמינל.");
        } else {
            setError(err.response.data || "שגיאה בתקשורת עם השרת");
        }
    }
};

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', direction: 'rtl', padding: '20px', backgroundColor: '#262626', borderRadius: '8px', color: 'white' }}>
            <h2 style={{ textAlign: 'center' }}>התחברות מפרסם</h2>
            
            {error && <p style={{ color: '#ff4444', backgroundColor: 'rgba(255,68,68,0.1)', padding: '10px', borderRadius: '4px', textAlign: 'center' }}>{error}</p>}
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input 
                    type="email" 
                    placeholder="אימייל" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    required 
                    style={{ padding: '10px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
                />
                <input 
                    type="password" 
                    placeholder="סיסמה" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    style={{ padding: '10px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
                />
                <button type="submit" style={{ padding: '10px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
                    התחבר
                </button>
            </form>
        </div>
    );
}

export default Login;