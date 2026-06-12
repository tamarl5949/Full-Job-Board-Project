import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AddJob() {
  const [companyName, setCompanyName] = useState('');
  const [description, setDescription] = useState('');
  const [experience, setExperience] = useState('');
  const [category, setCategory] = useState('');
  const [file, setFile] = useState(null); // סטייט עבור קובץ הלוגו
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // טעינת הקטגוריות מהשרת בעת עליית העמוד
  useEffect(() => {
    api.get('/category')
      .then(res => {
        setCategories(res.data);
      })
      .catch(err => {
        console.error("שגיאה בטעינת קטגוריות", err);
        setError("לא ניתן לטעון קטגוריות מהשרת");
      });
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // מאחר והשרת משתמש ב-Multer, חובה לשלוח את הנתונים כ-FormData
    const formData = new FormData();
    formData.append('company_name', companyName);
    formData.append('description', description);
    formData.append('experience', Number(experience));
    formData.append('category_code', category);
    
    // אם המשתמש בחר קובץ לוגו, נוסיף אותו תחת השם 'file' כפי שהשרת מצפה לו
    if (file) {
      formData.append('file', file);
    }

    try {
      // שליחת הבקשה עם ה-FormData
      await api.post('/job', formData, {
        headers: {
          // חובה להוסיף את סוג התוכן עבור העלאת קבצים
          'Content-Type': 'multipart/form-data'
        }
      });
      
      // לאחר שמירה מוצלחת - חזרה אוטומטית ללוח המשרות
      navigate('/');
    } catch (err) {
      console.error("שגיאה בפרסום משרה", err);
      setError(err.response?.data?.message || "שגיאה בפרסום המשרה. ודא שאתה מחובר וכל השדות תקינים.");
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', direction: 'rtl', padding: '20px', backgroundColor: '#262626', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: 'white' }}>פרסום משרה חדשה</h2>
      
      {error && <p style={{ color: '#ff4444', backgroundColor: 'rgba(255,68,68,0.1)', padding: '10px', borderRadius: '4px' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>שם החברה:</label>
          <input 
            type="text" 
            value={companyName} 
            onChange={e => setCompanyName(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>תיאור המשרה:</label>
          <textarea 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            required 
            rows="4"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white', resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>שנות ניסיון נדרשות:</label>
          <input 
            type="number" 
            value={experience} 
            onChange={e => setExperience(e.target.value)} 
            required 
            min="0"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>קטגוריית משרה:</label>
          <select 
            value={category} 
            onChange={e => setCategory(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }}
          >
            <option value="">בחר קטגוריית משרה</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>העלאת לוגו חברה:</label>
          <input 
            type="file" 
            onChange={handleFileChange}
            accept="image/*"
            style={{ color: 'white' }}
          />
        </div>

        <button type="submit" style={{
          backgroundColor: '#4caf50', color: 'white', border: 'none', padding: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', borderRadius: '4px', marginTop: '10px'
        }}>
          אישור ופרסום
        </button>
      </form>
    </div>
  );
}

export default AddJob;