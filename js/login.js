$(document).ready(function () {

    $(".toggle-password").click(function () {
        const passwordInput = $("#password");

        if (passwordInput.attr("type") === "password") {
            passwordInput.attr("type", "text");
            $(this).text("Hide");
        } else {
            passwordInput.attr("type", "password");
            $(this).text("Show");
        }
    });


 
    $("#loginForm, form").on("submit", function (e) {
        e.preventDefault();

        const email = $("input[type='email']").val().trim();
        const password = $("input[type='password']").val().trim();

        if (email === "" || password === "") {
            Swal.fire({
                icon: "error",
                title: "Missing Information",
                text: "Please fill in all fields."
            });
            return;
        }
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

        if (!emailPattern.test(email)) {
            Swal.fire({
                icon: "error",
                title: "Invalid Email",
                text: "Please enter a valid email address."
            });
            return;
        }

        if (password.length < 6) {
            Swal.fire({
                icon: "error",
                title: "Weak Password",
                text: "Password must be at least 6 characters."
            });
            return;
        }
        Swal.fire({
            icon: "success",
            title: "Login Successful",
            text: "Welcome back!",
            confirmButtonColor: "#0077cc"
        }).then(() => {
            window.location.href = "product.html";
        });

    });

});