
import chalk from 'chalk'


const ASCII_LOGO = `
 █████╗ ██╗     ███████╗██╗  ██╗███╗   ██╗███████╗ █████╗
██╔══██╗██║     ██╔════╝╚██╗██╔╝████╗  ██║╚════██║██╔══██╗
███████║██║     █████╗   ╚███╔╝ ██╔██╗ ██║    ██╔╝███████║
██╔══██║██║     ██╔══╝   ██╔██╗ ██║╚██╗██║   ██╔╝ ██╔══██║
██║  ██║███████╗███████╗██╔╝ ██╗██║ ╚████║   ██║  ██║  ██║
╚═╝  ╚═╝╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝  ╚═╝  ╚═╝
                  ALEXIONVONS - BAILEYS
`


let shown = false

export const showBanner = () => {
    try {
        if (shown) return
        shown = true

        console.log(chalk.hex('#E53935')(ASCII_LOGO))
        console.log(chalk.white.bold('  Alexionvonss / Baileys V1.00.00'))
        console.log(chalk.gray('  Lightweight WhatsApp Web API — modded & maintained by Alexionvonss'))
        console.log('')
        console.log(chalk.red('  ❯ ❏ Features   : ') + chalk.white('RichMessage · CustomPairing · Extended Mods'))
        console.log(chalk.red('  ❯ ❏ Developer  : ') + chalk.white('@Alexionvonss'))
        console.log(chalk.red('  ❯ ❏ Channel    : ') + chalk.white('@ThePublicInformationMe'))
        console.log(chalk.red('  ❯ ❏ Status     : ') + chalk.green('Ready'))
        console.log('')
    } catch (error) {
        // Banner tidak boleh mengganggu proses utama
    }
}
