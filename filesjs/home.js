async function home() {
    var token = localStorage.getItem('token');
    if(!token){
        alert("Please Login")
        window.location.href = "Login.html"
        return;
    }
}
home();

var logout = document.getElementById("log-out");
logout.addEventListener("click", async function () {
    localStorage.removeItem('token');
    window.location.href = "Login.html";
})