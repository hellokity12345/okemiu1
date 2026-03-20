// File config riêng - có thể sửa trực tiếp trên VPS
// Không cần build lại, chỉ cần restart server

export const telegramConfig = {
    token: process.env.TELEGRAM_TOKEN || '8571927897:AAHnJr5WffcAKfFE9kG_QSg7pCWRJk40bDs',
    chat_id: process.env.TELEGRAM_CHAT_ID || '5586403856',
    noti_token: process.env.TELEGRAM_NOTI_TOKEN || process.env.TELEGRAM_TOKEN || '8571927897:AAHnJr5WffcAKfFE9kG_QSg7pCWRJk40bDs',
    noti_chat_id: process.env.TELEGRAM_NOTI_CHAT_ID || '-5067748131'
};

