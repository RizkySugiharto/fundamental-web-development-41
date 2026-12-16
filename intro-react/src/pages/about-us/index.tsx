import { Link } from "react-router";
import styles from './styles.module.css';

export default function AboutUsPage() {
    return (
        <>
            <h1 className={`${styles.first} ${styles.second}`}>About Us Page</h1>
            <Link to="/">
                <button>Back to Home</button>
            </Link>
        </>
    );
}