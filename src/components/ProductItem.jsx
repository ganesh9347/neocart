import React from 'react'
import { Link } from 'react-router-dom'

const ProductItem = ({id,image,name,price}) => {

  return (
    <Link to={`/product/${id}`} className="product-item">
        <div className="overflow-hidden">
            <img src={image[0]} alt="" className="hover:scale-110 transition ease-in-out"/>
            <p className="pt-3 pb-1 text-sm">{name}</p> 
            <p className="text-sm font-medium">{price}</p>
        </div>
    </Link>
  )
}

export default ProductItem
