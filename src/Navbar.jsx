function Navbar({ items }) {
  return (
    <nav className="navbar">
      <h2 className="logo">MyApp</h2>

      <ul className="nav-links">
        {items.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>

      <div className="buttons">
        <button>Login</button>
        <button>Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;