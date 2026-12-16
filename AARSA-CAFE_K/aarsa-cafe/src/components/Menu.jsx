
const menuItems = [
    {
        id: 1,
        name: 'Classic Espresso',
        description: 'Rich, bold and perfectly extracted coffee.',
        price: 120,
        image:
            'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700',
    },
    {
        id: 2,
        name: 'Cappuccino',
        description: 'Smooth espresso topped with silky milk foam.',
        price: 160,
        image:
            'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=700',
    },
    {
        id: 3,
        name: 'Cafe Latte',
        description: 'A balanced blend of espresso and steamed milk.',
        price: 180,
        image:
            'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700',
    },
    {
        id: 4,
        name: 'Mocha',
        description: 'A delicious combination of coffee and chocolate.',
        price: 200,
        image:
            'https://images.unsplash.com/photo-1579888071069-c107a6f79d82?w=700',
    },
]

function Menu() {
    return (
        <section className="menu-section" id="menu">

            <div className="menu-heading">
                <p className="menu-subtitle">OUR SELECTION</p>

                <h2>Discover Our Menu</h2>

                <p className="menu-intro">
                    Crafted with passion, served with love.
                    Find your perfect cup at AARSA.
                </p>
            </div>

            <div className="menu-grid">

                {menuItems.map((item) => (
                    <div className="menu-card" key={item.id}>

                        <div className="menu-card-image">
                            <img src={item.image} alt={item.name} />
                        </div>

                        <div className="menu-card-content">

                            <h3>{item.name}</h3>

                            <p>{item.description}</p>

                            <div className="menu-card-bottom">

                                <span>₹{item.price}</span>

                                <a href="#contact">
                                    Order Now
                                </a>

                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    )
}

export default Menu
