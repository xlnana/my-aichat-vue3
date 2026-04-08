<template>
    <div class="table-container">
        <el-tabs v-model="activeTab" class="custom-tabs">
            <el-tab-pane label="价格风险 (63)" name="price"></el-tab-pane>
            <el-tab-pane label="信息风险 (233)" name="info"></el-tab-pane>
        </el-tabs>

        <div class="search-bar">
            <el-form :inline="true" :model="searchForm">
                <el-form-item label="商品名称">
                    <el-select v-model="searchForm.name" placeholder="请选择" style="width: 200px">
                        <el-option label="笔记本" value="1" />
                    </el-select>
                </el-form-item>
                <el-form-item label="风险类型">
                    <el-select v-model="searchForm.type" placeholder="请选择" style="width: 200px">
                        <el-option label="高风险" value="high" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button @click="reset">重置</el-button>
                    <el-button type="primary" color="#409eff">搜索</el-button>
                </el-form-item>
            </el-form>
        </div>

        <div class="batch-bar">
            <span class="selected-count">已选中 2</span>
            <el-button size="small">批量下架</el-button>
        </div>

        <el-table :data="tableData" style="width: 100%" @selection-change="handleSelectionChange"
            header-cell-style="background-color: #f8f9fb; color: #666;">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="productName" label="商品名称" min-width="180" />
            <el-table-column prop="protocolName" label="协议名称" min-width="220" />
            <el-table-column label="风险类型" width="180">
                <template #default="scope">
                    <div v-for="risk in scope.row.risks" :key="risk" class="risk-text">
                        {{ risk }}
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="suggestion" label="整改建议" min-width="250" />
            <el-table-column label="操作" width="180" fixed="right">
                <template #default>
                    <el-button link type="primary">风险详情</el-button>
                    <el-button link type="primary">下架</el-button>
                    <el-button link type="warning">调价</el-button>
                </template>
            </el-table-column>
        </el-table>

        <div class="pagination-wrapper">
            <el-pagination v-model:current-page="currentPage" :page-size="10" layout="total, prev, pager, next, jumper"
                :total="400" />
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const activeTab = ref('info')
const currentPage = ref(1)

const searchForm = reactive({
    name: '',
    type: ''
})

// 模拟数据
const tableData = ref([
    {
        productName: '小米Air 12.5 笔记本电脑',
        protocolName: '彩云市一帐网-培训省云采贸易有限公司',
        risks: ['1个SKU存在价格高风险', '2个SKU存在价格中风险'],
        suggestion: '1. 商品价格存在超出市场价30%的风险...'
    },
    {
        productName: '小米 i5-11300H 笔记本电脑',
        protocolName: '关于慎塔县-打印机框架协议的项目',
        risks: ['1个SKU存在价格高风险'],
        suggestion: '1. 商品价格存在超出市场价30%的风险...'
    }
])

const handleSelectionChange = (val) => {
    console.log('选中项改变', val)
}

const reset = () => {
    searchForm.name = ''
    searchForm.type = ''
}
</script>

<style scoped>
.table-container {
    padding: 20px;
    background: #fff;
    border-radius: 8px;
}

/* 调整 Tabs 样式 */
.custom-tabs :deep(.el-tabs__item) {
    font-size: 14px;
    color: #999;
}

.custom-tabs :deep(.el-tabs__item.is-active) {
    color: #409eff;
    font-weight: bold;
}

/* 搜索栏样式 */
.search-bar {
    margin-top: 20px;
    background-color: #fff;
}

/* 批量操作 */
.batch-bar {
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    font-size: 13px;
}

.selected-count {
    margin-right: 15px;
    color: #666;
}

/* 表格文字样式 */
.risk-text {
    color: #f56c6c;
    /* 红色 */
    font-size: 12px;
    line-height: 1.6;
}

.pagination-wrapper {
    margin-top: 25px;
    display: flex;
    justify-content: flex-end;
}

/* 修改操作按钮颜色 */
.el-button--warning.is-link {
    color: #e6a23c;
}
</style>