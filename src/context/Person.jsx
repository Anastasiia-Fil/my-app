import React, { useState } from "react"
import { DisplayName } from "./DisplayName"
import { NameContext, PersonContext } from "./NameContext"




export function Person(){   
    const [name, setName]=useState("")
    const [lastname, setLastname]=useState("")
    const [namelist, setNamelist]=useState([])
    const [adress, setAddress]=useState("")

    function handlesubmit(event){
        event.preventDefault();
        setNamelist([...namelist,{name:name,lastname:lastname, adress:adress}])
    }
    const namedetail = {name:"Aron", lastname:"Tom", adress:"123 Main St"}
    return(
        <PersonContext.Provider value={namelist}>      
            <NameContext.Provider value={namedetail}>
                <form onSubmit={handlesubmit}>
                    <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} />
                    <input type="text" value={lastname} onChange={(e)=>{setLastname(e.target.value)}} />
                    <input type="text" value={adress} onChange={(e)=>{setAddress(e.target.value)}} />
                    <button type="submit">Send</button>
                </form>
                <DisplayName  />
            </NameContext.Provider>
        </PersonContext.Provider>
    )
}