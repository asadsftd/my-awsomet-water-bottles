import React from 'react';
import './Bottle.css'
const Bottle = ({bottle, handleBuy}) => {
    return (
        <div>
            <div className='bottle'>
                <img className='img' src={bottle.img} alt="" />
                <h2>Name : {bottle.name}</h2>
                <h3>Seller : {bottle.seller}</h3>
                <h3>Quantity : {bottle.quantity}</h3>
                <p>Ratings : {bottle.ratings}</p>
                <p>Ratings Count : {bottle.ratingsCount}</p>
                <p>Shipping : {bottle.shipping}</p>
                <p>Stock : {bottle.stock}</p>
                <p>Pice : ${bottle.price}</p>
                <button onClick={()=>handleBuy(bottle)}>Buy Now</button>
            </div>
        </div>
    );
};

export default Bottle;