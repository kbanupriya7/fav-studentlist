import { useContext } from "react";
import { StudentContext } from "../context/StudentContextValue";

function StudentList() {
    const { favourites, addFavourite } = useContext(StudentContext);

    const students = [
        { id: 1, name: "Arun Kumar", rollNo: "101" },
        { id: 2, name: "Priya", rollNo: "102" },
        { id: 3, name: "Karthik", rollNo: "103" },
        { id: 4, name: "Divya", rollNo: "104" },
        { id: 5, name: "Rahul", rollNo: "105" },
        { id: 6, name: "Sneha", rollNo: "106" },
        { id: 7, name: "Vijay", rollNo: "107" },
        { id: 8, name: "Anjali", rollNo: "108" }
    ];

    return (
        <div className="container">
            <h1>Student List</h1>
            <p className="subtitle">
                Add your favourite students to your list.
            </p>

            <div className="student-grid">
                {students.map((student) => {
                    const isFavourite = favourites.some(
                        (item) => item.id === student.id
                    );

                    return (
                        <div className="student-card" key={student.id}>
                            <div className="student-info">
                                <h3>{student.name}</h3>
                                <p>Roll Number: {student.rollNo}</p>
                            </div>

                            <button
                                className={isFavourite ? "added-btn" : "add-btn"}
                                onClick={() => addFavourite(student)}
                                disabled={isFavourite}
                            >
                                {isFavourite
                                    ? "Added to Favourites"
                                    : "Add to Favourites"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default StudentList;