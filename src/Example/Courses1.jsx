function Course1(props) {
   
    return <h2>Course Name: {props.name}</h2>;
}



function Message (props)
    {
return (
    <h3>Course portal

        
    </h3>
)
    }


function Courses1() {
    return (
        <div style = {{backgroundColor:"gray"}}>
            <h1>Course Portal</h1>
            <Course1 name="React Development" />
             <Course1 name="React Development" />
        </div>
    );
}

export default Courses1;