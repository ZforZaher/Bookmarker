var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");
var errorMessage = document.querySelector(".box-info");
var emptyValues = document.getElementById("emptyValues");
var closeBtn = document.getElementById('closeBtn');
var emptycloseBtn = document.getElementById('empcloseBtn');
siteList = [];
if(JSON.parse(localStorage.getItem('siteList')) != null){
    var siteList = JSON.parse(localStorage.getItem('siteList'));
    displaySite();
}
function addSite(){
    if(siteName.value.trim() === '' || siteUrl.value.trim() === ''){
        emptyValues.classList.remove('d-none');
        return;
    }else if(
        siteName.classList.contains("is-invalid") ||
        siteUrl.classList.contains("is-invalid")
    ){
        errorMessage.classList.remove('d-none');
        return;
    }else{
        var site ={
        name: siteName.value,
        url: siteUrl.value
        }
        siteList.push(site);
        localStorage.setItem('siteList', JSON.stringify(siteList));
        displaySite();
        clearSite();
    }
    
    console.log(siteList);
    
}
function displaySite(){
    var site = '';

    for( var i =0 ; i < siteList.length ; i++){
        site+=`
            <tr class="align-middle">
                <td>${i+1}</td>
                <td>${siteList[i].name}</td>
                <td><a href="${siteList[i].url}" target="_blank"><i class="fa-solid fa-eye pe-1"></i> Visit</button></a></td>
                <td><button onclick="deleteSite(${i})" class="delete"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
            </tr>
        `
    }
    document.getElementById("tableContent").innerHTML = site;
}
function clearSite() {
    siteName.value = '';
    siteUrl.value = '';
}
function deleteSite(i){
    siteList.splice(i,1);
    localStorage.setItem('siteList', JSON.stringify(siteList));
    displaySite();
}

function validateName(){
    var nameRegex = /^[A-Za-z0-9 ]{3,30}$/;
    if(nameRegex.test(siteName.value)){
        siteName.classList.add('is-valid');
        siteName.classList.remove('is-invalid');
    }else{
        siteName.classList.remove('is-valid');
        siteName.classList.add('is-invalid');
    }
}
function validateUrl(){
    var urlRegex = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;
    if(urlRegex.test(siteUrl.value)){
        siteUrl.classList.add("is-valid");
        siteUrl.classList.remove("is-invalid");
    }else{
        siteUrl.classList.remove("is-valid");
        siteUrl.classList.add("is-invalid");
    }
}

closeBtn.addEventListener('click', function closeMessage(){
    errorMessage.classList.add('d-none');
    
})
emptycloseBtn.addEventListener('click', function closeMessage(){
    emptyValues.classList.add('d-none');
})
