import { useParams } from "react-router-dom"
import { events } from "../data/eventsData"
import MainLayout from "../layout/MainLayout"

export default function EventDetails(){

const { id } = useParams()

const event = events.find(e=>e.id==Number(id))

if(!event) return <div>Not found</div>

return(

<MainLayout>

<div className="pt-32 max-w-5xl mx-auto px-6">

<img src={event.image} className="rounded-3xl"/>

<h1 className="text-4xl mt-6">

{event.title}

</h1>

<p>{event.date}</p>

<p>{event.venue}</p>

<p className="mt-6">

{event.details}

</p>

<a

href={event.formLink}

className="inline-block mt-6 bg-yellow-500 px-8 py-3 rounded-full text-white"

>

Register

</a>

</div>

</MainLayout>

)

}