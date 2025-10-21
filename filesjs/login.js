var FormLogin = document.getElementById("FormLogin");
FormLogin.addEventListener("submit", async function (e) {
    e.preventDefault();
    var email = document.getElementById("EMAIL").value;
    var password = document.getElementById("PASSWORD").value;
    
    try {
        var res = await fetch("http://127.0.0.1:4040/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email: email, password: password})
        })
        if(res.status === 200){
            const data = await res.json();
            alert("Login Successfully")
            localStorage.setItem("token", data.token)
            window.location.href = "Dashboard.html"
            return;
        } else {
            alert("Login failed. Please check your credentials")
        }

    } catch (error) {
        console.error("Error during login", error);
        alert("Login failed. Please try again")
    }

})