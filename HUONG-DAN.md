# Tự chỉnh website Lê Khắc Nam

Website: https://eusfordcrowley.github.io/Namechanic.github.io/

Không cần cài phần mềm hay biết framework. Website dùng HTML, CSS và JavaScript thuần.

## Sửa nội dung trong 5 phút
1. Mở repo trên GitHub, chọn **content.js**.
2. Bấm biểu tượng bút chì để sửa.
3. Chỉ sửa phần chữ giữa hai dấu ngoặc kép. Giữ nguyên dấu phẩy, ngoặc và tên mục.
4. Mỗi nội dung có **vi** (tiếng Việt) và **en** (tiếng Anh). Sửa cả hai.
5. Bấm **Commit changes**. GitHub Pages tự cập nhật sau khi workflow hoàn tất. Xem tiến độ ở **Actions**.
6. Nếu chưa thấy thay đổi, nhấn Ctrl + F5 trên website.

Ví dụ thay nghề nghiệp:
```js
role: { vi: "Kỹ sư thiết kế cơ khí", en: "Mechanical Design Engineer" },
```

Nếu cần dấu ngoặc kép trong câu, dùng dấu nháy đơn bên trong hoặc viết \" để tránh lỗi cú pháp.

## File nào dùng để làm gì?
| File | Công dụng |
| --- | --- |
| content.js | Tên, giới thiệu, CV và dự án công khai — ưu tiên sửa file này |
| styles.css | Màu sắc, kích cỡ chữ, bố cục; biến màu nằm ngay đầu file |
| index.html | Khung trang và các mục điều hướng |
| app.js | Nút Việt/Anh, lưu/sửa/xóa dự án, sao lưu — thường không cần sửa |
| HUONG-DAN.md | Hướng dẫn này |

## Đưa CV lên website
1. Trong repo chọn **Add file → Upload files**, tải lên PDF, ví dụ **CV-Nam.pdf**.
2. Trong content.js đổi `cvFile: ""` thành `cvFile: "CV-Nam.pdf"`.
3. Commit thay đổi. Nút mở PDF sẽ xuất hiện trong mục CV.
4. Các mục kinh nghiệm/học vấn/kỹ năng chỉnh trong danh sách **cv**. Không có thông tin giả được điền sẵn.

## Thêm dự án công khai
Trong content.js thay `projects: []` bằng ví dụ dưới, rồi thay nội dung:
```js
projects: [
  {
    title: { vi: "Tên dự án của tôi", en: "My project name" },
    description: { vi: "Mô tả dự án", en: "Project description" },
    url: "https://example.com"
  }
]
```
Để thêm nhiều dự án, sao chép toàn bộ khối từ { đến } và thêm dấu phẩy giữa các khối. Không có tài liệu thì dùng `url: ""`. Chỉ dùng đường dẫn http/https.

## Không gian cá nhân hoạt động thế nào?
- **Dự án công khai** lấy từ content.js, ai truy cập cũng xem được.
- **Sổ tay trên thiết bị này** cho thêm, sửa, xóa tên dự án, ghi chú và đường dẫn tài liệu.
- Sổ tay dùng localStorage: dữ liệu ở trình duyệt hiện tại, không gửi lên server/GitHub, không đồng bộ giữa máy tính và điện thoại.
- Không có tài khoản, mật khẩu hay lưu file CAD/PDF trên server. Đường dẫn chỉ là liên kết đến nơi bạn đã lưu tài liệu.
- Người dùng khác trên cùng hồ sơ trình duyệt có thể xem sổ tay. Đừng lưu bí mật, thông tin khách hàng hoặc tài liệu nhạy cảm.
- Bấm **Xuất bản sao JSON** định kỳ, nhất là trước khi xóa dữ liệu trình duyệt. Chuyển máy bằng cách xuất rồi **Khôi phục từ bản sao JSON** trên máy mới.
- Khôi phục sẽ **thêm** dự án vào danh sách, không ghi đè; nhập cùng file nhiều lần sẽ tạo bản trùng.
- Ngôn ngữ được ghi nhớ khi trình duyệt cho phép. Ghi chú do bạn nhập giữ nguyên ngôn ngữ gốc, không tự dịch.
- Nếu trình duyệt chặn lưu trữ hoặc hết dung lượng, website sẽ báo không lưu được. Đừng đóng trang khi chưa giữ bản sao.
- GitHub Pages là hosting tĩnh. Muốn tài khoản riêng, lưu file và đồng bộ nhiều máy cần thêm dịch vụ phía máy chủ.

## Đổi màu
Mở styles.css, sửa các mã màu trong :root ở đầu file, ví dụ:
```css
--accent: #6de2d5; /* Màu nhấn của nút và bản vẽ */
```

## Khi sửa nhầm
Vào lịch sử **History** của file để xem bản trước. Có thể sao chép nội dung cũ và commit lại.
Đổi tên mục điều hướng cần đổi cả href="#..." và id="..." tương ứng trong index.html.
Luôn thử nút Việt/Anh và thử xem trên điện thoại sau khi sửa.
