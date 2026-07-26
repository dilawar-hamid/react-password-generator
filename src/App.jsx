import { useEffect, useRef, useState } from "react"

function Btn()
{

const [length , setlength] = useState(6)
const [characters , setcharacters] = useState(false)
const [numbers , setnumbers] = useState(false)
const [pass , setpass] = useState("")

function passgenerator()
{
  let string="abcdABCD"
  let password=""

  if(numbers)
  {
    string+="0987654321"
  }
  if(characters)
  {
    string+="!@#$%^&*()"
  }
  for(let i = 0 ; i < length; i++)
  {
    let rand = Math.floor(Math.random() * string.length)
    password += string[rand]
  }
  setpass(password)
}

useEffect(()=>{passgenerator()},[length , characters , numbers])

function copypassword()
{
      navigator.clipboard.writeText(pass)
}

return(
    <div className="container mt-5">
      <div className="row justify-content-center" >
        <div className="col-md-6">
          <div className="bg-dark text-light p-4 rounded-4">
            <h2 className="text-center mb-5">
              Password Generator
            </h2>
            <div className="input-group mb-4">
              <input value={pass} className="form-control" readOnly placeholder="Password"/>
              <button className="btn btn-secondary" onClick={copypassword}>Copy</button>
              <button className="btn btn-primary" onClick={passgenerator}>Generate Password</button>
            </div>
            <div className="">
                            

              <label htmlFor="" className="mb-1">Password Length</label>              
              <input type="range" className="form-range mb-1" min="6" max="99"  onChange={(e)=>setlength(Number(e.target.value))}/>
              <label htmlFor="" className="mb-4">Length : <span className="text-info">{length}</span></label>
              
              
              <div className="d-flex gap-4">
              <input type="checkbox" className="form-check-input" onChange={(e)=>setnumbers(e.target.checked)}/>
              <label htmlFor="">Numbers</label>
              <input type="checkbox" className="form-check-input" onChange={(e)=>setcharacters(e.target.checked)}/>
              <label htmlFor="">Characters</label>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Btn