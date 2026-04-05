import axios from "axios"
import { useState } from "react"
import { FaHeart, FaDonate, FaShieldAlt } from "react-icons/fa"
import MainLayout from "../layout/MainLayout"

export default function Donate(){

const presetAmounts=[500,1000,2500,5000]

const [form,setForm]=useState({
name:"",
email:"",
phone:"",
pan:"",
purpose:"",
amount:"",
message:""
})

const [errors,setErrors]=useState({})

const increaseAmount=()=>{
setForm(prev=>({
...prev,
amount: Number(prev.amount) + 100
}))
}

const decreaseAmount=()=>{
setForm(prev=>({
...prev,
amount:(Number(prev.amount)-100)<0?0:Number(prev.amount)-100
}))
}

const selectAmount=(value)=>{
setForm(prev=>({...prev,amount:value}))
}

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

/* VALIDATION */

const validateForm=()=>{

let newErrors={}

if(!form.purpose){
newErrors.purpose="Please select seva purpose"
}

if(!form.name || !/^[A-Za-z\s]{3,50}$/.test(form.name)){
newErrors.name="Enter valid name"
}

if(!/\S+@\S+\.\S+/.test(form.email)){
newErrors.email="Enter valid email"
}

if(!/^[6-9]\d{9}$/.test(form.phone)){
newErrors.phone="Enter valid phone number"
}

if(!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(form.pan)){
newErrors.pan="Enter valid PAN number"
}

if(!form.amount || form.amount<=0){
newErrors.amount="Enter donation amount"
}

setErrors(newErrors)

return Object.keys(newErrors).length===0
}

const donateNow=()=>{

if(!validateForm()) return

alert("Form verified. Payment gateway can start.")

}


/* -------------------- ADDED BACKEND PAYMENT FUNCTION -------------------- */

const handlePayment = async () => {

if(!validateForm()) return

try{

const {data} = await axios.post(
"/api/payment/create-order",
{
amount: form.amount
}
)

const options = {

key: import.meta.env.VITE_RAZORPAY_KEY_ID,

amount: data.amount,

currency: "INR",

order_id: data.id,

name: "Kaaraj Safal Hoye",

description: "Donation",

handler: async function (response){

const verify = await axios.post(
"/api/payment/verify-payment",
{
order_id: response.razorpay_order_id,
payment_id: response.razorpay_payment_id,
signature: response.razorpay_signature
}
)

if(verify.data.success){
alert("Donation successful 🙏")
}else{
alert("Payment verification failed")
}

},

prefill:{
name: form.name,
email: form.email,
contact: form.phone
},

theme:{
color:"#dc2626"
}

}

const rzp = new window.Razorpay(options)

rzp.open()

}catch(error){

console.log(error)

alert("Payment failed")

}

}

/* ----------------------------------------------------------------------- */

return(

<MainLayout>

<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-36 pb-24">

{/* HERO */}

<div className="max-w-6xl mx-auto px-6 text-center mb-16">

<h1 className="text-5xl font-bold text-blue-900 mb-6 animate-fade">
Support Our Seva Mission
</h1>

<p className="text-gray-600 max-w-xl mx-auto">
Your contribution supports food distribution, education initiatives
and medical assistance for those in need.
</p>

</div>


{/* DONATION CARD */}

<div className="max-w-4xl mx-auto px-6">

<div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-10 transition hover:shadow-3xl duration-300">

<h2 className="text-2xl font-bold text-blue-900 mb-8">
Make a Donation
</h2>


{/* PRESET AMOUNTS */}

<div className="grid grid-cols-4 gap-4 mb-6">

{presetAmounts.map((value)=>(

<button
key={value}
onClick={()=>selectAmount(value)}
className={`py-3 rounded-lg border font-semibold transition
${form.amount===value
? "bg-red-600 text-white border-red-600"
: "bg-gray-100 hover:bg-red-50"}
`}
>
₹{value}
</button>

))}

</div>


{/* CUSTOM AMOUNT */}

<div className="flex items-center gap-4 mb-2">

<button
onClick={decreaseAmount}
className="px-4 py-2 border rounded-lg font-bold hover:bg-gray-100"
>
-
</button>

<input
type="number"
value={form.amount === 0 ? "" : form.amount}
placeholder="Custom Amount"
onChange={(e)=>setForm({...form,amount:Number(e.target.value)})}
className="border p-3 rounded-lg w-full text-center focus:ring-2 focus:ring-red-400"
/>

<button
onClick={increaseAmount}
className="px-4 py-2 border rounded-lg font-bold hover:bg-gray-100"
>
+
</button>

</div>

{errors.amount && (
<p className="text-red-500 text-sm mb-4">{errors.amount}</p>
)}


{/* SEWA PURPOSE */}

<select
name="purpose"
className="border p-3 rounded-lg w-full mb-2 focus:ring-2 focus:ring-red-400"
onChange={handleChange}
>

<option value="">Select Seva Purpose</option>

<option value="langar">Langar Seva</option>

<option value="education">Education Support</option>

<option value="medical">Medical Assistance</option>

<option value="community">Community Welfare</option>

</select>

{errors.purpose && (
<p className="text-red-500 text-sm mb-4">{errors.purpose}</p>
)}


{/* DONOR DETAILS */}

<div className="grid md:grid-cols-2 gap-6">

<div>

<input
name="name"
placeholder="Full Name"
className="border p-3 rounded-lg w-full"
onChange={handleChange}
/>

{errors.name && (
<p className="text-red-500 text-sm">{errors.name}</p>
)}

</div>

<div>

<input
name="email"
placeholder="Email Address"
className="border p-3 rounded-lg w-full"
onChange={handleChange}
/>

{errors.email && (
<p className="text-red-500 text-sm">{errors.email}</p>
)}

</div>

<div>

<input
name="phone"
placeholder="Phone Number"
className="border p-3 rounded-lg w-full"
onChange={handleChange}
/>

{errors.phone && (
<p className="text-red-500 text-sm">{errors.phone}</p>
)}

</div>

<div>

<input
name="pan"
placeholder="PAN Number (for tax receipt)"
className="border p-3 rounded-lg w-full uppercase"
onChange={handleChange}
/>

{errors.pan && (
<p className="text-red-500 text-sm">{errors.pan}</p>
)}

</div>

</div>


<textarea
name="message"
placeholder="Message (Optional)"
className="border p-3 rounded-lg mt-6 w-full"
onChange={handleChange}
/>


{/* DONATE BUTTON */}

<button
onClick={handlePayment}
className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg mt-8 flex justify-center items-center gap-2 font-semibold text-lg transition hover:scale-105"
>

<FaDonate/>

Donate Securely

</button>


{/* TRUST */}

<div className="flex items-center justify-center gap-2 text-gray-500 text-sm mt-6">

<FaShieldAlt/>

Secure & Encrypted Payment

</div>

</div>

</div>

</div>

</MainLayout>

)
}