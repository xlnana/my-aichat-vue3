<template>
    <div class="side">
        <el-menu default-active="/index/main" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose"
            :default-openeds="['1']" router>
           <el-menu-item index="/index/main" >
                <el-icon>
                    <Location />
                </el-icon>
                <span>首页</span>
            </el-menu-item>

            <el-menu-item index="/index/user">
                <el-icon>
                    <Menu />
                </el-icon>
                <span>用户管理</span>
            </el-menu-item>
            <el-menu-item index="/index/chat">
                <el-icon>
                    <Menu />
                </el-icon>
                <span>聊天界面</span>
            </el-menu-item>

            <el-menu-item index="/index/data">
                <el-icon>
                    <Document />
                </el-icon>
                <span>数据分析</span>
            </el-menu-item>
            <el-menu-item index="/index/setting">
                <el-icon>
                    <Setting />
                </el-icon>
                <span>系统设置</span>
            </el-menu-item>
        </el-menu>
    </div>
</template>

<script setup>
import router from '@/router'
import {
    Document,
    Menu,
    Location,
    Setting,
} from '@element-plus/icons-vue'

// 纯JS，无TS类型
const handleOpen = (key, keyPath) => {
    console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
    console.log(key, keyPath)
}

// const gomain = () => {
//     router.push('/main')
// }
</script>

<style scoped>
/* 关键：给侧边栏固定宽度+高度，占满父容器 */
.side {
    width: 200px;
    /* 固定侧边栏宽度 */
    height: 100%;
    /* 占满父容器高度 */
    background:linear-gradient(to bottom, #f0f0f0, #B0E0E6);
}

/* 关键：强制el-menu垂直布局，占满侧边栏 */
.el-menu-vertical-demo {
    height: 100%;
    border-right: none;
    background: linear-gradient(to bottom, #f0f0f0, #B0E0E6);
    
}
</style>