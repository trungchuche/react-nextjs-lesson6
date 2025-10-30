'use client';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function Login() {
    const router = useRouter();

    const handleLogin = (e) => {
        // Giả sử đăng nhập thành công
        router.push('/');
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginBox}>
                <h1 className={styles.title}>Welcome Back</h1>
                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Username:</label>
                        <input
                            type="text"
                            name="username"
                            className={styles.input}
                            placeholder="Enter your username"
                            required
                        />
                    </div>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Password:</label>
                        <input
                            type="password"
                            name="password"
                            className={styles.input}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button type="submit" className={styles.button}>
                        Sign In
                    </button>
                </form>
                <div className={styles.forgotPassword}>
                    <a href="#">Forgot your password?</a>
                </div>
            </div>
        </div>
    );
}