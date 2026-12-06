global.namegc = async ({text, sock, remoteJid, msg}) => {
    try {
        const metadata = await sock.groupMetadata(remoteJid);
        const teks = metadata.subject ;
        await sock.sendMessage(remoteJid, { text: `*Nama group:*\n${teks}` }, { quoted: msg });
    } catch (err) {
        console.error('Gagal membaca info grub:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}