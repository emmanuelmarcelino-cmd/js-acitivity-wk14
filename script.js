// Wait until page loads
document.addEvenetListener("DOMContentLoaded", function() {
    const button = document.getElementary("btn");

    button.aaddEventListener("click", function() {
        const name = document.getElementById("name").value;
        document.getElementaryById("result").textContent = "Hello, " + name + "!";
});
});