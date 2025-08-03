<script lang="ts" setup>
import { ref } from 'vue'
import VueECharts from 'vue-echarts'

import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
  DataZoomComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
  DataZoomComponent,
  CanvasRenderer,
])

// تولید داده‌های تصادفی
const generateRandomData = (length: number) => Array.from({ length }, () => Math.random() * 100)

const numberOfLines = 40
const dataLength = 50

const chartData = ref({
  labels: Array.from({ length: dataLength }, (_, i) => i),
  datasets: Array.from({ length: numberOfLines }, (_, i) => ({
    label: `خط ${i + 1}`,
    backgroundColor: `hsl(${i * 9}, 70%, 50%)`,
    borderColor: `hsl(${i * 9}, 70%, 50%)`,
    data: generateRandomData(dataLength),
    borderWidth: 1.5,
    itemStyle: {
      borderColor: `hsl(${i * 9}, 70%, 50%)`,
      lineStyle: { type: i % 2 === 0 ? 'dashed' : 'solid' },
    },
  })),
})

const chartOptions = ref({
  title: {
    text: 'چارت با ECharts',
  },
  tooltip: {
    trigger: 'axis',
  },
  legend: {
    data: chartData.value.datasets.map((dataset) => dataset.label),
  },
  grid: {
    top: '10%',
    left: '10%',
    right: '10%',
    bottom: '10%',
  },
  xAxis: {
    type: 'category',
    data: chartData.value.labels,
  },
  yAxis: {
    type: 'value',
  },
  series: chartData.value.datasets.map((dataset) => ({
    name: dataset.label,
    type: 'line',
    data: dataset.data,
    smooth: true,
    lineStyle: dataset.itemStyle.lineStyle,
    itemStyle: {
      color: dataset.borderColor,
    },
  })),
  dataZoom: [
    {
      type: 'inside',
      throttle: 100,
      start: 0,
      end: 100,
    },
    {
      type: 'slider',
      showDataShadow: false,
      start: 0,
      end: 100,
    },
  ],
})

const chartRef = ref(null)

const updateChart = () => {
  const dataLength = 3600
  chartData.value.datasets.forEach((dataset) => {
    dataset.data = Array.from({ length: dataLength }, () => Math.random() * 100)
  })
  chartData.value.labels = Array.from({ length: dataLength }, (_, i) => i)
}
</script>

<template>
  <div>
    <h2>ECharts</h2>
    <button @click="updateChart">Update Chart</button>
    <vue-echarts :options="chartOptions" ref="chartRef" style="height: 400px; width: 100%" />
  </div>
</template>

<style scoped>
.button_update {
  color: rgb(0, 0, 0);
  background: rgb(56, 124, 139);
}
</style>
