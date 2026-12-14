import { useState } from "react";
import { StudentContext } from "./StudentContextValue";

function StudentProvider({ children }) {
    const [favourites, setFavourites] = useState([]);

    function addFavourite(student) {
        const alreadyAdded = favourites.some(
            (item) => item.id === student.id
        );

        if (!alreadyAdded) {
            setFavourites([...favourites, student]);
        }
    }

    function removeFavourite(id) {
        setFavourites(
            favourites.filter((student) => student.id !== id)
        );
    }

    return (
        <StudentContext.Provider
            value={{ favourites, addFavourite, removeFavourite }}
        >
            {children}
        </StudentContext.Provider>
    );
}

export default StudentProvider;