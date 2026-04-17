# ทำไรดี (TAM RAI DEE) — Next.js Frontend

UI สำหรับ AI แนะนำอาหารและกิจกรรม เชื่อมต่อกับ API ที่ `http://localhost:8000/chat`

## วิธีใช้งาน

### 1. ติดตั้ง dependencies
```bash
npm install
```

### 2. รัน development server
```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### 3. Build สำหรับ production
```bash
npm run build
npm start
```

## API ที่ใช้

POST `http://localhost:8000/chat`

```json
{ "message": "หิว" }
```

Response (รองรับทุก field):
- `reply`
- `message`  
- `response`

## โครงสร้างโปรเจกต์

```
tam-rai-dee/
├── app/
│   ├── page.tsx        ← หน้าหลัก (chat UI)
│   ├── layout.tsx      ← Layout wrapper
│   └── globals.css     ← Styles ทั้งหมด
├── package.json
└── README.md
```
