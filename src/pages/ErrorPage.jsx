import { Link, useRouteError } from "react-router-dom";


const ErrorPage = () => {
    const error = useRouteError();
    return (
        <div className="min-h-screen flex flex-col justify-center items-center gap-4 font-black text-red-400">
            <h1 className="text-8xl text-center font-mono">Oops!!</h1>
            {
                error.status ===404 && <div className="space-y-4 flex flex-col items-center text-2xl">
                    <h3>Page not found</h3>
                    <Link className="" to={'/'}><button className="btn btn-info text-white">Home</button></Link>
                    
                </div>
            }
        </div>
    );
};

export default ErrorPage;