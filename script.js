let userinfo= JSON.parse(localStorage.getItem('details')) || []
const signup =() =>{
    let firstname=document.getElementById('firstname').value
    let lastname=document.getElementById('lastname').value
    let email=document.getElementById('email').value
    let password=document.getElementById('password').value
    if(firstname.trim()==''|| lastname.trim()==''|| email.trim()==''||password.trim()==''){
        // alert('input is required')
        errormsg.style.display='block'
        setTimeout(() => {
        errormsg.style.display='none'
        }, 5000);
    }else{
        let user={
            firstname,
            lastname,
            email,
            password
        }
        // document.getElementById('firstname').value
        // document.getElementById('lastname').value
        // document.getElementById('email').value
        // document.getElementById('password').value

        const found =userinfo.find(person=> person.email===email)
        if(found){
      error.style.display='block'
      setTimeout(() => {
      error.style.display='none'
      }, 2000);
        }
        else{

            userinfo.push(user)
            localStorage.setItem('details',JSON.stringify(userinfo)) 
            displayuser()
            migrate.innerHTML=`
            <button class="btn-subtle bg-dark border-0 btn-dark w-100 text-white" type="button" disabled>
            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <span role="status">Loading...</span>
            </button>
            `
            setTimeout(() => {
                window.location.href=`signin.html`
            }, 5000);
            // console.log(userinfo);
        }
        
    }
} 

const displayuser =()=>{
    document.getElementById('display').innerHTML=''
    for (let index = 0; index < userinfo.length; index++) {
        const element = userinfo[index];
    document.getElementById('display').innerHTML+=`
    <div class="card mt-4 w-50 bg-dark mx-auto border-sm">
    <div class="card-body">
    <h4 class="card-title text-white">${index+1}</h4>
    <p class="card-text text-white text-center my-2">${element.firstname}</p>
    <p class="card-text text-white text-center my-2">${element.lastname}</p>
    <button type="button" class="btn btn-danger mx-auto d-block" onclick="removeitem()">
    Delete
    </button>
    </div>
    </div>

    `
    }
}

const removeitem =(i) =>{
    let check=confirm('Are you sure you wanna delete')
    if(check){
       userinfo.splice(i,1)
        localStorage.setItem('details',JSON.stringify(userinfo)) 
       displayuser()
    }else{
        displayuser()
    }
} 