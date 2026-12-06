import fs from "fs";

const topup = [
    { msg: '.tpff', game: 'Free Fire', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/0649debc00d44a84157876b39a3c60b4.jpg' },
    { msg: '.tpml', game: 'Mobile Legends', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/2c4ba3806bd629f54ce4821f1a24d6a9.jpg' },
    { msg: '.tppubg', game: 'PUBG Mobile', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/3df1f4dbeee5e8c9061514eec460d461.jpg' },
    { msg: '.tprbx', game: 'Roblox', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/28ab48fcd5d5b19b03c126d2b6aef4b8.jpg' },
    { msg: '.tpgshin', game: 'Genshin Impact', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/ddb4c8dcba9c22dede8ac9c3c8760f82.jpg' },
    { msg: '.tplol', game: 'League of Legends', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/334c57d4495c86ae6aaa18544c28843d.jpg' },
    { msg: '.tphnkai', game: 'Honkai Impact', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/edeaa38bf8238526b23fbc1311650bcf.jpg' },
    { msg: '.tphok', game: 'Honor of Kings', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/9a60a23c7780f33506b0eaf674fc1fa8.jpg' },
    { msg: '.tpcodm', game: 'Call of Duty Mobile', img: 'https://raw.githubusercontent.com/paraccode-byte/CDN_image/refs/heads/main/c1d1c6918396b8dd4cd7977d033a968b.jpg' },
];

global.tp = async ({ remoteJid, sock, sender, user_name, msg, text }) => {
    const tp_ms = topup.find(p => p.msg === text);
    if (!tp_ms) return;
    try {
        const priceList = fs.readFileSync(`./src/database/topUp_data/${tp_ms.msg.replace('.tp', '').trim()}.txt`, 'utf-8');
        const noOwn = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        if (!priceList) return await sock.sendMessage(sender, {
            text: 'perintah gagal, ada kesalahan di server'
        });
        await sock.sendMessage(remoteJid, {
            image: { url: tp_ms.img },
            caption: `${priceList}\n@${sender.split('@')[0]}\nꜱɪʟᴀʜᴋᴀɴ ʜᴜʙᴜɴɢɪ ᴀᴅᴍɪɴ:\nwa.me/${noOwn.own}\nᴜɴᴛᴜᴋ ᴍᴇʟᴀɴᴊᴜᴛᴋᴀɴ ᴛᴏᴘ ᴜᴘ\n*${tp_ms.game}*`,
            mentions: [sender]
        }, { quoted: msg });
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan sistem saat mengirim pesan.' });
    }
}