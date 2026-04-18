import { useLoaderData } from "react-router-dom";
import BestSelling from "../components/BestSelling";


const BestSell = () => {
    const bestBooks = useLoaderData();
    return (
        <div>
            <div className="bg-base-200 p-8 rounded-2xl mt-8">
                <h3 className="text-center text-2xl font-bold">Best Selling Books</h3>
            </div>

            <section className="mt-8">
                <div className="p-6 mx-auto space-y-6 sm:space-y-12">
                    <div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {
                            bestBooks.map(book => <BestSelling key={book.id} book={book}></BestSelling>)
                        }
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BestSell;