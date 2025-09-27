import React from 'react';
import { NavLink, useLoaderData } from 'react-router-dom';
import AllProducts from '../AllProducts/AllProducts';

const Home = () => {
    const gadgetData = useLoaderData();

    return (
        <div className='flex gap-10 w-5/6 mx-auto my-10'>
            
            <div className='flex flex-col w-1/4 gap-y-7'>
                <NavLink to={`/home/allProducts`} className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>All Product</NavLink>
                <NavLink to='/laptops' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Laptops</NavLink>
                <NavLink to='/phones' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Phones</NavLink>
                <NavLink to='/accessories' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Accessories</NavLink>
                <NavLink to='/smartWatches' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Smart Watches</NavLink>
                <NavLink to='/macBooks' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Macbooks</NavLink>
                <NavLink to='/iphone' className = { ( {isActive} ) => isActive ? 'bg-red-300' : ''}>Iphone</NavLink>
            </div>

            <div className='grid grid-cols-3 gap-3 w-3/4'>
                {
                    gadgetData.map(allProduct => <AllProducts key={allProduct.product_id} allProduct={allProduct} ></AllProducts>)
                }
            </div>
        </div>
    );
};

export default Home;