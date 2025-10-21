async function profile() {
    var token = localStorage.getItem('token');
    if(!token){
        alert("please Login");
        window.location.href = "Login.html"
        return;
    }

    try {
        var res = await fetch("http://127.0.0.1:4040/api/profile", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            }
        })

        if(res.status === 200){
            var data = await res.json()
            document.getElementById("username").innerText = data.name;
            document.getElementById("email").innerText = data.email;
            document.getElementById("role").innerText = data.role;
        } else {
            alert("Failed to load profile. please login again.")
            window.location.href = "login.html"
            return;
        }

    } catch (error) {
        console.error("Error during profile", error);
        alert("profile failed. Please try again")
    }
}

profile();

var EditProfile = document.getElementById("editProfile");
EditProfile.addEventListener("submit", async function (e) {
    e.preventDefault();

    var editusername = document.getElementById("editUsername").value;
    var editemail = document.getElementById("editEmail").value;
    var token = localStorage.getItem("token");

    try {
        var res = await fetch("http://127.0.0.1:4040/api/update", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            },
            body: JSON.stringify({name: editusername, email: editemail})
        })
        if(res.status === 200){
            alert("Profile update successfully")
            profile();
        } else{
            alert("profile update failed. please try again.")
        }

    } catch (error) {
        console.error("Error during profile", error);
        alert("profile failed. Please try again")
    }
})

var EditPassword = document.getElementById("editPassword");
EditPassword.addEventListener("submit", async function (e) {
    e.preventDefault();

    var oldpassword = document.getElementById("oldPassword").value;
    var newpassword = document.getElementById("newPassword").value;
    var token = localStorage.getItem("token");

    try {
        var res = await fetch("http://127.0.0.1:4040/api/editpassword", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            },
            body: JSON.stringify({oldPassword: oldpassword, newPassword: newpassword})
        })

        if(res.status === 200){
            alert("Password updated successfully");
            localStorage.removeItem("token");
            window.location.href = "Login.html"
        } else{
            alert("Error with changing password")
        }

    } catch (error) {
        console.error("Error during profile", error);
        alert("profile failed. Please try again")
    }

})