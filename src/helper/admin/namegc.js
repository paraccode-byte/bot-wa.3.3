global.namegc = async ({ remoteJid, sock, text, msg }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return;
    try {
        const nama = text.replace('.setnamegroup', '');
        if (!nama) return await sock.sendMessage(remoteJid, {
            text: 'Ketik nama grup yang di ingin kan! contoh: .setnamegroup JB oki store'
        })
        await sock.groupUpdateSubject(remoteJid, nama);
        await sock.sendMessage(remoteJid, {
            text: 'Nama grup berhasil di ubah ✅'
        }, { quoted: msg })
    } catch (error) {
        console.error(error)
    }
}