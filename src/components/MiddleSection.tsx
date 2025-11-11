import { useNavigate } from "react-router-dom";

const MiddleSection = () => {
    const navigate = useNavigate();

    return (
        <section className="middle-section">
            <div className="middle-container">
                <h2>Our Mission</h2>
                <p>
                    At <strong>Booktopia</strong>, we believe that every story deserves to be told.
                    Our mission is to connect readers with books that inspire, educate, and transform lives.
                </p>
                <button
                    className="btn-primary"
                    onClick={() => navigate("/mission")}
                >
                    Learn More
                </button>
            </div>
        </section>
    );
};

export default MiddleSection;
