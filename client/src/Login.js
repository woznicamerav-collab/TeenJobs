import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login({ serverUrl, styles, onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' או 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setMessage('נא למלא מייל וסיסמה');
      setIsError(true);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setMessage('נא להזין כתובת מייל תקינה');
      setIsError(true);
      return;
    }

    const endpoint = mode === 'login' ? '/auth/login' : '/api/register';
    setIsLoading(true);

    try {
      const response = await fetch(`${serverUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setMessage(
          data.message ||
            (mode === 'login' ? 'התחברת בהצלחה!' : 'ההרשמה הושלמה בהצלחה!')
        );
        setIsError(false);

        if (mode === 'login') {
          const userData = data.user || {
            id: data.user_id ?? null,
            email: trimmedEmail,
          };
          onLoginSuccess(userData);
          navigate('/');
        }
      } else {
        setMessage(data.detail || 'אירעה שגיאה');
        setIsError(true);
      }
    } catch (err) {
      setMessage('לא ניתן להתחבר לשרת');
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setMessage('');
    setIsError(false);
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit} noValidate>
        <h1 style={styles.title}>
          {mode === 'login' ? '🔐 כניסה' : '📝 הרשמה'}
        </h1>

        <input
          style={styles.input}
          type="email"
          placeholder="כתובת מייל"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />

        <button style={styles.button} type="submit" disabled={isLoading}>
          {isLoading ? 'שולח...' : mode === 'login' ? 'כניסה' : 'הרשמה'}
        </button>

        {message && (
          <p
            style={{
              color: isError ? 'red' : 'green',
              textAlign: 'center',
              marginTop: 12,
            }}
          >
            {message}
          </p>
        )}

        <p style={{ textAlign: 'center', marginTop: 16, color: '#666' }}>
          {mode === 'login' ? 'אין לך חשבון? ' : 'כבר רשום? '}
          <span
            style={{
              color: '#4f46e5',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
            onClick={toggleMode}
          >
            {mode === 'login' ? 'הירשם כאן' : 'כנס כאן'}
          </span>
        </p>

        <p style={{ textAlign: 'center', marginTop: 4 }}>
          <Link
            to="/register-resident"
            style={{ color: '#4f46e5', textDecoration: 'underline' }}
          >
            רישום תושב חדש
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;