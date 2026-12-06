import fs from "fs";
import path from "path";
import { cekadmin, cekown, cekprivate } from "./security.js";
import { adminonly, ownonly, privateChange, cpp, cname, cown, ccaps } from "./adminComand.js";

export default async function route({ m, message, sock, id, msg, msgType, downloadMediaMessage, sender, user_name, prepareWAMessageMedia, generateWAMessageFromContent }) {
    try {
        if (!message.startsWith('.')) return;
        const dirRaw = fs.readdirSync('./src/helper', { recursive: true })
            .filter(file => {
                return fs.statSync(`./src/helper/${file}`).isFile();
            })
            .map(file => {
                return path.basename(file);
            });

        const own = JSON.parse(fs.readFileSync('./src/database/config.json', 'utf-8'))?.own;

        const menuArr = dirRaw.map(p => `.${p.split('.')[0]}`);
        const filterMessage = menuArr.filter(m => message.toLowerCase().startsWith(m))[0];
        const params = {
            m: m,
            text: message,
            remoteJid: id,
            msg: msg,
            sock: sock,
            sender: sender,
            user_name: user_name,
            msgType: msgType,
            downloadMediaMessage: downloadMediaMessage,
            prepareWAMessageMedia: prepareWAMessageMedia,
            generateWAMessageFromContent: generateWAMessageFromContent
        };
        if (msg.key.fromMe) {
            if (message.startsWith('.priv')) return await privateChange(params);
            if (message.startsWith('.adminonly')) return await adminonly(params);
            if (message.startsWith('.ownonly')) return await ownonly(params);
            if (message.startsWith('.cpp')) return await cpp(params);
            if (message.startsWith('.cname')) return await cname(params);
            if (message.startsWith('.cown')) return await cown(params);
            if (message.startsWith('.ccaps')) return await ccaps(params);
        }
        await global.ceklink(params);
        await global.cektoxic(params);
        await global.cekspam(params);

        const adminCons = await cekadmin();
        const privateCons = await cekprivate();
        const ownConst = await cekown();

        if (privateCons && !msg.key.fromMe) return;
        if (id.endsWith('@g.us')) {
            const groupMetadata = await sock.groupMetadata(id);
            const participant = groupMetadata.participants.find(p => p.id === msg.key.participant);
            if (adminCons && !(participant?.admin === 'admin' || participant?.admin === 'superadmin') && !msg.key.fromMe) return;
        };
        if (ownConst && msg.key.remoteJidAlt !== `${own}@s.whatsapp.net` && !msg.key.fromMe) return;
        await global.down(params);
        await global.list(params);
        await global.game(params);
        await global.chatanime(params);
        await global.infoanime(params);
        if (!filterMessage) return;
        const func = filterMessage.replace('.', '').trim();
        console.log('In process...', func);
        await global[func](params);
    } catch (err) {
        console.error(err);
    }
}