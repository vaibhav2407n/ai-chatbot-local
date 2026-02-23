let conversation = "";

async function sendMessage() {

    let input = document.getElementById("user-input");
    let message = input.value;

    let chatBox = document.getElementById("chat-box");

    chatBox.innerHTML += "<p><b>You:</b> " + message + "</p>";

    conversation += "User: " + message + "\n";

    input.value = "";

    try {

        let response = await fetch("http://localhost:11434/api/generate", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                model: "llama3",
                prompt: conversation,
                stream: false
            })

        });

        let data = await response.json();

        let aiMessage = data.response;

        conversation += "AI: " + aiMessage + "\n";

        chatBox.innerHTML += "<p><b>AI:</b> " + aiMessage + "</p>";

    } catch (error) {

        chatBox.innerHTML += "<p><b>Error:</b> " + error.message + "</p>";

    }

}