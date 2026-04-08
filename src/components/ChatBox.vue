<template>
    <div class="chat-box">
        <h1>聊天界面</h1>

        <!-- 消息列表子组件 -->
        <ChatMessageList :messages="messages" ref="chatBox" />

        <!-- 输入框子组件 -->
        <ChatInput :loading="loading" @send="addMsg" />
    </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import ChatMessageList from './MessageList.vue'//引入两个子组件
import ChatInput from './InputBox.vue'

const chatBox = ref(null)
const loading = ref(false)
const messages = ref([
    { role: 'ai', content: '你好！有什么可以帮你的吗？' }
])

// 发送消息
async function addMsg(userText) {
    if (loading.value) return
    loading.value = true

    // 加入用户消息
    messages.value.push({ role: 'user', content: userText })
    scrollToBottom()

    // AI 占位
    messages.value.push({ role: 'ai', content: '思考中...' })
    scrollToBottom()

    try {
        const res = await fetch('http://localhost:3000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userText })
        })
        const data = await res.json()
        messages.value[messages.value.length - 1].content = data.reply
    } catch (err) {
        messages.value[messages.value.length - 1].content = '请求失败'
    }
    if (messages.value.length > 20) {
        alert('消息过多，已清除')
        messages.value = []
    }
    loading.value = false
    scrollToBottom()
}

// 滚动到底部
function scrollToBottom() {
    nextTick(() => {
        if (chatBox.value && chatBox.value.$refs.chatBox) {
            const el = chatBox.value.$refs.chatBox
            el.scrollTop = el.scrollHeight
        }
    })
}
</script>

<style scoped>
.chat-box {
    /* 核心修改：去掉固定的 500px，改为 100% 并让 flex 撑满 */
    width: 100%;
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    /* 背景色建议改为白色或浅灰，显得更现代 */
    background-color: #ffffff;
    box-sizing: border-box;
    padding: 20px;
    /* 去掉之前的 margin-left */
    margin: 0;
}

.chat-box h1 {
    text-align: center;
    color: #333;
    height: 40px;
    margin-bottom: 10px;
}
</style>