const user = [
    {
        "name": "John Doe",
        "image": "src/john.png",
        "gender": "Male"
    },
    {
        "name": "Jane Smith",
        "image": "src/jane.png",
        "gender": "Female"
    }
]
var curid=0;
function toggleUser() {
    if (curid==0)curid=1;
    else curid=0;
    const userName = document.getElementById("userName");
    userName.innerText = user[curid].name;
    const userImage = document.getElementById("userImage");
    userImage.src = user[curid].image;
    const userGender = document.getElementById("userGender");
    userGender.innerText  = user[curid].gender;
}
function randomUser() {
    fetch("https://randomUser.me/api").then(function(res){
        return res.json();
    })
    .then(function(data) {
            const usergender=document.getElementById("userGender");
            userGender.innerText=data.results[0].gender;
            const userimage=document.getElementById("UserImage");
            userImage.src=data.results[0].picture.large;
            const username=document.getElementById("userName");
            userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        }
    )
}