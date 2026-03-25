import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import styles from "./Login.module.css";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:3001/login', {
        email,password});
      if (response.status === 200) {
        localStorage.setItem('userid', response.data.user.userid);
        navigate('/main');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.main}>
      <div className={styles.header}><h1>LOGIN</h1></div>
      <div className={styles.form}>
        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}/>
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}/>
        <button className={styles.button} onClick={handleLogin}>Login</button>
        <div className={styles.register} onClick={() => navigate('/register')} style={{cursor: 'pointer'}}>
          <p>REGISTER</p>
        </div>
      </div>
      </div>
    </div>
  );}
export default Login;