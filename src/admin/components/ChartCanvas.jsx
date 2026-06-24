import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Thin React wrapper around Chart.js — creates the chart on mount,
// updates it when `data`/`options` change, and destroys it on unmount.
function ChartCanvas({ type, data, options }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return undefined;

    chartRef.current = new Chart(canvasRef.current, { type, data, options });

    return () => {
      chartRef.current?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, JSON.stringify(data), JSON.stringify(options)]);

  return <canvas ref={canvasRef}></canvas>;
}

export default ChartCanvas;
