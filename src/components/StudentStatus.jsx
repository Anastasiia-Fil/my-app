import { useState } from "react";

function StudentStatus() {


const [isEnrolled, setIsEnrolled] = useState(false);
//const handlebutton = () => {
    //setIsEnrolled(!isEnrolled);

return (
    <div>

        <h2>Student Status</h2>

        {isEnrolled ? (
            <p>The student is enrolled.</p>
        ) : (
            <p>The student is not enrolled.</p>
        )}

        <button
            onClick={() => setIsEnrolled(!isEnrolled)}
        >
            {isEnrolled ? "Unenroll" : "Enroll"}
        </button>

    </div>
);


}

export default StudentStatus;