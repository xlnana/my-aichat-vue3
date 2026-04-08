<template>
    <div class="home">
        <Header />
        <div class="home-one">
            <div class="home-two">
                <Aside />
                <router-view />
            </div>
        </div>
        <Footer />
    </div>
</template>

<script setup>
import Header from '@/layout/header/header.vue'
import Aside from '@/layout/aside/aside.vue'
import Footer from '@/layout/footer/footer.vue'
import Main from '@/components/main.vue'
</script>

<style>
/* 全局布局，严格按照你原来的结构修复 */
.home {
    display: flex;
    flex-direction: column;
    height: 100vh;
    /* 必须打开，占满屏幕高度 */
    margin: 0;
    padding: 0;
}

.header {
    height: 80px;
    background-color: paleturquoise;
    flex-shrink: 0;
    /* 防止被压缩 */
}

/* 中间区域：侧边栏+main，横向布局 */
.home-one {
    flex: 1;
    /* 占满中间剩余高度 */
    display: flex;
    flex-direction: column;
}

.home-two {
    flex: 1;
    display: flex;
    /* 关键：横向排列，侧边栏在左，main在右 */
}

/* main内容区：占满剩余宽度 */
.main {
    flex: 1;
    padding: 20px;
    background: #fff;
}

.footer {
    height: 80px;
    background-color: powderblue;
    flex-shrink: 0;
    /* 防止被压缩 */
}
</style>