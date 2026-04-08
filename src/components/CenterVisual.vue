<template>
    <div class="main-two">
        <div class="one">
            <div id="chart-left-1" class="sub-chart"></div>
            <div id="chart-left-2" class="sub-chart"></div>
        </div>

        <div class="two">
        </div>

        <div class="three">
            <div id="chart-right-1" class="sub-chart"></div>
            <div id="chart-right-2" class="sub-chart"></div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts/core';
import { BarChart, LineChart, PieChart, RadarChart } from 'echarts/charts';
import {
    TitleComponent,
    TooltipComponent,
    GridComponent,
    LegendComponent
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
    TitleComponent, TooltipComponent, GridComponent, LegendComponent,
    BarChart, LineChart, PieChart, RadarChart, CanvasRenderer
]);

export default {
    name: 'CenterVisual',
    mounted() {
        // 关键：在这里初始化，此时 DOM 才存在
        this.initAllCharts();
    },
    methods: {
        initAllCharts() {
            // 1. 左上：折线图
            const charLeft1 = echarts.init(document.getElementById('chart-left-1'));
            charLeft1.setOption({
                title: { text: '销量趋势', textStyle: { fontSize: 14 } },
                xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
                yAxis: { type: 'value' },
                series: [{ data: [150, 230, 224], type: 'line', smooth: true }]
            });

            // 2. 左下：饼图
            const charLeft2 = echarts.init(document.getElementById('chart-left-2'));
            charLeft2.setOption({
                series: [{
                    type: 'pie',
                    radius: ['40%', '70%'],
                    data: [{ value: 1048, name: 'A' }, { value: 735, name: 'B' }]
                }]
            });
            const charRight1 = echarts.init(document.getElementById('chart-right-1'));
            charRight1.setOption({
                title: {
                    text: 'World Population'
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {},
                xAxis: {
                    type: 'value',
                    boundaryGap: [0, 0.01]
                },
                yAxis: {
                    type: 'category',
                    data: ['Brazil', 'Indonesia', 'USA', 'India', 'China', 'World']
                },
                series: [
                    {
                        name: '2011',
                        type: 'bar',
                        data: [18203, 23489, 29034, 104970, 131744, 630230]
                    },
                    {
                        name: '2012',
                        type: 'bar',
                        data: [19325, 23438, 31000, 121594, 134141, 681807]
                    }
                ]
            });
            const charRight2 = echarts.init(document.getElementById('chart-right-2'));
            charRight2.setOption({
                title: {
                    text: 'Basic Radar Chart'
                },
                legend: {
                    data: ['Allocated Budget', 'Actual Spending']
                },
                radar: {
                    // shape: 'circle',
                    indicator: [
                        { name: 'Sales', max: 6500 },
                        { name: 'Administration', max: 16000 },
                        { name: 'Information Technology', max: 30000 },
                        { name: 'Customer Support', max: 38000 },
                        { name: 'Development', max: 52000 },
                        { name: 'Marketing', max: 25000 }
                    ]
                },
                series: [
                    {
                        name: 'Budget vs spending',
                        type: 'radar',
                        data: [
                            {
                                value: [4200, 3000, 20000, 35000, 50000, 18000],
                                name: 'Allocated Budget'
                            },
                            {
                                value: [5000, 14000, 28000, 26000, 42000, 21000],
                                name: 'Actual Spending'
                            }
                        ]
                    }
                ]
            });

            // 右侧图表以此类推... (id 对应 chart-right-1 和 chart-right-2)
        }
    }
}
</script>

<style scoped>
.main-two {
    display: flex;
    padding: 20px;
    width: 100%;
    height: 600px;
    gap: 20px;
    box-sizing: border-box;
}

.one,
.three {
    flex: 3;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.two {
    flex: 4;
    background-image: url('@/assets/img/beijing.jpg');
    background-size: cover;
    background-position: center;
    border-radius: 12px;
}

.sub-chart {
    flex: 1;
    /* 平分高度 */
    background-color: #fff;
    border-radius: 8px;
    padding: 10px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
</style>