import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function AdminLogin(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const navigate = useNavigate()

const handleLogin = ()=>{

if(email==="admin" && password==="admin123"){

navigate("/admin/dashboard")

}else{

alert("Invalid login")

}

}

return(

<div className="h-screen flex justify-center items-center bg-gray-100">

<div className="bg-white p-8 rounded-xl shadow-lg w-80">

<h1 className="text-2xl font-bold mb-6">

Admin Login

</h1>

<input

type="text"

placeholder="Email"

className="w-full border p-2 mb-4"

onChange={(e)=>setEmail(e.target.value)}

/>


<input

type="password"

placeholder="Password"

className="w-full border p-2 mb-4"

onChange={(e)=>setPassword(e.target.value)}

/>


<button

onClick={handleLogin}

className="w-full bg-red-600 text-white py-2 rounded"

>

Login

</button>

</div>

</div>

)

}