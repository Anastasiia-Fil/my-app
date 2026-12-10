import { useState } from "react"

function Contact(){
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState(" ")
    const [address, setAddress] = useState("")

    const [contact, setContact]=useState({name:"", email:"", phone:"", address:""}) 

    const handleChange = (event)=>{
        setContact({...contact, [event.target.name]:event.target.value})
    }

    const [contacts,setContacts] =useState([])

    const handleSubmit = (event)=>{
        event.preventDefault();
        const newContact = {name:contact.name, email:contact.email, phone:contact.phone, address:contact.address}
          console.log(contact)
        setContacts([...contacts,newContact]);
      
        console.log(contacts)
        // setContact({name:"",email:"", phone:"","address":""})

    }

    return(
        <>
            <h1>Contact Form</h1>
            <h2>Object state</h2>
            <div>
                <form onSubmit={handleSubmit}>
                    <input type="text" value={contact.name} name="name" onChange={handleChange}/>
                    <input type="text" value={contact.email} name="email" onChange={handleChange} />
                    <input type="text" value={contact.phone} name = "phone" onChange={handleChange} />
                    <input type="text" value={contact.address} name = "address" onChange={handleChange} />
                     <button type="submit" >Add contact</button>
                </form>
                <h2>Name {contact.name} </h2>
                <p>Phone {contact.phone}</p>
                <p>Email {contact.email}</p>
                <p>Address {contact.address}</p>

            </div>

            <div>
                  <form>
                  Name  <input type="text" value={name} onChange={(event)=>setName(event.target.value)}/>
                   Email <input type="text" value={email} onChange={(event)=>{setEmail(event.target.value)}} />
                   Phone <input type="text" value={phone}  onChange={(event)=>{setPhone(event.target.value)}} />
                   Address <input type="text" value={address} onChange={(event)=>{setAddress(event.target.value)}} />
                </form>
                   <h2>Name {name} </h2>
                <p>Phone {phone}</p>
                <p>Email {email}</p>
                <p>Address {address}</p>
            </div>
            <div>
                {contacts.map((c,index)=>{
                    return(
                        <div key={index}>
                    <p > {index+1} Name : {c.name} , Email{c.email} , phone:{c.phone} , Address:{c.address}    </p>
                    </div>
                    )
                    
                })}

            </div>

        </>
    )
}

export default Contact;