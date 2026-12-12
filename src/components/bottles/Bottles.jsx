import React, { use } from 'react';
import Bottle from '../bottle/Bottle';
const Bottles = ({bottlesPromise}) => {
    const bottles = use(bottlesPromise);
    console.log(bottles);
    return (
        <div>
            <div>
                <h1>Total Bottles : {bottles.length}</h1>
            </div>
            <div>
                {
                    bottles.map(bottle=><Bottle bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;