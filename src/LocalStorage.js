const getCartFromLocalStorage = ()=>{
    const storedCartString = localStorage.getItem('cart');
    if(storedCartString){
        const storedCard = JSON.parse(storedCartString);
        return storedCard;
    }
    return [];
}

const addItemToLocalStorage = id =>{
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];
 saveCartToLocalStorage(newCart);
}

const saveCartToLocalStorage = cart=>{
    const cartStrigified = JSON.stringify(cart);
    localStorage.setItem("cart",cartStrigified);
}

export{getCartFromLocalStorage, addItemToLocalStorage};