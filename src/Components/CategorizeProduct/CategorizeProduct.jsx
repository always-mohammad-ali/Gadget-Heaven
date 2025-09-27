import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import CategorizeProductCard from '../CategorizeProductCard/CategorizeProductCard';

const CategorizeProduct = () => {
    const [categoryProduct, setCategoryProduct] = useState([]);

    const productData = useLoaderData();

    const {id} = useParams();

    useEffect(()=>{
        if(id == "0"){
           setCategoryProduct(productData);
            return;
        }

        else{
             const filterData = productData.filter(data => data.id == id);
             setCategoryProduct(filterData);
        }
    },[id, productData])

    
    return (
        <div>
            <h1>hey{productData.length}</h1>
            <div className='grid grid-cols-3 gap-5'>
                {
                    categoryProduct.map((productCard) => <CategorizeProductCard key={productCard.product_id} productData={productCard}></CategorizeProductCard>)
                }
            </div>
        </div>
    );
};

export default CategorizeProduct;