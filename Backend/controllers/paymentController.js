const Razorpay = require("razorpay")
require("dotenv").config()

const razorpay = new Razorpay({
key_id: process.env.KEY_ID,
key_secret: process.env.KEY_SECRET
})

exports.createOrder = async (req,res)=>{

try{

const {amount} = req.body

const options = {
amount: amount * 100,
currency: "INR",
receipt: "donation_receipt"
}

const order = await razorpay.orders.create(options)

res.json(order)

}catch(error){

console.log(error)

res.status(500).json({error:"Order creation failed", details: error?.error?.description || error?.message || String(error)})

}

}

exports.verifyPayment = (req,res)=>{
res.json({success:true})
}