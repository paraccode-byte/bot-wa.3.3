import fs from "fs";

global.bacaansolat = async ({remoteJid, sock, text, msg}) => {
    try {
        const isiTeks = text.replace('.bacaansolat', '').trim();
        const index = parseInt(isiTeks);
        if (!isiTeks || isNaN(index) || index < 1 || index > 9) {
            return await sock.sendMessage(remoteJid, {
                text: "Ketik urutannya! Contoh: *.bacaansholat 5* (Pilih angka 1 - 9)"
            });
        }
        const data = fs.readFileSync('./src/database/islamic_dataset.json', 'utf-8');
        const json = JSON.parse(data);
        const bacaan_sholat = json.bacaan_sholat[isiTeks];
        if (!bacaan_sholat) {
            return await sock.sendMessage(remoteJid, { text: "Data tidak ditemukan." });
        }
        const format =
            `✨ *Bacaan sholat\n\n` +
            `*Nama:* ${bacaan_sholat.nama}\n` +
            `*Arab:* ${bacaan_sholat.arab}\n` +
            `*Latin:* ${bacaan_sholat.latin}\n\n` +
            `*Arti:* \n${bacaan_sholat.arti}`;
        await sock.sendMessage(remoteJid, { text: format }, { quoted: msg });
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan saat memuat data.' });
    }
}