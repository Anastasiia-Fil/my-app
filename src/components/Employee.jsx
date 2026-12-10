import { useState } from "react";

function Employee() {
  const [employee, setEmployee] = useState([]);
  const newEmployee = {id: 101, name: "Tom", role: "Manager"};
const addEmployee = () => {
  setEmployee([...employee, newEmployee]);
}
  return (

    <><p>id: {newEmployee.id}</p>
    <p>name: {newEmployee.name}</p>
    <p>role: {newEmployee.role}</p>
    <button onClick={addEmployee}>Add Employee</button>
    </>
  );
}