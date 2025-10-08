## 🗓️ Nhật ký tiến độ hằng ngày

Một file duy nhất cho tất cả các ngày. Ghi mục mới ở phía trên (mới nhất trước).

---

### 📅 08/10/2025

- **🗺️ Phạm vi**: Portfolio/Blog (Next.js 15, TypeScript, Tailwind v4)
- **✨ Điểm nổi bật**:
  - Sửa lỗi hydration mismatch trên `AboutPage` (hoãn render phần nhị phân ngẫu nhiên đến sau khi mount phía client).
  - Thiết kế lại phần Technical Skills thành các “chip” động, không chồng chéo:
    - Thử nghiệm hiệu ứng “wooden puzzle” và “xếp chuỗi”; chốt phương án: từng chip bay từ phải sang trái, ghép thành chuỗi với khoảng cách đều, `flex-wrap` để tự xuống dòng.
    - Thu nhỏ kích thước, đổi sang phong cách “techy” (nền trung tính, viền/biểu tượng theo màu công nghệ).
    - Thêm nhóm kỹ năng mới: `AI Workflow Automation (n8n & Agents)` gồm `n8n`, `Agentic`, `Webhooks`, `Integrations`, `LLM Tools`.
  - Làm mới thanh Proficiency sang gradient xanh dương; tinh chỉnh UI avatar/badge.
  - Nút “Get In Touch”: mở Gmail Compose dạng popup (720×560) canh giữa, điền sẵn To/Subject/Body; có phương án mở tab mới nếu cần.

- **🗂️ File chỉnh sửa chính**:
  - `src/components/layout/AboutPage.tsx`
  - (Đọc/kiểm tra) `src/app/globals.css`, `src/app/components.css`

- **✅ Hoàn thành hôm nay**:
  - Fix hydration cho nội dung ngẫu nhiên.
  - Hoàn thiện hiệu ứng và bố cục chip kỹ năng (flexible, không chồng chéo, xuống dòng).
  - Restyle chip theo phong cách công nghệ.
  - Thêm nhóm kỹ năng n8n & Agents.
  - Tạo luồng liên hệ qua Gmail có sẵn nội dung.

- **🔜 Đang làm/Tồn đọng**:
  - (Tùy chọn) Thay icon chữ/emoji bằng SVG/biểu tượng chính thức.
  - (Tùy chọn) Bộ chọn nhà cung cấp email (Gmail/Outlook/Yahoo hoặc `mailto:`) cho nút liên hệ.
  - Kiểm thử responsive ở nhiều breakpoint và tinh chỉnh timing theo từng nhóm kỹ năng.

- **⚠️ Rủi ro/Ghi chú**:
  - Trình duyệt có thể chặn popup Gmail; hướng dẫn người dùng bật cho phép popup, hoặc dùng liên kết mở trong tab mới.

- **🎯 Kế hoạch tiếp theo**:
  - Thêm menu chọn nhà cung cấp email hoặc tự nhận diện.
  - Chuẩn hóa icon công nghệ (SVG/React-icons chính thức).
  - Đồng bộ theme và chi tiết UI giữa `HomePage` và các trang khác.

#### 📊 Tiến độ so với Timeline (ước tính)

Giả định 3 phase có trọng số bằng nhau.

- Phase 1 – Foundation (Tuần 1–2): 85%  ▰▰▰▰▰▰▰▰▱▱
- Phase 2 – Core Features (Tuần 3–4): 20% ▰▱▱▱▱▱▱▱▱▱
- Phase 3 – Polish & Deploy (Tuần 5–6): 10% ▰▱▱▱▱▱▱▱▱▱

Tổng tiến độ ước tính: ((85 + 20 + 10) / 3) ≈ **38%**  ▰▰▰▱▱▱▱▱▱▱

---

### 🧩 Mẫu ghi cho các ngày sau

- **🗺️ Phạm vi**:
- **✨ Điểm nổi bật**:
- **🗂️ File chỉnh sửa**:
- **✅ Hoàn thành**:
- **🔜 Đang làm/Tồn đọng**:
- **⚠️ Rủi ro/Ghi chú**:
- **🎯 Kế hoạch tiếp theo**:


