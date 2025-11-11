import { useEffect, useRef } from "react";

const IMAGES = [
    { src: "/mission1.jpg", caption: "Вдъхновение чрез четене" },
    { src: "/mission2.jpg", caption: "Книгите ни свързват" },
    { src: "/mission3.jpg", caption: "Магията на знанието" },
    { src: "/mission4.jpg", caption: "Истории, които вдъхновяват" },
    { src: "/mission5.jpg", caption: "Малки стъпки, големи промени" },
    { src: "/mission6.jpg", caption: "Тишина и идеи" },
];

const MissionPage = () => {
    const gridRef = useRef<HTMLDivElement | null>(null);

    // Reveal анимация при скрол (IntersectionObserver)
    useEffect(() => {
        const el = gridRef.current;
        if (!el) return;

        const cards = Array.from(el.querySelectorAll(".card.reveal"));
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting)
                        (e.target as HTMLElement).classList.add("is-visible");
                });
            },
            { threshold: 0.15 }
        );

        cards.forEach((c) => io.observe(c));
        return () => io.disconnect();
    }, []);

    return (
        <section className="mission-page">
            <div className="mission-container">
                <h1 className="headline">Our Mission</h1>
                <p className="lead">
                    At <strong>Booktopia</strong>, our purpose is to ignite the passion
                    for reading and make great books accessible to everyone. We curate
                    collections that inspire curiosity, imagination, and growth.
                </p>
                <p className="lead">
                    Our journey is driven by the belief that every book can change a life
                    — and that every reader deserves to find their next favorite story.
                </p>
            </div>

            <div ref={gridRef} className="gallery-grid">
                {IMAGES.map((img, i) => (
                    <figure
                        className={`card reveal ${
                            i % 3 === 0 ? "tall" : i % 3 === 1 ? "wide" : ""
                        }`}
                        key={i}
                    >
                        <img src={img.src} alt={img.caption} loading="lazy" />
                        <figcaption>{img.caption}</figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
};

export default MissionPage;
