global.cekadmin = async ( remoteJid, sock, msg ) => {
    try {
        const groupMetadata = await sock.groupMetadata(remoteJid);
        const participant = groupMetadata.participants.find(p => p.id === msg.key.participant);
        if(participant?.admin !== 'admin' && participant?.admin !== 'superadmin') return false;
        return true
    } catch (error) {
        console.error(error);
        return null;
    };
}