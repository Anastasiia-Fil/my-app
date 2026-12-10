import { useContext   } from "react"
import { NameContext, PersonContext} from "./NameContext"
export function DisplayName(){
    const dataset = useContext(NameContext)
    const presondata = useContext(PersonContext)
    return(
        <div>
            <p>First name :{dataset.name}</p>
            <p>Last name:{dataset.lastname}</p>
            <p>Adress:{dataset.adress}</p>
            <h2>Profile info:  </h2>
            <p>{presondata?presondata.map((ele, index)=>{
                return <ul>
                    <li key={index}>{ele.name} , {ele.lastname}, {ele.adress}</li>
                </ul>
            }):"No profile data available"}</p>
        </div>
    )
}
 