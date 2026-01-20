const { expressjwt: jwts } = require("express-jwt");
const secretKey = 'mysecretkey@123';

module.exports = jwts({
    secret: secretKey,
    algorithms: ["HS256"],
    requestProperty: 'zjh'
}).unless({ path: ['/api/login', '/api/register'] });
