<template>
  <div class="chat-box">
    <h1>聊天界面</h1>

    <div class="messages" ref="chatBox">
      <div v-for="(item, index) in messages" :key="index" :class="['message', item.role]">
        <div class="bubble">
          {{ item.content }}
        </div>
      </div>
    </div>

    <div class="chat">
      <input v-model="msg" @keyup.enter="addMsg" />
      <button @click="addMsg" :disabled="loading">添加</button>
    </div>
  </div>

</template>


<script setup>
import { ref, nextTick } from 'vue'
const msg = ref('')
const chatBox = ref(null)
const loading = ref(false)
async function addMsg() {
  if (!msg.value.trim()) return
  if (loading.value) return

  loading.value = true

  const userText = msg.value

  messages.value.push({
    role: 'user',
    content: userText
  })

  msg.value = ''
  scrollToBottom()

  // AI占位
  messages.value.push({
    role: 'ai',
    content: '思考中...'
  })

  scrollToBottom()

  try {
    const res = await fetch('http://localhost:3000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userText })
    })

    const data = await res.json()

    messages.value[messages.value.length - 1].content = data.reply
  } 
  catch (err) {
    messages.value[messages.value.length - 1].content = '请求失败'
  }

  loading.value = false
  scrollToBottom()
}

function scrollToBottom() {
  nextTick(() => {
    if (chatBox.value) {
      chatBox.value.scrollTop = chatBox.value.scrollHeight
    }
  })
}

const messages = ref([
  { role: 'ai', content: '你好呀，有什么可以帮助你的吗？' },
  { role: 'user', content: '你好，请问今天天气怎么样？' },
  { role: 'ai', content: '今天天气很不错' },
  { role: 'user', content: '适合出行吗' },
  { role: 'ai', content: '今天天气晴朗，适合出行！' },
  { role: 'user', content: '太好了，谢谢！' }
])



</script>

<style>
.one {
  display: flex;
  width: 100%;
  /* height: 810px; */
  justify-content: space-evenly;
}

.chat-box {
  display: flex;
  justify-content: center;
  width: 500px;
  /* height: 800px; */
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  flex-direction: column;
  /* flex-direction: column; */
  background-color: palegoldenrod;
  box-sizing: border-box;
  overflow-y: auto;
  margin: auto;
}

.chat {
  display: flex;
  width: 100%;
  font-size: 14px;
  height: 30px;
  flex-wrap: nowrap;
  gap: 4px;
  /* flex-direction: column-reverse; */
  margin-top: auto;
  align-content: center;
  overflow-y: auto;
}

.chat input {
  flex: 1;
  height: 100%;
  border: 1px solid paleturquoise;
}

.chat button {
  height: 100%;
  color: peru;
  border: 1px solid paleturquoise;
}

.message {
  display: flex;
  margin: 6px 0;
  flex: 1;
  overflow-y: auto;

}

.message.user {
  justify-content: flex-end;
}

.message.ai {
  justify-content: flex-start;
}

.bubble {
  padding: 10px;
  border-radius: 10px;
  max-width: 60%;
}

.user .bubble {
  background: #409eff;
  color: #fff;
}

.ai .bubble {
  background: #eee;
}
</style>