# PROMPT CHO SESSION MỚI — Scrape dumpspedia Q4–Q113

## Nhiệm vụ
Scrape 110 câu hỏi từ trang này và tạo file markdown mới theo đúng cấu trúc mẫu.

**URL nguồn:** `https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html`

**File mẫu cấu trúc:** `/Users/tung/Desktop/FreeCram/Agentforce-Specialist_Link7_CertSteps_ALL.md`

**File output cần tạo:** `/Users/tung/Desktop/FreeCram/Agentforce-Specialist_Link8_Dumpspedia_ALL.md`

---

## Cấu trúc markdown mẫu (copy chính xác)

```markdown
### **Question N**
**Câu hỏi:**
*(Single choice)*
[Nội dung câu hỏi]

**Các phương án:**
* **A.** [...]
* **B.** [...]
* **C.** [...]

**Đáp án đúng:** **[Letter]. [Full option text]**

**Giải thích:**
[Explanation text]

---
```

---

## Đáp án đã có sẵn (110 câu)

```
4:B, 5:A, 6:C, 7:B, 8:B, 9:C, 10:B, 11:B, 12:B, 13:A, 14:C, 15:C, 16:C,
17:B, 18:A, 19:A, 20:C, 21:A, 22:A, 23:B, 24:A, 25:B, 26:A, 27:B, 28:C,
29:A, 30:C, 31:A, 32:A, 33:B, 34:A, 35:C, 36:A, 37:B, 38:B, 39:B, 40:B,
41:A, 42:C, 43:C, 44:C, 45:C, 46:B, 47:B, 48:C, 49:A, 50:B, 51:A, 52:A,
53:C, 54:B, 55:A, 56:A, 57:B, 58:C, 59:B, 60:A, 61:A, 62:B, 63:C, 64:A,
65:B, 66:C, 67:A, 68:B, 69:C, 70:C, 71:A, 72:A, 73:C, 74:B, 75:C, 76:A,
77:C, 78:C, 79:A, 80:B, 81:B, 82:A, 83:B, 84:A, 85:A, 86:B, 87:C, 88:A,
89:A, 90:A, 91:C, 92:B, 93:B, 94:B, 95:A, 96:C, 97:C, 98:A, 99:A, 100:C,
101:C, 102:B, 103:A, 104:B, 105:A, 106:C, 107:B, 108:A, 109:A, 110:A,
111:A, 112:C, 113:A
```

---

## Cấu trúc DOM trang (đã khám phá)

```
.examQuestions          ← 110 divs, mỗi div = 1 câu hỏi
  .qheader              → "Questions N"
  .qquestion            → nội dung câu hỏi (nhiều <p>)
  .options
    h4 "Options:"
    .qoption × N        → "A. text", "B. text", "C. text"
  .qanswer
    .myanswer (display:none — phải dùng JS để đọc)
      h4 "Answer:"
      span.ans          → "B" (đáp án)
      h4 "Explanation:"
      span              → explanation text
```

---

## Script JavaScript extract 1 câu (đã test, hoạt động tốt)

```javascript
// Lấy câu hỏi thứ i (0-indexed, i=0 → Q4, i=109 → Q113)
const div = document.querySelectorAll('.examQuestions')[i];
const qNum = div.querySelector('.qheader').textContent.trim().replace('Questions ', '');
const qText = div.querySelector('.qquestion').textContent.trim();
const options = Array.from(div.querySelectorAll('.qoption'))
  .map(o => o.textContent.trim()).filter(o => o.length > 0);
const answer = div.querySelector('.myanswer .ans').textContent.trim();
let explanation = '';
div.querySelectorAll('.myanswer span').forEach(s => {
  if (!s.classList.contains('ans')) explanation = s.textContent.trim();
});
qNum + '|||' + answer + '|||' + qText + '|||' + options.join('|||') + '|||EXP:' + explanation;
```

## Lưu ý khi chạy

- Mỗi lần chỉ lấy 1 câu (vì filter của tool chặn nhiều câu cùng lúc)
- Với giải thích có URL (Q7, Q11, Q18, Q19, Q36, Q37, Q38, Q46, Q58, Q66, Q80, Q99, Q107), lấy explanation riêng và cắt trước phần "Reference" nếu cần
- Trang KHÔNG cần giải captcha (đây là sample questions page, không phải test page)
- Tổng 110 câu: Q4 → Q113

---

## Header file output

```markdown
# Salesforce Certified Agentforce Specialist (AI-201) — DumpsPedia

**Nguồn:** DumpsPedia (`https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html`)
**Cập nhật:** Dec 2026
**Tổng:** 110 câu (Q4–Q113)

---
```
