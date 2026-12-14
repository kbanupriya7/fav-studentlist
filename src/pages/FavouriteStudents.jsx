import { useContext } from "react";
import { StudentContext } from "../context/StudentContextValue";

function FavouriteStudents() {
    const { favourites, removeFavourite } = useContext(StudentContext);

    return (
        <div className="container">
            <h1>Favourite Students</h1>
            <p className="subtitle">
                Your selected favourite students.
            </p>

            {favourites.length === 0 ? (
                <div className="empty-message">
                    <h3>No favourite students added yet</h3>
                    <p>Go to the student list and add your favourites.</p>
                </div>
            ) : (
                <div className="student-grid">
                    {favourites.map((student) => (
                        <div className="student-card" key={student.id}>
                            <div className="student-info">
                                <h3>{student.name}</h3>
                                <p>Roll Number: {student.rollNo}</p>
                            </div>

                            <button
                                className="remove-btn"
                                onClick={() => removeFavourite(student.id)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FavouriteStudents;