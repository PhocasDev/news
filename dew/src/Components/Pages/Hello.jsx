
import { Link } from "react-router"
import w from "../Pages/w.jpg"
import im from "../Pages/im.jpg"
import images from "../Pages/images.jpg"

const Hello = () => {
    return (
        <>
            <nav>
                <section>
                    <div className="">
                        <section className="max-w-xl  ml-40 justify-center">
                            <h1 className="font-bold bg-blue-700 rounded-xl py-3 px-4 mb-5 mt-5 text-white">Our Team</h1>
                            <span >Our methodical approach provides not only effective solutions,
                                but we also provide creative answers and unparalleled
                                services to challenges faced by our
                                Image from <a href=""></a>Freepik</span>
                        </section>
                        <div className=" grid grid-cols-3 gap-5 ml-10">
                            <div className=" justify-center ">
                                <img style={{ width: "450px", height: "500px" }} src={w} alt="photo" />
                                <h1 className="font-bold">Connor Quinn</h1>
                                <p>President, CEO</p>
                            </div>
                            <div>
                                <div className="gap-5">  <img style={{ width: "450px", height: "500px" }} src={im} alt="photo" /></div>
                                <h2 className="font-bold">Hunter Norton</h2>
                                <p>HR Manager</p>
                            </div>
                            <div className="gap-5">
                                <img style={{ width: "450px", height: "500px" }} src={images} alt="photo" />
                                <h1 className="font-bold">Roxie Swanson</h1>
                                <p>Vice President</p>
                                <img src="" alt="" />
                            </div>
                        </div>
                        <section className=" py-2 px-2 mb-5 mt-4 flex flex-col text-center">
                            <h2 className=" text-6xl p-5 font-bold text-white  ">What We Do</h2>
                            <p className="flex flex-col text-center mx-auto bg-gray-500 p-20 text-white rounded-xl   max-w-xl">Design Studio is an architectural and urban design practice with
                                an international reputation for design quality, for pioneering environmental
                                expertise and a progressive architectural approach. </p>
                        </section>

                        <div>
                            <div className="flex justify-center mb-20 mt-20 text-white text-6xl ">
                                <h1 className="font-bold leading-2.5 hover:bg-emerald-800 bg-indigo-600 py-10 px-5 rounded-2xl inline-block mx-auto text-center">Good Work</h1>
                            </div>
                            <div className="flex justify-center bg-sky-600 p-20">
                                <p className="text-white text-xl hover:bg-blue-500 py-5 px-5 rounded-4xl ">Sample text. Lorem ipsum dolor sit amet, consectetur adipiscing elit nullam nunc <br />
                                 justo sagittis suscipit ultrices.</p>
                            </div>
                            <div className="flex justify-center mb-10 mt-10">
                            <h1 className="  justify-center p-5 text-6xl  font-black mx-auto hover:bg-fuchsia-600 rounded-3xl bg-blue-600 text-white inline-block">Greenwich Modern</h1>
                            </div>
                            <div className="flex justify-center ">
                                <div className="  ">
                            <img style={{ width: "700px", height: "400px" }} src="https://images03.nicepage.com/c461c07a441a5d220e8feb1a/78402318915c5dba99fba050/Untitled2.jpg" alt="" className="rounded-xl"/>
                        </div>
                                <p className=" mb-40 mt-10  py-5 px-5 max-w-xl text-white text-2xl  hover:bg-orange-400 rounded-xl p-5 bg-blue-700 ml-5">The design for this client’s “dream house on the water”
                                    capitalizes on every opportunity to incorporate views of the Long Island
                                    Sound within the home. The placement and expanse of
                                    the fir windows and sliding doors underscore the water’s proximity. </p>
                            </div>
                        </div>
                    </div>
                </section>
            </nav>
            <p className=" bg-black text-2xl text-white p-10 flex justify-center">
                Template created with <a href="#" className="text-blue-700 underline">Uncl Phocas</a>
            </p>
        </>
    )
}

export default Hello
