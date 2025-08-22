import { http } from "./http.js";



export const getProfile = async () =>{
  const data = await http.get('/user/profile');
  return data;
  
}

export const updateProfile = async ({ first_name, last_name, email, phone }) =>{
  const {data} = await http.put('/user/update-profile',{
    first_name,
    last_name,
    email,
    phone
  });
  return data;
  
}


export const createAddress = async ({ address, postal_code, unit, floor, description }) => {
  const { data } = await http.post("/user/addresses/address/add-address", {
    address,
    postal_code,
    unit,
    floor,
    description
  });
  return data;
};

export const getAllAddresses = async () => {
  const { data } = await http.get("/user/addresses/");
  return data;
};

export const getAddressById = async (id) => {
  const { data } = await http.get(`/user/addresses/address/address/${id}`);
  return data;
};

export const updateAddress = async (id, { address, postal_code, unit, floor, description }) => {
  const { data } = await http.put(`/user/addresses/address/update-address/${id}`, {
    address,
    postal_code,
    unit,
    floor,
    description
  });
  return data;
};

export const deleteAddress = async (id) => {
  const { data } = await http.delete(`/user/addresses/address/delete-address/${id}`);
  return data;
};
