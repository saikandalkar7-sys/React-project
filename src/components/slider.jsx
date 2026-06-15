import styles from "./silder.module.css";

function Slider({ selectdata, setselect }) {
  return (
    <aside className={styles.sidebar}>
      <h3>Sidebar</h3>

      <ul>
        <li
          className={
            selectdata === "Home"
              ? styles.active
              : ""
          }
          onClick={() => setselect("Home")}
        >
          Home
        </li>

        <li
          className={
            selectdata === "Create Post"
              ? styles.active
              : ""
          }
          onClick={() => setselect("Create Post")}
        >
          Create Post
        </li>
      </ul>

      <div className={styles.profile}>
        <img
          src="https://i.pravatar.cc/40"
          alt=""
        />
        <span>mdo</span>
      </div>
    </aside>
  );
}

export default Slider;