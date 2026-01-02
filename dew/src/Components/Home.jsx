const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center ">
      
      <div className="md:w-1/2 flex justify-center md:justify-start">
        <img 
          src="https://assets.nicepagecdn.com/d2cc3eaa/378349/images/man-min.png"
          alt="Event"
          className="w-140 h-140 object-cover rounded-2xl"
        />
      </div>

      <div className="leading-40">
        <h1 className="text-4xl font-extrabold text-white">Church 
         Events</h1>
        <a className="text-2xl leading-40" href="">
          <p>Image from <a href="">Freepik</a></p>
        </a>
       <a href=""> <h2 className="  text-5xl  py-10 px-5 hover:bg-cyan-800 text-white bg-blue-300">Learn More</h2></a>
      </div>

    </div>
  )
}

export default Home
