import React,{useState,useEffect,useRef}from 'react'
import { FaCog } from 'react-icons/fa'
import { CgProfile } from 'react-icons/cg';
import { IoSearchSharp } from "react-icons/io5";
import { Link,useLocation, useNavigate} from 'react-router-dom';
import Dropdown from './SDropdown';
import PDropdown from './PDropdown';
import{motion} from 'framer-motion'
import { GiHamburgerMenu } from "react-icons/gi";
import BurgerMenu from './BurgerMenu';

const Header= ({user,setUser,expenses,setHighlightedId}) => {
  const navigate= useNavigate()
  const[drop,setDrop]=useState(false)
  const[side,setSide]=useState(false)
  const[pdrop,setPdrop]=useState(false)
  const[search,setSearch]=useState("")
 
  const homeRef = useRef(null);
  const signupRef = useRef(null);
  const loginRef = useRef(null);
  const location = useLocation();
  const[position,setPosition]=useState({
    left:0,
    width:0,
    opacity:0,
  })
  const handleSearch = () => {
  const found = expenses.find((items) => items.title === search);
  if (found) {
    setHighlightedId(found._id);

    setTimeout(() => {
      setHighlightedId(null);
    }, 3000);
  } else {
    setHighlightedId(null);
  }
};
  const effect=(ref)=>{
    // console.log(ref)
        if(!ref.current) return;

        const{width}=ref.current.getBoundingClientRect();
        
        setPosition({
          left:ref.current.offsetLeft,
          width,
          opacity:1,
          
        })
  }
  useEffect(()=>{
  
    document.addEventListener('mousedown',()=>{
        setDrop(false)
        setPdrop(false)
      })
    if (location.pathname === "/") effect(homeRef);
    else if (location.pathname === "/Login") effect(loginRef);
    else if (location.pathname === "/Signup") effect(signupRef);
  }, [location.pathname])

  const Pill=()=>{
    return<motion.li
    layoutId="nav-pill"
    animate={position}
    className='absolute bg-purple-900 z-0 h-8 mt-0.5 w-32 text-transparent rounded-full'/>

  }
  const handleLogout=()=>{
    console.log("Logging out...");
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(false)
    setSide(false)
    navigate("/")
  }
  return (
  <div>
    
    {!user &&(
    <>
    <header className="flex justify-between fixed top-0 left-0 right-0 z-10 h-20  bg-purple-800/60 backdrop-blur-2xl text-white">
    <h4 className="font-bold text-2xl m-3 mt-5">Tracker</h4>
    
    <div className=' relative flex font-semibold text-lg m-5 mr-12' onMouseLeave={() => {
          if (location.pathname === "/") effect(homeRef);
          else if (location.pathname === "/Login") effect(loginRef);
          else if (location.pathname === "/Signup") effect(signupRef);
        }}>
        <Link to="/"  ref={homeRef}
          onMouseEnter={() => effect(homeRef)}
          className="mr-5 z-10 px-2.5 pt-1 hidden sm:block ">Home</Link>
        <Link to="/Signup" ref={signupRef}
          onMouseEnter={() => effect(signupRef)}
          className="sm:mr-5 z-10 px-2.5 pt-1"><span className="block sm:hidden">Start Now</span>
          <span className="hidden sm:block">Sign Up</span></Link>
        <Link to="/Login" ref={loginRef}
          onMouseEnter={() => effect(loginRef)}
         className='mr-5 z-10 px-2.5 pt-1 hidden sm:block'>Login</Link>
        
        
        <Pill position={position}/>
      </div>
      
    </header>
    </>
    )};
    {user &&(
    <>
      <header className="flex justify-between fixed top-0 left-0 right-0 z-10 h-20 bg-purple-800/60 backdrop-blur-2xl text-white">
      <h4 className="font-bold text-2xl m-3 mt-5">Tracker</h4>
      <div className="flex justify-end md:mr-170">
        <input type="text" value={search} id="searchbar" onChange={(e)=>setSearch(e.target.value)} className="bg-purple-800/30 focus:outline-none text-white  m-3.5 mt-5 rounded-lg h-8 w-70" />
        <IoSearchSharp size={26} className="mt-6 cursor-pointer" onClick={() => {
        handleSearch();  
        setSearch("");  
      }}/>
      </div>
      
      <div className="flex">
        {/* <Link to="/setting"> */}
        <FaCog size={24} className="m-4 mt-6 cursor-pointer hidden md:block" onClick={()=>setDrop(!drop)} />
        {drop && (
            <div className="absolute right-2 top-full mt-1 text-black font-poppins">
              <Dropdown />
            </div>)}
        {/* </Link> */}
        
        <CgProfile size={26} className="m-3.5 mr-7 mt-6 cursor-pointer hidden md:block" onClick={()=>setPdrop(prev => !prev)} />
        {pdrop && (
            <div className="absolute right-2 top-full mt-1 text-black font-poppins" >
              <PDropdown handleLogout={handleLogout} />
            </div>)}
        
        <GiHamburgerMenu size={24} className="m-4 mt-6 cursor-pointer block md:hidden" onClick={()=>setSide(!side)} />
        {side && (
            <div className="">
              <BurgerMenu handleLogout={handleLogout}/>
            </div>)}
      </div>
      </header>
        </>
    )}
    
  </div>
  )
}

export default Header