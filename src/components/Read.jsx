import { SlLocationPin } from "react-icons/sl";
import { HiOutlineUsers } from "react-icons/hi2";
import { LuFileBarChart } from "react-icons/lu";
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';

const Read = ({ book }) => {
    const { image, bookName, author, category, tags, totalPages, publisher, yearOfPublishing, rating, id } = book;
    return (
        <div className='p-4 border bg-base-100 rounded-xl'>
            <div className="card lg:card-side">
                <div className='m-2 lg:m-0 bg-base-200 lg:w-60 lg:flex items-center rounded-2xl p-10'>
                    <figure className='lg:w-full'><img className='lg:w-full' src={image} alt="Album" /></figure>

                </div>
                <div className="card-body">
                    <h2 className="card-title text-2xl lg:font-bold lg:text-4xl">{bookName}</h2>
                    <p className='text-xl font-medium'>By : {author}</p>
                    <div className='flex flex-col sm:flex-row items-center gap-2 pb-4'>
                        <div className='flex lg:w-96'>
                            <div className=' flex gap-1 sm:gap-4 text-xs sm:text-base items-center'>
                                <p className='font-bold mr-1'>Tag</p>
                                {
                                    tags.map((tag, idx) => <a key={idx} className='py-1 px-2 sm:px-3 bg-base-200 text-info font-medium rounded-xl cursor-pointer'>#{tag}</a>)
                                }
                            </div>
                        </div>
                        <div className="flex items-center lg:text-lg gap-1">
                            <SlLocationPin lg:size={20} />Year of Publishing: {yearOfPublishing}
                        </div>
                    </div>
                    <div className="border-b">
                        <div className="flex flex-col sm:flex-row mr-auto text-gray-500 pb-4">
                            <p className="flex items-center gap-1 sm:mr-8"><HiOutlineUsers />Publisher: {publisher}</p>
                            <p className="flex items-center gap-1"><LuFileBarChart />Page :{totalPages}</p>
                        </div>
                    </div>
                    <div className="card-actions mr-auto items-center pt-4 text-center">
                        <p className="text-green-400 bg-green-100 py-3 px-4 rounded-full">Category: {category}</p>
                        <p className="text-orange-400 bg-orange-100 py-3 px-4 rounded-full">Rating: {rating}</p>
                        <Link to={`/book/${id}`}>
                            <button className="btn btn-info text-white rounded-full">View Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

Read.propTypes = {
    book: PropTypes.object
}

export default Read