# Hà Giang Loop

Website lịch trình cá nhân cho chuyến đi Hà Giang Loop 4 ngày 3 đêm (04/12/2026–07/12/2026).

## Chạy dự án

Đây là website tĩnh, không cần cài đặt dependencies hoặc backend.

- Mở `index.html` trực tiếp bằng trình duyệt; hoặc
- Dùng VS Code Live Server để chạy local.

## Cấu trúc thư mục

```text
ha-giang-loop/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── images/
│       ├── ngay_04_12_2026.jpg
│       ├── ngay_05_12_2026.jpeg
│       ├── ngay_06_12_2026.png
│       └── ngay_07_12_2026.jpeg
├── .gitignore
└── README.md
```

## Công nghệ

- HTML5, CSS3 và JavaScript thuần
- Tailwind CSS CDN
- Font Awesome 6
- Google Fonts – Be Vietnam Pro

## Cập nhật lịch trình

Chỉnh sửa các mảng `day1Data` đến `day4Data` và thông tin `dayImagesInfo` trong `assets/js/app.js`.

## Cập nhật hình ảnh

Thay ảnh tương ứng trong `assets/images/` và giữ nguyên tên file, hoặc cập nhật đường dẫn trong `dayImagesInfo` của `assets/js/app.js`.
