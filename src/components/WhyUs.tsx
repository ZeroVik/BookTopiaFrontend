const WhyUs = () => {
    return (
        <section className="why-choose-us">
            <h2>Защо да изберете Booktopia?</h2>
            <p className="why-subtitle">
                В Booktopia вярваме, че книгите са повече от думи — те са преживяване. Ето защо нашият магазин
                предлага внимателно подбрани издания и аксесоари за всеки читател.
            </p>

            <div className="why-grid">
                <div className="why-card">
                    <img src="/photos/books.jpg" alt="Books" />
                    <h3>Книги за всеки вкус</h3>
                    <p>Открий вдъхновяващи заглавия – от класики до съвременни бестселъри.</p>
                    <button className="btn-learn">Виж повече</button>
                </div>

                <div className="why-card">
                    <img src="/photos/accessories.jpg" alt="Accessories" />
                    <h3>Аксесоари за четене</h3>
                    <p>Елегантни отметки, лампи и калъфи, които правят четенето още по-удобно.</p>
                    <button className="btn-learn">Виж повече</button>
                </div>

                <div className="why-card">
                    <img src="/photos/offers.jpg" alt="Special Offers" />
                    <h3>Ексклузивни оферти</h3>
                    <p>Промоции, лимитирани издания и подаръчни комплекти за ценители.</p>
                    <button className="btn-learn">Виж повече</button>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
