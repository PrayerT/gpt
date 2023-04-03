var sendButton = document.querySelector("button");
var chatLog = document.querySelector(".chat-log");

// 获取输入框中的内容
var messageInput = document.querySelector(".inpDiv");

// 添加输入框的回车键按下事件监听器
messageInput.addEventListener("keydown", function(event) {
	// 如果按下的是回车键并且没有按下 shift 键
	if (event.keyCode === 13 && !event.shiftKey) {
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

	if (message) {
		// 添加发送出去的气泡
		var sentBubble = document.createElement("div");
		sentBubble.classList.add("chat-bubble");
		sentBubble.classList.add("blue");
		sentBubble.textContent = message;
		chatLog.appendChild(sentBubble);

		// 发送给后端
		sendMessageToBackend(message);

		// 清空输入框
		messageInput.innerHTML = "";
	}
}

// 接收到消息后的回调函数
function receiveMessage(message) {
	// 添加接收到的气泡
	var receivedBubble = document.createElement("div");
	receivedBubble.classList.add("chat-bubble");
	receivedBubble.classList.add("gray");
	receivedBubble.textContent = message;
	chatLog.appendChild(receivedBubble);

	// 滚动聊天记录到底部
	chatLog.scrollTop = chatLog.scrollHeight;
}

// 发送消息给后端的函数
function sendMessageToBackend(message) {
	// 模拟发送给后端并等待回应
	setTimeout(function() {
		var response = "你发送的消息是：" + message;
		receiveMessage(response);
	}, 1000);
}

var darkModeButton = document.querySelector("#dark-mode-button");
var body = document.querySelector("body");

darkModeButton.addEventListener("click", function() {
	body.classList.toggle("dark-mode");
	darkModeButton.classList.toggle("dark-mode");
});
