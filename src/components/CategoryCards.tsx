const CategoryCards = () => {
    const categories = [
        {
            title: "Discount 20% Kids Books",
            img: "https://via.placeholder.com/200x250?text=Kids+Books",
        },
        {
            title: "Sale 30% History Books",
            img: "https://via.placeholder.com/200x250?text=History+Books",
        },
        {
            title: "The Art City",
            img: "https://via.placeholder.com/200x250?text=Art+Books",
        },
    ];

    return (
        <section className="categories">
            {categories.map((cat, index) => (
                <div className="category-card" key={index}>
                    <img src={cat.img} alt={cat.title} />
                    <p>{cat.title}</p>
                </div>
            ))}
        </section>
    );
};

export default CategoryCards;
