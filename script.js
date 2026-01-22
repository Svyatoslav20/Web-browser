const input = document.querySelector('.search__input')
const select = document.querySelector('.search__select')
const img = document.querySelector('.search__img')

input.addEventListener('input', checkFunc)
document.addEventListener('keydown', submitRequest)
input.addEventListener('click', () => {
    img.classList.add('active')
    setTimeout(() => {
        img.classList.remove('active')
    }, 1500)
})
function checkFunc() {
    if(input.value.length >= 100) {
        input.style.fontSize = '17px'
    } else if(input.value.length >= 200) {
        input.style.fontSize = '15px'
    }
}

function submitRequest(event) {
    if(event.key === 'Enter') {
    event.preventDefault()
    const value = input.value
    const selectValue = select.value
    let params;
    if(value) {
        if(selectValue === 'google' || selectValue === 'bing') {
            params = 'search?q='
        } else if(selectValue === 'yandex') {
            params = 'search?text='
        } else if(selectValue ==='duckduckgo') {
            params = '?q='
        }
        window.location.href = `https://www.${selectValue}.com/${params}` + value;
    }
}
}