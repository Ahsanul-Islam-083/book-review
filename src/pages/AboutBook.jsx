

import { useLoaderData, useParams } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';
import { saveBookData, saveWishlistBookData } from '../utils/localStorage';

const AboutBook = () => {
    const books = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id)
    const book = books.find(book => book.id === idInt);
    console.log(id, book);
    const { image, bookName, author, category, review, tags, totalPages, publisher, yearOfPublishing, rating } = book;

    const handleRead =()=>{
        saveBookData(idInt)
    }
    const handleWishlist=()=>{
        saveWishlistBookData(idInt)
    }


    return (
        <div className="card lg:card-side bg-base-100 shadow-xl mt-12 lg:p-6">
            <div className='m-2 lg:m-0 lg:w-[60%] bg-base-200 lg:flex items-center rounded-2xl p-10'>
                <figure className='lg:w-full'><img className='lg:w-full' src={image} alt="Album" /></figure>

            </div>
            <div className="card-body">
                <h2 className="card-title text-2xl lg:font-bold lg:text-4xl">{bookName}</h2>
                <p className='text-xl font-medium border-b py-4'>By : {author}</p>
                <p className='text-xl font-medium border-b py-4 mb-2'>{category}</p>
                <p><span className='font-bold'>Review : </span>{review}</p>
                <div className='flex border-b pb-4'>
                    <div className=' flex text-xs gap-1 sm:text-sm sm:gap-4 items-center mt-8'>
                        <p className='font-bold mr-1'>Tag</p>
                        {
                            tags.map((tag, idx) => <a key={idx} className='py-2 px-3 sm:px-3 bg-base-200 text-info font-medium rounded-xl cursor-pointer'>#{tag}</a>)
                        }
                    </div>
                </div>
                <div className="">
                    <table className="">
                        <tbody>
                            <tr className="">
                                <td className="p-3 text-xs sm:text-base">
                                    <p>Number of Pages:</p>
                                </td>
                                <td className="p-3 text-xs sm:text-base font-semibold">
                                    <p>{totalPages}</p>
                                </td>
                            </tr>
                            <tr className="">
                                <td className="p-3 text-xs sm:text-base">
                                    <p>Publisher:</p>
                                </td>
                                <td className="p-3 text-xs sm:text-base font-semibold">
                                    <p>{publisher}</p>
                                </td>
                            </tr>
                            <tr className="">
                                <td className="p-3 text-xs sm:text-base">
                                    <p>Year of Publishing:</p>
                                </td>
                                <td className="p-3 text-xs sm:text-base font-semibold">
                                    <p>{yearOfPublishing}</p>
                                </td>
                            </tr>
                            <tr className="">
                                <td className="p-3 text-xs sm:text-base">
                                    <p>Rating:</p>
                                </td>
                                <td className="p-3 text-xs sm:text-base font-semibold">
                                    <p>{rating}</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="card-actions">
                    <button onClick={handleRead} className="btn btn-outline btn-info">Read</button>
                    <button onClick={handleWishlist} className="btn btn-info text-white">Wishlist</button>
                </div>
            </div>
            <ToastContainer />
        </div>
    )
}



export default AboutBook