import { useFetch } from "../../../core/hooks/useFetch";
import type { UserModel } from "../types/user.type";
import UserCard from "./UserCard";

export default function UsersList() {
  const { data, error, loading } = useFetch<UserModel[]>({
    url: "https://jsonplaceholder.typicode.com/users",
  });

  if (loading) {
    return <p>loading...</p>;
  } else if (error) {
    return <p>An error happened: {error}</p>;
  } else if (!data) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {data.map((user) => {
        return <UserCard key={user.id} {...user} />;
      })}
    </div>
  );
}
