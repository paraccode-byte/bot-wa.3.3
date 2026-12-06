import sharp from "sharp";
import Ffmpeg from 'fluent-ffmpeg';
import { Sticker, StickerTypes } from 'wa-sticker-formatter'
import fs from 'fs';

global.s = async ({ remoteJid, sock, msgType, downloadMediaMessage, msg, text }) => {
    if (text.startsWith('.s img')) {
        try {
            const isImage = msgType === 'imageMessage';
            const isQuotedImage = msgType === 'extendedTextMessage' && msg.message.extendedTextMessage.contextInfo?.quotedMessage?.imageMessage;
            if (!isImage && !isQuotedImage) {
                return await sock.sendMessage(remoteJid, { text: 'Kirim gambar dengan caption .s img atau balas gambar dengan .s img' });
            }
            const messageToDownload = isQuotedImage ? {
                message: msg.message.extendedTextMessage.contextInfo.quotedMessage
            } : msg;
            const buffer = await downloadMediaMessage(
                messageToDownload,
                'buffer',
                {},
                {
                    reuploadRequest: sock.updateMediaMessage
                }
            );
            const stickerBuffer = await sharp(buffer)
                .resize(512, 512, {
                    fit: 'contain',
                    background: { r: 0, g: 0, b: 0, alpha: 0 }
                })
                .webp()
                .toBuffer();
            await sock.sendMessage(remoteJid, {
                sticker: stickerBuffer,
                mimetype: 'image/webp'
            }, { quoted: msg });

        } catch (err) {
            console.error("Error Detail:", err);
            await sock.sendMessage(remoteJid, { text: 'Gagal memproses gambar menjadi stiker.' });
        }
    }

    if (text.startsWith('.s vid')) {
        try {
            const isVideo = msgType === 'videoMessage';
            const isQuotedVideo = msgType === 'extendedTextMessage' && msg.message.extendedTextMessage.contextInfo?.quotedMessage?.videoMessage;
            if (!isVideo && !isQuotedVideo) {
                return await sock.sendMessage(remoteJid, { text: '❌ Balas atau kirim video dengan caption .s vid' });
            }
            const messageToDownload = isQuotedVideo ? {
                message: msg.message.extendedTextMessage.contextInfo.quotedMessage
            } : msg;
            const buffer = await downloadMediaMessage(messageToDownload, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage });
            const fileName = `./temp_${Date.now()}`;
            const inputPath = `${fileName}.mp4`;
            const outputPath = `${fileName}.webp`;
            fs.writeFileSync(inputPath, buffer);
            Ffmpeg(inputPath)
                .setStartTime('00:00:00')
                .setDuration(3)
                .outputOptions([
                    "-vcodec", "libwebp",
                    "-vf", "scale='min(512,iw)': 'min(512,ih)':force_original_aspect_ratio=decrease,fps=15, pad=512:512:(512-iw)/2:(512-ih)/2:color=0x00000000",
                    "-lossless", "0",
                    "-compression_level", "6",
                    "-q:v", "30",
                    "-loop", "0",
                    "-preset", "picture",
                    "-an",
                    "-vsync", "0"
                ])
                .on('end', async () => {
                    const sticker = new Sticker(fs.readFileSync(outputPath), {
                        pack: 'My Bot',
                        author: 'Paras',
                        type: StickerTypes.FULL,
                        quality: 50
                    });
                    const result = await sticker.toBuffer();
                    await sock.sendMessage(remoteJid, { sticker: result }, { quoted: msg });
                    if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
                    if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
                })
                .on('error', async (err) => {
                    console.error("FFmpeg Error:", err);
                    await sock.sendMessage(remoteJid, { text: '❌ Gagal memproses video.' });
                    if (fs.existsSync(inputPath)) fs.unlinkSync(inputPath);
                })
                .save(outputPath)

        } catch (err) {
            console.error("Sistem Error:", err);
            await sock.sendMessage(remoteJid, { text: '❌ video terlalu berat.' });
        }
    }
} 