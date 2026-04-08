<template>
    <div class="messages" ref="chatBox">
        <div v-for="(item, index) in messages" :key="index" :class="['message', item.role]">
            <div class="bubble">
                {{ item.content }}
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps(['messages'])
</script>

<style scoped>
.messages {
    display: flex;
    flex-direction: column;
    /* 确保消息从上往下排 */
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #f9f9f9;
}

/* 新增：这是关键的包裹层 */
.message {
    display: flex;
    width: 100%;
    margin: 8px 0;
}

/* 核心：由父层决定对齐方向 */
.message.user {
    justify-content: flex-end;
    /* 用户消息往右推 */
}

.message.ai {
    justify-content: flex-start;
    /* AI 消息往左推 */
}

.bubble {
    padding: 12px 16px;
    border-radius: 12px;
    max-width: 60%;
    width: fit-content;
    /* 宽度随内容变化 */
    line-height: 1;
    word-break: break-all;
}

/* 装饰样式：只管颜色和圆角 */
.user .bubble {
    background: #409eff;
    color: #fff;
    border-bottom-right-radius: 2px;
}

.ai .bubble {
    background: #fff;
    color: #333;
    border-bottom-left-radius: 2px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}
</style>