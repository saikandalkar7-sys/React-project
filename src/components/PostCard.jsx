import { MdDelete } from "react-icons/md";
import { useContext } from "react";
import { Postlist } from "../store/post-list-store";
import styles from "./PostCard.module.css";

export default function PostCard() {
  const { listpost, deletepost, r,dislike } =
    useContext(Postlist);

  return (
    <>
      {listpost.map((post) => (
        <div key={post.id} className={styles.card}>
          <h3>{post.title}</h3>

          <p>{post.body}</p>

          <p>User: {post.userid}</p>

          <p>Reactions: {post.reaction}</p>

          <div className={styles.tags}>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className={styles.tag}
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className={styles.actions}>
            <button
              className={styles.reactBtn}
              onClick={() => r(post.id)}
            >
              👍 React ({post.reaction})
            </button>
<button
              className={styles.reactBtn}
              onClick={() => dislike(post.id)}
            >
              👎 Dislike ({post.reaction})
            </button>
            <button
              className={styles.deleteBtn}
              onClick={() =>
                deletepost(post.id)
              }
            >
              <MdDelete />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}