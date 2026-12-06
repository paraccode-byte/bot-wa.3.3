import makeWASocket, { DisconnectReason, downloadMediaMessage, useMultiFileAuthState, prepareWAMessageMedia, generateWAMessageFromContent } from '@itsliaaa/baileys'
import chalk from 'chalk';
import readline from 'readline';
import figlet from "figlet";
import pino from 'pino';
import fs from 'fs';
import path from 'path';
import { Boom } from '@hapi/boom';

import loadvar from './src/loadvar.js';
import route from './src/route.js';


await loadvar();
const question = (text) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => rl.question(text, (answer) => {
        rl.close();
        resolve(answer);
    }));
};

async function connectToWhatsApp() {
    const logger = pino({ level: 'silent' });
    const { state, saveCreds } = await useMultiFileAuthState('session');

    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        logger: logger,
        defaultQueryTimeoutMs: undefined,
    });

    if (!sock.authState.creds.registered) {
        console.log(chalk.hex("#5DF8D8")("start a new connection......"));
        console.log(chalk.hex("#5DF8D8")("Masukkan Nomor WhatsApp (Contoh: +62 823-7260-5035):"));
        const dataNumber = await question(chalk.hex("#F3C623")('Number being processed: '));
        const phoneNumber = dataNumber.replace(/\D/g, "");

        const code = await sock.requestPairingCode(phoneNumber.trim());
        console.log(chalk.hex("#5DF8D8")(`\nKODE PAIRING ANDA: `), `${code}\n`);
    }

    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log(chalk.yellow('number detected, trying to connect:'), shouldReconnect);
            if (shouldReconnect) {
                connectToWhatsApp();
            } else if (!shouldReconnect) {
                console.log(chalk.red('Koneksi rusak, hapus folder auth_info_baileys dan jalankan ulang script'))
            }
        } else if (connection === 'open') {
            const text = await figlet.text("connection\nsuccessful!\nbot by\nrucas is\nactive", {
                font: 'Stampate'
            });
            console.log(text);
            console.log(chalk.italic.greenBright('Bot sudah terhubung ke WhatsApp! ✅'));
        }
    });

    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('messages.upsert', async m => {
        try {
            const msg = m.messages[0];
            if (!msg.message || m.type !== 'notify') return;
            const msgType = Object.keys(msg?.message || {})[0];
            const id = msg.key.remoteJid;
            const isGroup = id.endsWith('@g.us');
            const message =
                msg.message?.interactiveResponseMessage?.body?.text ||
                msg.message?.conversation ||
                msg.message?.imageMessage?.caption ||
                msg.message?.videoMessage?.caption ||
                msg.message?.extendedTextMessage?.text ||
                "";

            const user_name = msg.pushName;
            const sender = msg.key.participantAlt || msg.key.remoteJid;
            const params = {
                m: m,
                message: message,
                id: id,
                msg: msg,
                sock: sock,
                sender: sender,
                user_name: user_name,
                msgType: msgType,
                downloadMediaMessage: downloadMediaMessage,
                prepareWAMessageMedia: prepareWAMessageMedia,
                generateWAMessageFromContent: generateWAMessageFromContent
            }
            // console.log(Object.values(store.contacts))
            await route(params);
        } catch (ero) {
            console.error(ero)
        }
    });

    sock.ev.on('group-participants.update', async (update) => {
        const jid = update.id;
        const params = {
            jid: jid,
            sock: sock,
            update: update
        };
        const alert = {
            add: "welcome",
            remove: "leave"
        }
        if (update.action === 'add') {
            await welc_leav(params, alert[update.action]);
        }
        if (update.action === 'remove') {
            await welc_leav(params, alert[update.action])
        }
    });
    sock.ev.on('creds.update', saveCreds)
}
connectToWhatsApp()