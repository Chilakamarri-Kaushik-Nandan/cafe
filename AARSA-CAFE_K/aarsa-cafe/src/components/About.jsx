
function About() {
    return (
        <section className="about-section" id="about">

            {/* Image container */}
            <div className="about-visual">

                <div className="about-image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
                        alt="Freshly brewed specialty coffee"
                    />
                </div>

                <div className="about-image-label">
                    EST. WITH PASSION
                </div>

            </div>

            {/* Text container */}
            <div className="about-details">

                <span className="about-eyebrow">
                    THE AARSA EXPERIENCE
                </span>

                <h2>
                    More Than Coffee.
                    <br />
                    <span>It's a Feeling.</span>
                </h2>

                <div className="about-divider"></div>

                <p className="about-description">
                    At AARSA, coffee is more than just a drink.
                    It's a moment to pause, connect and experience
                    something beautiful.

                    We bring together carefully selected beans,
                    thoughtful craftsmanship and a welcoming
                    atmosphere to make every visit memorable.
                </p>

                <a href="#menu" className="about-link">
                    <span>DISCOVER OUR MENU</span>
                    <span className="about-arrow">↗</span>
                </a>

                <div className="about-signature">
                    Every Cup Tells a Story.
                </div>

            </div>

        </section>
    )
}

export default About
