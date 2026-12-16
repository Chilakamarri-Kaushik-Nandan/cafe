function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                AARSA<span>.</span>
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#menu">Menu</a>
                <a href="#contact">Contact</a>
            </div>

            <a href="#contact" className="reserve-btn">
                Reserve a Table
            </a>

        </nav>
    )
}

export default Navbar
