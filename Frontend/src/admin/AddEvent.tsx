export default function AddEvent(){

return(

<div className="p-10">

<h1 className="text-2xl font-bold mb-6">

Add Event

</h1>

<input

placeholder="Event Title"

className="border p-2 block mb-4"

/>

<input

placeholder="Image URL"

className="border p-2 block mb-4"

/>

<button

className="bg-red-600 text-white px-6 py-2 rounded"

>

Add Event

</button>

</div>

)

}