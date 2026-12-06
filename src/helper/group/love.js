global.love = async ({ sock, remoteJid, msg, text }) => {
    try {
        const metadata = await sock.groupMetadata(remoteJid);
        const listPeserta = metadata.participants.map(peserta => peserta.id);
        const jumlahAnggota = listPeserta.length;
        if (jumlahAnggota < 2) return await sock.sendMessage(remoteJid, { text: 'Jumlah anggota harus lebih dari 2 untuk menggunakan fitur ini' });
        let salinan = [...listPeserta];
        let hasil = [];
        for (let i = 0; i < 2; i++) {
            let indeksAcak = Math.floor(Math.random() * salinan.length);
            hasil.push(salinan[indeksAcak]);
            salinan.splice(indeksAcak, 1);
        };
        const person1 = hasil[0].split('@')[0]
        const person2 = hasil[1].split('@')[0]
        let pesan = `@${person1} ♥️ @${person2}`;
        await sock.sendMessage(remoteJid, { text: pesan, mentions: hasil }, { quoted: msg });
    } catch (err) {
        console.error('Gagal membaca waktu:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}