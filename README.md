# ระบบเยี่ยมบ้านนักเรียน (GitHub Pages + Google Apps Script)

หน้าเว็บ (`index.html`) โฮสต์บน GitHub Pages ส่วนข้อมูลอยู่ที่ Google Sheets ผ่าน Google Apps Script (`Code.gs`)

## ขั้นที่ 1 — ตั้งค่า Google Apps Script
1. เปิดโปรเจกต์ Apps Script เดิม แทนที่ไฟล์ `Code.gs` ด้วยไฟล์ในโฟลเดอร์นี้
   (ต่างจากเดิมที่เพิ่ม `getArchivePinsByYear` ในรายการ API_ALLOWED_ ที่หน้าเว็บเรียกใช้)
2. กด **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
3. คัดลอก URL ที่ลงท้ายด้วย `/exec` (ทดสอบ: เปิด `URL/exec?ping=1` ต้องเห็น `{"ok":true,...}`)
   - ถ้าแก้โค้ดภายหลัง ต้อง **Deploy → Manage deployments → New version** URL จึงใช้โค้ดใหม่

## ขั้นที่ 2 — ใส่ URL ในหน้าเว็บ
แก้ `config.js`:
```js
window.APP_CONFIG = { GAS_URL: "https://script.google.com/macros/s/xxxx/exec" };
```

## ขั้นที่ 3 — อัปขึ้น GitHub
1. สร้าง repository ใหม่ (เช่น `home-visit`) แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ไว้ที่ราก (root)
   (ไม่ต้องอัป `Code.gs` ก็ได้ เพราะ GAS มีอยู่แล้ว และไฟล์นั้นมีรหัสผ่านแอดมิน)
2. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**
3. รอ 1–2 นาที จะได้ลิงก์ `https://<ชื่อผู้ใช้>.github.io/home-visit/`

## ขั้นที่ 4 — ให้ลิงก์เก่าเด้งมาที่เว็บใหม่
ใน `Code.gs` แก้ `NEW_SITE_URL` เป็นลิงก์ GitHub Pages (ไม่ต้องมี `/` ปิดท้าย) แล้ว Deploy เวอร์ชันใหม่

## ติดตั้งเป็นแอป (ไอคอนบนหน้าจอ)
- Android/Chrome: เมนู ⋮ → **ติดตั้งแอป** / เพิ่มลงในหน้าจอหลัก
- iPhone/Safari: ปุ่มแชร์ → **เพิ่มไปยังหน้าจอโฮม**

ไอคอนอยู่ใน `icons/` (บ้าน+หัวใจ) ถ้าต้องการใช้โลโก้โรงเรียน ให้แทนที่ไฟล์ PNG ชื่อเดิม ขนาด 192, 512, maskable 512 (เว้นขอบรอบๆ ราว 20%), apple-touch-icon 180 และ favicon-48

## หมายเหตุ
- รหัสแอดมินใน `Code.gs` (`ADMIN_TOOLS_PASSWORD`) อยู่ฝั่งเซิร์ฟเวอร์เท่านั้น ไม่ถูกเปิดเผยในหน้าเว็บ
- เมื่ออัปเดตไฟล์ หากแอปยังแสดงของเก่า ให้ปิดแอปแล้วเปิดใหม่ 1–2 ครั้ง (Service Worker จะดึงเวอร์ชันใหม่)
