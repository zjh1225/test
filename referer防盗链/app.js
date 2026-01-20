import express from 'express';

const app = express();

const whilelist = ['localhost']


//自定义中间件
const preventHotlink = (req, res, next) => {
    const referer = req.get('Referer');
    console.log(`Referer: ${referer}`);

    if (referer) {
        const { hostname } = new URL(referer);
        console.log(`Hostname: ${hostname}`);

        if (!whilelist.includes(hostname)) {
            res.status(403).send('禁止访问');
            return
        } else {
            next();

        }
    } else {
        next();
    }
};

app.use(preventHotlink);
app.use('/zjh', express.static('statisc'));

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});