import { useNavigate } from "react-router-dom";

const HeroSection = () => {
    const navigate = useNavigate();

    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Welcome to Booktopia</h1>
                <p>Discover your next great read from our curated collection.</p>
                <div className="hero-buttons">
                    <button
                        className="btn-primary"
                        onClick={() => navigate("/shop")}
                    >
                        Shop Now
                    </button>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
