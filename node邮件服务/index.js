const yaml = require('js-yaml');
const data = { pass: 'uvtupiryyztbcbic', user: '1668300510@qq.com' };
const nodemailder = require("nodemailer");
const express = require("express");
const bodyParser = require("body-parser");

const transPort = nodemailder.createTransport({
    service: 'qq',
    host: 'smtp.qq.com',
    port: 456,
    secure: true,
    auth: {
        pass: data.pass,
        user: data.user
    }
})

const app = express();
app.use(express.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.post('/send/mail', (req, res) => {
    const { to, subject, text } = req.body
    const sendConfig = {
        to: to,
        from: data.user,
        subject: subject,
        text: text
    }
    transPort.sendMail(sendConfig, (error, result) => {
        if (error) {
            console.log(error);

            res.end('fail')
        } else {
            res.end('success')
        }
    })
})

app.listen(1225, () => {
    console.log('server is running at http://localhost:1225')
})

