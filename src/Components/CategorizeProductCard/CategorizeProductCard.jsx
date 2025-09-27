import React from 'react';

const CategorizeProductCard = ({productData}) => {
    const {product_title, product_image} = productData;
    return (
        <div>
            <p>{product_title}</p>
            <img src={product_image} alt="" />
        </div>
    );
};

export default CategorizeProductCard;