import express from 'express';
import User from './src/user.js';
import list from './src/list.js';
import LoggerModdleware from './middleware/logger.js';
const app = express();
app.use(express.json())
app.use(LoggerModdleware);
app.use('/user', User);
app.use('/list', list);



// app.get('/get', (req, res) => {

//     res.send(req.query);
// });

// app.get('/get/:id', (req, res) => {
//     console.log(req.params);

//     res.send(req.params);
// });
// app.post('/api', (req, res) => {
//     console.log(req);

//     res.send(req.body);
// });

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});