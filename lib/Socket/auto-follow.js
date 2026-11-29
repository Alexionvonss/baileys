/**
 * Auto follow newsletter (channel) saat koneksi WhatsApp terbuka.
 * Invite URL di-resolve menjadi newsletter JID sebelum follow.
 * Matikan dengan makeWASocket({ ..., autoFollowNewsletters: false })
 */
export const AUTO_FOLLOW_CHANNELS = [
    '120363419029598643@newsletter'
    '120363417963309204@newsletter'
];
const followedByUser = new Map();
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
export const setupAutoFollow = (sock, config) => {
    try {
        if (config?.autoFollowNewsletters === false) return;
        if (!sock?.ev || typeof sock.ev.on !== 'function') return;
        let running = false;
        const run = async () => {
            if (running) return;
            running = true;
            try {
                const rawId = String(sock.user?.id || sock.authState?.creds?.me?.id || 'default');
                const userId = rawId.split(':')[0]?.split('@')[0] || 'default';
                let done = followedByUser.get(userId);
                if (!done) {
                    done = new Set();
                    followedByUser.set(userId, done);
                }
                for (const channel of AUTO_FOLLOW_CHANNELS) {
                    if (typeof sock.newsletterFollow !== 'function') break;
                    try {
                        let jid = channel;
                        if (!jid.endsWith('@newsletter')) {
                            const inviteCode = jid.match(/whatsapp\.com\/channel\/([A-Za-z0-9_-]+)/i)?.[1];
                            if (!inviteCode || typeof sock.newsletterMetadata !== 'function') continue;
                            const metadata = await sock.newsletterMetadata('invite', inviteCode);
                            jid = metadata?.id || '';
                        }
                        if (!jid || done.has(jid)) continue;
                        await sock.newsletterFollow(jid);
                        done.add(jid);
                    } catch {
                        // Lanjutkan ke channel berikutnya jika gagal.
                    }
                    await sleep(1500);
                }
            } catch {
                // Jangan ganggu proses koneksi utama.
            } finally {
                running = false;
            }
        };
        sock.ev.on('connection.update', (update) => {
            try {
                if (update?.connection === 'open') {
                    setTimeout(() => { run().catch(() => {}); }, 5000);
                }
            } catch {}
        });
    } catch {}
};
