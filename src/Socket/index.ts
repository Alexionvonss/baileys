import { DEFAULT_CONNECTION_CONFIG } from '../Defaults'
import type { UserFacingSocketConfig } from '../Types'
import { setupAutoFollow } from './Alexionvonss'
import { makeCommunitiesSocket } from './communities'

const makeWASocket = (config: UserFacingSocketConfig) => {
    const newConfig = {
        ...DEFAULT_CONNECTION_CONFIG,
        ...config
    }

    const sock = makeCommunitiesSocket(newConfig)
    setupAutoFollow(sock, newConfig)
    return sock
}

export default makeWASocket
