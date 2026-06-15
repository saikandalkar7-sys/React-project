import styles from "./navbar.module.css";

function Navbar() {
  const menuItems = [
    "Home",
    "Features",
    "Pricing",
    "FAQs",
    "About",
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Sidebar</div>

      <ul className={styles.navLinks}>
        {menuItems.map((item) => (
          <li key={item}>
            <a href={item}>{item}</a>
          </li>
        ))}
      </ul>

      <div className={styles.navRight}>
        <input
          type="text"
          className={styles.searchBox}
        />

        <button className={styles.loginBtn}>
          Login
        </button>

        <button className={styles.signupBtn}>
          Sign-up
        </button>
      </div>
    </nav>
  );
}

export default Navbar;