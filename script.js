const body = document.querySelector("body");
let header = document.querySelector("header");
let changeMode = document.querySelector(".change-mode");
let extensionContainer = document.querySelector('.grid-container');
let statesContainer = document.querySelector('.states-container');
let states = Array.from(document.querySelectorAll('.states'));

let extensionData = [];

changeMode.addEventListener('click',(e)=>{
    if(body.classList.contains('light-mode')){
        body.classList.replace('light-mode','dark-mode');
        e.currentTarget.firstChild.setAttribute('src','assets/images/icon-sun.svg')
        e.currentTarget.style.backgroundColor = 'hsl(225, 23%, 24%)';
        header.style.backgroundColor = 'hsl(226, 25%, 17%)'
        document.querySelector('.logo').firstChild.setAttribute('src','assets/images/logo-dark-mode.svg');
        document.querySelector('h1').style.color = 'hsl(200, 60%, 99%)';
        states.forEach((state)=>{state.classList.add('states-dark-mode')});
        document.querySelectorAll('.extensions').forEach((extension)=>{extension.classList.replace('extensions-light-mode','extensions-dark-mode')});
        document.querySelectorAll('.remove-btn').forEach((btn)=>{btn.classList.replace('remove-btn-light','remove-btn-dark')});
    }
    else{
        body.classList.replace('dark-mode','light-mode');
        e.currentTarget.firstChild.setAttribute('src','assets/images/icon-moon.svg')
        document.querySelector('.logo').firstChild.setAttribute('src','assets/images/logo.svg');
        e.currentTarget.style.backgroundColor = 'hsl(0, 0%, 93%)';
        header.style.backgroundColor = 'hsl(200, 60%, 99%)';
        document.querySelector('h1').style.color = 'initial';
        states.forEach((state)=>{state.classList.remove('states-dark-mode')});
        document.querySelectorAll('.extensions').forEach((extension)=>{extension.classList.replace('extensions-dark-mode','extensions-light-mode')});
        document.querySelectorAll('.remove-btn').forEach((btn)=>{btn.classList.replace('remove-btn-dark','remove-btn-light')})

    }
})

fetch('./data.json')
.then(res => res.json())
    .then(data => {
        extensionData = Array.from(data);
        const fragment = document.createDocumentFragment();

        data.forEach((element,index) => {
            const divTag = document.createElement('div');
            divTag.className = 'extensions extensions-light-mode';
            
            divTag.innerHTML = `
            <div class="extension-upper-part">
            <div class="extension-logo"><img src="${element.logo}" alt=""></div>
            <div class="extension-details">
            <p class="extension-name">${element.name}</p>
            <p class="extension-info">${element.description}</p>
            </div>
            </div>
            <div class="extension-controls">
            <button class="remove-btn remove-btn-light">Remove</button>
            <div class="toggle-states-btn ${element.isActive ? 'toggle-active' : ''}">
            <div class="toggle-circle"></div>
            </div>
            </div>
            `;
            
            fragment.appendChild(divTag);
        });

        extensionContainer.appendChild(fragment);
    })
    
    
//


extensionContainer.addEventListener('click',(e)=>{
    const row = e.target.closest('.extensions');   //row == extension
    if (!row) 
        return;

    const index = Array.from(extensionContainer.children).indexOf(row);

    // TOGGLE
    const toggleBtn = e.target.closest('.toggle-states-btn');
    if (toggleBtn) {
        const isActive = toggleBtn.classList.toggle('toggle-active');
        extensionData[index].isActive = isActive;
        return;
    }

    // REMOVE
    const removeBtn = e.target.closest('.remove-btn');
    if (removeBtn) {
        extensionData.splice(index, 1);
        row.remove();
    }

})


states.forEach((state)=>{
    state.addEventListener('click',(e)=>{
        e.preventDefault();
        states.forEach((state)=>{
            if(state.classList.contains('state-clicked'))
                state.classList.remove('state-clicked')
        })
        e.target.classList.add('state-clicked');
        
        // document updation on states changed
        loadPage(e.currentTarget.textContent)
        
    })
})

function loadPage(value){
    let extensions = document.querySelectorAll('.extensions');
    
    
    if(value==='Active'){

        extensionData.forEach((element,index)=>{
            if(!extensions[index].style){}
            else if(element.isActive===false){
                extensions[index].style.display = 'none';
            }
            else {
                extensions[index].style.display = 'flex';
            }
        })
        
    }
    else if(value==='Inactive'){
        
        extensionData.forEach((element,index)=>{
            if(!extensions[index].style){}
            else if(element.isActive===true){
                extensions[index].style.display = 'none';
            }
            else {
                extensions[index].style.display = 'flex';
            }
        })
        
    }

    else {

        extensionData.forEach((element,index)=>{
            if(!extensions[index].style){}
            else
                extensions[index].style.display = 'flex';
        })
    
    }
}