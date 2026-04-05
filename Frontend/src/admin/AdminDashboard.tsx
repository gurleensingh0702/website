import { Link } from "react-router-dom"

export default function AdminDashboard(){

return(

<div className="flex">


{/* Sidebar */}

<div className="w-64 h-screen bg-gray-900 text-white p-6">

<h1 className="text-xl font-bold mb-6">

Admin Panel

</h1>

<div className="flex flex-col gap-4">

<Link to="/admin/add-event">

Add Event

</Link>

<Link to="/admin/donations">

Donations

</Link>

</div>

</div>



{/* Content */}

<div className="flex-1 p-10">

<h1 className="text-3xl font-bold">

Welcome Admin

</h1>

</div>


</div>

)

}