import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Database, Plus, RefreshCw, AlertCircle } from 'lucide-react';

const SupabaseTest = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [name, setName] = useState('');
    const [className, setClassName] = useState('');

    const fetchStudents = async () => {
        setLoading(true);
        setError(null);
        try {
            const { data, error } = await supabase
                .from('students')
                .select('*');
            
            if (error) throw error;
            setStudents(data || []);
        } catch (err) {
            setError(err.message);
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const addStudent = async (e) => {
        e.preventDefault();
        if (!name || !className) return alert('Please fill in all fields');
        
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('students')
                .insert([{ name, class: className }]);
            
            if (error) throw error;
            
            alert('Student added successfully!');
            setName('');
            setClassName('');
            fetchStudents();
        } catch (err) {
            setError(err.message);
            alert('Error adding student: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Database size={40} color="var(--primary)" /> Supabase Integration
            </h1>

            {error && (
                <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid var(--accent-red)', color: 'var(--accent-red)', padding: '1rem', borderRadius: '12px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <AlertCircle size={24} />
                    <div>
                        <strong>Error:</strong> {error}
                        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Make sure you have created the "students" table in Supabase and enabled RLS policies.</p>
                    </div>
                </div>
            )}

            <div className="glass-card" style={{ marginBottom: '3rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: '800' }}>Add New Student</h3>
                <form onSubmit={addStudent} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <input 
                        className="glass-input" 
                        placeholder="Student Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ flex: 2, minWidth: '200px' }}
                    />
                    <input 
                        className="glass-input" 
                        placeholder="Class (e.g. 10A)" 
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        style={{ flex: 1, minWidth: '120px' }}
                    />
                    <button className="btn-glass" type="submit" disabled={loading}>
                        {loading ? <RefreshCw className="animate-spin" size={18} /> : <Plus size={18} />}
                        Add Student
                    </button>
                </form>
            </div>

            <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontWeight: '800' }}>Student List (Supabase)</h3>
                    <button onClick={fetchStudents} className="btn-glass" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
                    </button>
                </div>

                {students.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '2rem' }}>No students found. Add one above!</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {students.map((student, idx) => (
                            <div key={student.id || idx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ fontWeight: '700' }}>{student.name}</h4>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>Class: {student.class}</p>
                                </div>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>ID: {student.id}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupabaseTest;
