global.editinfo = async ({ text, remoteJid, sock, msg }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return;
    try {
        const info = text.replace('.editinfo', '').trim();
        if (!info) {
            return await sock.sendMessage(remoteJid, {
                text: 'Ketik isi info yang di ingin kan! contoh: .editinfo jangan toxic ya guys'
            }, { quoted: msg })
        }
        await sock.groupUpdateDescription(remoteJid, info);
        await sock.sendMessage(remoteJid, {
            text: 'Descripsi / info grup berhasil di ubah ✅'
        }, { quoted: msg })
    } catch (error) {
        console.error(error)
    }
}