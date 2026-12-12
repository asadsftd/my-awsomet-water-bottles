import React from 'react';

const Bottle = ({bottle}) => {
    return (
        <div>
            <div>
                <img src={bottle.img} alt="" />
                <h2>Name : {bottle.name}</h2>
            </div>
        </div>
    );
};

export default Bottle;