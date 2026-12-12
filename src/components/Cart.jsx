import React from 'react';

const Cart = ({buy, handleCart}) => {
    return (
        <div>
            <div className='imgs'>
        {
            buy.map(bottle=><div key={bottle.id}>
                
                <img className='im' src={bottle.img} alt="" />
                <button onClick={()=>handleCart(bottle.id)}>X</button>
            </div>)
        }
            </div>
        </div>
    );
};

export default Cart;