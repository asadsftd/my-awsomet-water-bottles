import React from 'react';

const Cart = ({buy}) => {
    return (
        <div>
            <div className='imgs'>
        {
            buy.map(bottle=><div>
                <img className='im' src={bottle.img} alt="" />
                <button>X</button>
            </div>)
        }
            </div>
        </div>
    );
};

export default Cart;