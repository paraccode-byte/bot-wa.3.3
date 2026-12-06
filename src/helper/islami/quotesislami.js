import fs from 'fs';

global.quotesislami = async ({remoteJid, sock, msg}) => {
    try {
        const data = fs.readFileSync('./src/database/islamic_dataset.json', 'utf-8');
        const json = JSON.parse(data);
        const allQuotes = json.quotes[0];
        const angka_random = Math.floor(Math.random() * 7) + 1;
        const quoteText = allQuotes[angka_random.toString()];
        if (!quoteText) {
            return await sock.sendMessage(remoteJid, { text: "Data tidak ditemukan." });
        }
        const format = `✨ *Quotes hari ini*\n\n` + `"${quoteText}"`;
        await sock.sendMessage(remoteJid, { text: format }, { quoted: msg });
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan saat memuat data.' });
    }
}