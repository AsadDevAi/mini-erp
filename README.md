# EduPlatform - Mini-ERP (Ta'lim boshqaruv tizimi)

Bu loyiha React, Vite, Node.js, Express, MongoDB, Clerk va Cloudinary asosida qurilgan to'liq stack ta'lim boshqaruv platformasi. O'qituvchilar guruhlar yaratishi, mavzular va uy ishlari berishi, o'quvchilar esa guruhlarga taklif kodi orqali qo'shilib uy ishlarini fayl va matn ko'rinishida topshirishlari mumkin.

## Xususiyatlari
- **O'qituvchi va O'quvchi rollari (Clerk orqali)**
- **Guruhlarni boshqarish:** 6-xonali avtomatik kod orqali qo'shilish
- **Mavzular:** Markdown orqali boyitilgan matnlar yaratish
- **Uy ishlari:** Muddat (deadline) belgilash va fayl biriktirgan holda javob qabul qilish
- **Baholash tizimi:** O'qituvchi o'quvchi ishlarni ko'rib ball (0-100) va izoh qoldiradi
- **Zamonaviy va Toza UI:** Tailwind CSS v4 va shadcn/ui asosida (Dark/Light mode)

## Ishga tushirish

### 1. Repository'ni yuklash va o'rnatish
```bash
# Backend paketlarini o'rnatish
cd server
npm install

# Frontend paketlarini o'rnatish
cd ../client
npm install
```

### 2. Environment Variables (.env)
Ikkala papkada (server va client) o'z `.env` fayllaringizni yarating.

**server/.env**
```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/erp
CLERK_SECRET_KEY=sk_test_...
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

**client/.env**
```env
VITE_API_URL=http://localhost:5000/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

### 3. Ilovani ishga tushirish

**Backend** (Terminal 1)
```bash
cd server
npm run dev
```

**Frontend** (Terminal 2)
```bash
cd client
npm run dev
```

## Deploy qilish
- **Backend**: Railway, Render, yoki Heroku'ga deploy qiling (Build command: `npm run build`, Start command: `npm start`).
- **Frontend**: Vercel yoki Netlify'ga deploy qiling. Vercel'da Page Refresh (404) muammosi bo'lmasligi uchun `vercel.json` qo'shilgan. Environment variable'larga `VITE_API_URL` (backend URL) va `VITE_CLERK_PUBLISHABLE_KEY` kiritishni unutmang.
