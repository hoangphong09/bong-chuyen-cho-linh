# Bóng chuyền cho Linh

Trang web giúp người mới tìm hiểu bóng chuyền, dựng bằng Next.js (App Router) theo bản thiết kế "Bóng chuyền cho Linh".

## Các trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Hoạt hình ba chạm (đệm, chuyền, đập) và lối vào các mục |
| `/luat-choi` | Luật chơi + **mô phỏng xoay vòng**: chọn chỗ đứng của Linh, ghi điểm cho từng đội để xem khi nào cả đội xoay và ai phát bóng |
| `/vi-tri` | Năm vai trò trên sân + **mô phỏng di chuyển theo tình huống**: chọn vị trí và tình huống (phát bóng, đỡ phát, tấn công, phòng thủ, bỏ nhỏ), xem cả đội di chuyển kèm mũi tên đường đi |
| `/ky-nang` | Sáu kỹ năng cơ bản, từng bước tập |

## Chạy trên máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Chỉnh nội dung

- Vai trò, tình huống, kỹ năng: `lib/data.ts`. Toạ độ cầu thủ tính theo % nửa sân (y = 0 là lưới, 100 là vạch cuối).
- Video: điền link YouTube (hoặc file `.mp4`) vào trường `video` trong `lib/data.ts`, hoặc `RULES_VIDEO` trong `app/luat-choi/page.tsx`.

## Deploy lên Vercel

Vào https://vercel.com/new, chọn repo này và bấm Deploy. Vercel tự nhận Next.js, không cần cấu hình thêm.
