var resgisterform = document.getElementById("form0");
resgisterform.addEventListener("submit", async function (e) {
    e.preventDefault();
    var name = document.getElementById("Name").value;
    var email = document.getElementById("Email").value;
    var password = document.getElementById("Password").value;

    try {
        var res = await fetch("http://127.0.0.1:4040/api/createuser",{
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({name: name, email: email, password: password})
        })
        if(res.status === 201){
            const data = await res.json();
            alert("Registration successfully");
            localStorage.setItem('authToken', data.token)
            window.location.href = "Login.html"
            return;
        } else{
            alert("Registration failed. Please check your credentials")
        }

    } catch (error) {
        console.error("Error during Register", error);
        alert("Registration failed. Please try again")
    }
})

var SignIn = document.getElementById("sign-in");
SignIn.addEventListener("click", async function () {
    window.location.href = "Login.html"
})