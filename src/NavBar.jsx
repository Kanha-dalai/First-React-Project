import "./NavBar.css";
const NavBar = () => {
  return (
    <div>
    <nav className="navbar">
      <div className="logo">MyLogo</div>

      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contactus">ContactUs</a></li>
        <li><a href="/register">Register</a></li>
        <li><a href="/booking">Booking</a></li>
      </ul>
    </nav>

    </div>
  )
}

export default NavBar