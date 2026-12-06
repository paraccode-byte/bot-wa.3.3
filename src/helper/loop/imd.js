const downImg = [
    {command: ".imdtiktok" , varname: "aio", contohUrl:'https://vt.tiktok.com/ZSudELyTDsdsddssasa/', lokasi: "data.thumbnail"},
    {command: ".imdpintrs" , varname: "pinterest", contohUrl:'https://pin.it/4CVodSq', lokasi: "result.result.image"},
    {command: ".imdig" , varname: "igdl", contohUrl:'https://www.instagram.com/p/ByxKbUSnubS/?eig_web_copy_link', lokasi: "result[0].url"},
];

global.imd = async ({ msg, text, remoteJid, sock }) => {
    const downimg_ms = downImg.find(d => text.startsWith(d.command));
    try {
        const url_awwl = text.replace(downimg_ms.command, '').trim();
        if (!url_awwl) {
            return sock.sendMessage(remoteJid, {
                text: `Masukan link nya!\nContoh: ${downimg_ms.command} ${downimg_ms.contohUrl}`
            });
        }
        await sock.sendMessage(remoteJid, { text: "_Sedang memproses..._" });
        const buffer = await global.downloadMedsos(url_awwl, downimg_ms.varname, downimg_ms.lokasi);
        await sock.sendMessage(remoteJid, {
            image: buffer,
            caption: `✅ Berhasil didownload`,
        }, { quoted: msg });
    } catch (error) {
        console.error("Error Detail:", error.message);
        await sock.sendMessage(remoteJid, {
            text: `❌ Gagal: ${error.message}`
        });
    }
}