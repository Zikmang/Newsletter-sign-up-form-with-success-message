const form = document.getElementById('form');

form.addEventListener('submit', (e)=>{
    e.preventDefault();

    const formData = {
        email: document.getElementById('email').value.trim()
    }

    const errors = {};
    for(const [key,value] of Object.entries(formData)){
        if(!value || !formData.email.includes('@')){
            errors[key] = 'Valid email is required';
        };

        
    };

    for(const[key,message] of Object.entries(errors)){
        const errorMsg = document.querySelector('.error-message');
        const emailError = document.getElementById('email');
        if(errorMsg){
            errorMsg.textContent = message;
            emailError.classList.add('error');
        };
    };

    const container = document.querySelector('.container');
    const successCard = document.querySelector('.success-card');
    const emailChange = document.getElementById('emailMsg');
    if(Object.keys(errors).length === 0){
        container.classList.add('hidden');
        successCard.classList.remove('hidden');
        emailChange.innerText = formData.email;
    };

    const dismissBtn = document.getElementById('dismiss');
    dismissBtn.addEventListener('click', ()=>{
        form.reset();
        successCard.classList.add('hidden');
        container.classList.remove('hidden');
    })
});