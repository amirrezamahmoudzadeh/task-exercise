import { Link } from "react-router";

export default function HomeView() {
  return (
    <div>
      <Link to={{ pathname: "/users" }}>Users</Link>
      <br />
      <Link to={{ pathname: "/stats" }}>Stats</Link>
    </div>
  );
}
