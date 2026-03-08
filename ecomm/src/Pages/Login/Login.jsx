import styles from "./Login.module.css";

function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.main}>
      <div className={styles.header}>
        <h1>LOGIN</h1>
      </div>
      <div className={styles.form}>
        <input type="text" placeholder="Username" className={styles.input} />
        <input type="password" placeholder="Password" className={styles.input} />
        <button className={styles.button}>Login</button>
        <div className={styles.register}>
          <p>REGISTER</p>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Login;
