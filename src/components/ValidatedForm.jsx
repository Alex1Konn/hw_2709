import { useState, useEffect } from 'react';

export default function ValidatedForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const newErrors = {};
    if (!email.includes('@')) newErrors.email = 'Нужен @';
    if (password.length < 6) newErrors.password = 'Мин. 6 символов';
    setErrors(newErrors);
  }, [email, password]);

  const isValid = Object.keys(errors).length === 0 && email && password;

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ display: 'block', marginBottom: '5px' }} />
      {errors.email && <span style={{color:'red', fontSize: '12px'}}>{errors.email}</span>}
      
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Пароль" style={{ display: 'block', marginBottom: '5px' }} />
      {errors.password && <span style={{color:'red', fontSize: '12px'}}>{errors.password}</span>}
      
      <button disabled={!isValid} style={{ marginTop: '10px' }}>Отправить</button>
    </form>
  );
}