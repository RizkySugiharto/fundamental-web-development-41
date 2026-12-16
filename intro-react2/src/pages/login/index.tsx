import { Link } from "react-router";
import styles from './styles.module.css';

export default function LoginPage() {
    return (
        <>
            <h1 className={`${styles.first} ${styles.second}`}>Login Page</h1>
            <Link to="/">
                <button>Back to Home</button>
            </Link>
        </>
    );
}