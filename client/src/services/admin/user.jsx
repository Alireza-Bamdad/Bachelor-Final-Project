import { http } from '../http.js';


export const createUser = async (formData) => {
        const { data } = await http.post("/admin/users/create-user", formData)
        return data


};

export const updateUser = async (id, formData) => {
    const { data } = await http.put(`/admin/users/update-user/${id}`, formData);
    return data;

};

export const deleteUser = async (id) => {
    const { data } = await http.delete(`/admin/users/delete-user/${id}`);
    return data;

};

export const getAllUsers = async () => {
    const { data } = await http.get(`/admin/users/all-users`);
    return data;

};
