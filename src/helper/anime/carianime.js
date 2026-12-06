global.carianime = async ({ remoteJid, sock, text, msg }) => {
    try {
        const isiTeks = text.replace('.carianime', '').trim();
        if (!isiTeks) return await sock.sendMessage(remoteJid, { text: "Contoh: .carianime solo leveling" });
        const data = await global.search(isiTeks);
        if (!data) return await sock.sendMessage(remoteJid, { text: "Anime tidak ditemukan." });
        console.log('data: ', data)
        const format = `*ANIME INFORMATION* 🎬\n\n` +
            `*🇯🇵 Judul:* ${data.title}\n` +
            `*🇺🇸 English:* ${data.english}\n` +
            `*⭐ Score:* ${data.score}\n` +
            `*📊 Status:* ${data.status}\n` +
            `*🏷️ Genre:* ${data.genres.join(', ')}\n\n` +
            `*📖 Sinopsis:*\n_${data.description}_\n\n` +
            `*🔔 Info:* ${data.nextepi ? 'Eps ' + data.nextepi + ' akan tayang.' : 'Sudah Tamat.'}`;

        const formatNative = data.link ?
            data.link.map(a => ({ text: a.site, url: a.url, useWebview: true })) : [{ text: 'link streaming tidak tersedia', copy:' ' }];
        await sock.sendMessage(remoteJid, {
            image: { url: data.poster },
            caption: format,
            footer: '@ using the AniList API',
            optionText: '𝙒𝘼𝙏𝘾𝙃',
            optionTitle: data.link ? 'Pilih tempat tontonan' : 'link streaming tidak tersedia',
            nativeFlow: formatNative
        }, { quoted: msg });

    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan sistem.' });
    }
}