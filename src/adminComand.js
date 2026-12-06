import fs from "fs";

export async function privateChange({ remoteJid, sock, text, msg }) {
    try {
        const condition = text.replace('.priv', '').trim();
        console.log(condition)
        if (!condition || !['on', 'off'].includes(condition)) return await sock.sendMessage(remoteJid, {
            text: 'ketik kondisi, contoh:\n\n.priv on\n.priv off'
        });
        fs.writeFileSync(global.privateCons, JSON.stringify({
            condition: condition === 'on' ? true : false
        }))
        await sock.sendMessage(remoteJid, {
            text: `✅Pengaturan privasi telah di ubah menjadi: *${condition}*`
        });
    } catch (err) {
        console.error(err)
    }
}

export async function adminonly({ remoteJid, sock, text, msg }) {
    try {
        const condition = text.replace('.adminonly', '').trim();
        if (!condition || !['on', 'off'].includes(condition)) return await sock.sendMessage(remoteJid, {
            text: 'ketik kondisi, contoh:\n\n.adminonly on\n.adminonlyy off'
        });
        fs.writeFileSync(global.adminCons, JSON.stringify({
            condition: condition === 'on' ? true : false
        }))
        await sock.sendMessage(remoteJid, {
            text: `✅Pengaturan admin only telah di ubah menjadi: *${condition}*`
        });
    } catch (err) {
        console.error(err)
    }
};

export async function ownonly({ remoteJid, sock, text, msg }) {
    try {
        const condition = text.replace('.ownonly', '').trim();
        if (!condition || !['on', 'off'].includes(condition)) return await sock.sendMessage(remoteJid, {
            text: 'ketik kondisi, contoh:\n\n.ownonly on\n.ownonly off'
        });
        fs.writeFileSync(global.ownCons, JSON.stringify({
            condition: condition === 'on' ? true : false
        }))
        await sock.sendMessage(remoteJid, {
            text: `✅Pengaturan own only telah di ubah menjadi: *${condition}*`
        });
    } catch (err) {
        console.error(err)
    }
};

export async function cpp({ remoteJid, sock, text, msg, msgType, downloadMediaMessage }) {
    if (msgType === 'imageMessage') {
        try {
            const buffer = await downloadMediaMessage(msg, 'buffer', {}, { logger: console, reuploadRequest: sock.updateMediaMessage });
            const url = await global.upload_file(buffer, "image");
            const oldImage = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
            oldImage.image = url;
            fs.writeFileSync('./src/database/config.json', JSON.stringify(oldImage));
            await sock.sendMessage(remoteJid, {
                text: "✅ Banner menu berhasil di perbaharui\n\nTipe: `media Image`\nUrl media: " + url
            }, { quoted: msg });
        } catch (err) {
            console.error(err);
            await sock.sendMessage(remoteJid, { text: 'Gagal menyimpan file.' });
        }
    } else {
        try {
            await sock.sendMessage(remoteJid, {
                text: 'Kirim Gambar'
            }, { quoted: msg });
        } catch (err) {
            console.error(err);
            await sock.sendMessage(remoteJid, { text: 'Gagal menyimpan file.' });
        }
    }
};
export async function cname({ remoteJid, sock, text, msg }) {
    try {
        const name = text.replace('.cname', '').trim();
        if (!name) return await sock.sendMessage(remoteJid, { text: 'Isi nama, contoh: .cname My - Bot' });
        const oldImage = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        oldImage.name = name;
        fs.writeFileSync('./src/database/config.json', JSON.stringify(oldImage));
        await sock.sendMessage(remoteJid, {
            text: `✅ Nama bot berhasil di perbaharui menjadi *${name}*`
        }, { quoted: msg });
    } catch (err) {
        console.error(err);
    }
}

export async function cown({ remoteJid, sock, text, msg }) {
    try {
        const no = text.replace('.cown', '').trim();
        if (!no || !no.startsWith('+')) return await sock.sendMessage(remoteJid, { text: 'Isi nomor yg benar!, contoh: .cown +62 851-1963-3328' });
        const oldImage = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        oldImage.own = no.replace(/\D/g, "");
        fs.writeFileSync('./src/database/config.json', JSON.stringify(oldImage));
        await sock.sendMessage(remoteJid, {
            text: `✅ Nomor own berhasil di perbaharui menjadi *${no}*`
        }, { quoted: msg });
    } catch (err) {
        console.error(err);
    }
};

export async function ccaps({ remoteJid, sock, text, msg }) {
    try {
        const caption = text.replace('.ccaps', '').trim();
        if (!caption) return await sock.sendMessage(remoteJid, { text: 'Isi caption!, contoh: .ccaps jangan spam yaaa' });
        const oldImage = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        oldImage.caption = caption;
        fs.writeFileSync('./src/database/config.json', JSON.stringify(oldImage));
        await sock.sendMessage(remoteJid, {
            text: `✅ caption berhasil di perbaharui menjadi *${caption}*`
        }, { quoted: msg });
    } catch (err) {
        console.error(err);
    }
};