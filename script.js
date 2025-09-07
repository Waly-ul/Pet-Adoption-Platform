const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

fetch('https://openapi.programming-hero.com/api/peddy/categories')
.then(response => response.json())
.then(data => viewPetsCategory(data))
.catch(error => console.log(error))

let pets_category = document.getElementById('pets-category');
function viewPetsCategory(data){
    for(res of data.categories){
        let div = document.createElement('div');
        div.classList.add('pets');
        div.innerHTML = `<img src="${res.category_icon}"> 
        <p id="cp1">${res.category}</p>`;
        pets_category.appendChild(div);
    }
}