import { http } from "./http";



export const checkout = async (id , shipping_address)=>{
    const res = await http.post("/checkout", {id ,shipping_address} )
    return res;
}