const ProductGrid = () => {
    const products = [
        {
            name: "Life of Pi",
            price: "$19.99",
            img: "public/photos/7694104_b.jpg",
        }
,
        {
            name: "Harry Potter and the Philosopher’s Stone - Book 1",
            price: "$22.99",
            img: "public/photos/harry.jpg",
        },
        {
            name: "The Art City",
            price: "$21.99",
            img: "https://via.placeholder.com/180x250?text=The+Art+City",
        },
        {
            name: "History Unfolded",
            price: "$17.49",
            img: "https://via.placeholder.com/180x250?text=History+Book",
        },
    ];

    return (
        <section className="products">
            <h2>New Arrival Products</h2>
            <div className="product-grid">
                {products.map((p, i) => (
                    <div className="product-card" key={i}>
                        <img src={p.img} alt={p.name} />
                        <h3>{p.name}</h3>
                        <p>{p.price}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
