import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'
import { addItemToLocalStorage, getCartFromLocalStorage } from '../../utility/LocalStorage';
import Cart from '../Cart';


const Bottles = ({bottlesPromise}) => {
    const bottles = use(bottlesPromise);
    console.log(bottles);
    const [buy , setBuy]=useState([]);
    const handleBuy = (bottle)=>{
        console.log("Added the more bottles", bottle);
        const newBottle = [...buy, bottle];
        setBuy(newBottle);
        addItemToLocalStorage(bottle.id);
    }

    useEffect(()=>{
        const storedCartIds = getCartFromLocalStorage();
        console.log("StoredCard", bottles);
        const storedCart = [];
        for(const id of storedCartIds){
            const cartBottle = bottles.find(bottle=>bottle.id===id);
            if(cartBottle){
                storedCart.push(cartBottle);
            }
        }
        console.log("Stored Cards", storedCart);
        setBuy(storedCart);
    }, [bottles]);
    return (
        <div>
            <div>
                <h1>Total Bottles : {bottles.length}</h1>
                <h3>Add The Bottles : {buy.length}</h3>
                <Cart buy={buy}></Cart>  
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