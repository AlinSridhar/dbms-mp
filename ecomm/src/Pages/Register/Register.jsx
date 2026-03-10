import styles from "./Register.module.css";
import { useState } from "react";
function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [state, setState] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <div className={styles.header}>
          <h1>REGSITER</h1>
        </div>
        <div className={styles.form}>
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
          <button className={styles.button}>Register</button>
        </div>
      </div>
    </div>
  );
}

export default Register;
