global.top = async ({ sock, remoteJid, msg, text }) => {
    try {
        const filter = [
            {word: '5 love', result: 'Top 5 orang yang suka sama', param: true},
            {word: '5 nyebelin', result: 'Top 5 orang nyebelin', param: false},
            {word: '5 sigma', result: 'Top 5 orang sigma', param: false},
            {word: '5 kaya', result: 'Top 5 orang kaya', param: false},
            {word: '5 laper', result: 'Top 5 orang laper', param: false},
            {word: '5 bot', result: 'Top 5 orang bot', param: false},
        ];
        const param = filter.find(i => text.includes(i.word));
        if (!param) return;
        const clear = text.replace('.top', '').trim();
        const nama = clear.replace(param.word, '').trim();
        if (!nama && param.param) return await sock.sendMessage(remoteJid, { text: 'Ketik nana! contoh: .top 5 love budi' });
        const metadata = await sock.groupMetadata(remoteJid);
        const listPeserta = metadata.participants.map(peserta => peserta.id);
        const jumlahAnggota = listPeserta.length;
        if (jumlahAnggota < 5) return await sock.sendMessage(remoteJid, { text: 'Jumlah anggota harus lebih dari 5 untuk menggunakan fitur ini' });
        let salinan = [...listPeserta];
        let hasil = [];
        for (let i = 0; i < 5; i++) {
            let indeksAcak = Math.floor(Math.random() * salinan.length);
            hasil.push(salinan[indeksAcak]);
            salinan.splice(indeksAcak, 1);
        };
        let pesan = `${param.result} ${param.param ? nama : ''}\n`;

        hasil.forEach((jid, index) => {
            const nomor = jid.split('@')[0];
            pesan += `${index + 1}. @${nomor}\n`;
        });
        await sock.sendMessage(remoteJid, { text: pesan, mentions: hasil }, { quoted: msg });
    } catch (err) {
        console.error('Gagal membaca waktu:', err.message);
        await sock.sendMessage(remoteJid, { text: 'Maaf, menu groub sedang tidak tersedia.' });
    }
}