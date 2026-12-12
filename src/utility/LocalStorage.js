

const getCartFromLocalStorage = ()=>{
    const storedCardString=localStorage.getItem('cart');
    if(storedCardString){
        const storedCard = JSON.parse(storedCardString);
        return storedCard;
    }
    return [];
}

const addItemToLocalStorage = id=>{
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];
    saveCartToLocalStorage(newCart);
}

const saveCartToLocalStorage=cart=>{
    const cartStrigified = JSON.stringify(cart);
    localStorage.setItem("cart",cartStrigified);
}

export{getCartFromLocalStorage, addItemToLocalStorage};