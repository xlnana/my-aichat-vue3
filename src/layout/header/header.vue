<template>
    <div class="header">
        <span class="header-title">AI后台系统</span>
        <div class="header-right">
            <ul class="nav-list">
                <li>首页</li>
                <li>用户管理</li>
                <li>内容管理</li>
                <li>系统设置</li>
                <li>帮助中心</li>
            </ul>
        </div>
    </div>
</template>

<script setup>
</script>

<style scoped>
/* 父容器：flex 布局，占满屏幕宽度 */
.header {
    display: flex;
    align-items: center;
    height: 80px;
    /* background-color: powderblue; */
    width: 100%;
    box-sizing: border-box;
}

/* 左侧标题：固定200px宽 */
.header-title {
    width: 200px;
    text-align: center;
    line-height: 80px;
    font-size: 18px;
    font-weight: 500;
}

/* 右侧容器：占满剩余宽度 */
.header-right {
    /* flex: 1; */
    display: flex;
    align-items: center;
}

/* 导航列表：flex横向排列，清除默认样式 */
.nav-list {
    display: flex;
    gap: 5px; /* 导航项之间的间距 */
    /* 合理间距，不挤不松 */
    list-style: none;
    margin: 0;
    padding: 0;
    font-size: 18px;
    font-weight: 500;
    color: #333;
}

/* 列表项：不写死宽度，自适应文字长度 */
.nav-list li {
    line-height: 80px;
    white-space: nowrap;
    /* 关键：强制文字不换行，永远横向显示 */
    cursor: pointer;
    padding: 0 10px;
}
</style>