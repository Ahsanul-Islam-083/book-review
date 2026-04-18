import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';
import { getStoredBook, getWishStoredBook } from "../utils/localStorage";
import Read from "../components/Read";

const ListedBooks = () => {

    const books = useLoaderData();

    const [readBooks, setReadBooks] = useState([]);
    const [wishBooks, setWishBooks] = useState([]);

    const handleFilterRead = (key) => {
        if (key === 'rating') {
            const bestRating = [...readBooks].sort((a, b) => b.rating - a.rating);
            setReadBooks(bestRating);
        } else if (key === 'numOfPages') {
            const bigBook = [...readBooks].sort((a, b) => b.totalPages - a.totalPages);
            setReadBooks(bigBook);
        }else if(key === 'year'){
            const recentPublished = [...readBooks].sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
            setReadBooks(recentPublished);
        }
    }

    const handleFilterWish = (key) => {
        if (key === 'rating') {
            const bestRating = [...wishBooks].sort((a, b) => b.rating - a.rating);
            setWishBooks(bestRating);
        } else if (key === 'numOfPages') {
            const bigBook = [...wishBooks].sort((a, b) => b.totalPages - a.totalPages);
            setWishBooks(bigBook);
        }else if(key === 'year'){
            const recentPublished = [...wishBooks].sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
            setWishBooks(recentPublished);
        }
    }


    useEffect(() => {
        const storedBooksId = getStoredBook();
        if (books.length > 0) {
            const localStorageBooks = books.filter(book => storedBooksId.includes(book.id));
            setReadBooks(localStorageBooks);
        }
    }, [books])

    useEffect(() => {
        const storedWishBookId = getWishStoredBook();
        if (books.length > 0) {
            const localStorageWishBooks = books.filter(book => storedWishBookId.includes(book.id))
            setWishBooks(localStorageWishBooks);
        }
    }, [books])

    const [tabIndex, setTabIndex] = useState(0);

    return (
        <div>
            <div className="container bg-base-200 p-7 rounded-3xl my-8">
                <h3 className="text-2xl font-bold text-center">Book Lists</h3>
            </div>
            <div className="text-center mb-16">
                <div className="inline-flex items-center divide-x rounded-lg btn btn-info text-white">
                    <div className="dropdown dropdown-hover">
                        <div tabIndex={0} role="button" className="flex items-center m-1 gap-3 py-1 px-2">Sort By
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52 text-black">
                            <li onClick={()=>{
                                handleFilterRead('rating');
                                handleFilterWish('rating');
                            }}><a>Rating</a></li>
                            <li onClick={()=>{
                                handleFilterRead('numOfPages');
                                handleFilterWish('numOfPages');
                            }}><a>Number of pages</a></li>
                            <li onClick={()=>{
                                handleFilterRead('year');
                                handleFilterWish('year');
                            }}><a>Published year</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>Wishlist Books</Tab>
                </TabList>
                <TabPanel>
                    <div className="space-y-6 mt-8">
                        {
                            readBooks.map(book => <Read key={book.id} book={book}></Read>)
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <div className="space-y-6 mt-8">
                        {
                            wishBooks.map(book => <Read key={book.id} book={book}></Read>)
                        }
                    </div>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ListedBooks;