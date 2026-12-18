import { Link } from "react-router";
import Button from "../../components/Button";

export default function RegisterPage() {
    return (
        <>
            <h1>Register Page</h1>
            <Link to="/">
                <Button text="Back to Home" width="100%" />
            </Link>
        </>
    );
};