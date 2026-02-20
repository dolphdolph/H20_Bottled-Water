$(function () {

    const stack = [];

    const ui = {
        form: $("#loginForm"),
        table: $("#tableInfo tbody"),
        removeBtn: $("#removeLast")
    };

    ui.form.on("submit", handleSubmit);
    ui.removeBtn.on("click", removeTop);

    function handleSubmit(e) {
        e.preventDefault();

        const record = collectInput();

        if (!isValid(record)) {
            showAlert("Missing Information", "Please complete required fields.", "warning");
            return;
        }

        if (emailExists(record.email)) {
            showAlert("Duplicate Email", "This email is already registered.", "error");
            return;
        }

        stack.push(record);
        drawTable();
        ui.form.trigger("reset");

        showAlert("Saved!", "Entry added to stack.", "success");
    }

    function collectInput() {
        return {
            first: $("#Fname").val().trim(),
            middle: $("#Mname").val().trim(),
            last: $("#Lname").val().trim(),
            age: $("#age").val(),
            email: $("#email").val().trim()
        };
    }

    function isValid(data) {
        return data.first && data.last && data.email;
    }

    function emailExists(email) {
        return stack.some(item => item.email === email);
    }

    function drawTable() {
        let output = [];

        for (let i = stack.length - 1; i >= 0; i--) {
            const item = stack[i];
            output.push(`
                <tr>
                    <td>${item.first}</td>
                    <td>${item.middle}</td>
                    <td>${item.last}</td>
                    <td>${item.age}</td>
                    <td>${item.email}</td>
                </tr>
            `);
        }

        ui.table.html(output.join(""));
    }

    function removeTop() {
        if (stack.length === 0) {
            showAlert("Empty Stack", "Nothing to remove.", "info");
            return;
        }

        stack.pop();
        drawTable();
        showAlert("Removed", "Last entry deleted.", "success");
    }

    function showAlert(title, text, icon) {
        Swal.fire({
            title: title,
            text: text,
            icon: icon,
            confirmButtonText: "OK"
        });
    }

});