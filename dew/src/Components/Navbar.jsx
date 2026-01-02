import { Link } from "react-router-dom"
import logo from "../assets/logo.png"
const Navbar = () => {
  return (
    <>
      <div className="flex justify-between bg-green-200 py-5 px-5 rounded-full">
        <img src={logo} alt="logos" style={{width:"100px",height:"100px", textDecorationColor:"blue"}}/>
      
      <nav>
        
        <ul className=" space-x-10 font-bold text-2xl   hover:bg-gray-400 rounded-2xl p-3 flex ">
          <li className="hover:bg-blue-600 py-2 px-2 inline-block">
            <Link to="/">HOME</Link>
          </li>
          <li className=" hover:bg-red-600 underline  py-2 px-2  ">
            <Link to="/landing">SERVICE</Link>
          </li>
          <li className=" hover:bg-blue-600 py-2 px-2 ">
            <Link to="/about">ABOUT US</Link>
          </li>
        </ul>
      </nav>
      </div>
    </>
  )
}

export default Navbar
