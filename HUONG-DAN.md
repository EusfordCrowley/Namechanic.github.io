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
| index.html | Trang chủ, gồm giới thiệu và liên hệ |
| cv.html | Trang Information (gồm CV và Language) |
| projects.html | Trang Không gian cá nhân, hiển thị dự án công khai |
| app.js | Đổi ngôn ngữ, hiển thị CV và dự án — thường không cần sửa |
| HUONG-DAN.md | Hướng dẫn này |

## Thay CV PDF
- File đang dùng: **assets/LeKhacNam_CV.pdf**. Trang Information có ảnh xem toàn trang, nút mở riêng và nút tải xuống.
- Để cập nhật CV, mở thư mục **assets** trong GitHub → **Add file → Upload files**, tải file PDF mới cùng tên rồi commit.
- Nếu đổi tên file, sửa **cvFile** trong content.js và các liên kết PDF dự phòng trong cv.html.
- Bản xem dùng ảnh **assets/cv-page.png**, được xuất từ PDF. Ảnh tự co vừa màn hình và hiển thị trên điện thoại; bấm ảnh để mở kích thước lớn.
- Mỗi lần đổi PDF, cần xuất lại ảnh PNG toàn trang (khoảng 1500–2000 px) và thay assets/cv-page.png để bản xem khớp PDF.
- Nút Việt/Anh đổi giao diện, không dịch nội dung bên trong file PDF.
- Thông tin liên hệ nằm trong **index.html**, ở phần **contact-list**. Điền URL Facebook/LinkedIn bằng thẻ liên kết khi có.
- Đổi số điện thoại nhớ sửa cả phần hiển thị và href="tel:..."; email sửa cả phần hiển thị và href="mailto:...".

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

## Các trang hoạt động thế nào?
- Menu mở file HTML riêng: index.html (Trang chủ), cv.html (Information), projects.html (Không gian cá nhân).
- Liên hệ nằm trên Trang chủ, không có trang Liên hệ riêng.
- Đổi Việt/Anh ở bất kỳ trang nào; lựa chọn được ghi nhớ khi chuyển trang.
- Dự án lấy từ danh sách projects trong content.js và hiển thị công khai.
- Không còn sổ tay, biểu mẫu nhập dự án hay chức năng lưu dự án trong trình duyệt.

## Đổi màu
Mở styles.css, sửa các mã màu trong :root ở đầu file, ví dụ:
```css
--accent: #6de2d5; /* Màu nhấn của nút và bản vẽ */
```

## Khi sửa nhầm
Vào lịch sử **History** của file để xem bản trước. Có thể sao chép nội dung cũ và commit lại.
Đổi tên mục điều hướng trong app.js (các chữ vi/en). Nếu đổi đường dẫn trang, sửa liên kết href tương ứng trong cả 3 file HTML.
Luôn thử nút Việt/Anh và thử xem trên điện thoại sau khi sửa.


## Sửa bằng cấp ngoại ngữ
Trong **content.js**, sửa danh sách **languages**. Mỗi mục có:
- **title.vi / title.en**: tên ngoại ngữ.
- **description.vi / description.en**: tên chứng chỉ và điểm / cấp độ.
- **url**: đường dẫn ảnh hoặc PDF chứng chỉ nếu muốn hiển thị nút mở tài liệu; chưa có thì để "".

Thông tin ban đầu lấy từ CV: TOEIC Listening & Reading 780, JLPT N5.
Menu hiển thị **Information**; file vẫn là **cv.html** để liên kết đã chia sẻ tiếp tục hoạt động.


## Ảnh xem bằng cấp
- File gốc: assets/certificates/toeic.jpg và assets/certificates/n5-certificate.pdf.
- Ảnh xem JLPT: n5-certificate-1.jpg và n5-certificate-2.jpg trong cùng thư mục.
- Trong content.js, mỗi mục languages có danh sách **previews** chứa đường dẫn ảnh.
- Muốn thay bằng, thay ảnh tương ứng hoặc cập nhật đường dẫn previews. PDF nhiều trang cần xuất đủ ảnh cho từng trang.
- Không có nút tải bằng cấp. Người xem có thể bấm ảnh để xem lớn.


## Certificate — bằng cấp và chứng chỉ khác
- Thứ tự section: **CV → Certificate → Language**.
- Bằng tốt nghiệp đang dùng ảnh **assets/certificates/mechanical-engineering-degree.jpg**.
- Chữ Việt/Anh nằm trong danh sách **certificates** của content.js.
- Để thêm bằng: tải ảnh lên assets/certificates, thêm một mục trong certificates, rồi sao chép thẻ article data-certificate trong cv.html.
- Đổi số data-certificate theo thứ tự: 0 là mục đầu tiên, 1 là mục thứ hai. Sửa cả href và src thành đường dẫn ảnh mới.
- Ảnh hiển thị trực tiếp trong HTML, không có nút tải.
