# BBL React Native — Product Favorites App

แอปมือถือที่ดึงข้อมูลสินค้าจาก API แสดงเป็นรายการ และให้ผู้ใช้กด "Add to Favorites" ได้ พัฒนาด้วย React Native, TypeScript, และ React Navigation

## Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation (Native Stack)
- React Context API (Global State สำหรับ Favorites)

## Features

- ดึงข้อมูลสินค้าจาก [Fake Store API](https://fakestoreapi.com/products)
- แสดงรายการสินค้าด้วย `FlatList` (image, title, price)
- Pull-to-Refresh บนหน้ารายการสินค้า
- กดสินค้าเพื่อดูรายละเอียด (Product Detail)
- Add / Remove Favorites จากหน้ารายละเอียด
- หน้า Favorites แยกต่างหาก แสดงรายการที่ถูก favorite ไว้
- สถานะ Favorites คงอยู่ระหว่างสลับหน้าจอ (ใช้ Global State ผ่าน Context API)

## โครงสร้างโปรเจกต์

```
├── App.tsx                  # ตั้งค่า Navigation และครอบด้วย FavoritesProvider
├── FavoritesContext.tsx     # Global State จัดการ Favorites (add/remove/check)
└── screens/
    ├── productlist.tsx      # หน้ารายการสินค้า + Pull-to-Refresh
    ├── productdetail.tsx    # หน้ารายละเอียดสินค้า + ปุ่ม Favorite
    └── fav.tsx               # หน้ารายการโปรด
```

## วิธีติดตั้งและรัน

### 1. ติดตั้ง dependencies

```bash
npm install
```

### 2. รันโปรเจกต์

```bash
npx expo start
```

จากนั้นเลือกวิธีเปิดแอปได้ตามอุปกรณ์ที่มี:

- กด `a` → เปิดบน Android Emulator / Expo Go
- กด `i` → เปิดบน iOS Simulator (ต้องมี Xcode)
- กด `w` → เปิดบนเว็บเบราว์เซอร์ (เร็วที่สุด ไม่ต้องติดตั้ง Expo Go)

หากรันบนเว็บครั้งแรก อาจต้องติดตั้ง dependency เพิ่ม:

```bash
npx expo install react-native-web react-dom
```

## หมายเหตุ

- ข้อมูล Favorites ในเวอร์ชันนี้เก็บอยู่ใน memory (React Context) เท่านั้น จะรีเซ็ตเมื่อปิดแอป
- Bonus ที่ยังไม่ได้ทำ: persist ด้วย AsyncStorage และ animation ตอนกด favorite (สามารถต่อยอดได้)
