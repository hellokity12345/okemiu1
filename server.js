import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import { telegramConfig } from './server-config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Config Telegram (từ file config hoặc env variables)
const TOKEN = telegramConfig.token;
const CHAT_ID = telegramConfig.chat_id;
const NOTI_TOKEN = telegramConfig.noti_token;
const NOTI_CHAT_ID = telegramConfig.noti_chat_id;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// API Routes
// Send Telegram message
app.post(['/api/send', '/.netlify/functions/send-telegram', '/api/send-telegram'], async (req, res) => {
    try {
        const { message, chatId, parseMode = 'HTML' } = req.body;

        if (!message) {
            return res.status(400).json({ success: false, error: 'thiếu message' });
        }

        const targetChatId = chatId === 'noti' ? NOTI_CHAT_ID : (chatId || CHAT_ID);
        const targetToken = chatId === 'noti' ? NOTI_TOKEN : TOKEN;

        const url = `https://api.telegram.org/bot${targetToken}/sendMessage`;
        const payload = {
            chat_id: targetChatId,
            text: message,
            parse_mode: parseMode
        };

        const response = await axios.post(url, payload);
        const result = response.data?.result;

        return res.json({
            success: response.status === 200,
            message: 'gửi telegram thành công',
            messageId: result?.message_id ?? null,
            message_id: result?.message_id ?? null
        });
    } catch (err) {
        console.error('lỗi gửi telegram:', err);
        return res.status(500).json({
            success: false,
            error: 'lỗi gửi telegram',
            details: err.message
        });
    }
});

// Delete Telegram message
app.post(['/api/delete', '/.netlify/functions/delete-telegram', '/api/delete-telegram'], async (req, res) => {
    try {
        const { messageId, message_id, chatId } = req.body;

        const msgId = messageId || message_id;

        if (!msgId) {
            return res.status(400).json({ success: false, error: 'thiếu messageId' });
        }

        const targetChatId = chatId || CHAT_ID;

        const url = `https://api.telegram.org/bot${TOKEN}/deleteMessage`;
        const payload = {
            chat_id: targetChatId,
            message_id: msgId
        };

        const response = await axios.post(url, payload);
        const data = response.data;

        return res.json({
            success: response.status === 200 && data.ok
        });
    } catch (err) {
        console.error('lỗi xóa message:', err);
        return res.status(500).json({
            success: false,
            error: 'lỗi xóa message',
            details: err.message
        });
    }
});

// Serve React app (SPA fallback)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

