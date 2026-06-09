'use client';
import ReactECharts from 'echarts-for-react';

export default function EloChart({ years, elos }: { years: string[], elos: number[] }) {
  const options = {
    grid: { top: 40, right: 20, bottom: 40, left: 50 },
    xAxis: {
      type: 'category',
      data: years.length > 0 ? years : ['1930', '1938', '1950', '1958', '1970', '1982', '1994', '2002', '2014', '2022'],
      axisLine: { lineStyle: { color: '#E2E6EF' } },
      axisLabel: { color: '#5A6478', fontFamily: 'Inter' }
    },
    yAxis: {
      type: 'value',
      min: 1400,
      max: 2200,
      splitLine: { lineStyle: { color: '#F4F5F9' } },
      axisLabel: { color: '#5A6478', fontFamily: 'Inter' }
    },
    series: [
      {
        data: elos.length > 0 ? elos : [1500, 1650, 1850, 2050, 2150, 2100, 2080, 2160, 1980, 2140],
        type: 'line',
        smooth: true,
        lineStyle: { color: '#C9A227', width: 3 },
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: '#C9A227', borderColor: '#FFFFFF', borderWidth: 2 }
      }
    ],
    tooltip: { 
      trigger: 'axis',
      backgroundColor: '#1B2A4A',
      textStyle: { color: '#F0F4FF', fontFamily: 'Inter' },
      borderWidth: 0
    }
  };

  return <ReactECharts option={options} style={{ height: '400px', width: '100%' }} />;
}
