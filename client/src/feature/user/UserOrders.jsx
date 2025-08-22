// =========================
// File: src/components/UserOrders.jsx
// =========================
export default function UserOrders(){
  // نمونهٔ نمایشی؛ بعداً با API سفارش‌ها جایگزین کنید
  return (
    <div>
      <h2 className="up-h2">سفارشات</h2>
      <div className="up-table">
        <div className="up-thead">
          <div>کد سفارش</div>
          <div>تاریخ</div>
          <div>مبلغ</div>
          <div>وضعیت</div>
        </div>
        <div className="up-trow">
          <div>#A-1023</div>
          <div>1403/05/10</div>
          <div>2,450,000</div>
          <div><span className="up-badge ok">تحویل‌شده</span></div>
        </div>
        <div className="up-trow">
          <div>#A-1022</div>
          <div>1403/05/02</div>
          <div>980,000</div>
          <div><span className="up-badge warn">در حال پردازش</span></div>
        </div>
      </div>
    </div>
  );
}

