# BÀI TẬP 05: XÂY DỰNG ỨNG DỤNG QUẢN LÝ SÁCH THEO MÔ HÌNH MVC

**Sinh viên:** Nguyễn Thành Danh  
**Môn học:** Node.js  
**Tên bài:** Bt05 – Quản lý sách

---

# PHẦN 1: THỰC HIỆN VÀ CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. Công nghệ sử dụng

- Visual Studio Code
- Node.js
- Express.js
- EJS Template Engine
- HTML, CSS
- JavaScript
- Middleware

## 2. Cấu trúc thư mục

```text
Bt05/
├── app.js
├── package.json
├── package-lock.json
├── models/
│   └── bookModel.js
├── views/
│   ├── layout.ejs
│   ├── books.ejs
│   ├── detail.ejs
│   ├── form.ejs
│   └── error.ejs
├── controllers/
│   └── bookController.js
├── routes/
│   └── bookRoutes.js
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
└── public/
    └── style.css
```

## 3. Các lệnh thực hiện

**Bước 1: Mở thư mục bài tập trong VS Code.**

**Bước 2: Khởi tạo và cài đặt thư viện.**

```bash
npm install
```

**Bước 3: Chạy chương trình.**

```bash
npm start
```

**Bước 4: Mở trình duyệt và truy cập địa chỉ:**

```text
http://localhost:3000
```

## 4. Các chức năng đã xây dựng

- Hiển thị danh sách ít nhất 10 quyển sách.
- Xem thông tin chi tiết của từng quyển sách.
- Thêm sách mới.
- Sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách theo mã, tên sách hoặc tác giả.
- Kiểm tra tính hợp lệ của dữ liệu nhập.
- Sử dụng Middleware ghi nhật ký hoạt động.
- Sử dụng Middleware xử lý lỗi.
- Xây dựng giao diện bằng EJS, HTML và CSS.
- Tổ chức mã nguồn theo mô hình MVC.

## 5. Hình ảnh thực hiện và kết quả

### Ảnh 1: Giao diện danh sách sách trên localhost

![Danh sách sách](images/danhsach.png)

### Ảnh 2: Giao diện xem chi tiết sách

![Chi tiết sách](images/chitiet.png)

### Ảnh 3: Chức năng tìm kiếm sách

![Tìm kiếm sách](images/timkiem.png)

### Ảnh 4: Chức năng thêm sách

![Thêm sách](images/themsach.png)

### Ảnh 5: Chức năng sửa thông tin sách

![Sửa sách](images/suasach.png)

### Ảnh 6: Chức năng xóa sách

![Xóa sách](images/xoasach.png)

### Ảnh 7: Nhật ký hoạt động Middleware trên Terminal

![Middleware](images/middleware.png)

## 6. Kết quả cuối cùng trên máy cá nhân

Ứng dụng đã chạy thành công trên địa chỉ:

**http://localhost:3000**

Các chức năng quản lý sách hoạt động theo yêu cầu. Giao diện hiển thị danh sách sách và cho phép người dùng thêm, sửa, xóa, tìm kiếm và xem thông tin chi tiết.

---

# PHẦN 2: TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

## 1. Nền tảng triển khai

Sử dụng nền tảng Render để triển khai ứng dụng Node.js miễn phí.

Website: https://render.com/

## 2. Các bước triển khai

**Bước 1:** Đăng ký hoặc đăng nhập tài khoản Render.

**Bước 2:** Đưa mã nguồn bài tập Bt05 lên GitHub.

**Bước 3:** Trên Render chọn New → Web Service.

**Bước 4:** Kết nối tài khoản GitHub và chọn repository chứa mã nguồn.

**Bước 5:** Cấu hình ứng dụng:

- Language: Node
- Root Directory: Bai04/Bt05
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: Free

**Bước 6:** Nhấn Deploy Web Service và chờ quá trình triển khai hoàn tất.

**Bước 7:** Truy cập đường link Render được cung cấp để kiểm tra ứng dụng.

## 3. Link ứng dụng sau khi triển khai

**Link ứng dụng:** [Chưa triển khai – sẽ cập nhật sau khi Deploy thành công.](https://bt05-quan-ly-sach.onrender.com)

**Link GitHub:** [Chưa cập nhật.](https://github.com/ntdanh7122006-alt/NodeJS/tree/main/Bai04/Bt05)

## 4. Kết quả triển khai

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường link công khai do Render cung cấp.

Người dùng có thể truy cập và kiểm tra các chức năng quản lý sách trực tuyến.

---

# KẾT LUẬN

Qua bài thực hành, em đã xây dựng được ứng dụng quản lý sách bằng Node.js và Express.js theo mô hình MVC.

Ứng dụng đáp ứng các chức năng cơ bản như xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách. Đồng thời sử dụng EJS Template Engine để xây dựng giao diện và Middleware để ghi nhật ký, xử lý lỗi.

Bài thực hành giúp em hiểu rõ hơn về cách tổ chức mã nguồn theo mô hình MVC, xây dựng ứng dụng web và triển khai ứng dụng lên môi trường trực tuyến.
