# ReflexChinese - Ứng Dụng Luyện Phản Xạ, Từ Vựng & Nghe Tiếng Trung Chuẩn HSK 1–6

> **Bỏ thói quen dịch nhẩm tiếng Việt trong đầu. Bật ra câu tiếng Trung tự nhiên, đúng trật tự từ & thanh điệu dưới áp lực đếm ngược.**

## Tính Năng Nổi Bật

1. **Luyện Phản Xạ Nói (Flash-Drill Reflex Engine — HSK 1–6)**:
   - Hỗ trợ **Voice (Web Speech API `zh-CN`)** & **Gõ phím** (Chữ Hán giản thể và Pinyin có/không dấu cho người mới).
   - Đồng hồ đếm ngược (6s / 10s / 15s / Tùy chỉnh) kích hoạt phản xạ giao tiếp tự nhiên.
   - Chấm điểm theo chuẩn **HSK (`H1`–`H5+`)** và sắc thái giao tiếp (**口语 / 礼貌 / 商务**) qua Gemini 2.5 Flash kèm Heuristic Fallback chạy offline.
   - Bật/tắt **Pinyin** linh hoạt ngay trong buổi luyện tập.
2. **Từ Vựng Thực Chiến (3D Flashcard + Quick Quiz)**:
   - 5 chủ đề × 8 từ/cụm từ kèm **Chữ Hán, Pinyin, âm Hán-Việt** và ví dụ thực tế cùng hiệu ứng lật thẻ 3D mượt mà.
3. **Luyện Nghe & Dictation (2 Giọng Đọc Bản Xứ)**:
   - 5 đoạn hội thoại Trung Quốc thực tế, bộ chọn giọng thông minh (`VoicePickerBar`) hỗ trợ **Dual-Voice**, tốc độ `0.75x / 1x / 1.15x`, trắc nghiệm đọc hiểu và nghe điền từ chấp nhận cả Chữ Hán & Pinyin.
4. **Thư Viện Cẩm Nang SEO + Widget Thực Hành 10s**:
   - 5 bài viết hướng dẫn phản xạ tiếng Trung công sở, phỏng vấn, biến điệu thanh 3/不/一, du lịch và Hán-Việt gắn kèm `BlogPracticeWidget` tương tác trực tiếp.

## Chạy Cục Bộ (Local Development)

```bash
npm install
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000). Thêm `GEMINI_API_KEY` vào `.env.local` để bật chấm điểm AI chi tiết.
