export function Course() {
    const courses = ["Math", "Science", "History", "English"];
    return (
        <>
        <h2>Course List</h2>
            {courses.map((course, index) => (
                <li key={index}>{course}</li>
            ))}
        </>
    )
}       

export default Course; 

