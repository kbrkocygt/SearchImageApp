const form=document.querySelector("#form");
const searchInput=document.querySelector("#searchInput");
const searchButton=document.querySelector("#searchButton");
const clearButton=document.querySelector("#clearButton");
const imageList=document.querySelector(".imagelist-wrapper");
const buttonWrapper=document.querySelector(".button-wrapper");
const formWrapper=document.querySelector(".form-wrapper");



runEventListener()
function runEventListener()
{
    form.addEventListener("submit",search);
    searchInput.addEventListener("click",newSearch);
    clearButton.addEventListener("click",clearImages);
}

function newSearch()
{
    searchInput.value="";
    imageList.innerHTML=""
}
function clearImages()
{   searchInput.value="";
    imageList.innerHTML="";
}

function search(e)
{
    const value=searchInput.value.trim();
    fetch(`https://api.unsplash.com/search/photos?query=${value}`,{
        method:"GET",
        headers:{
             Authorization: "Client-ID 834xp-NLWV7E6aitBRzS3Z1wLClKwHmJwN09NBgylDQ"
        }   
    })
    .then((res)=>res.json())
    .then((data)=>{
        Array.from(data.results).forEach((image)=>{
           addImageToUI(image.urls.small);
        })
    //   console.log(data.results);
    }).catch((err)=>console.log(err))

   e.preventDefault();
}


function addImageToUI(url)
{
    // <div class="card">
    // <img src="" width="400px" height="400px">
    // </div>
    const div=document.createElement("div");
    div.className="card";
    const img=document.createElement("img");
    img.setAttribute("src",url);
    img.width="400";
    img.height=400;
    div.append(img);
    imageList.append(div);

}