'use strict';

const images = [
    {'id': '1', 'url':'./img/005.gif'},
    {'id': '2', 'url':'./img/Untitled-1.jpg'},
    {'id': '3', 'url':'./img/mercedez.jpeg'},

]

const containerItens = document.querySelector('#container-itens')


const loadImages = (images, container) => {
    images.forEach(image => {
        container.innerHTML += `
            <div class='item'>
                <img src='${image.url}'
            </div>
        `
    })
}


loadImages(images, containerItens);

let items = document.querySelectorAll('.item')

const previous = () => {
    containerItens.appendChild(items[0])
    items = document.querySelectorAll('.item')
}

const next = () => {
    const lastIten = items[items.length -1]
    containerItens.insertBefore(lastIten, items[0])
    items = document.querySelectorAll('.item')
}

document.querySelector('#previous').addEventListener('click', previous);
document.querySelector('#next').addEventListener('click', next);