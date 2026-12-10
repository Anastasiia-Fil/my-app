import {Link,  outlet} from "react-router-dom";

function    Course() {
  return (
    <div>
      <h1>Course Page</h1>
      <div>
        <Link to="/coursedetail">Course Detail</Link> {"|"}
        <Link to="/topics">Topics</Link >
      </div>
      <p>This is the course page of our application.</p>
    </div>
  );
}           
export default Course;