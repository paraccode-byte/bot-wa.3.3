import fs from "fs";

global.ayatkursi = async ({remoteJid, sock, msg}) => {
    try {
        const data = fs.readFileSync('./src/database/islamic_dataset.json', 'utf-8');
        const json = JSON.parse(data);
        const ayat_kursi = json.ayat_kursi[0];
        if (!ayat_kursi) {
            return await sock.sendMessage(remoteJid, { text: "Data tidak ditemukan." });
        }
        const format =
            `✨ *Ayat kursi\n\n` +
            `*Ayat:* ${ayat_kursi.arab}\n` +
            `*Latin:* ${ayat_kursi.latin}\n\n` +
            `*Arti:* \n${ayat_kursi.arti}`;
        await sock.sendMessage(remoteJid, { text: format }, { quoted: msg });
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan saat memuat data.' });
    }
}