
function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-content">

                <p className="hero-subtitle">
                    WELCOME TO AARSA CAFE
                </p>

                <h1>
                    Every Cup
                    <br />
                    Tells a Story.
                </h1>

                <p className="hero-description">
                    Discover the art of exceptional coffee.
                    A beautiful space, carefully crafted flavours
                    and moments worth remembering.
                </p>

                <div className="hero-buttons">
                    <a href="#menu" className="primary-btn">
                        Explore Menu
                    </a>

                    <a href="#about" className="secondary-btn">
                        Our Story
                    </a>
                </div>

            </div>

            <div className="hero-image">
                <div className="hero-placeholder">
                    AARSA COFFEE EXPERIENCE
                </div>
            </div>

        </section>
    )
}

export default Hero
