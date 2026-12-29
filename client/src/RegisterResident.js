import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function RegisterResident({ serverUrl, styles }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // בדיקת שדות חובה בצד הלקוח
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setMessage('נא למלא שם מלא, מייל וסיסמה');
      setIsError(true);
      return;
    }

    if (password.length < 6) {
      setMessage('הסיסמה חייבת להכיל לפחות 6 תווים');
      setIsError(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${serverUrl}/auth/register-resident`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          password,
          phone: phone.trim() || null,
          address: address.trim() || null,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || 'התושב נרשם בהצלחה!');
        setIsError(false);
        setFullName('');
        setEmail('');
        setPassword('');
        setPhone('');
        setAddress('');
      } else {
        setMessage(data.detail || 'אירעה שגיאה ברישום');
        setIsError(true);
      }
    } catch (err) {
      setMessage('לא ניתן להתחבר לשרת');
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h1 style={styles.title}>🏠 רישום תושב</h1>

        <input
          style={styles.input}
          type="text"
          placeholder="שם מלא *"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          style={styles.input}
          type="email"
          placeholder="כתובת מייל *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="סיסמה (לפחות 6 תווים) *"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          style={styles.input}
          type="tel"
          placeholder="טלפון (אופציונלי)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="כתובת / שכונה (אופציונלי)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button style={styles.button} type="submit" disabled={isLoading}>
          {isLoading ? 'שולח...' : 'הרשמה כתושב'}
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
          <Link to="/" style={{ color: '#4f46e5', textDecoration: 'underline' }}>
            חזרה לכניסה
          </Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterResident;