import React from 'react';

const AllProducts = ({allProduct}) => {
    const {product_id, product_title, product_image, category, price} = allProduct;
    return (
        <div>
            <div>

                <div>
                    <img src={product_image} alt="" />
                </div>

                <div>
                    <h1>{product_title}</h1>
                    <p>{category}</p>
                    <div>
                        <p>{product_id}</p>
                        <p>{price}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllProducts;