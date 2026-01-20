//events
const evnentEmitter = require('events');

const bus = new evnentEmitter();

const fn = (name) => {
    console.log(name);
}
bus.setMaxListeners(20); //设置最大监听器数量，默认10个

//订阅
bus.on('text', fn)

bus.off('text', fn);

//发布
bus.emit('text', 'hello world!');
