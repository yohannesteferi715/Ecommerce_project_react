import "./NotFound.css";
import { Link } from "react-router";
export function PageNotFound() {
    return (
        <>
            <div className="notfound-container">
                <h1 className="notfound-code">404</h1>
                <h2 className="notfound-title">Page Not Found</h2>
                <p className="notfound-text">
                    Sorry, the page you are looking for does not exist.
                </p>

                <Link to="/" className="notfound-link">
                    Go back home
                </Link>
            </div>




        </>
    );
}