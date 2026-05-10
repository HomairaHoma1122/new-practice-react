import { createContext, useReducer } from "react"
import A from "./Component/A"

export const DetaContext = createContext();

export default function App(){

function reducer(state, work){
   if(kar.type ==="change"){
    return state = kar.payload
   }
}

  const [value, kar] = useReducer(useReducer, "homaira")
  return (
    <div>
      <h1>In the name of allah</h1>
      <h1>Value for input value: {value}</h1>
      <DetaContext.Provider value={{value:value, setValue:kar}}>
        <A/>
      </DetaContext.Provider>
         
   
    </div>
  )
}