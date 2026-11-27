// @middy/core exporteras olika beroende på hur paketet laddas (CJS/ESM).
// Den här filen samlar den kompatibilitetskontrollen på ett ställe.
const middyModule = require('@middy/core');

const middy = middyModule.default ?? middyModule;

module.exports = { middy };
