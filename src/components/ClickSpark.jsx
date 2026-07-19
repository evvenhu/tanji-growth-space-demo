import { useCallback, useEffect, useRef } from "react";
import "./ClickSpark.css";

function ClickSpark({
  children,
  className = "",
  disabled = false,
  sparkColor = "#cf6d57",
  sparkSize = 7,
  sparkRadius = 18,
  sparkCount = 7,
  duration = 420,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const animationRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedMotionRef.current = media.matches;
    };
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return undefined;

    function resizeCanvas() {
      const { width, height } = parent.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(parent);
    resizeCanvas();
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  }, []);

  const draw = useCallback((timestamp) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      animationRef.current = null;
      return;
    }

    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    sparksRef.current = sparksRef.current.filter((spark) => {
      const progress = (timestamp - spark.startedAt) / duration;
      if (progress >= 1) return false;
      const eased = 1 - (1 - progress) * (1 - progress);
      const distance = eased * sparkRadius;
      const lineLength = sparkSize * (1 - eased);
      const x1 = spark.x + distance * Math.cos(spark.angle);
      const y1 = spark.y + distance * Math.sin(spark.angle);
      const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
      const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

      context.globalAlpha = 1 - progress;
      context.strokeStyle = sparkColor;
      context.lineWidth = 1.5;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.stroke();
      return true;
    });
    context.globalAlpha = 1;

    if (sparksRef.current.length) {
      animationRef.current = requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      animationRef.current = null;
    }
  }, [duration, sparkColor, sparkRadius, sparkSize]);

  function handleClick(event) {
    if (disabled || reducedMotionRef.current || event.detail === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const startedAt = performance.now();

    sparksRef.current.push(...Array.from({ length: sparkCount }, (_, index) => ({
      x,
      y,
      angle: (Math.PI * 2 * index) / sparkCount,
      startedAt,
    })));

    if (!animationRef.current) animationRef.current = requestAnimationFrame(draw);
  }

  return (
    <div className={`rb-click-spark ${className}`} onClick={handleClick}>
      <canvas ref={canvasRef} className="rb-click-spark-canvas" aria-hidden="true" />
      {children}
    </div>
  );
}

export default ClickSpark;
