
import React from "react";
import { Person } from "./context/Person";
import "./index.css";

function App() {
  return (
    <>
      <Person />
    </>
  );
}

export default App;

    // </>
    // <> 
    // <h3>Routing Example</h3>
    // <BrowserRouter>
    //   <Navigation />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/course" element={<Course />} />
    //     <Route path="/topics" element={<Topics />} />
    //     <Route path="/coursedetail" element={<CourseDetail />} />
    //     <Route path="/topics" element={<Topics />} />
    //   </Routes>

    // </BrowserRouter></>
//   );
// }

// export default App;


// import { useState } from "react";
// // import { Course } from "./components/Course";
// // import { Student } from "./components/Student";
// // import { CourseItem } from "./components/CourseItem";
// // import { Book } from "./components/Book";
// // import Employee from "./components/Employee";
// //import Profile from "./components/Profile";
// //import Profile2 from "./components/Profile2";
// import Contacts from "./components/contacts";
// import Counter from "./components/Counter";
// import ShoppingCart from "./components/ShoppingCart";
// import StudentSearch from "./components/StudentSearch";
// import Users from "./components/Users";
// import StudentStatus from "./components/StudentStatus";
// import Course from "./components/Course";
// import ShoppingCart1 from "./components/ShoppingCart1";
// import ShoppingCart2 from "./components/ShoppingCart2";


// function App() {
//   {
//     /* const [student, setStudent] = useState({
//     id: 1,
//     name: "Ali",
//     dept: "SD",
//   });

//   const { id, name, dept } = student;

//   const course = "Web programming";*/
//   }

//   return (
//     <>
//       {/* <h1>State variable with object and array</h1>

//       <p>Name: {name}</p>

//       <p>id: {student.id}</p>
//       <p>name: {student.name}</p>
//       <p>dept: {student.dept}</p>

//       <p>id: {id}</p>
//       <p>name: {name}</p>

//       <input
//         type="button"
//         onClick={() => setStudent({ ...student, course: course })}
//         value="Add course"
//       />
//       <h1>Employe information</h1>
//       <Employee /> */}
//       {/* <Profile />
//       <Profile2/> */}
//       <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightpink",
//         }}
//       >
//         <Counter />
//       </div>
//       <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightblue",
//         }}
//       >
//         <ShoppingCart />
//       </div>
//  <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightblue",
//         }}
//       >
//         <ShoppingCart1 />
//       </div>
//        <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightblue",
//         }}
//       >
//         <ShoppingCart2 />
//       </div>

//       <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightgreen",
//         }}
//       >
//         <StudentSearch />{" "}
//       </div>
//      <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightpink",
//         }}
//       >
//         <Users />
//       </div>
//       <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightgreen",
//         }}
//       >
//         <StudentStatus />
//       </div>
//       <div
//         style={{
//           marginTop: "20px",
//           marginBottom: "20px",
//           backgroundColor: "lightblue",
//         }}
//       >
//         <Course />
//       </div>
//     </>
//   );
// }

// export default App;

// {
//   /*const [name, setName] = useState("Thomas");
//   const changeName = () => {
//     setName("Kaleb");
//   }
//   const [count, setCount] = useState(0);
  
//  const [book, setBook] = useState({
//     cname: "The Great Gatsby",
//     author: "F. Scott Fitzgerald"
//   });

//   return (
//     <>
//       <h2>My react State topic </h2>
      

//       {/*<Student dept="SD" />
//       <Student
//         address="CA"
//         term="2"
//         dept="IT"
//       />
//       <Student dept="Maths">
//         <p>Course details info for this sudent</p>
//         <Course cname="LA" />
//       </Student>
//       <Course/>*/
// }

// {
//   /*<p>{name}</p>

//       <button onClick={changeName}>Change Name to Kaleb</button> {/*exapmle1 to setname to Kaleb*/
// }
// {
//   /*<button onClick={()=> setName("Aron")}>Change Name to Aron</button> {/*example2*/
// }

// {
//   /*<p>Count: {count}</p>
//       <button onClick={()=> setCount(count - 1)}>Decrement</button>
//       <button onClick={()=> setCount(count + 1)}> Increment</button>


//        {/* <CourseItem cname="LA" crdt="3" />*/
// }

// {
//   /*<p> Book details</p>
//        <Book cname={book.cname} author={book.author} />
     
//         <button onClick={()=> setBook({...book, cname: "The Gone with the Wind", author: "Margaret Mitchell"})}>Read Book "The gone with the Wind</button>
//         <button onClick={()=> setBook({...book, cname: "The Great Gatsby", author: "F. Scott Fitzgerald"})}>Read Book "The Great Gatsby</button>
//     </>
//   );*
// }*/
// }
