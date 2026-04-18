import { useEffect, useState } from "react";
import BookCard from "./BookCard";


const Books = () => {

    const[books,setBooks] = useState([]);

    useEffect(()=>{
        fetch('books.json')
        .then(res=>res.json())
        .then(data=>setBooks(data))
    },[])

    return (
<section className="">
	<div className="p-6 mx-auto space-y-6 sm:space-y-12">
		<div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {
                books.map(book=><BookCard key={book.id} book={book}></BookCard>)
            }
		</div>
	</div>
</section>
    );
};

export default Books;