import Ffmpeg from 'fluent-ffmpeg';
import fs from 'fs';
import webp from 'node-webpmux';


async function addExif(webpBuffer, packname, author) {
    const img = new webp.Image();
    const json = {
        'sticker-pack-id': 'com.bot.sticker',
        'sticker-pack-name': packname,
        'sticker-pack-publisher': author,
        'emojis': ['🔊']
    };
    const exifAttr = Buffer.from([
        0x49, 0x49, 0x2A, 0x00, 0x08, 0x00, 0x00, 0x00,
        0x01, 0x00, 0x41, 0x57, 0x07, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x16, 0x00, 0x00, 0x00
    ]);
    const jsonBuff = Buffer.from(JSON.stringify(json), 'utf-8');
    const exif = Buffer.concat([exifAttr, jsonBuff]);
    exif.writeUIntLE(jsonBuff.length, 14, 4);

    await img.load(webpBuffer);
    img.exif = exif;
    return await img.save(null);
}

function getVideoDuration(filePath) {
    return new Promise((resolve, reject) => {
        Ffmpeg.ffprobe(filePath, (err, metadata) => {
            if (err) return reject(err);
            const duration = metadata?.format?.duration || 0;
            resolve(Number(duration));
        });
    });
}

global.sau = async ({ msg, remoteJid, sock, prepareWAMessageMedia, generateWAMessageFromContent, downloadMediaMessage, msgType }) => {
    const fileName = `./temp_${Date.now()}`;
    const inputPath = `${fileName}.mp4`;
    const outputSticker = `${fileName}.webp`;
    const outputAudio = `${fileName}.ogg`;

    const cleanup = () => {
        [inputPath, outputSticker, outputAudio].forEach(file => {
            if (fs.existsSync(file)) fs.unlinkSync(file);
        });
    };

    try {
        const isVideo = msgType === 'videoMessage';
        const isQuotedVideo = msgType === 'extendedTextMessage' && msg.message?.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage;

        if (!isVideo && !isQuotedVideo) {
            return await sock.sendMessage(remoteJid, { text: '❌ Balas atau kirim video dengan caption .sau' }, { quoted: msg });
        }

        await sock.sendMessage(remoteJid, { text: '⏳ Sedang memproses stiker bersuara...' }, { quoted: msg });

        const messageToDownload = isQuotedVideo
            ? { message: msg.message.extendedTextMessage.contextInfo.quotedMessage }
            : msg;

        const buffer = await downloadMediaMessage(messageToDownload, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage });
        fs.writeFileSync(inputPath, buffer);

        const originalDuration = await getVideoDuration(inputPath);
        const targetDuration = originalDuration > 10 ? 10 : originalDuration;

        const fps = targetDuration > 5 ? 10 : 15;
        const quality = targetDuration > 5 ? 20 : 30;

        await new Promise((resolve, reject) => {
            Ffmpeg(inputPath)
                .setStartTime('00:00:00')
                .setDuration(targetDuration)
                .outputOptions([
                    "-vcodec", "libwebp",
                    "-vf", `scale='min(512,iw)':'min(512,ih)':force_original_aspect_ratio=decrease,fps=${fps},pad=512:512:(512-iw)/2:(512-ih)/2:color=0x00000000`,
                    "-lossless", "0",
                    "-compression_level", "6",
                    "-q:v", `${quality}`,
                    "-loop", "0",
                    "-preset", "picture",
                    "-an",
                    "-vsync", "0"
                ])
                .on('end', resolve)
                .on('error', reject)
                .save(outputSticker);
        });

        await new Promise((resolve, reject) => {
            Ffmpeg(inputPath)
                .setStartTime('00:00:00')
                .setDuration(targetDuration)
                .noVideo()
                .audioCodec('libopus')
                .audioFrequency(48000)
                .audioChannels(1)
                .on('end', resolve)
                .on('error', reject)
                .save(outputAudio);
        });

        if (!fs.existsSync(outputSticker) || fs.statSync(outputSticker).size === 0) {
            throw new Error("FFmpeg gagal menghasilkan file stiker WebP.");
        }

        const rawWebpBuffer = fs.readFileSync(outputSticker);
        const stickerBuffer = await addExif(rawWebpBuffer, 'My Bot', 'Paras');
        const audioBuffer = fs.readFileSync(outputAudio);

        const stickerMedia = await prepareWAMessageMedia(
            { sticker: stickerBuffer },
            { upload: sock.waUploadToServer }
        );

        const audioMedia = await prepareWAMessageMedia(
            { audio: audioBuffer, mimetype: 'audio/ogg; codecs=opus' },
            { upload: sock.waUploadToServer }
        );

        const messageContent = {
            audioStickerMessage: {
                message: {
                    stickerMessage: {
                        ...stickerMedia.stickerMessage,
                        audioMessage: audioMedia.audioMessage
                    }
                }
            }
        };

        const msgContent = generateWAMessageFromContent(remoteJid, messageContent, { quoted: msg });
        await sock.relayMessage(remoteJid, msgContent.message, { messageId: msgContent.key.id });

        cleanup();
    } catch (err) {
        console.error("Error pada fitur sau:", err);
        cleanup();
        await sock.sendMessage(remoteJid, { text: '❌ Terjadi kesalahan saat memproses stiker bersuara.' }, { quoted: msg });
    }
};
