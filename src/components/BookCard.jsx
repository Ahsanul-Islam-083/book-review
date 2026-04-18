import { BsStar } from "react-icons/bs";
import PropTypes from 'prop-types'
import { Link } from "react-router-dom";

const BookCard = ({ book }) => {

    const { image, tags, bookName, author, category, rating,id } = book;

    return (
        <div className=" border-2 transition hover:scale-105 border-opacity-30 px-4 rounded-xl">
            <Link to={`/book/${id}`} className="mx-auto group hover:no-underline focus:no-underline">
                <div className="bg-base-200 mt-3 lg::mt-0 flex justify-center items-center rounded-2xl">
                    <img role="presentation" className="rounded py-4" src={image} />
                </div>
                <div className='lg:px-4 flex text-xs gap-1 sm:text-sm sm:gap-4 mt-8'>
                    {
                        tags.map((tag, idx) => <a key={idx} className='py-2 px-3 sm:px-3 bg-base-200 text-info font-medium rounded-2xl'>{tag}</a>)
                    }
                </div>
                <div className="sm:px-4 py-2">
                    <h3 className="text-2xl font-semibold group-hover:underline sm:h-16 lg:h-10 group-focus:underline">{bookName}</h3>
                    <span className="font-medium text-gray-600">By: {author}</span>
                </div>
                <div className='sm:px-4 flex justify-between border-t border-dashed mt-2 py-2 sm:mt-5 sm:pt-5 font-medium'>
             <p>{category}</p>
             <p className="flex items-center gap-1">{rating}<BsStar className="sm:-mt-1" /></p>
           </div>
            </Link>

        </div>
    )
}

BookCard.propTypes = {
    book: PropTypes.object,
}

export default BookCard