import { useContext } from "react"
import { DetaContext } from "../App";


export default function D(){
   const data =  useContext(DetaContext);
    
    return (
        <div>
            <h1>Page D</h1>
            <input type="text" value={data.value} onChange={(a)=> data.setValue({type: "change", payload:a.target.value})}/>
            
        </div>
    )
}