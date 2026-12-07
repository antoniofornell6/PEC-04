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







const sectionIntro = document.querySelector(`.Section-img--intro`)
const lightboxIntro = document.querySelector(`.Lightbox-intro`)
const lightboxImg = document.querySelector(`.Lightbox-img--intro`)
const buttonIntro = document.querySelector(`.Lightbox-button--intro`)

console.log(sectionIntro)
console.log(lightboxIntro)


sectionIntro.addEventListener(`click`, (e) => {
    lightboxIntro.classList.add(`isVisible`)
})


buttonIntro.addEventListener(`click`, (e) => {
    lightboxIntro.classList.remove(`isVisible`)
})


const sectionDetail = document.querySelector(`.Section-img--detail`)
const lightboxDetail = document.querySelector(`.Lightbox-detail`)
const lightboxDt = document.querySelector(`.Lightbox-img--detail`)
const buttonDetail = document.querySelector(`.Lightbox-button--detail`)

console.log(sectionDetail)
console.log(lightboxDetail)


sectionDetail.addEventListener(`click`, (e) => {
    lightboxDetail.classList.add(`isVisible`)
})


buttonDetail.addEventListener(`click`, (e) => {
    lightboxDetail.classList.remove(`isVisible`)
})


const sectionCar = document.querySelector(`.Section-img--car`)
const lightboxCar = document.querySelector(`.Lightbox-car`)
const lightboxCr = document.querySelector(`.Lightbox-img--car`)
const buttonCar = document.querySelector(`.Lightbox-button--car`)

console.log(sectionCar)
console.log(lightboxCar)


sectionCar.addEventListener(`click`, (e) => {
    lightboxCar.classList.add(`isVisible`)
})


buttonCar.addEventListener(`click`, (e) => {
    lightboxCar.classList.remove(`isVisible`)
})



const sectionTecn = document.querySelector(`.Section-img--tecn`)
const lightboxTecn = document.querySelector(`.Lightbox-tecn`)
const lightboxTc = document.querySelector(`.Lightbox-img--tecn`)
const buttonTecn = document.querySelector(`.Lightbox-button--tecn`)

console.log(sectionTecn)
console.log(lightboxTecn)


sectionTecn.addEventListener(`click`, (e) => {
    lightboxTecn.classList.add(`isVisible`)
})


buttonTecn.addEventListener(`click`, (e) => {
    lightboxTecn.classList.remove(`isVisible`)
})


const sectionWeb = document.querySelector(`.Section-img--web`)
const lightboxWeb = document.querySelector(`.Lightbox-web`)
const lightboxWb = document.querySelector(`.Lightbox-img--web`)
const buttonWeb = document.querySelector(`.Lightbox-button--web`)

console.log(sectionWeb)
console.log(lightboxWeb)


sectionWeb.addEventListener(`click`, (e) => {
    lightboxWeb.classList.add(`isVisible`)
})


buttonWeb.addEventListener(`click`, (e) => {
    lightboxWeb.classList.remove(`isVisible`)
})














const sectionGrid = document.querySelector(`.Section-img--grid`)
const lightboxGrid = document.querySelector(`.Lightbox-grid`)
const lightboxGr = document.querySelector(`.Lightbox-img--grid`)
const buttonGrid = document.querySelector(`.Lightbox-button--grid`)

console.log(sectionGrid)
console.log(lightboxGrid)


sectionGrid.addEventListener(`click`, (e) => {
    lightboxGrid.classList.add(`isVisible`)
})


buttonGrid.addEventListener(`click`, (e) => {
    lightboxGrid.classList.remove(`isVisible`)
})



const sectionStudio = document.querySelector(`.Section-img--studio`)
const lightboxStudio = document.querySelector(`.Lightbox-studio`)
const lightboxSt = document.querySelector(`.Lightbox-img--studio`)
const buttonStudio = document.querySelector(`.Lightbox-button--studio`)

console.log(sectionStudio)
console.log(lightboxStudio)


sectionStudio.addEventListener(`click`, (e) => {
    lightboxStudio.classList.add(`isVisible`)
})


buttonStudio.addEventListener(`click`, (e) => {
    lightboxStudio.classList.remove(`isVisible`)
})


const sectionPixar = document.querySelector(`.Section-img--pixar`)
const lightboxPixar = document.querySelector(`.Lightbox-pixar`)
const lightboxPx = document.querySelector(`.Lightbox-img--pixar`)
const buttonPixar = document.querySelector(`.Lightbox-button--pixar`)

console.log(sectionPixar)
console.log(lightboxPixar)


sectionPixar.addEventListener(`click`, (e) => {
    lightboxPixar.classList.add(`isVisible`)
})


buttonPixar.addEventListener(`click`, (e) => {
    lightboxPixar.classList.remove(`isVisible`)
})


const sectionTecno = document.querySelector(`.Section-img--tecno`)
const lightboxTecno = document.querySelector(`.Lightbox-tecno`)
const lightboxTcn = document.querySelector(`.Lightbox-img--tecno`)
const buttonTecno = document.querySelector(`.Lightbox-button--tecno`)

console.log(sectionTecno)
console.log(lightboxTecno)


sectionTecno.addEventListener(`click`, (e) => {
    lightboxTecno.classList.add(`isVisible`)
})


buttonTecno.addEventListener(`click`, (e) => {
    lightboxTecno.classList.remove(`isVisible`)
})


const sectionCareer = document.querySelector(`.Section-img--career`)
const lightboxCareer = document.querySelector(`.Lightbox-career`)
const lightboxCre = document.querySelector(`.Lightbox-img--career`)
const buttonCareer = document.querySelector(`.Lightbox-button--career`)

console.log(sectionCareer)
console.log(lightboxCareer)


sectionCareer.addEventListener(`click`, (e) => {
    lightboxCareer.classList.add(`isVisible`)
})


buttonCareer.addEventListener(`click`, (e) => {
    lightboxCareer.classList.remove(`isVisible`)
})