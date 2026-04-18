import Banner from "../components/Banner";
import Books from "../components/Books";


const Home = () => {
    return (
        <div className="">
            <Banner></Banner>
            <h2 className="text-4xl font-bold text-center mt-24 mb-10">Books</h2>
            <Books></Books>
        </div>
    );
};

export default Home;