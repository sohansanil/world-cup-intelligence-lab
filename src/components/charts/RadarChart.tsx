'use client';
import ReactECharts from 'echarts-for-react';

export default function RadarChart({ data, teamName }: { data: number[], teamName: string }) {
  const options = {
    radar: {
      indicator: [
        { name: 'Attack', max: 100 },
        { name: 'Defense', max: 100 },
        { name: 'Consistency', max: 100 },
        { name: 'History', max: 100 },
        { name: 'Success', max: 100 }
      ],
      axisName: { color: '#1B2A4A', fontFamily: 'Inter', fontWeight: 600 },
      splitArea: { areaStyle: { color: ['transparent'] } },
      splitLine: { lineStyle: { color: '#E2E6EF' } },
      axisLine: { lineStyle: { color: '#E2E6EF' } }
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: data && data.length > 0 ? data : [95, 82, 88, 100, 100],
            name: teamName || 'Brazil',
            itemStyle: { color: '#C9A227' },
            areaStyle: { color: 'rgba(201, 162, 39, 0.2)' },
            lineStyle: { width: 2 }
          }
        ]
      }
    ],
    tooltip: {
      trigger: 'item',
      backgroundColor: '#1B2A4A',
      textStyle: { color: '#F0F4FF', fontFamily: 'Inter' },
      borderWidth: 0
    }
  };

  return <ReactECharts option={options} style={{ height: '350px', width: '100%' }} />;
}
