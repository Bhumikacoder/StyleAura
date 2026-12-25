import React from "react";
import { FaHeart } from "react-icons/fa";

const ProductCard = ({product}) => {
    return(
        <div className="product-card">
            <div className="product-image position-relative overflow-hidden">
                <img src={product.image}
                 alt={product.name}
                  className="w-100 h-100" 
                />
                {product.label && (
                    <span className="product-label">{product.label}</span>
                )}
                <button className="product-wishlist">
                    <FaHeart />
                </button>
            </div>

            <div className="product-info pt-3">
                <p className="product-category mb-1">{product.category}</p>
                <h5>{product.name}</h5>
                <p className="product-price mb-0">₹{product.price}</p>
            </div>
        </div>
    )
}

export default ProductCard