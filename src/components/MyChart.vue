<template>
    <div ref="chartRef" :style="{ width: '100%', height: height }"></div>
</template>

<script setup>
import { onMounted, ref, onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';

// 接收父组件传来的数据,接口声明
const props = defineProps({
    chartData: Array,    //接收父组件传来的图表数据
    themeColor: String,   //接收父组件传来的主题颜色
    height: {
        type: String,
        default: '200px'    //高度可以选择，这里是默认的200px，可以根据需要调整或传入不同的值
    }
});

const chartRef = ref(null);
let myChart = null;

onMounted(() => {
    if (chartRef.value) {
        myChart = echarts.init(chartRef.value); //初始化图表
        const option = {
            grid: { top: '10%', bottom: '15%', left: '10%', right: '10%', containLabel: true },
            xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
            yAxis: { type: 'value' },
            series: [{
                data: props.chartData,
                type: 'bar',
                itemStyle: { color: props.themeColor }
            }]
        };
        myChart.setOption(option);  //渲染
    }
});

onBeforeUnmount(() => {
    if (myChart) myChart.dispose(); //销毁图表实例，释放资源，防止内存泄漏
});
</script>