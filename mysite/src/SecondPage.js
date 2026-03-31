import { Link, useLocation } from "react-router-dom";

function SecondPage() {
    const location = useLocation();
    const users = location.state.users;

    return (
        <div>
            <h1>Second page</h1>
            <h2>Your name: {users[0].UserId}</h2>
            <h2>Your age: {users[0].UserAge}</h2>
            <Link to={"/"}>
                <button>Go Back</button>
            </Link>
        </div>
    );
}

export default SecondPage;