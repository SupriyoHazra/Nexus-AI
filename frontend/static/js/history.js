let chats = JSON.parse(localStorage.getItem("nexus_chats")) || [];

function saveChats() {
    localStorage.setItem("nexus_chats", JSON.stringify(chats));
}

function renderHistory() {

    const historyList = document.getElementById("historyList");

    if (!historyList) return;

    historyList.innerHTML = "";

    chats.forEach(chat => {

        const li = document.createElement("li");

        li.textContent = chat.title;

        li.onclick = () => {
            document.getElementById("chatBox").innerHTML = chat.content;
        };

        historyList.appendChild(li);

    });

}

function createChat(title, content) {

    chats.unshift({
        title,
        content
    });

    saveChats();
    renderHistory();

}

function createConversation() {

    document.getElementById("chatBox").innerHTML = "";

}

renderHistory();