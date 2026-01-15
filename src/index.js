import { getBlogPosts } from './data.js';
import './style.css';
import imgSrc from './asset/image/hm.jpg';
import './test/date/printDate.js';
console.log(getBlogPosts());
console.log('hello');
const list = getBlogPosts();
const ul = document.createElement('ul');

list.forEach((logs) => {
    const li = document.createElement('li');
    li.textContent = logs;
    ul.appendChild(li);
});

document.body.appendChild(ul);


const img = document.createElement('img');
img.alt = 'my image';
img.src = imgSrc

document.body.appendChild(img);


const h1 = document.createElement('h1');

h1.textContent = 'hello webpack';

document.body.appendChild(h1);














































































