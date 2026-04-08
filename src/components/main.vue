<template>
    <el-space wrap style="width: 100%;">
        <el-card class="box-card" style="width: 100%">

            <div class="text item first-item">
                <el-space class="inner-card-wrap" :wrap="false" :size="20">
                    <el-card v-for="item in listOne" :key="item.id" class="inner-card" shadow="hover">
                        <div class="card-content">
                            <span class="card-title">{{ item.name }}</span>
                            <div class="small-chart-container">
                                <MyChart :chartData="item.chartData" :themeColor="item.color" height="150px" />
                            </div>
                        </div>
                    </el-card>
                </el-space>

               <CenterVisual />
            </div>

            <div v-for="o in listTwo" :key="o.id" class="text item other-list">
                {{ o.name }}
            </div>
        </el-card>
    </el-space>
</template>

<script>
import MyChart from './MyChart.vue'
import CenterVisual from './CenterVisual.vue'
// import * as echarts from 'echarts';
export default {
    components: {
        MyChart,
        CenterVisual
    },
    data() {
        return {
            // 列表 2, 3, 4 的数据
            listTwo: [
                { id: 1, name: '常用功能入口' },
                { id: 2, name: '最近操作记录' },
                { id: 3, name: '系统通知公告' }
            ],
            // 核心修改：把图表配置直接写进 listOne
            listOne: [
                {
                    id: 1,
                    name: '新增用户',
                    color: '#409EFF',
                    chartData: [30, 50, 40, 70, 50, 90, 100]
                },
                {
                    id: 2,
                    name: '订单总量',
                    color: '#67C23A',
                    chartData: [20, 30, 60, 40, 50, 30, 40]
                },
                {
                    id: 3,
                    name: '今日营收',
                    color: '#E6A23C',
                    chartData: [80, 70, 60, 50, 70, 80, 90]
                },
                {
                    id: 4,
                    name: '活跃程度',
                    color: '#F56C6C',
                    chartData: [40, 45, 80, 95, 30, 50, 60]
                }
            ]
        }
    }
}
</script>

<style scoped>
.card-header {
    display: flex;
    height: 50px;
    justify-content: space-between;
    align-items: center;
}

.header {
    font-size: 18px;
    font-weight: 500;
    height: 80px;
}

/* 列表一的容器 */
.first-item {
    margin-bottom: 10px;
}

.inner-card-wrap {
    width: 100%;
    display: flex;
    height: 250px;
}

/* 小卡片样式：高度要设为自动，由内容撑开 */
.inner-card {
    flex: 1;
    border-radius: 8px;
}

.card-content {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.card-title {
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 10px;
    color: #666;
}

/* 小图表容器 */
.small-chart-container {
    width: 100%;
    height: 150px;
    /* 小卡片里的图表不需要太大 */
}

/* 其他列表项的样式 */
.other-list {
    padding: 15px 0;
    border-top: 1px solid #f0f0f0;
    color: #606266;
    font-size: 14px;
}
</style>