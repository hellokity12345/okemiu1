# Hướng dẫn đổi Token và Chat ID Telegram trên VPS

## Cách 1: Sửa file config (Đơn giản nhất)

### Bước 1: Mở file config
```bash
nano server-config.js
```

### Bước 2: Sửa các giá trị
```javascript
export const telegramConfig = {
    token: 'YOUR_NEW_TOKEN_HERE',           // Token mới
    chat_id: 'YOUR_NEW_CHAT_ID_HERE',        // Chat ID mới
    noti_token: 'YOUR_NEW_NOTI_TOKEN',       // Noti token (hoặc dùng chung token)
    noti_chat_id: 'YOUR_NEW_NOTI_CHAT_ID'    // Noti chat ID
};
```

### Bước 3: Lưu và restart server
```bash
# Lưu file: Ctrl + O, Enter, Ctrl + X

# Restart với PM2
pm2 restart abcxyz1

# Hoặc nếu chạy trực tiếp
# Dừng server (Ctrl + C) rồi chạy lại: npm start
```

## Cách 2: Dùng Environment Variables (Bảo mật hơn)

### Bước 1: Tạo file .env
```bash
nano .env
```

### Bước 2: Thêm vào file .env
```
TELEGRAM_TOKEN=your_new_token_here
TELEGRAM_CHAT_ID=your_new_chat_id_here
TELEGRAM_NOTI_TOKEN=your_noti_token_here
TELEGRAM_NOTI_CHAT_ID=your_noti_chat_id_here
```

### Bước 3: Cài dotenv (nếu chưa có)
```bash
npm install dotenv
```

### Bước 4: Sửa server.js để load .env
Thêm dòng này vào đầu file:
```javascript
import 'dotenv/config';
```

### Bước 5: Restart server
```bash
pm2 restart abcxyz1
```

## Cách 3: Sửa trực tiếp server.js (Không khuyến khích)

### Bước 1: Mở file
```bash
nano server.js
```

### Bước 2: Tìm và sửa các dòng:
```javascript
const TOKEN = 'YOUR_NEW_TOKEN';
const CHAT_ID = 'YOUR_NEW_CHAT_ID';
const NOTI_TOKEN = 'YOUR_NEW_NOTI_TOKEN';
const NOTI_CHAT_ID = 'YOUR_NEW_NOTI_CHAT_ID';
```

### Bước 3: Restart
```bash
pm2 restart abcxyz1
```

## Lưu ý:
- Sau khi sửa, **phải restart server** mới có hiệu lực
- Không cần build lại project
- Có thể test bằng cách gửi thử message qua form

