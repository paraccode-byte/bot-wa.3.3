import fs from "fs";


const pulsa = [
    { msg: '.pulstri', puls: 'tri' },
    { msg: '.pulstelkom', puls: 'telkomsel' },
    { msg: '.pulsindost', puls: 'indosat' },
    { msg: '.pulsxl', puls: 'xl' },
    { msg: '.pulsim3', puls: 'im3' },
    { msg: '.pulsaxis', puls: 'axis' },
    { msg: '.pulssmartf', puls: 'smartfren' },
    { msg: '.pulsbyu', puls: 'byu' },
    { msg: '.dattri', puls: 'data tri' },
    { msg: '.dattelkom', puls: 'data telkomsel' },
    { msg: '.datindost', puls: 'data indosat' },
    { msg: '.datxl', puls: 'data xl' },
    { msg: '.datim3', puls: 'data im3' },
    { msg: '.dataxis', puls: 'data axis' },
    { msg: '.datsmartf', puls: 'data smartfren' },
    { msg: '.datbyu', puls: 'data byu' },
];
global.puls = async ({ remoteJid, sock, sender, user_name, msg, text }) => {
    const puls_ms = pulsa.find(p => p.msg === text);
    if (!puls_ms) return;
    try {
        const priceList = fs.readFileSync(`./src/database/pulsa_data.txt`, 'utf-8');
        const noOwn = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'));
        if (!priceList) return await sock.sendMessage(sender, {
            text: 'perintah gagal, ada kesalahan di server'
        });
        await sock.sendMessage(remoteJid, {
            text: `${priceList}\n@${sender.split('@')[0]}\nꜱɪʟᴀʜᴋᴀɴ ʜᴜʙᴜɴɢɪ ᴀᴅᴍɪɴ:\nwa.me/${noOwn.own}\nᴜɴᴛᴜᴋ ᴍᴇʟᴀɴᴊᴜᴛᴋᴀɴ ᴛᴏᴘ ᴜᴘ\n*${puls_ms.puls}*`,
            mentions: [sender]
        }, { quoted: msg });
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Terjadi kesalahan sistem saat mengirim pesan.' });
    }
}