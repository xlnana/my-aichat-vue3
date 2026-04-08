<template>

    <el-space wrap style="width: 100%;">
        <el-card class="box-card" style="width: 100%">

            <!-- 你用户管理的所有内容放这里 -->
            <div class="user">
                <div class="head">

                    <div class="head-one">
                        <ul>
                            <li>商品/商品360 >>></li>
                            <li class="one-one">用户管理</li>
                        </ul>
                        <div class="head-two">
                            猫猫店铺
                            <span class="two-one">高级版</span>
                            <span class="two-two">切换店铺</span>
                        </div>
                        <div class="head-three">
                            商品检测
                            <span class="three-one">最近检测时间：2023-10-01</span>
                            <span class="three-two">检测到你的店铺存在风险，请及时检测!!!</span>
                            <span class="three-three">
                                <button>商品处理记录</button>
                                <button>立即检测</button>
                            </span>
                            <div class="head-four">
                                <ul>
                                    <li class="four-one">价格风险
                                        <span class="four-tu"></span>
                                    </li>
                                    <li>12
                                        <span>高风险</span>
                                    </li>
                                    <li>2
                                        <span>中风险</span>
                                    </li>
                                    <li>32
                                        <span>低风险</span>
                                    </li>
                                </ul>
                            </div>

                        </div>

                    </div>
                </div>
                <div class="head-five">
                    <span>1.新上架的商品风险会及时检测和更新，为商品的安全保障护航</span>
                    <span>2.全部商品检测请点击【开始检测】按钮，一个自然日可以用一次</span>

                </div>
                <div class="head-six">
                    <span><a href="">价格风险(63)</a></span>
                    <span><a href="">信息风险(233)</a></span>
                </div>
                <div class="head-seven">
                    <!-- 外层容器：flex 让所有子元素横向并排 -->

                    <!-- 商品名称 -->
                    <div class="item">
                        <!-- <span class="label">商品名称</span> -->
                        <select class="select">
                            <option value="">商品名称</option>
                            <option>笔记本</option>
                            <option>手机</option>
                        </select>
                    </div>

                    <!-- 风险类型 -->
                    <div class="item">
                        <!-- <span class="label">风险类型</span> -->
                        <select class="select">
                            <option value="">风险类型</option>
                            <option>高风险</option>
                            <option>中风险</option>
                        </select>
                    </div>

                    <!-- 按钮 -->
                    <span class="btn">
                        <button class="btn reset">重置</button>
                        <button class="btn search">搜索</button>
                    </span>
                </div>
                <div class="head-eight">
                    <dv class="table-top-bar">
                        <span class="selected-count">已选中 {{ selectedCount }} </span>
                        <el-button type="primary" size="small" class="batch-btn" :disabled="selectedCount === 0">
                            批量下架
                        </el-button>
                    </dv>
                    <el-table :data="tableData" @selection-change="handleSelectionChange" border style="width: 100%">
                        <!-- 多选框 -->
                        <el-table-column type="selection" width="55" />

                        <!-- 商品名称 -->
                        <el-table-column prop="productName" label="商品名称" min-width="180" />

                        <!-- 协议名称 -->
                        <el-table-column prop="agreementName" label="协议名称" min-width="220" />

                        <!-- 风险类型 -->
                        <el-table-column prop="riskType" label="风险类型" width="180">
                            <template #default="scope">
                                <span class="risk-tag">{{ scope.row.riskType }}</span>
                            </template>
                        </el-table-column>

                        <!-- 整改建议 -->
                        <el-table-column prop="suggestion" label="整改建议" min-width="250" />

                        <!-- 操作 -->
                        <el-table-column label="操作" width="180" fixed="right">
                            <template #default="scope">
                                <el-button type="text" size="small" @click="viewDetail(scope.row)">风险详情</el-button>
                                <el-button type="text" size="small" @click="offline(scope.row)">下架</el-button>
                                <el-button type="text" size="small" @click="adjustPrice(scope.row)">调价</el-button>
                            </template>
                        </el-table-column>
                    </el-table>

                    <!-- 分页 -->
                    <div class="pagination-wrapper">
                        <el-pagination v-model:current-page="currentPage" :page-size="10" background
                            layout="total, prev, pager, next, jumper" :total="400"
                            style="justify-content: flex-end; display: flex;" />
                    </div>
                </div>
            </div>

        </el-card>
    </el-space>


</template>
<script>
import { ref, reactive } from 'vue'
export default {
    setup() {
        // 当前页码
        const currentPage = ref(1)
        // 已选中数量
        const selectedCount = ref(0)
        // 表格数据
        const tableData = reactive([
            {
                productName: '小米Air 12.5 笔记本电脑',
                agreementName: '彩云市一张网-培训省云采贸易有限公司',
                riskType: '1个SKU存在价格高风险\n2个SKU存在价格中风险',
                suggestion: '1. 商品价格存在超出市场价30%的风险，请...\n2. 商品价格存在超出市场价20%的风险，请...'
            },
            {
                productName: '小米 i5-11300H 笔记本电脑',
                agreementName: '关于滇培县--打印机-框架协议的项目-培训省云采贸易有限公司',
                riskType: '1个SKU存在价格高风险',
                suggestion: '1. 商品价格存在超出市场价30%的风险，请...'
            },
            {
                productName: '格之格NT-CC337C 硒鼓 标准版',
                agreementName: '彩云市一张网-培训省云采贸易有限公司',
                riskType: '1个SKU存在价格高风险',
                suggestion: '1. 商品价格存在超出市场价30%的风险，请...'
            },
            {
                productName: '惠普 i5-11300H 笔记本电脑',
                agreementName: '彩云市一张网-培训省云采贸易有限公司',
                riskType: '1个SKU存在价格高风险\n2个SKU存在价格中风险',
                suggestion: '1. 商品价格存在超出市场价30%的风险，请...'
            }
        ])

        // 监听选中变化
        const handleSelectionChange = (val) => {
            selectedCount.value = val.length
        }

        // 风险详情
        const viewDetail = (row) => {
            console.log('查看详情', row)
        }

        // 下架
        const offline = (row) => {
            console.log('下架', row)
        }

        // 调价
        const adjustPrice = (row) => {
            console.log('调价', row)
        }

        return {
            currentPage,
            selectedCount,
            tableData,
            handleSelectionChange,
            viewDetail,
            offline,
            adjustPrice
        }
    }
}
</script>

<style>
/* 修正后的样式 */
.page {
    width: 100%;
    min-height: 100vh;
    background: #f5f5f5;
    padding: 20px;
}

.head {
    min-height: 60px;
    height: auto;
    display: flex;
    line-height: 60px;
    /* background-color: #f5f5f5; */
    /* padding: 0 20px; */
    /* 移除.head的flex和space-between，它只需要做容器 */
    border-radius: 20px;
    border-bottom: 1px solid #eee;
}

.head-one {
    width: 100%;
    /* background-color: palegoldenrod; */
    background: linear-gradient(to right, #fdfdfd, #B0E0E6);
}

.head-one ul {
    display: flex;
    /* 强制覆盖其它样式 */
    justify-content: space-between;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
    box-sizing: border-box;
    /* 避免 padding/border 影响宽度 */
}

.one-one {
    padding-left: 900px;
    /* 将最后一个 li 推到右边 */
}

/* .head-two{
    background: linear-gradient(to right, #fdfdfd, #B0E0E6);
} */
.head-two .two-one {
    margin-left: 10px;
    color: #fff;
    font-size: 12px;
    padding: 2px 6px;
    background-color: #B0E0E6;

    border-radius: 4px;
}

.head-two .two-two {
    margin-left: 1100px;
    color: black;
    font-size: 14px;
    padding: 2px 6px;
    /* background-color: #B0E0E6; */

    border-radius: 4px solid #0A818F;
}

.head-three {
    color: #333;
    font-size: 16px;
    font-weight: 500;
    background-color: #F5FAFB;
    width: 100%;
    /* height: 200px; */
    border-radius: 20px;
}

.head-three .three-one {
    /* display: block; */
    margin: 10px;
    font-size: 14px;
    color: #B4BCC4;
}

.head-three .three-two {
    margin-left: 500px;
    font-size: 14px;
    color: #727989;
}

.head-three .three-three button {
    margin-left: 20px;
    font-size: 12px;
    width: 100px;
    height: 30px;
    background-color: #B0E0E6;
    border: none;
    border-radius: 10px;
}

.head-four ul {
    width: 500px;
    display: flex;
    margin-left: 30px;
    padding: 0;
    list-style: none;
    gap: 5px;
    /* height: 100px; */
}

.head-four ul li {
    /* color: #B0E0E6; */
    font-size: 16px;
    font-weight: 500;
    /* height: 100px; */
}

.head-four ul .four-one {
    /* width: 100px;
  height: 80px; */
    /* background-color: #B0E0E6;
     */
    font-size: 22px;
    font-weight: 700;
}

.head-four ul li span {
    display: block;
    width: 50px;
    height: 50px;
}

.head-four ul li span.four-tu {
    /* background-color: #B0E0E6; */
    /* border-radius: 50%; */
    background-image: url('@/assets/img/anquan.png');
    background-size: cover;
    background-position: center;

}

.head-five {
    background-color: #CFECEF;
    width: 100%;
    /* height: 100px; */
    margin-top: 20px;
    border-radius: 10px;
    height: 50px;
}

.head-five span {
    display: flex;
    display: block;
    gap: 5px;
    height: 30px;
    font-size: 14px;
    font-weight: 400;

}

.head-six {
    margin-top: 20px;
    display: flex;
    /* gap: 2px; */
    width: 300px;
    height: 50px;
}

a {
    color: #333;
    text-decoration: none;
}

/* 鼠标放上去：浅蓝色 */
a:hover {
    color: #66b1ff;
}

/* 点击激活后：变成蓝色（你要的效果） */
a:active,
a.active {
    color: #409EFF !important;
    font-weight: 500;
}

.head-seven {
    display: flex;
    gap: 10px;
    height: 50px;
}

.head-seven .item {
    width: 150px;
    height: 40px;

}

.head-seven .item .select {
    width: 150px;
    height: 40px;
    border-radius: 5px;
    color: #0A818F;
    border: 1px solid #0A818F;
}

.head-seven button {
    width: 50px;
    height: 30px;
    text-align: center;
    line-height: 30px;
    background-color: #CFECEF;
    border: none;
    border-radius: 10px;
}
.head-seven .btn {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    /* border: 1px solid #0A818F; */
    text-align: center;
}
.head-eight {
    height: 500px;
}
.head-eight .table-top-bar {
    height: 20px;
    display: flex;
    gap: 10px;
}
.table-top-bar .batch-btn {
    width: 50px;
    height: 20px;
}
.pagination-wrapper{
    height: 80px;
    margin-top: 20px;
}

</style>