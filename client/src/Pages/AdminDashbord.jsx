import CategoryManager from "../feature/admin/CategoryManager";
import ProductManager from "../feature/admin/ProductManager";
import UserManager from "../feature/admin/UserManager";

export default function AdminDashboard() {
  return (
    <div>
      <h1>پنل مدیریت</h1>
      {/* بعداً میشه منو و روتینگ گذاشت */}
      <ProductManager />
      {/* <CategoryManager /> */}
      <UserManager/>
    </div>
  );
}
