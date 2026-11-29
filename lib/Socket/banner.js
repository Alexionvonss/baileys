const ASCII_LOGO = `
    █████╗  ██╗     ███████╗ ██╗  ██╗ ███╗   ██╗ ███████╗  █████╗
   ██╔══██╗ ██║     ██╔════╝ ╚██╗██╔╝ ████╗  ██║ ╚════██║ ██╔══██╗
   ███████║ ██║     █████╗    ╚███╔╝  ██╔██╗ ██║     ██╔╝ ███████║
   ██╔══██║ ██║     ██╔══╝    ██╔██╗  ██║╚██╗██║    ██╔╝  ██╔══██║
   ██║  ██║ ███████╗███████╗ ██╔╝ ██╗ ██║ ╚████║    ██║   ██║  ██║
   ╚═╝  ╚═╝ ╚══════╝╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═══╝    ╚═╝   ╚═╝  ╚═╝

                         A L E X N Z A
`;
let shown = false;
const red = (text) => `\\x1b[31m\${text}\\x1b[0m`;
const white = (text) => `\\x1b[97m\${text}\\x1b[0m`;
const gray = (text) => `\\x1b[90m\${text}\\x1b[0m`;
const green = (text) => `\\x1b[32m\${text}\\x1b[0m`;
export const showBanner = () => {
    if (shown)
        return;
    shown = true;
    console.log(red(ASCII_LOGO));
    console.log(white('  Alexionvonss / Baileys V1.00.00'));
    console.log(gray('  Lightweight WhatsApp Web API — modded & maintained by Alexionvonss'));
    console.log('');
    console.log(red('  ❯ ❏ Features   : ') + white('RichMessage · CustomPairing · Extended Mods'));
    console.log(red('  ❯ ❏ Developer  : ') + white('@Alexionvonss'));
    console.log(red('  ❯ ❏ Channel    : ') + white('@ThePublicInformationMe'));
    console.log(red('  ❯ ❏ Status     : ') + green('Ready'));
    console.log('');
};
//# sourceMappingURL=banner.js.map