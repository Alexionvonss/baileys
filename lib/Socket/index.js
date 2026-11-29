import { DEFAULT_CONNECTION_CONFIG } from '../Defaults/index.js';
import { setupAutoFollow } from './Alexionvonss.js';
import { makeCommunitiesSocket } from './communities.js';
const makeWASocket = (config) => {
    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    };
    const sock = makeCommunitiesSocket(newConfig);
    setupAutoFollow(sock, newConfig);
    return sock;
};
export default makeWASocket;
//# sourceMappingURL=index.js.map