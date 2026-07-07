const historyList = document.getElementById("historyList");
let isSending = false;

function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function addHistory(title) {
    if (!historyList) return;

    if (title.length > 25) {
        title = title.substring(0, 25) + "...";
    }

    const li = document.createElement("li");
    li.textContent = title;
    historyList.prepend(li);
}

async function sendMessage() {

    if (isSending) return;

    const input = document.getElementById("message");
    const chatBox = document.getElementById("chatBox");

    const message = input.value.trim();

    if (message === "") return;

    isSending = true;

    addHistory(message);

    chatBox.innerHTML += `
        <div class="message user">
            <div class="avatar">👤</div>

            <div class="text">
                ${message}

                <div class="time">
                    ${getCurrentTime()}
                </div>
            </div>
        </div>
    `;

    input.value = "";
    input.focus();

    chatBox.scrollTop = chatBox.scrollHeight;

    chatBox.innerHTML += `
        <div class="message bot" id="thinking">

            <div class="avatar">🤖</div>

            <div class="text">

                Nexus AI is thinking

                <span class="dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                </span>

            </div>

        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        const thinking = document.getElementById("thinking");
        if (thinking) thinking.remove();

        let reply = data.reply;

        if (typeof marked !== "undefined") {
            reply = marked.parse(reply);
        }

        chatBox.innerHTML += `
            <div class="message bot">

                <div class="avatar">🤖</div>

                <div class="text">

                    ${reply}

                    <div class="time">
                        ${getCurrentTime()}
                    </div>

                    <br>

                    <button class="copy-btn" onclick="copyText(this)">
                        📋 Copy
                    </button>

                </div>

            </div>
        `;

        if (typeof hljs !== "undefined") {
            hljs.highlightAll();
        }

    } catch (error) {

        const thinking = document.getElementById("thinking");
        if (thinking) thinking.remove();

        chatBox.innerHTML += `
            <div class="message bot">

                <div class="avatar">❌</div>

                <div class="text">

                    <b>Error:</b> Unable to connect to Nexus AI.

                    <div class="time">
                        ${getCurrentTime()}
                    </div>

                </div>

            </div>
        `;

        console.error(error);

    }

    chatBox.scrollTop = chatBox.scrollHeight;

    if (typeof createChat === "function") {
        createChat(message, chatBox.innerHTML);
    }

    isSending = false;
}

document.getElementById("message").addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

function copyText(button) {

    const text = button.parentElement.innerText
        .replace("📋 Copy", "")
        .replace("✅ Copied!", "");

    navigator.clipboard.writeText(text);

    button.innerHTML = "✅ Copied!";

    setTimeout(() => {
        button.innerHTML = "📋 Copy";
    }, 1500);
}

document.getElementById("newChat").addEventListener("click", function() {

    if (typeof createConversation === "function") {
        createConversation();
    }

    document.getElementById("chatBox").innerHTML = `
        <div class="message bot">

            <div class="avatar">🤖</div>

            <div class="text">

                Hello! I am <b>Nexus AI</b>.<br>
                How can I help you today?

                <div class="time">
                    ${getCurrentTime()}
                </div>

            </div>

        </div>
    `;
});

const clearBtn = document.getElementById("clearChat");

if (clearBtn) {

    clearBtn.addEventListener("click", function() {

        if (!confirm("Delete all chats?")) return;

        localStorage.removeItem("nexus_chats");

        if (typeof chats !== "undefined") {
            chats = [];
        }

        if (typeof renderHistory === "function") {
            renderHistory();
        }

        document.getElementById("chatBox").innerHTML = `
            <div class="message bot">

                <div class="avatar">🤖</div>

                <div class="text">

                    Hello! I am <b>Nexus AI</b>.<br>
                    How can I help you today?

                    <div class="time">
                        ${getCurrentTime()}
                    </div>

                </div>

            </div>
        `;
    });

}