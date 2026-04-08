<template>
    <el-space wrap style="width: 100%;">
        <el-card class="box-card" style="width: 100%">

            <div class="data">
                <div class="data-one">
                    <span class="one-one">房源数据分析</span>
                    <span>
                        <ul>
                            <li>本周记录</li>
                            <li>本月记录</li>
                            <li>更新日期：</li>
                            <li>2026.4.10</li>
                        </ul>
                    </span>
                </div>

            </div>
            <div class="data-two">
                <div class="two-one">
                    <span class="two-one-one">全部房源入住统计：
                        <span>全市房源</span>
                    </span>
                    <div id="main" style="width: 100%; height: 230px;"></div>
                </div>

                <!-- two-two 盒子：放折线图 -->
                <div class="two-two">
                    <!-- 新增：折线图容器 -->
                    <div id="lineChart" style="width: 900px; height: 300px;"></div>
                </div>
            </div>
               <div class="data-three">
                <div class="data-one">
                    <span class="one-one">用户数据分析</span>
                    <span>
                        <ul>
                            <li>本周记录</li>
                            <li>本月记录</li>
                            <li>更新日期：</li>
                            <li>2026.4.10</li>
                        </ul>
                    </span>
                </div>
               </div>
               <div class="data-four">
                <div class="four-one">
                   <div id="shiming" style="width: 100%; height: 300px;"></div>
                </div>
                    
               

                <!-- two-two 盒子：放折线图 -->
                <div class="four-two">
                    <!-- 新增：折线图容器 -->
                    <div id="liChart" style="width: 800px; height: 300px;"></div>
                </div>
            </div>

            
        </el-card>
    </el-space>
</template>

<script>
import * as echarts from 'echarts/core';
import { PieChart, LineChart, BarChart } from 'echarts/charts';
import {
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LegendComponent
} from 'echarts/components';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LegendComponent,
    PieChart,
    LineChart,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
    BarChart
]);

export default {
    mounted() {
        // ========== 1. 饼图（原有，不动） ==========
        const chartDom = document.getElementById('main');
        const myChart = echarts.init(chartDom);
        const option = {
            tooltip: { trigger: 'item' },
            legend: { top: '5%', left: 'center' },
            series: [{
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
                label: { show: false, position: 'center' },
                emphasis: { label: { show: true, fontSize: 24, fontWeight: 'bold' } },
                labelLine: { show: false },
                data: [
                    { value: 1048, name: 'Search Engine' },
                    { value: 735, name: 'Direct' },
                    { value: 580, name: 'Email' },
                    { value: 484, name: 'Union Ads' },
                    { value: 300, name: 'Video Ads' }
                ]
            }]
        };
        myChart.setOption(option);

        // ========== 2. 新增：折线图（放到 two-two） ==========
        const lineChartDom = document.getElementById('lineChart');
        const lineChart = echarts.init(lineChartDom);
        const lineOption = {
            title: { text: 'Stacked Line' },
            tooltip: { trigger: 'axis' },
            legend: { data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'] },
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
            xAxis: { type: 'category', boundaryGap: false, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
            yAxis: { type: 'value' },
            series: [
                { name: 'Email', type: 'line', stack: 'Total', data: [120, 132, 101, 134, 90, 230, 210] },
                { name: 'Union Ads', type: 'line', stack: 'Total', data: [220, 182, 191, 234, 290, 330, 310] },
                { name: 'Video Ads', type: 'line', stack: 'Total', data: [150, 232, 201, 154, 190, 330, 410] },
                { name: 'Direct', type: 'line', stack: 'Total', data: [320, 332, 301, 334, 390, 330, 320] },
                { name: 'Search Engine', type: 'line', stack: 'Total', data: [820, 932, 901, 934, 1290, 1330, 1320] }
            ]
        };
        lineChart.setOption(lineOption);

        const BarChart = document.getElementById('shiming');
        const BChart = echarts.init(BarChart);
        const BarOption = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            legend: {},
            xAxis: [
                {
                    type: 'category',
                    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
                }
            ],
            yAxis: [
                {
                    type: 'value'
                }
            ],
            series: [
                {
                    name: 'Direct',
                    type: 'bar',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [320, 332, 301, 334, 390, 330, 320]
                },
                {
                    name: 'Email',
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [120, 132, 101, 134, 90, 230, 210]
                },
                {
                    name: 'Union Ads',
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [220, 182, 191, 234, 290, 330, 310]
                },
                {
                    name: 'Video Ads',
                    type: 'bar',
                    stack: 'Ad',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [150, 232, 201, 154, 190, 330, 410]
                },
                {
                    name: 'Search Engine',
                    type: 'bar',
                    data: [862, 1018, 964, 1026, 1679, 1600, 1570],
                    emphasis: {
                        focus: 'series'
                    },
                    markLine: {
                        lineStyle: {
                            type: 'dashed'
                        },
                        data: [[{ type: 'min' }, { type: 'max' }]]
                    }
                },
                {
                    name: 'Baidu',
                    type: 'bar',
                    barWidth: 5,
                    stack: 'Search Engine',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [620, 732, 701, 734, 1090, 1130, 1120]
                },
                {
                    name: 'Google',
                    type: 'bar',
                    stack: 'Search Engine',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [120, 132, 101, 134, 290, 230, 220]
                },
                {
                    name: 'Bing',
                    type: 'bar',
                    stack: 'Search Engine',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [60, 72, 71, 74, 190, 130, 110]
                },
                {
                    name: 'Others',
                    type: 'bar',
                    stack: 'Search Engine',
                    emphasis: {
                        focus: 'series'
                    },
                    data: [62, 82, 91, 84, 109, 110, 120]
                }
            ]
        };
        BChart.setOption(BarOption);
        const liChart= document.getElementById('liChart');
        const lChart = echarts.init(liChart);
        const LiOption = {
            title: { text: 'Stacked Line' },
            tooltip: { trigger: 'axis' },
            legend: { data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'] },
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
            xAxis: { type: 'category', boundaryGap: false, data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
            yAxis: { type: 'value' },
            series: [
                { name: 'Email', type: 'line', stack: 'Total', data: [120, 132, 101, 134, 90, 230, 210] },
                { name: 'Union Ads', type: 'line', stack: 'Total', data: [220, 182, 191, 234, 290, 330, 310] },
                { name: 'Video Ads', type: 'line', stack: 'Total', data: [150, 232, 201, 154, 190, 330, 410] },
                { name: 'Direct', type: 'line', stack: 'Total', data: [320, 332, 301, 334, 390, 330, 320] },
                { name: 'Search Engine', type: 'line', stack: 'Total', data: [820, 932, 901, 934, 1290, 1330, 1320] }
            ]
        };
        lChart.setOption(LiOption);
        // 自适应
        window.addEventListener('resize', () => {
            myChart.resize();
            lineChart.resize();
        });
    }
};
</script>

<style scoped>
ul {
    margin: 0;
    padding: 0;
    list-style: none;
}

.data {
    display: flex;
    height: 50px;
}

.data-one {
    display: flex;
    width: 100%;
    height: 50px;
    /* background-color: #ECEFF0; */
}

.data-one span {
    justify-content: space-between;
    width: 300px;
}

.data-one .one-one {
    width: 1000px;
}

.data-one span ul {
    display: flex;
    gap: 1px;
    font-size: 14px;
}

.data-one span ul li {
    text-align: center;
    padding: 0;
}

.data-two {
    display: flex;
    flex: 1;
    height: 300px;
}

.data-two .two-one {
    width: 400px;
    height: 300px;
    /* background-color: #ECEFF0; */
}

.data-two .two-one .two-one-one {
    display: inline-block;
    width: 400px;
    height: 70px;
    line-height: 40px;
    border-bottom: 1px solid gray;
}

.two-one-one span {
    display: inline-block;
    font-size: 14px;
    margin-bottom: 5px;
}

.two-two {
    margin-left: 10px;
    height: 300px;
}
.data-three {
    margin-top: 20px;
    height: 50px;
    /* background-color: #ECEFF0; */
}
.data-four {
    display: flex;
}
.data-four .four-one {
    width: 900px;
    height: 400px;
}
</style>