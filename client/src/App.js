import React, { useState } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Hello from './Hello';
import RegisterResident from './RegisterResident';
import Login from './Login';

// כתובת השרת — React מדבר עם השרת דרך כתובת זו
const SERVER_URL = 'http://localhost:8000';
const STORAGE_KEY = 'teenjobs_user';

function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function App() {
  const [currentUser, setCurrentUser] = useState(getStoredUser);
  const loggedInEmail = currentUser?.email || null;

  const handleLoginSuccess = (userData) => {
    const normalizedUser =
      typeof userData === 'string' ? { email: userData } : userData;
    setCurrentUser(normalizedUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedUser));
    } catch {
      // שמירה מקומית לא זמינה
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // שמירה מקומית לא זמינה
    }
  };

  // מסך ברוך הבא — למשתמש מחובר
  const welcomePage = (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>✅ ברוך הבא!</h1>
        <p style={{ textAlign: 'center', color: '#555' }}>{loggedInEmail}</p>
        <Link to="/hello" style={{ textAlign: 'center', color: '#4f46e5' }}>
          לדף hello
        </Link>
        <button style={styles.button} onClick={handleLogout}>
          התנתק
        </button>
      </div>
    </div>
  );

  // הדפים של האפליקציה — כל כתובת מציגה רכיב אחר
  return (
    <Routes>
      <Route
        path="/"
        element={
          loggedInEmail ? (
            welcomePage
          ) : (
            <Login
              serverUrl={SERVER_URL}
              styles={styles}
              onLoginSuccess={handleLoginSuccess}
            />
          )
        }
      />
      <Route
        path="/login"
        element={
          loggedInEmail ? (
            <Navigate to="/" replace />
          ) : (
            <Login
              serverUrl={SERVER_URL}
              styles={styles}
              onLoginSuccess={handleLoginSuccess}
            />
          )
        }
      />
      <Route
        path="/register-resident"
        element={<RegisterResident serverUrl={SERVER_URL} styles={styles} />}
      />
      <Route
        path="/hello"
        element={
          <Hello user={loggedInEmail} serverUrl={SERVER_URL} styles={styles} />
        }
      />
    </Routes>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f0f2f5',
    fontFamily: 'Arial, sans-serif',
    direction: 'rtl',
  },
  card: {
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  title: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '8px',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    textAlign: 'right',
  },
  button: {
    padding: '12px',
    background: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '4px',
  },
};

export default App;