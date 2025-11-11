import { useParams } from "react-router-dom";

const BookDetailsPage = () => {
    const { id } = useParams();
    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h2>Детайли за книга #{id}</h2>
            <p>Описание, цена и информация за избраната книга.</p>
        </div>
    );
};
export default BookDetailsPage;
