// src/services/cart.js
import { http } from './http';


export const addToCart = async(product_id, quantity = 1 )=>{
        const { data } = await http.post('/cart/add', { product_id, quantity });
        return data; 

}

export const getCart = async()=>{
        const { data } = await http.get('/cart');
        return data; 

}

export const removeFromCart = async(productId)=>{
        const { data } = await http.delete(`/cart/remove/${productId}`);
        return data;


}

export const updateCart = async( productId, quantity )=>{

        const { data } = await http.put(`/cart/update/${productId}`, { quantity });
        return data;

}



