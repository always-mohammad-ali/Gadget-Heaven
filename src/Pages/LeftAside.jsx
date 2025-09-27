import React, { use } from 'react';
import { NavLink } from 'react-router-dom';

const gadgetCategoryName = fetch('/public/gadgetCategoryName.JSON').then(res => res.json())

const LeftAside = () => {
    const individualCategory = use(gadgetCategoryName);
    return (
        <div>
            {
                individualCategory.map((individualCategoryName) => 

                <NavLink to={`/category/${individualCategoryName.id}`} className={({isActive}) => isActive ? 'flex flex-col gap-4 px-4 py-2 my-10 bg-red-500 hover:text-white w-1/2' : 'flex flex-col gap-4 text-gray-600 my-10'}>
                     {individualCategoryName.name}
                </NavLink>
                )
            } 
        </div>
    );
};

export default LeftAside;