export function addToCart(id, title, price, rating, image){
    return{
        type:'Add-To-Cart',
        item: {
            id: id,
            title: title,
            price:price,
            rating: rating,
            image: image 
        }
    }
}
export function removeFromcart(id){
    return{
        type:'Remove-From-Cart',
        id: id
    }
}