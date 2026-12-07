'use estrict'


const headerButton = document.querySelector(`.Header-button`)
const menuOverlay = document.querySelector(`.MenuOverlay`)
console.log(headerButton)
console.log(menuOverlay)

headerButton.addEventListener(`click`, (e) => {
    menuOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)
})


const headerLinks = document.querySelectorAll('.Header-a')

headerLinks.forEach((valor) => {
    valor.addEventListener('mouseover', () => {
        valor.classList.add('isActive')
    })

    valor.addEventListener('mouseout', () => {
        valor.classList.remove('isActive')
    })
})