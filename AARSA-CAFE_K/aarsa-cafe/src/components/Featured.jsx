
function Featured() {
    return (
        <section className="featured-section">

            <div className="featured-image">
                <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200"
                    alt="Freshly prepared specialty coffee"
                />
            </div>

            <div className="featured-content">

                <p className="featured-subtitle">
                    CRAFTED WITH PASSION
                </p>

                <h2>
                    A Little Moment.
                    <br />
                    <span>A Lot of Magic.</span>
                </h2>

                <p className="featured-description">
                    From the aroma of freshly ground beans to
                    the first comforting sip, discover the little
                    details that make every AARSA experience special.
                </p>

                <a href="#contact" className="featured-btn">
                    EXPERIENCE AARSA
                    <span>↗</span>
                </a>

            </div>

        </section>
    )
}

export default Featured
