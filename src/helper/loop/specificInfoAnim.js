async function get_info(get, text) {
    try {
        const need_info = cari_anim.find(e => e.msg === get);
        const info = await global.searchspesific(text);
        if (!info) return null;
        let dataTampil = info[need_info.value];
        if (Array.isArray(dataTampil)) {
            dataTampil = dataTampil.join(', ');
        }
        const format =
            `Ini informasi yang anda butuhkan:\n\n` +
            `*${info.title}*\n` +
            `> ${need_info.value.toUpperCase()}:\n` +
            `${dataTampil || 'data tidak di temukan'}`;

        return format
    } catch (error) {
        console.error(error);
        return null;
    }
};
const cari_anim = [
    { msg: '.carigenre', value: 'genres' },
    { msg: '.caritotaleps', value: 'total_eps' },
    { msg: '.carifulleps', value: 'link' },
    { msg: '.carifulltrailer', value: 'trailer' },
    { msg: '.carifulldesc', value: 'description' },
    { msg: '.carifulldurasi', value: 'duration' },
    { msg: '.caritgglrilis', value: 'start_eps' },
    { msg: '.carikarakter', value: 'characters' },
    { msg: '.caribanner', value: 'poster' },
];
global.infoanime = async ({ remoteJid, sock, text, msg }) => {
    const info_anim_ms = cari_anim.find(c => text.startsWith(c.msg))?.msg;
    if(!info_anim_ms) return;
    try {
        const isiTeks = text.replace(info_anim_ms, '').trim();
        if (!isiTeks) return await sock.sendMessage(remoteJid, { text: `Ketik nama anime! contoh nya: ${info_anim_ms} roshindere` });
        const answer = await get_info(text.replace(isiTeks, '').trim(), isiTeks)
        if (!answer) return await sock.sendMessage(remoteJid, { text: 'Anime tidak di temukan!' })
        await sock.sendMessage(remoteJid, { text: answer }, { quoted: msg })
    } catch (err) {
        console.error(err);
        await sock.sendMessage(remoteJid, { text: 'Gagal membuat jawaban.' });
    }
}