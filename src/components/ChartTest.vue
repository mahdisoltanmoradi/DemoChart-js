<script lang="ts" setup>
import { Chart, registerables } from 'chart.js'
import zoomPlugin from 'chartjs-plugin-zoom'
import { ref } from 'vue'
import { Line } from 'vue-chartjs'
Chart.register(...registerables, zoomPlugin)

const generateRandomData = (length) => Array.from({ length }, () => Math.random() * 100)

const numberOfLines = 40
const dataLength = 50

const chartData = ref({
  labels: Array.from({ length: dataLength }, (_, i) => i),
  datasets: Array.from({ length: numberOfLines }, (_, i) => ({
    label: `خط ${i + 1}`,
    backgroundColor: `hsl(${i * 9}, 70%, 50%)`,
    borderColor: `hsl(${i * 9}, 70%, 50%)`,
    data: generateRandomData(dataLength),
    fill: false,
    pointRadius: 0.5,
    pointHoverRadius: 1,
    borderWidth: 1.5,
    tension: 0,
    spanGaps: true,
    parsing: true,
    borderDash: i % 2 === 0 ? [5, 5] : [],
  })),
})

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: true,
  animation: false,
  plugins: {
    zoom: {
      pan: {
        enabled: true,
        mode: 'x',
      },
      zoom: {
        wheel: {
          enabled: true,
        },
        pinch: {
          enabled: true,
        },
        mode: 'x',
      },
    },
  },
  scales: {
    x: {
      min: 0,
      max: 100,
    },
    y: {
      min: 0,
      max: 100,
    },
  },
})

const chartRef = ref(null)

const chartKey = ref(0)

const updateChart = () => {
  const dataLength = 3600
  chartData.value.datasets.forEach((dataset) => {
    dataset.data = Array.from({ length: dataLength }, () => Math.random() * 100)
  })
  chartData.value.labels = Array.from({ length: dataLength }, (_, i) => i)
  chartKey.value++
}
</script>

<template>
  <div class="">
    <h2>ChartJS</h2>
    <button class="button_update" @click="updateChart">Update Chart</button>
    <Line class="chart" :data="chartData" :options="chartOptions" ref="chartRef" :key="chartKey" />
  </div>
</template>

<style scoped>
.button_update {
  color: rgb(0, 0, 0);
  background: rgb(56, 124, 139);
}

.chart {
  width: 100%;
  height: 500px;
  overflow: hidden;
  position: relative;
  padding: 20px;
  margin-top: 20px;
}
</style>
