import { NavLink } from "react-router-dom";
const Banner = () => {
    return (
<div className="hero min-h-[70vh] bg-base-200 mt-12 rounded-xl">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img src="https://i.ibb.co/zmQ3W3R/pngwing-1.png" className="sm:max-w-sm" />
    <div className="px-8">
      <h1 className="sm:text-5xl text-2xl font-bold pb-6">Discover New Reads: Elevate Your Bookshelf Collection!</h1>
      <NavLink to={'/booklists'}>
      <button className="btn btn-info text-white">View The List</button>
      </NavLink>
    </div>
  </div>
</div>
    );
};

export default Banner;