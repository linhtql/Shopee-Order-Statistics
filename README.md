# Shopee Order Statistics

Script JavaScript nhẹ dùng để **thống kê lịch sử mua hàng Shopee trực tiếp trên trình duyệt**.
Không cần cài extension, không backend, không thu thập dữ liệu.

---

## ✨ Tính năng

* Thống kê **tổng số đơn hàng đã giao**
* Thống kê **tổng số lượng sản phẩm đã mua**
* Tính **tổng số tiền đã chi tiêu**
* Tính **số tiền tiết kiệm nhờ mã giảm giá**
* Tự động xử lý **phân trang đơn hàng**
* Hiển thị kết quả trực tiếp trong **Console**

---

## 🧠 Cách hoạt động

Script sử dụng API nội bộ của Shopee:

```
/api/v4/order/get_order_list
```

Quy trình:

1. Lấy dữ liệu đơn hàng theo từng trang
2. Tổng hợp và cộng dồn số liệu
3. In báo cáo tổng kết ra Console

Toàn bộ quá trình chạy **cục bộ trong trình duyệt**.

---

## 🚀 Cách sử dụng

### 1. Mở Shopee

Truy cập: [https://shopee.vn](https://shopee.vn)
Đảm bảo **đã đăng nhập tài khoản**.

### 2. Mở Developer Tools

* **Windows / Linux**: `F12` hoặc `Ctrl + Shift + I`
* **macOS**: `Cmd + Option + I`

### 3. Chuyển sang tab **Console**

### 4. Dán file `script.js` vào Console và nhấn **Enter**

Script sẽ tự động chạy và hiển thị kết quả khi hoàn tất.

---

## 📊 Ví dụ kết quả

```
================================
Tổng tiền đã chi: 12,500,000 VNĐ
Tổng số đơn hàng: 143 đơn
Tổng số sản phẩm đã mua: 387 sản phẩm
Tổng tiền tiết kiệm nhờ mã giảm giá: 3,200,000 VNĐ
================================
```

---

## ⚠️ Lưu ý & Giới hạn

* Cần đăng nhập Shopee để sử dụng
* Không hoạt động trong chế độ ẩn danh (Incognito)
* AdBlock có thể gây log `ERR_BLOCKED_BY_CLIENT` (không ảnh hưởng kết quả)
* Chỉ dùng cho **mục đích cá nhân và học tập**

---

## 🧪 Trình duyệt hỗ trợ

| Trình duyệt | Trạng thái                             |
| ----------- | -------------------------------------- |
| Chrome      | ✅ Hỗ trợ                               |
| Edge        | ✅ Hỗ trợ                               |
| Brave       | ✅ Hỗ trợ                               |
| Firefox     | ⚠️ Có thể bị chặn do thiết lập privacy |

---

## 🔒 Bảo mật & Quyền riêng tư

* Không lưu trữ dữ liệu
* Không gửi dữ liệu ra bên ngoài
* Không thay đổi trạng thái tài khoản
* Chỉ đọc dữ liệu giống Shopee Web

An toàn khi chạy trong Console.

---

## 📁 Cấu trúc dự án

```
shopee-order-statistics/
├── script.js
└── README.md
```

---

## 📜 Giấy phép

MIT License

---

## ⚠️ Tuyên bố miễn trừ trách nhiệm

Dự án **không liên quan và không được bảo trợ bởi Shopee**.
Mọi thương hiệu và dữ liệu thuộc về chủ sở hữu tương ứng.
