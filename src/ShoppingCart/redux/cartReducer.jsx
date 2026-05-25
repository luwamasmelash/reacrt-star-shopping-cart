const initialState={
    cart:[]
}

export const getTotal = (cart) => {
    return (
        cart.reduce((amount, item) =>amount +  parseInt(item.price), 0)
    )
}

 const CartReducer = (state=initialState,action) => {
    switch(action.type){
        case 'Add-To-Cart':
            return{
                ...state, cart: [...state.cart, action.item]
            }

            case 'Remove-From-Cart':
                const index = state.cart.findIndex((cartItem) => cartItem.id === action.id)
                let newCart = [...state.cart]
                if(index >= 0){
                    newCart.splice(index, 1);
                }else{
                    console.warn("Can not delete")
                }
                return{
                    ...state, cart: newCart
                }
                default:
                    return state        
    }
}

export default CartReducer