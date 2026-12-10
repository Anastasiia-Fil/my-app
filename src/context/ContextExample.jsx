import NameContext from "./NameContext";
import CourseContext from "./CourseContext";
import DisplayName from "./DisplayName";
import DisplayCourse from "./DisplayCourse";

function ContextExample() {
    const fullname = "Tom Kira";
    const courseName = "React Development";

    return (
        <NameContext.Provider value={fullname}>
            <CourseContext.Provider value={courseName}>
                <DisplayName />
                <DisplayCourse />
            </CourseContext.Provider>
        </NameContext.Provider>
    );
}

export default ContextExample;