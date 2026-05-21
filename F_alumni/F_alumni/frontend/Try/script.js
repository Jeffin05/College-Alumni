
function checkLogin(){
   let role = document.getElementById("role").value;
   let email = document.getElementById("email").value;
   let password = document.getElementById("password").value;

   if(role === "alumni" || role === "faculty"){
        if(email === "" || password === ""){
            alert("Email and Password required");
            return false;
        }
   }
    <a href="../scroll/home.html" class="active">Home</a>
   return false;
}

