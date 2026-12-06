global.delpp = async ({ remoteJid, sock, msg }) => {
    const cek = await global.cekadmin(remoteJid, sock, msg);
    if (!cek) return;
    try {
        await sock.removeProfilePicture(remoteJid)
        await sock.sendMessage(remoteJid, {
            text: 'Profile picture grup berhasil di hapus ✅'
        }, { quoted: msg })
    } catch (error) {
        console.error(error)
    }
}