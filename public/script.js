const button = document.getElementById("check-btn");
const status = document.getElementById("status");
const message = document.getElementById("message");

button.addEventListener("click", async () => {
    status.textContent = "Checking...";
    status.className = "";
    message.textContent = "";

    try {
        const response = await fetch("/api/status");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        status.textContent = "Connected";
        status.className = "success";
        message.textContent = data.message;

    } catch (error) {
        status.textContent = "Disconnected";
        status.className = "error";
        message.textContent = error.message;
    }
});