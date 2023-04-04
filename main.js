var sendButton = document.querySelector("button");
var chatLog = document.querySelector(".chat-log");
const API_KEY = "YOUR_OPENAI_API_KEY"; // 请将此值替换为你的 API 密钥
const API_URL = "https://api.openai.com/v1/chat/completions";

const headers = {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${API_KEY}`,
};


// 获取输入框中的内容
var messageInput = document.querySelector(".inpDiv");

// 添加输入框的回车键按下事件监听器
messageInput.addEventListener("keydown", function(event) {
	// 如果按下的是回车键并且没有按下 shift 键
	if (event.keyCode === 13 && event.shiftKey) {
		event.preventDefault(); // 阻止默认行为（即不插入回车符）
		sendMessage(); // 发送消息
	}
});

// 添加发送按钮的点击事件监听器
sendButton.addEventListener("click", function() {
	sendMessage(); // 发送消息
});

// 发送消息的函数
function sendMessage() {
	var message = messageInput.innerHTML.trim(); // 获取输入框中的内容

	// 将换行符替换为<br>标签
	message = message.replace(/\n/g, "<br>");

	if (message) {
		// 添加发送出去的气泡
		var sentBubble = document.createElement("div");
		sentBubble.classList.add("chat-bubble");
		sentBubble.classList.add("blue");
		sentBubble.innerHTML = message;
		chatLog.appendChild(sentBubble);

		// 发送给后端
		sendMessageToBackend(message);

		// 清空输入框
		messageInput.innerHTML = "";
	}
}

// 接收到消息后的回调函数
function receiveMessage(message) {
	// 将消息中的换行符替换为 <br> 标签
	message = message.replace(/\n/g, "<br>");
	
	// 添加接收到的气泡
	var receivedBubble = document.createElement("div");
	receivedBubble.classList.add("chat-bubble");
	receivedBubble.classList.add("gray");
	receivedBubble.innerHTML = message; // 使用 innerHTML 插入 HTML 内容
	chatLog.appendChild(receivedBubble);
  
	// 滚动聊天记录到底部
	chatLog.scrollTop = chatLog.scrollHeight;
  }
  

// 发送消息给后端的函数
async function sendMessageToBackend(message) {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        });

        if (response.ok) {
            const data = await response.json();
            return data.reply;
        } else {
            console.error('Error fetching chat API:', response.status, response.statusText);
            return `抱歉，出现了一些问题。错误代码：${response.status}，错误信息：${response.statusText}。请稍后再试。`;
        }
    } catch (error) {
        console.error('Error fetching chat API:', error);
        return `抱歉，出现了一些问题。错误信息：${error.message}。请稍后再试。`;
    }
}

  

var darkModeButton = document.querySelector("#dark-mode-button");
var body = document.querySelector("body");

darkModeButton.addEventListener("click", function() {
	body.classList.toggle("dark-mode");
	darkModeButton.classList.toggle("dark-mode");
	sendButton.classList.toggle("dark-mode");
	messageInput.classList.toggle("dark-mode");
});

// Placeholder 功能
function handlePlaceholder() {
	if (!messageInput.textContent.trim()) {
		messageInput.innerHTML = "<span style='color: #999;'>在此输入消息...</span>";
		messageInput.focus();
		window.getSelection().collapse(messageInput.firstChild, 0);
	}
}

function removePlaceholder() {
	if (messageInput.textContent === "在此输入消息...") {
		messageInput.innerHTML = "";
	}
}
