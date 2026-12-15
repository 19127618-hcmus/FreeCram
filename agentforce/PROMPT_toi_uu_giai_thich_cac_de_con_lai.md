# PROMPT CHO SESSION MỚI: Tối ưu giải thích tiếng Việt cho Đề 1–5 và Master 1–2

## Bối cảnh
Repo: `/Users/tung/Desktop/FreeCram`, quiz app Agentforce Specialist (AI-201). Chỉ làm Agentforce, bỏ qua MC-Con-201.

Các bộ FreeCram (`freecram1`–`freecram4`, `freecram_new` trong `quiz-app/data/agentforce/decks.json`) đã được tối ưu xong. Giờ làm tương tự cho các bộ còn lại: `exam1`–`exam5`, `master1`, `master2`.

Số liệu lúc viết prompt:
- 7 bộ này có **255 câu khác nhau** (mỗi câu nằm ở 2–3 bộ).
- **170 câu trùng hẳn với FreeCram** (cùng chữ trong `question`, cùng options và đáp án) → **lấy lại giải thích của FreeCram, không viết mới**.
- **85 câu chỉ có ở các bộ này** → viết mới theo đúng mẫu bên dưới.

## Việc 1: lấy lại 170 câu đã có
Với mỗi câu ở `exam*`/`master*` có `question` giống hệt một câu trong các bộ `freecram*`:
- Chép **nguyên** trường `explanation` của câu FreeCram sang (cả phần tiếng Anh, tiếng Việt, 📚 tài liệu và dòng `Nguồn:`, vì dòng này đã gồm đủ mọi nguồn).
- Kiểm tra trước: `options` và `answer` phải giống nhau. Nếu khác thì dừng và báo lại, đừng chép.

## Việc 2: viết mới 85 câu còn lại
Đọc phần tiếng Việt hiện có của câu đó, giữ những ý đúng, rồi viết lại theo mẫu này (đúng tên tiêu đề, vì `renderMd` trong `quiz-app/app.js` tô màu dựa vào tên tiêu đề):

```
<phần tiếng Anh giữ nguyên>

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
<dịch ĐẦY ĐỦ cả kịch bản lẫn câu hỏi, giữ xuống dòng và gạch đầu dòng của đề; in đậm keyword cần chú ý>

**Nói ngắn gọn:** <một câu tóm ý đề; chỉ thêm khi đề dài hơn khoảng 200 ký tự>

**Thuật ngữ trong đề:**
- <từ tiếng Anh> = <nghĩa dễ hiểu>

**Vì sao chọn "<phương án đúng, dịch đầy đủ sang tiếng Việt>":**
- <lý do, in đậm keyword>

**Vì sao loại các phương án khác:**
- "<phương án sai, dịch đầy đủ>": <vì sao sai> <thêm 1 câu: khi nào phương án này mới đúng, hoặc chữ nào trong đề loại nó>

**Ví dụ dễ hiểu:** <ví dụ đời thường>

**Ghi nhớ khi thi:** <mẹo ngắn, in đậm từ khóa>

**Lưu ý:** <chỉ khi đáp án của đề khác tài liệu Salesforce hoặc còn tranh cãi>

📚 **Tài liệu Salesforce:** [Tên trang](link) · [Tên trang](link)

Nguồn: <giữ nguyên dòng Nguồn cũ>
```

Quy tắc viết:
- Không có dòng "Dịch:" riêng. Phương án ghi thẳng bằng tiếng Việt trong ngoặc kép như mẫu.
- Câu ngắn, dễ hiểu; thuật ngữ sản phẩm giữ tiếng Anh (Agent Builder, retriever, Data Library…).
- In đậm keyword ở mọi phần. Ở phần "Vì sao loại", đặt dấu `": ` ngay sau tên phương án để app tô đỏ tên phương án.
- Mỗi câu phải có ít nhất một link chính thức của Salesforce (help.salesforce.com, trailhead.salesforce.com, developer.salesforce.com, architect.salesforce.com, salesforce.com). Ưu tiên dùng lại các link đã có trong `decks.json`. Link mới phải mở thử (curl): trang Trailhead hoặc Developer phải trả về 200. Không dùng 3 link Trailhead đã chết, xem `MOVED` trong `scripts/freecram_merge_to_quiz.py`.
- Nếu tài liệu Salesforce cho thấy đáp án của đề sai, **đừng tự đổi đáp án**: ghi vào **Lưu ý** và báo lại cho tôi.
- Cách viết của FreeCram để tham khảo: `scripts/freecram_explanations.txt` (các khối `## L9-…` và `## L10-…`).

## Không được đổi
- `id`, thứ tự câu, `question`, `options`, `answer`, `answerText`, `section`, `examSection`. Lịch sử học lưu theo bộ và số câu, còn bộ Speed tìm câu trùng theo chữ trong câu hỏi.
- Các bộ `freecram*`.

## Bẫy quan trọng: script FreeCram đọc lại các bộ này
`scripts/freecram_merge_to_quiz.py` dựng các bộ FreeCram từ **chính** `exam*`/`master*` (hàm `load_bank` trong `freecram_infer_answers.py`). Sau khi đổi các bộ này:
- `improve()` đang `assert` có `**Câu hỏi đang hỏi gì:**`, nên sẽ lỗi với câu đã ở dạng mới. Hãy sửa để câu đã có `**Dịch đề bài:**` thì bỏ qua bước thay thế.
- Hàm `item()` cộng thêm link FreeCram vào dòng `Nguồn:`, nên link sẽ bị lặp với câu chép từ FreeCram. Hãy sửa để không thêm khi link đã có.
- Sau đó các khối `## … reviewed` trong `scripts/freecram_explanations.txt` không còn cần nữa: xóa chúng và phần xử lý `^`, `1`, `2`, `3` trong `improve()` nếu không dùng nữa.
- **Điều kiện xong:** chạy `python3 scripts/freecram_merge_to_quiz.py --write` thì các bộ `freecram*` **không đổi một chữ nào** so với trước (so `git diff` hoặc so file JSON).

## Cách làm gợi ý
1. Viết một script nhỏ trong scratchpad: chép 170 câu từ FreeCram, rồi kiểm tra đúng bằng 170.
2. Viết 85 câu mới vào một file nguồn (ví dụ `scripts/bank_explanations.txt`, theo kiểu `freecram_explanations.txt`) và một script ghép vào `decks.json`, để sau này sửa lại được. Viết theo từng đợt khoảng 20–30 câu.
3. Sửa `freecram_merge_to_quiz.py` như phần "Bẫy" ở trên, rồi chạy lại để chắc chắn FreeCram không đổi.
4. Chạy `python3 scripts/build_quiz_data.py`.
5. Kiểm tra:
   - Mọi câu của 7 bộ có `**Dịch đề bài:**`, `**Vì sao chọn`, `**Vì sao loại`, `📚` và một link Salesforce.
   - Mỗi phương án sai có một dòng trong phần "Vì sao loại".
   - Chỉ trường `explanation` thay đổi.
   - Mở preview `quiz-app` (`.claude/launch.json`), render vài câu bằng `renderMd` của `app.js` và chụp màn hình ở cả chế độ sáng và tối.
6. **Hỏi tôi trước** khi chạy `python3 scripts/seed_questions.py` (nạp lên Supabase), commit hay push.
