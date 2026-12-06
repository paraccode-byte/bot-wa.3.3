const downSosmed = [
    {command: ".ig" , varname: "igdl", contohUrl:'https://www.instagram.com/p/ByxKbUSnubS/?eig_web_copy_link', lokasi: "data.videoUrl"},
    {command: ".tt" , varname: "ttdl", contohUrl:'https://vt.tiktok.com/ZSudELyTDsdsddssasa/', lokasi: "data.download.no_watermark"},
    {command: ".fb" , varname: "fbdown", contohUrl:'https://www.facebook.com/watch/?v=1393572814172251/', lokasi:"data.download.sd"},
    {command: ".yt" , varname: "youtube", contohUrl:'https://youtube.com/watch?v=C8mJ8943X80', lokasi: "data.download.video"},
    {command: ".drive" , varname: "gdrive", contohUrl:'https://drive.google.com/file/d/1thDYWcS5p5FFhzTpTev7RU', lokasi:"data.download.video"},
    {command: ".douyin" , varname: "douyin", contohUrl:'https://v.douyin.com/ikq8axJ/', lokasi:"data"},
    {command: ".snackvideo" , varname: "snackvideo", contohUrl:'https://s.snackvideo.com/p/j9jKr9dR', lokasi: "data.download.video"},
    {command: ".spotify" , varname: "spotify", contohUrl:'https://open.spotify.com/track/3cKM7UXBZmgjEgEBTkaIlU?si=db3bebe40ea84a3c', lokasi:"data.download.video"},
    {command: ".capcut" , varname: "capcut", contohUrl:'https://www.capcut.com/tv2/ZSsvdxs42/', lokasi:"data.download.video"},
    {command: ".threads" , varname: "threads", contohUrl:'https://www.threads.net/@cindyyuvia/post/C_Nqx3l', lokasi:"data"}
];

global.down = async ({ msg, text, remoteJid, sock }) => {
    const downs_ms = downSosmed.find(d => text.startsWith(d.command));
    if (!downs_ms) return ;
    try {
        console.log('In process...', downs_ms.command);
        const url_awwl = text.replace(downs_ms.command, '').trim();
        if (!url_awwl) {
            return sock.sendMessage(remoteJid, {
                text: `Masukan link nya!\nContoh: ${downs_ms.command} ${downs_ms.contohUrl}`
            });
        }
        await sock.sendMessage(remoteJid, { text: "_Sedang memproses..._" });
        const url = await global.downloadMedsos(url_awwl, downs_ms.lokasi);

        const isSpotify = downs_ms.command === ".spotify";
        return await sock.sendMessage(remoteJid, {
            [ isSpotify ? "audio" : "video"]: {url: url},
            caption: `✅ Berhasil didownload`,
            mimetype: isSpotify ? "audio/mp4" : 'video/mp4',
            ...(isSpotify || {ptt: true})
        }, { quoted: msg });
    } catch (error) {
        console.error("Error Detail:", error);
        await sock.sendMessage(remoteJid, {
            text: `Sorry, Gagal memuat media.`
        });
    }
}