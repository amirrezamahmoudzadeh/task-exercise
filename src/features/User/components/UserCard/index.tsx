import { Link } from "react-router";
import styles from "./styles.module.css";
import type { UserModel } from "../../types/user.type";

type Props = UserModel;

export default function UserCard({ name, email, phone, id }: Props) {
  return (
    <Link to={{ pathname: id.toString() }}>
      <div className={styles.card}>
        <div className={styles.container}>
          <h4>
            <b>{name}</b>
          </h4>
          <p>{email}</p>
          <p>{phone}</p>
        </div>
      </div>
    </Link>
  );
}
