// let name = 'LITECH ACADEMY'
// let logo = document.querySelector('#logo')

// logo.innerHTML = name

const count = document.querySelector('#count')
const plusBtn = document.querySelector('#plus-btn')

let num = 0

plusBtn.addEventListener('click', ()=>{
    num += 2
    count.textContent = `COUNT: ${num}` 
})