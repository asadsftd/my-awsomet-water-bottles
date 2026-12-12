import React, { use, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'
const Bottles = ({bottlesPromise}) => {
    const bottles = use(bottlesPromise);
    console.log(bottles);
    const [buy , setBuy]=useState([]);
    const handleBuy = (bottle)=>{
        console.log("Added the more bottles", bottle);
        const newBottle = [...buy, bottle];
        setBuy(newBottle);
    }
    return (
        <div>
            <div>
                <h1>Total Bottles : {bottles.length}</h1>
                <h3>Add The Bottles : {buy.length}</h3>
            </div>
            <div className='bottles'>
                {
                    bottles.map(bottle=><Bottle 
                        key={bottle.id}
                        handleBuy={handleBuy}
                        bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;