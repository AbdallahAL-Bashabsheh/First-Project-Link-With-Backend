async function UserRole() {
    const token = localStorage.getItem("token");
    if(!token){
        alert("Please Login");
        window.location.href = "Login.html";
        return;
    }

    try {
        var res = await fetch("http://127.0.0.1:4040/api/checkRole", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            }
        })
        if(res.status === 200){
            var data = await res.json();
            document.getElementById("userRole").innerText = "User Role:" + data.message;
        }
        else if(res.status === 403){
            window.location.href = "Home.html"
            return;
        }
        else{
            window.location.href = "Login.html"
            return;
        }

    } catch (error) {
        console.error('Error fetching user role.', error)
    }

}
UserRole();

var usersTable = document.getElementById("usersBody");
async function loadusers() {
    const token = localStorage.getItem("token");

    try {
        var res = await fetch("http://127.0.0.1:4040/api/users", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            }
        })
        if(res.status === 200){
            var data = await res.json();
            renderUsers(data);
        } else{
            console.error('Error fetching users:', res.statusText);
        }

    } catch (error) {
        console.error("Error fetching users:", error);
    }
}

function renderUsers(users){
    usersTable.innerHTML = '';
    users.forEach(user => {
        var row = document.createElement('tr');
        row.innerHTML = `
        <td>${user._id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>
            <button onclick="deleteuser('${user._id}')">Delete</button>
            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#updateUserModal" onclick="showUpdateForm('${user._id}', '${user.name}', '${user.email}', '${user.role}')">Update</button>
        </td>
        `;
        usersTable.appendChild(row);
    })
}
loadusers();

async function deleteuser(userId) {
    const token = localStorage.getItem("token")

    try {
        var res = await fetch(`http://127.0.0.1:4040/api/delete/${userId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            }
        })
        if(res.status === 200){
            alert("User Deleted Successfully");
            loadusers();
        }

    } catch (error) {
        console.error("Error deleting user:", error);
    }
}

var updateUserData = document.getElementById("updateUserData");
async function showUpdateForm(id, name, email, role) {
    var userName = document.getElementById("userName");
    var userEmail = document.getElementById("userEmail");
    var userRoleInput = document.getElementById("userRoleInput");
    var userIdInput = document.getElementById("userIdInput");
    userName.value = name;
    userEmail.value = email;
    userRoleInput.value = role;
    userIdInput.value = id;
}

updateUserData.addEventListener("submit", async function (e) {
    e.preventDefault();
    var userName = document.getElementById("userName").value;
    var userEmail = document.getElementById("userEmail").value;
    var userRoleInput = document.getElementById("userRoleInput").value;
    var userIdInput = document.getElementById("userIdInput").value;
    const token = localStorage.getItem("token");

    try {
        var res = await fetch(`http://127.0.0.1:4040/api/updateById/${userIdInput}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            },
            body: JSON.stringify({name: userName, email: userEmail, role: userRoleInput})
        })
        if(res.status === 200){
            alert("User updated Successfully")
            loadusers();
        }

    } catch (error) {
        console.error("Error updating user:", error);
        alert("Failed to update user. Please try again.")
        return;
    }
})

var AddUser = document.getElementById("addUser");
AddUser.addEventListener("submit", async function (e) {
    e.preventDefault();
    var userName = document.getElementById("name").value;
    var userEmail = document.getElementById("email").value;
    var userPassword = document.getElementById("password").value;
    var userRole = document.getElementById("role").value;
    var token = localStorage.getItem("token");

    try {
        var res = await fetch("http://127.0.0.1:4040/api/admincreateuser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth": token
            },
            body: JSON.stringify({name: userName, email: userEmail, password: userPassword, role: userRole})
        })
        if(res.status === 201){
            alert("User Added Successfully")
            AddUser.reset();
            loadusers();
        } else {
            var data = await res.json();
            alert("Failed to Add User: " + data.message)
        }

    } catch (error) {
        console.error("Error adding user:", error);
        alert("Failed to add user. Please try again.")
        return;
    }
})