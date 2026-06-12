import React, { useState, useEffect } from 'react';
import api from '../services/api';

function JobList() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/job')
            .then(res => {
                setJobs(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("שגיאה בהבאת משרות", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p style={{ textAlign: 'center', color: '#fff' }}>טוען משרות מהשרת...</p>;

    return (
        <div style={{ direction: 'rtl', padding: '20px' }}>
            <h2 style={{ color: '#fff', marginBottom: '20px' }}>לוח משרות דרושים</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                {jobs.map(job => (
                    <div key={job._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', color: '#333333' }}>
                        
                        {/* מיכל מוגן לתמונת הלוגו */}
                        <div style={{ width: '100%', height: '150px', backgroundColor: '#f5f5f5', borderRadius: '4px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                            {job.url && !job.url.includes('undefined') ? (
                                <img 
                                    src={`http://localhost:5000/${job.url}`} 
                                    alt={job.company_name} 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    onError={(e) => { 
                                        e.target.onerror = null; 
                                        e.target.parentNode.innerHTML = `<div style="font-size: 50px;">💼</div>`;
                                    }}
                                />
                            ) : (
                                <div style={{ fontSize: '50px' }}>💼</div>
                            )}
                        </div>

                        {/* פרטי המשרות עם צבע טקסט כהה ומודגש */}
                        <h3 style={{ color: '#111111', margin: '5px 0 10px 0', fontSize: '1.3rem' }}>{job.company_name}</h3>
                        <p style={{ margin: '5px 0', color: '#222222' }}><strong style={{ color: '#000' }}>תיאור תפקיד:</strong> {job.description}</p>
                        <p style={{ margin: '5px 0', color: '#222222' }}><strong style={{ color: '#000' }}>שנות ניסיון נדרשות:</strong> {job.experience}</p>
                        <p style={{ margin: '5px 0', color: '#222222' }}><strong style={{ color: '#000' }}>קטגוריה:</strong> {job.category_code?.name || 'כללי'}</p>
                        
                        <hr style={{ border: '0.5px solid #ddd', width: '100%', margin: '15px 0 10px 0' }} />
                        <small style={{ color: '#555555', fontSize: '0.85rem' }}>
                            ליצירת קשר: {job.advertiser_code?.email || 'לא צוין'} | טלפון: {job.advertiser_code?.phone || 'לא צוין'}
                        </small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default JobList;