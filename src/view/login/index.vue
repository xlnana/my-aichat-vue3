<template>
  <div class="one">
    <h1>待办事项：</h1>
    <h1 style="color:red;font-size:30px">我出现了吗？</h1>
    <input v-model="msg" placeholder="请输入内容：" />
    <button @click="addMsg">添加</button>
    <div style="margin-top: 20px;">
      <div v-for="(item,index) in list" :key="index">
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup>
// const msg = ref('') 
import { ref } from 'vue'
const msg = ref('')
const list = ref([])
function addMsg() {
  list.value.push(msg.value)
  msg.value = ''
}

</script>
<!-- <script>
import { ref } from 'vue'

export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Login',
  setup() {
    const msg = ref('')
    const list = ref([])

    function addMsg() {
      if (!msg.value.trim()) return
      list.value.push(msg.value)
      msg.value = ''
    }

    // 必须返回，模板才能访问
    return {
      msg,
      list,
      addMsg
    }
  }
}
</script> -->
