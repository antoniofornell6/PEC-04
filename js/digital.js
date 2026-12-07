'use estrict'


const headerButton = document.querySelector(`.Header-button`)
const menuOverlay = document.querySelector(`.MenuOverlay`)
console.log(headerButton)
console.log(menuOverlay)

headerButton.addEventListener(`click`, (e) => {
    menuOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)
})