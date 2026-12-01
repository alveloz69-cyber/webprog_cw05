// ------------------
// JS Form Validation
// ------------------

// Defining a function to display (or clear) an error message with innerHTML
function printError(elemId, hintMsg) {
    document.getElementById(elemId).innerHTML = hintMsg;
}

// DOM operation: add/remove the red "invalid" style on an input
function markField(fieldId, isBad) {
    var field = document.getElementById(fieldId);
    if (isBad) {
        field.classList.add("invalid");
    } else {
        field.classList.remove("invalid");
    }
}

// Loop through ALL errors and show them in ONE alert, in sequence
// (same idea as reportErrors() in BetterVal_SimpleLogin.html)
function reportErrors(errors) {
    var msg = "There were some problems...\n";
    var numError;
    for (var i = 0; i < errors.length; i++) {
        numError = i + 1;
        msg += "\n" + numError + ". " + errors[i];
    }
    alert(msg);
}

// Show the entered values below the form using DOM operations.
// Setting textContent (not innerHTML) means user input is never
// treated as HTML, which avoids injecting markup from the form.
function showResults(id, first, last) {
    var out = document.getElementById("output");

    // Wipe the old content so only the LAST entry is ever displayed
    while (out.firstChild) {
        out.removeChild(out.firstChild);
    }

    var title = document.createElement("h3");
    title.textContent = "Entered Values";
    out.appendChild(title);

    var items = [["UserID", id], ["First Name", first], ["Last Name", last]];
    for (var i = 0; i < items.length; i++) {
        var p = document.createElement("p");
        var b = document.createElement("strong");
        b.textContent = items[i][0] + ": ";
        p.appendChild(b);
        p.appendChild(document.createTextNode(items[i][1]));
        out.appendChild(p);
    }
}

// Main validation, runs every time the Add button is clicked
function validateForm() {
    var idField    = document.getElementById("userId");
    var firstField = document.getElementById("firstName");
    var lastField  = document.getElementById("lastName");

    // trim() so a field containing only spaces counts as empty
    var id    = idField.value.trim();
    var first = firstField.value.trim();
    var last  = lastField.value.trim();

    var errors = [];   // messages for the alert box

    // Re-validate from scratch: clear every old message and highlight
    printError("idErr", "");
    printError("firstErr", "");
    printError("lastErr", "");
    markField("userId", false);
    markField("firstName", false);
    markField("lastName", false);

    // Smart validation: each field is checked on its own, so a
    // warning appears ONLY for the fields that are actually wrong.
    var nameRegex = /^[\p{L}][\p{L} '\-]*$/u;   // letters, spaces, ' and -

    //  ID 
    if (id === "") {
        printError("idErr", "Please enter an ID");
        errors.push("ID is missing.");
        markField("userId", true);
    } else if (!/^\d+$/.test(id)) {
        printError("idErr", "ID must contain digits only");
        errors.push("ID must contain digits only.");
        markField("userId", true);
    }

    // First Name
    if (first === "") {
        printError("firstErr", "Please enter a first name");
        errors.push("First Name is missing.");
        markField("firstName", true);
    } else if (!nameRegex.test(first)) {
        printError("firstErr", "First name may only contain letters");
        errors.push("First Name may only contain letters.");
        markField("firstName", true);
    }

    //  Last Name 
    if (last === "") {
        printError("lastErr", "Please enter a last name");
        errors.push("Last Name is missing.");
        markField("lastName", true);
    } else if (!nameRegex.test(last)) {
        printError("lastErr", "Last name may only contain letters");
        errors.push("Last Name may only contain letters.");
        markField("lastName", true);
    }

    //  Errors found: alert + keep valid values, focus first bad field 
    if (errors.length > 0) {
        reportErrors(errors);

        var firstBad = document.querySelector("input.invalid");
        if (firstBad) { firstBad.focus(); }
        return false;
    }

    //  No errors: display results and clear the form 
    showResults(id, first, last);
    document.getElementById("addForm").reset();
    idField.focus();
    return true;
}