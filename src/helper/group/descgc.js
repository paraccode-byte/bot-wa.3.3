global.descgc = async ({text, sock, remoteJid, msg}) => {
    try {
        const metadata = await sock.groupMetadata(remoteJid);
        const teks =  metadata.desc?.toString() || "Tidak ada deskripsi.";
        await sock.sendMessage(remoteJid, { text: `*Deskripsi group:*\n${teks}` }, { quoted: msg });
    } catch (err) {
        console.error('Gagal membaca info grub:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}