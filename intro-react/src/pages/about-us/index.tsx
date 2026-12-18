import { Link } from "react-router";
import styles from './styles.module.css';
import Button from "../../components/Button";

export default function AboutUsPage() {
    return (
        <>
            <h1 className={`${styles.first} ${styles.second}`}>About Us Page</h1>
            <Link to="/">
                <Button text="Back to Home" width="100%" />
            </Link>
        </>
    );
}