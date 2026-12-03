const time = 2000
const images = document.querySelectorAll('#imagens img')
const max = images.length
let currentIndex = 0

function nextImage() {
    /* tira o destaque da imagem atual */
    images[currentIndex].classList.remove('selected')

    /* avança para a próxima imagem e volta para a primeira no final */
    currentIndex = (currentIndex + 1) % max

    /* destaca a nova imagem */
    images[currentIndex].classList.add('selected')
}

function start() {
    if (max === 0) return

    images[currentIndex].classList.add('selected')

    setInterval(() => {
        /* troca de imagem */
        nextImage()
    }, time)
}

window.addEventListener('load', start)
