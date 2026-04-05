export interface EventType {

id: number

title: string

category: string

date: string

time: string

venue: string

image: string

description: string

details: string

formLink: string

status: "upcoming" | "completed"

}


export const events: EventType[] = [

{

id:1,

title:"Free Medical Camp",

category:"Health Camp",

date:"12 March 2026",

time:"10:00 AM",

venue:"Community Center Gurgaon",

image:"/images/event1.jpg",

description:"Free health checkup",

details:

"Complete health checkup including BP, sugar, consultation and medicines.",

formLink:"https://forms.gle/YOURFORM",

status:"upcoming"

},

]