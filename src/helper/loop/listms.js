import fs from 'fs';

global.list = async ({ remoteJid, sock, text, msg }) => {
    const command = text.toLowerCase();
    const menuMap = {
        '.listgame': 10,
        '.game': 10,
        '.grup': 1,
        '.liststiker': 2,
        '.stiker': 2,
        '.chatanime': 11,
        '.anime': 12,
        '.islami': 4,
        '.image': 5,
        '.vidio': 6,
        '.msk': 9,
        '.topup': 7,
        '.pulsa': 8,
        '.data': 8,
        '.token': 9,
        '.admin': 3,
        '.viddownload': 13,
        '.imgdownload': 14,
    };

    try {
        if (menuMap[command]) {
            const fileindex = menuMap[command];
            const teks = fs.readFileSync('./src/database/listMenu.txt', 'utf-8');
            const matches = teks.match(/┏『[\s\S]*?┗━━━━━━━━━━━━━━━━⊱/g);
            return await sock.sendMessage(remoteJid, { text: matches[fileindex] }, { quoted: msg });
        }
    } catch (err) {
        console.error('Gagal membaca file:', err.message);
        await sock.sendMessage(remoteJid, { text: "terjadi kesalah server" }, { quoted: msg });
    }
}