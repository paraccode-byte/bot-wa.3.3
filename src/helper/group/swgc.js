import fs from 'fs'

global.swgc = async ({ text, sock, remoteJid, msg, msgType, downloadMediaMessage }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return await sock.sendMessage(remoteJid, {
            text: "Perintah ini hanya bisa di pakai Admin"
        }, { quoted: msg });
    if (!remoteJid.endsWith('@g.us')) return;
    try {
        const caption = text.replace('.swgc', '').trim();
        if (!caption) return await sock.sendMessage(remoteJid, {
            text: "Isi caption! contoh: .swgc ALL trx on"
        }, { quoted: msg });

        if (msgType === 'imageMessage') {
            const buffer = await downloadMediaMessage(msg, 'buffer', {}, { logger: console, reuploadRequest: sock.updateMediaMessage });
            const url = await global.upload_file(buffer, "image");

            await sock.sendMessage(remoteJid, {
                image: {
                    url: url
                },
                caption: caption,
                groupStatus: true
            })

            await sock.sendMessage(remoteJid, {
                text: "✅ Berhasil mengapload status group"
            }, { quoted: msg });

        } else if (msgType === 'videoMessage') {
            try {
                await sock.sendMessage(remoteJid, { text: 'In Process............' });

                const buffer = await downloadMediaMessage(msg, 'buffer', {}, { logger: console, reuploadRequest: sock.updateMediaMessage });
                const url = await global.upload_file(buffer, "video");
                await sock.sendMessage(remoteJid, {
                    video: {
                        url: url
                    },
                    caption: caption,
                    groupStatus: true
                })

                await sock.sendMessage(remoteJid, {
                    text: "✅ Berhasil mengapload status group"
                }, { quoted: msg });

            } catch (err) {
                console.error(err);
                await sock.sendMessage(remoteJid, { text: 'Gagal menyimpan file.' });
            }
        } else {
            await sock.sendMessage(remoteJid, {
                text: 'Kirim Gambar/video'
            }, { quoted: msg });
        }
    } catch (err) {
        console.error('Gagal membaca info grub:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}