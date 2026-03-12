import styles from "./Register.module.css";
import { useState } from "react";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Register() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [state, setState] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const handleRegister = async () => {
    console.log("Register button clicked!");
    if (password !== confirmPassword) {
      console.log("Passwords do not match");
      setError("Passwords do not match");
      return;
    }
    try {
      console.log("Sending payload:", { fname: firstName, lname: lastName, age, state, email, password, confirmPassword });
      const response = await axios.post('http://localhost:3001/register', {
        fname: firstName,
        lname: lastName,
        age: age,
        state: state,
        email: email,
        password: password,
        confirmPassword: confirmPassword
      });
      console.log("Response received:", response);
      
      if (response.status === 201) {
        alert("Registration successful! Redirecting to login.");
        navigate('/login');
      }
    } catch (err) {
      console.error("Registration error:", err);
      const errorMsg = err.response?.data?.message || 'Registration failed';
      setError(errorMsg);
      alert("Error: " + errorMsg);
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <div className={styles.header}>
          <h1>REGISTER</h1>
        </div>
        <div className={styles.form}>
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          <div className={styles.name}>
            <div className={styles.fname}>
              <label>FIRST NAME</label>
              <input onChange={(e)=>{setFirstName(e.target.value)}} type="text" className={styles.input} />
            </div>
            <div className={styles.fname}>
              <label>SECOND NAME</label>
              <input onChange={(e)=>{setLastName(e.target.value)}} type="text" className={styles.input} />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.age}>
              <label>AGE</label>
              <input onChange={(e)=>{setAge(e.target.value)}} type="number" className={styles.input} />
            </div>
            <div className={styles.state}>
              <label>STATE</label>
              <input onChange={(e)=>{setState(e.target.value)}} type="text" className={styles.input} />
            </div>
          </div>
          <div className={styles.email}>
            <label>EMAIL</label>
            <input onChange={(e)=>{setEmail(e.target.value)}} type="email" className={styles.input} />
          </div>
          <div className={styles.password}>
            <label>PASSWORD</label>
            <input onChange={(e)=>{setPassword(e.target.value)}}  type="password" className={styles.input} />
          </div>
          <div className={styles.confirmPassword}>
            <label>CONFIRM PASSWORD</label>
            <input onChange={(e)=>{setConfirmPassword(e.target.value)}} type="password" className={styles.input} />
          </div>
          <button className={styles.button} onClick={handleRegister}>Register</button>
        </div>
      </div>
    </div>
  );
}
export default Register;