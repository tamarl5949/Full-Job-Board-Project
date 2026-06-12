import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // התאמה למודל המפרסם שלך: אימייל, סיסמה ומספר טלפון
            await api.post('/advertiser/register', {
                email,
                password: Number(password),
                phone: Number(phone)
            });
            alert("ההרשמה בוצעה בהצלחה! כעת ניתן להתחבר.");
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || "שגיאה בתהליך ההרשמה");
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', direction: 'rtl' }}>
            <h2>הרשמת מפרסם חדש</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="email" placeholder="אימייל" value={email} onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="סיסמה (מספרים בלבד)" value={password} onChange={e => setPassword(e.target.value)} required />
                <input type="number" placeholder="מספר טלפון" value={phone} onChange={e => setPhone(e.target.value)} required />
                <button type="submit">הרשם למערכת</button>
            </form>
        </div>
    );
}

export default Register;