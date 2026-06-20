import { useParams } from "react-router";
import { useFetch } from "../../../core/hooks/useFetch";
import type { UserModel } from "../types/user.type";
import UserCard from "../components/UserCard";
import type { PostModel } from "../types/post.type";

export default function UserDetailView() {
  const params = useParams();

  const { data, error, loading } = useFetch<UserModel>({
    url: `https://jsonplaceholder.typicode.com/users/${params.uid}`,
  });

  const {
    data: postsData,
    error: postsError,
    loading: postsLoading,
  } = useFetch<PostModel[]>({
    url: `https://jsonplaceholder.typicode.com/users/${params.uid}/posts`,
  });

  if (loading || postsLoading) {
    return <p>loading...</p>;
  } else if (error || postsError) {
    return <p>An error happened: {error}</p>;
  } else if (!data || !postsData) {
    return null;
  }

  return (
    <div>
      <UserCard {...data} />
      <br />
      <h2>{data.name}'s Posts: </h2>

      {postsData.map((item) => {
        return (
          <div key={item.id}>
            <p>{item.title}</p>
            <p>{item.body}</p>
          </div>
        );
      })}
    </div>
  );
}
