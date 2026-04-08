<template>
    <div class="chat">
        <input v-model="msg" @keyup.enter="handleSend" :disabled="loading" placeholder="请输入消息..." />
        <button @click="handleSend" :disabled="loading || !msg.trim()">
            {{ loading ? "思考中..." : "发送" }}
        </button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const msg = ref('')

// 接收父组件的 loading 状态（props 是响应式对象，不是 ref，不需要 .value）
const props = defineProps(['loading'])

// 发送事件
const emit = defineEmits(['send'])

function handleSend() {
    // 修复：props 直接用 props.loading，不是 loading.value
    if (props.loading || !msg.value.trim()) return

    emit('send', msg.value)
    msg.value = ''
}
</script>

<style scoped>
.chat {
    display: flex;
    width: 100%;
    height: 36px;
    gap: 6px;
    margin-top: 10px;
}

.chat input {
    flex: 1;
    padding: 0 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.chat input:disabled {
    background: #f5f5f5;
    cursor: not-allowed;
}

.chat button {
    padding: 0 16px;
    background: #409eff;
    color: white;
    border: none;
    width: 30px;
    border-radius: 4px;
    cursor: pointer;
}

.chat button:disabled {
    background: #ccc;
    cursor: not-allowed;
}
</style>