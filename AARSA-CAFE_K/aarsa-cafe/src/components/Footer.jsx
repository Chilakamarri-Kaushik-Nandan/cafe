
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-brand">
          <h2>AARSA<span>.</span></h2>

          <p>
            Every Cup Tells a Story.
          </p>

          <p className="footer-description">
            A place where exceptional coffee,
            thoughtful craftsmanship and beautiful
            moments come together.
          </p>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-links">
          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#about">Our Story</a>
          <a href="#menu">Our Menu</a>
          <a href="#contact">Contact</a>
        </div>

        {/* SOCIAL LINKS */}

        <div className="footer-social">
          <h3>Follow Us</h3>

          <a href="#contact">Instagram</a>
          <a href="#contact">Facebook</a>
          <a href="#contact">Pinterest</a>
        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} AARSA Cafe. All rights reserved.</p>

        <p>Made with love and coffee.</p>
      </div>

    </footer>
  )
}

export default Footer
