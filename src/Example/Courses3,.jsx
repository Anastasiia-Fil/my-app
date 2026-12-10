import { useState } from "react";

function MessageButton3(props) {
    return <button onClick={() => props.onSendMessage("Hello from the child!")}>Send Message</button>;
}


function MessageBtn(props)
{
    return(
        <div>
            <h2>
                Child component
            </h2>
            <button onClick={() => props.onSendMessage("Hello World!")}>Send Message</button>;
            <p>{props.name}</p>
        </div>    
    )


}
function Child(props){
    return (
<div>
<button onClick={()=>props.sendgreeting("Hello my parent")}>Send</button>

</div>

    )

}
function Goodbye(props){
    return (
<div>
<button onClick={()=>props.goodbye("Good bye...")}>Good bye</button>

</div>

    )

}

function Courses3() {
    const [message, setMessage]= useState("")
  
    const [greetingFromChild, setGreetingFromChild]=useState("")


  const handleMessage = (message) =>  {setMessage(message)}; 
    const handleGreeting = (greeting) => {setGreetingFromChild(greeting)};
        const handleGoodbye = (msg) => {setGoodbye(msg)}


    return (
        <div style = {{border:"solid blue 2px"}}>
            <h1>Course Portal</h1>
            <MessageButton3 onSendMessage={handleMessage} name = "abc" />
            <p>Message from the child: {message} </p>
        </div>
    );
}

export default Courses3;