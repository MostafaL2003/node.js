const EventEmitter = require('events');

//Creare emitter class
class MyEmitter extends EventEmitter{};
//init object
const myEmitter = new MyEmitter();
//event listener
myEmitter.on('event', () => console.log("Event active"));

//init event 

myEmitter.emit('event');
myEmitter.emit('event');
myEmitter.emit('event');

