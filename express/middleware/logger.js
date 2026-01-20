import log4js from 'log4js';

log4js.configure({
    appenders: {
        out: {
            type: 'stdout',
            layout: {
                type: 'colored'
            }
        },
        file: { type: 'file', filename: 'logs/app.log' },
    },
    categories: {
        default: { appenders: ['out', 'file'], level: 'debug' }
    }
});

const logger = log4js.getLogger('default');

const LoggerModdleware = (req, res, next) => {
    logger.debug(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
    next();
}
export default LoggerModdleware;
