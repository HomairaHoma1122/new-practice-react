import { createContext, useReducer } from "react"
import A from "./Component/A"

const detaContext = createContext();

export default function App(){

function reducer(state, work){

}

  const [value, kar] = useReducer(useReducer, "")
  return (
    <div>
      <h1>In the name of allah</h1>
      <h1>Value for input: {value}</h1>
      <A/>
    </div>
  )
}