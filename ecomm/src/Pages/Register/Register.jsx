import styles from "./Register.module.css";

function Register() {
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
              <input type="text" className={styles.input} />
            </div>
            <div className={styles.fname}>
              <label>SECOND NAME</label>
              <input type="text" className={styles.input} />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.age}>
              <label>AGE</label>
              <input type="number" className={styles.input} />
            </div>
            <div className={styles.state}>
              <label>STATE</label>
              <input type="text" className={styles.input} />
            </div>
          </div>
          <div className={styles.email}>
            <label>EMAIL</label>
            <input type="email" className={styles.input} />
          </div>
          <div className={styles.password}>
            <label>PASSWORD</label>
            <input type="password" className={styles.input} />
          </div>
          <div className={styles.confirmPassword}>
            <label>CONFIRM PASSWORD</label>
            <input type="password" className={styles.input} />
          </div>
          <button className={styles.button}>Register</button>
        </div>
      </div>
    </div>
  );
}

export default Register;
