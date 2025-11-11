const LifeOfPiProduct = () => {
    return (
        <section className="featured-product">
            <div className="product-showcase">
                <div className="product-image">
                    <img src="/images/life-of-pi.jpg" alt="Life of Pi" />
                </div>

                <div className="product-info">
                    <h2>Life of Pi</h2>
                    <p className="author">by Yann Martel</p>
                    <p className="description">
                        A young boy survives a shipwreck and finds himself adrift on the Pacific
                        Ocean with a Bengal tiger. An unforgettable story of survival,
                        faith and imagination.
                    </p>
                    <p className="price">$19.99</p>
                    <button className="btn-add">Add to Cart</button>
                </div>
            </div>
        </section>
    );
};

export default LifeOfPiProduct;
