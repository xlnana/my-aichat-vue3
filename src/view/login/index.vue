<template>
  <div class="login">
    <div class="login-card">
      <h1 class="login-title">欢迎来到登录界面！</h1>

      <div class="form-item">
        <input type="text" v-model="loginForm.username" placeholder="请输入用户名/密码/账号" class="custom-input">
      </div>

      <div class="form-item">
        <input type="password" v-model="loginForm.password" placeholder="请输入密码" class="custom-input">
      </div>

      <div class="button-group">
        <button class="btn btn-login" @click="goHome">登录</button>
        <button class="btn btn-reg">注册</button>
      </div>

      <p class="login-footer">每一天都是新的开始</p>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue' // 引入 reactive
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus' // 引入提示框（确保你安装了element-plus）

const router = useRouter()

// 1. 定义响应式数据对象，对应两个输入框
const loginForm = reactive({
  username: '',
  password: ''
})

const goHome = () => {
  // 2. 核心逻辑：判断账号和密码是否为空
  if (!loginForm.username.trim() || !loginForm.password.trim()) {
    alert('账号或密码不能为空！') // 弹出错误提示
    return // 拦截，不执行下面的跳转
  }

  // 3. 判断密码长度（可选）
  if (loginForm.password.length < 6) {
    alert('密码至少需要6位！')
    return
  }

  // 只有上面都通过了，才会执行跳转
  router.push('/index')
}
</script>

<style scoped>
/* 你的原有样式完全不用动 */
.login {
  background-image: url('@/assets/img/beijing.jpg');
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-card {
  width: 500px;
  height: 300px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(8px);
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-title {
  margin-bottom: 20px;
  font-size: 32px;
  font-weight: 700;
  color: #4a5568;
}

.form-item {
  width: 100%;
  margin-bottom: 10px;
}

.custom-input {
  width: 100%;
  height: 50px;
  padding: 0 20px;
  border: none;
  outline: none;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 12px;
  font-size: 15px;
  color: #444;
  box-sizing: border-box;
}

.button-group {
  display: flex;
  width: 80%;
  gap: 15px;
  margin-top: 1px;
}

.btn {
  flex: 1;
  height: 48px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
}

.btn-login {
  background: #7ca8cc;
  color: white;
}

.btn-reg {
  background: rgba(255, 255, 255, 0.4);
  color: #666;
}

.login-footer {
  margin-top: 20px;
  font-size: 13px;
  color: #718096;
}
</style>