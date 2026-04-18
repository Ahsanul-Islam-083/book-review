import { NavLink } from "react-router-dom";


const Nav = () => {

    const links = <>
        <NavLink to={'/'} className={({isActive})=> isActive?'text-green-500 border border-green-500 px-5 py-2 font-bold rounded-lg':'font-bold px-5 py-2'}>Home</NavLink>
        <NavLink to={'/booklists'} className={({isActive})=> isActive?'text-green-500 border border-green-500 px-5 py-2 font-bold rounded-lg':'font-bold px-5 py-2'}>Listed Books</NavLink>
        <NavLink to={'/readpages'} className={({isActive})=> isActive?'text-green-500 border border-green-500 px-5 py-2 font-bold rounded-lg':'font-bold px-5 py-2'}>Pages to Read</NavLink>   
        <NavLink to={'/kids'} className={({isActive})=> isActive?'text-green-500 border border-green-500 px-5 py-2 font-bold rounded-lg':'font-bold px-5 py-2'}>Kids</NavLink>   
        <NavLink to={'/best'} className={({isActive})=> isActive?'text-green-500 border border-green-500 px-5 py-2 font-bold rounded-lg':'font-bold px-5 py-2'}>Best sell</NavLink>   
    </>

    return (
<div className="navbar bg-base-100">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </div>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 space-y-3">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-lg -ml-5 sm:text-xl sm:font-bold">BookVibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        {links}
    </ul>
  </div>
  <div className="navbar-end space-x-1">
    <a className="px-2 py-1 text-white bg-green-400 rounded-md sm:btn sm:bg-green-400 sm:hover:bg-green-500 sm:text-white">Sign In</a>
    <a className="px-2 py-1 text-white bg-sky-400 rounded-md sm:btn sm:btn-info sm:text-white">Sign Up</a>
  </div>
</div>
    );
};

export default Nav;