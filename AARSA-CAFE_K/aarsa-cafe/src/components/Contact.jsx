
function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-heading">
        <p className="contact-subtitle">
          COME SAY HELLO
        </p>

        <h2>
          Let's Make Your
          <br />
          <span>Next Moment Special.</span>
        </h2>

        <p>
          Whether it's a coffee break, a catch-up
          with friends or a quiet moment for yourself,
          we'd love to welcome you.
        </p>
      </div>

      <div className="contact-container">

        {/* CONTACT INFORMATION */}

        <div className="contact-info">

          <div className="contact-item">
            <h3>Visit Us</h3>
            <p>Your cafe address goes here.</p>
          </div>

          <div className="contact-item">
            <h3>Call Us</h3>
            <p>Your cafe phone number goes here.</p>
          </div>

          <div className="contact-item">
            <h3>Opening Hours</h3>
            <p>Add your cafe opening hours here.</p>
          </div>

        </div>

        {/* CONTACT FORM */}

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Write your message..."
            rows="5"
            required
          ></textarea>

          <button type="submit">
            Send Message ↗
          </button>

        </form>

      </div>

    </section>
  )
}

export default Contact
