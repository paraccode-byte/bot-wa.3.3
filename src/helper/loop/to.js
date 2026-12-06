import { translate } from 'google-translate-api-x';
import fs from "fs";
const data = JSON.parse(fs.readFileSync(global.langsArray, 'utf-8'));

global.to = async ({ sock, remoteJid, msg, text }) => {
    const textLower = text.toLowerCase();
    const targetLang = data.find(d => textLower.startsWith(`.to${d.lang.toLowerCase()}`));
    if (!targetLang) return;
    const prefixLength = `.to${targetLang.lang}`.length + 1; 
    const teks = text.slice(prefixLength).trim();
    if (!teks) {
        return await sock.sendMessage(
            remoteJid, 
            { text: `masukan teks! contoh: .toEnglish halo apa kabar` }, 
            { quoted: msg }
        );
    }

    try {
        const res = await translate(teks, { to: targetLang.code });
        
        if (!res || !res.text) {
            return await sock.sendMessage(remoteJid, { text: 'gagal menterjemahkan' }, { quoted: msg });
        }
        
        await sock.sendMessage(remoteJid, { text: `*Hasil translate:* \n\n${res.text}\n\nKe bahasa: *${targetLang.lang}*` }, { quoted: msg });
    } catch (er) {
        console.error(er);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan pada sistem penerjemah.' }, { quoted: msg });
    }
}