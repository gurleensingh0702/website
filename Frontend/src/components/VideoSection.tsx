export default function VideoSection(){

return(

<section className="py-20 bg-black text-white text-center">

<h2 className="text-4xl font-bold mb-10">

Our Mission in Action

</h2>

<div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl">

<iframe

className="w-full h-96"

src="https://www.youtube.com/embed/YOUR_VIDEO_ID"

allowFullScreen

/>

</div>

</section>

)

}