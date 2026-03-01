// src/components/Chart.jsx
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const Chart = ({ option, height = '300px' }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chartInstance = echarts.init(chartRef.current);
    chartInstance.setOption(option);

    const handleResize = () => {
      chartInstance.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      chartInstance.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, [option]);

  return <div ref={chartRef} style={{ width: '100%', height }} />;
};

export default Chart;
