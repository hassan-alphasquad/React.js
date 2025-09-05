import { NavLink, useRouteError } from "react-router-dom";


export const ErrorPage = () =>{
    const Error = useRouteError();
    console.log(Error);
return (
<div>
    <h1 className="font-medium text-xl ">Oops! An error occurred.</h1>
    {Error && <p className="font-medium text-xl text-red-600">{Error.data}</p>}
   <NavLink to="/"> <button  className="text-lg font-bold border my-5 mx-10 py-2 px-10 bg-gradient-to-tr to-purple-400 from-red-400 hover:opacity-90">Go back</button></NavLink>
</div>
);
};