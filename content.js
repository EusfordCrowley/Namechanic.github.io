/* NỘI DUNG WEBSITE — sửa chữ trong dấu ngoặc kép.
   vi = tiếng Việt, en = tiếng Anh. Giữ dấu phẩy giữa các mục.
   Không đưa thông tin bí mật vào file này vì repo là công khai. */
window.PROFILE = {
  name: { vi:"Lê Khắc Nam", en: "Le Khac Nam"},
  role: { vi: "Kỹ sư thiết kế cơ khí", en: "Mechanical Design Engineer" },
  intro: {
    vi: "Từ ý tưởng đến kết cấu. Đây là nơi tôi giới thiệu bản thân và lưu lại hành trình thiết kế cơ khí.",
    en: "From concept to structure. A place to introduce myself and document my mechanical design journey."
  },
  // Điền đường dẫn PDF sau khi tải CV lên repo, ví dụ: "assets/CV-Nam.pdf"
  cvFile: "assets/LeKhacNam_CV.pdf",
  about: {
    vi: "Tôi là Lê Khắc Nam, kỹ sư thiết kế cơ khí. Thông tin kinh nghiệm và chuyên môn sẽ được bổ sung.",
    en: "I am Lê Khắc Nam, a mechanical design engineer. Experience and specialization details will be added."
  },
  // Có thể thay các dòng bên dưới bằng kinh nghiệm, học vấn và kỹ năng thật.
  cv: [
    { title: { vi: "Kinh nghiệm", en: "Experience" }, text: { vi: "Chưa cập nhật.", en: "To be updated." } },
    { title: { vi: "Học vấn", en: "Education" }, text: { vi: "Chưa cập nhật.", en: "To be updated." } },
    { title: { vi: "Kỹ năng & công cụ", en: "Skills & tools" }, text: { vi: "Chưa cập nhật.", en: "To be updated." } }
  ],
  // Bằng cấp khác ở Information → Certificate. Thêm thẻ ảnh tương ứng trong cv.html.
  certificates: [
    {
      title: { vi: "Bằng Cử nhân Kỹ thuật Cơ khí", en: "Bachelor of Engineering in Mechanical Engineering" },
      description: {
        vi: "Trường Đại học Bách khoa — Đại học Quốc gia TP. Hồ Chí Minh",
        en: "Ho Chi Minh City University of Technology — Vietnam National University Ho Chi Minh City"
      },
      previews: ["assets/certificates/mechanical-engineering-degree.jpg"]
    }
  ],
  // Chứng chỉ ngoại ngữ trong Information → Language.
  // previews là các ảnh xem toàn trang. Mỗi trang PDF cần một ảnh; không có nút tải chứng chỉ.
  languages: [
    {
      title: { vi: "Tiếng Anh", en: "English" },
      description: { vi: "TOEIC Listening & Reading: 780", en: "TOEIC Listening & Reading: 780" },
      url: "",
      previews: ["assets/certificates/toeic.jpg"]
    },
    {
      title: { vi: "Tiếng Nhật", en: "Japanese" },
      description: { vi: "JLPT N5", en: "JLPT N5" },
      url: "",
      previews: ["assets/certificates/n5-certificate-1.jpg", "assets/certificates/n5-certificate-2.jpg"]
    }
  ],
  // Dự án công khai: thêm một mục theo ví dụ trong HUONG-DAN.md.
  projects: []
};
