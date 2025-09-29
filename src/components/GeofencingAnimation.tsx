'use client'; // 如果使用 Next.js App Router

import { useEffect, useRef, useState } from 'react';

export default function GeofencingAnimation(props: Readonly<{ width?: number; height?: number }> = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const objectsRef = useRef<MovingObject[]>([]);
  const geofencesRef = useRef<Geofence[]>([]);
  const mapBackgroundRef = useRef<HTMLCanvasElement | null>(null);
  const [eventLog, setEventLog] = useState([
    { time: new Date().toLocaleTimeString(), message: 'Geofencing monitoring started' }
  ]);

  // 移动对象类
  class MovingObject {
    x: number;
    y: number;
    color: string;
    name: string;
    vx: number;
    vy: number;
    radius: number;
    trail: { x: number; y: number }[];
    insideGeofences: Set<any>;

    constructor(x: number, y: number, color: string, name: string) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.name = name;
      this.vx = (Math.random() - 0.5) * 3;
      this.vy = (Math.random() - 0.5) * 3;
      this.radius = 6;
      this.trail = [];
      this.insideGeofences = new Set();
    }

    update() {
      // 添加轨迹点
      this.trail.push({x: this.x, y: this.y});
      if (this.trail.length > 30) {
        this.trail.shift();
      }
      
      // 计算下一个位置
      const nextX = this.x + this.vx;
      const nextY = this.y + this.vy;
      
      // 检查下一个位置是否在边界内
      if (this.isInsideUSMap(nextX, nextY)) {
        this.x = nextX;
        this.y = nextY;
      } else {
        // 如果下一个位置超出边界，改变方向
        if (!this.isInsideUSMap(nextX, this.y)) {
          this.vx *= -1;
        }
        if (!this.isInsideUSMap(this.x, nextY)) {
          this.vy *= -1;
        }
      }
    }
    
  // 简化的边界检查 - 使用矩形区域近似
  isInsideUSMap(x: number, y: number) {
      // 基本矩形边界
      if (x < 50 || x > 850 || y < 80 || y > 500) {
        return false;
      }
      
      // 左上角切掉的部分
      if (x < 150 && y < 150) {
        return false;
      }
      
      // 左下角的凹陷
      if (x < 100 && y > 400) {
        return false;
      }
      
      // 右上角的凹陷
      if (x > 800 && y < 150) {
        return false;
      }
      
      // 右下角的凹陷
      if (x > 800 && y > 450) {
        return false;
      }
      
      return true;
    }

  draw(ctx: CanvasRenderingContext2D) {
      // 绘制轨迹
      if (this.trail.length > 1) {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        
        for (let i = 1; i < this.trail.length; i++) {
          const alpha = i / this.trail.length;
          ctx.globalAlpha = alpha * 0.5;
          
          ctx.beginPath();
          ctx.moveTo(this.trail[i-1].x, this.trail[i-1].y);
          ctx.lineTo(this.trail[i].x, this.trail[i].y);
          ctx.stroke();
        }
      }
      
      // 绘制对象
      ctx.globalAlpha = 1;
      
      // 外圈光晕
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2);
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2);
      ctx.fill();
      
      // 主体
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // 白色边框
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // 绘制对象名称
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(this.name, this.x, this.y - 15);
    }
  }

  // 地理围栏类
  class Geofence {
    x: number;
    y: number;
    radius: number;
    opacity: number;
    constructor(x: number, y: number, radius: number) {
      this.x = x;
      this.y = y;
      this.radius = radius;
      this.opacity = 0.3;
    }
    
    update() {
      // 不需要更新逻辑
    }
    
  draw(ctx: CanvasRenderingContext2D) {
      // 围栏填充区域
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // 围栏边界
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = '#c0392b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    
  contains(obj: MovingObject) {
      const dx = obj.x - this.x;
      const dy = obj.y - this.y;
      return Math.sqrt(dx * dx + dy * dy) <= this.radius;
    }
  }

  // 创建美国地图背景
  const createMapBackground = (canvas: HTMLCanvasElement) => {
    const mapCanvas = document.createElement('canvas');
    mapCanvas.width = canvas.width;
    mapCanvas.height = canvas.height;
    const mapCtx = mapCanvas.getContext('2d')!;
    
    // 深色地图背景
  const gradient = mapCtx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
  mapCtx.fillStyle = gradient;
  mapCtx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制美国本土轮廓（简化版）
  mapCtx.strokeStyle = 'rgba(127, 140, 141, 0.6)';
  mapCtx.fillStyle = 'rgba(52, 73, 94, 0.3)';
  mapCtx.lineWidth = 2;
    
    // 美国本土大致轮廓
    mapCtx.beginPath();
    // 西海岸
    mapCtx.moveTo(50, 150);
    mapCtx.lineTo(30, 200);
    mapCtx.lineTo(40, 280);
    mapCtx.lineTo(80, 350);
    mapCtx.lineTo(120, 400);
    mapCtx.lineTo(150, 450);
    // 南部边界
    mapCtx.lineTo(200, 480);
    mapCtx.lineTo(300, 500);
    mapCtx.lineTo(450, 520);
    mapCtx.lineTo(600, 500);
    mapCtx.lineTo(750, 480);
    mapCtx.lineTo(820, 460);
    // 东海岸
    mapCtx.lineTo(850, 400);
    mapCtx.lineTo(870, 350);
    mapCtx.lineTo(860, 300);
    mapCtx.lineTo(850, 250);
    mapCtx.lineTo(840, 200);
    mapCtx.lineTo(820, 150);
    mapCtx.lineTo(780, 120);
    // 北部边界
    mapCtx.lineTo(700, 80);
    mapCtx.lineTo(600, 60);
    mapCtx.lineTo(500, 50);
    mapCtx.lineTo(400, 60);
    mapCtx.lineTo(300, 80);
    mapCtx.lineTo(200, 100);
    mapCtx.lineTo(100, 130);
    mapCtx.closePath();
    
    mapCtx.fill();
    mapCtx.stroke();
    
    // 添加州边界线
    mapCtx.strokeStyle = 'rgba(127, 140, 141, 0.3)';
    mapCtx.lineWidth = 1;
    
    // 垂直州边界线
    const verticalLines = [180, 280, 380, 480, 580, 680, 780];
    verticalLines.forEach(x => {
      mapCtx.beginPath();
      mapCtx.moveTo(x, 80);
      mapCtx.lineTo(x, 480);
      mapCtx.stroke();
    });
    
    // 水平州边界线
    const horizontalLines = [180, 250, 320, 390];
    horizontalLines.forEach(y => {
      mapCtx.beginPath();
      mapCtx.moveTo(80, y);
      mapCtx.lineTo(800, y);
      mapCtx.stroke();
    });
    
    // 添加一些主要城市标记
    mapCtx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    mapCtx.font = '12px Arial';
    
    const cities = [
      {x: 100, y: 300, name: 'LA'},
      {x: 300, y: 450, name: 'Houston'},
      {x: 450, y: 200, name: 'Chicago'},
      {x: 750, y: 200, name: 'NYC'},
      {x: 600, y: 350, name: 'Atlanta'},
      {x: 200, y: 120, name: 'Seattle'}
    ];
    
    cities.forEach(city => {
      // 城市点
      mapCtx.beginPath();
      mapCtx.arc(city.x, city.y, 3, 0, Math.PI * 2);
      mapCtx.fill();
      
      // 城市名称
      mapCtx.fillText(city.name, city.x + 8, city.y + 4);
    });
    
    return mapCanvas;
  };

  // 记录事件
  const logEvent = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const newEvent = {
      time: timestamp,
      message: message
    };
    
    setEventLog(prevLog => {
      const updatedLog = [newEvent, ...prevLog];
      return updatedLog.length > 10 ? updatedLog.slice(0, 10) : updatedLog;
    });
  };

  // 检查围栏事件
  const checkGeofenceEvents = () => {
    objectsRef.current.forEach(obj => {
      geofencesRef.current.forEach((geofence, index) => {
        const isInside = geofence.contains(obj);
        const wasInside = obj.insideGeofences.has(index);
        
        if (isInside && !wasInside) {
          // enter event
          obj.insideGeofences.add(index);
          logEvent(`${obj.name} entered geofence ${index + 1}`);
        } else if (!isInside && wasInside) {
          // leave event
          obj.insideGeofences.delete(index);
          logEvent(`${obj.name} left geofence ${index + 1}`);
        }
      });
    });
    
    geofencesRef.current.forEach(geofence => {
      let hasObjectInside = false;
      
      objectsRef.current.forEach(obj => {
        if (geofence.contains(obj)) {
          hasObjectInside = true;
        }
      });
      
      // 根据是否有对象在内部改变围栏外观
      if (hasObjectInside) {
        geofence.opacity = Math.min(geofence.opacity + 0.02, 0.6);
      } else {
        geofence.opacity = Math.max(geofence.opacity - 0.01, 0.2);
      }
    });
  };

  // 主动画循环
  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 绘制地图背景
    if (mapBackgroundRef.current) {
      ctx.drawImage(mapBackgroundRef.current, 0, 0);
    }

    // 更新和绘制围栏
    geofencesRef.current.forEach(geofence => {
      geofence.draw(ctx);
    });

    // 更新和绘制对象
    objectsRef.current.forEach(obj => {
      obj.update();
      obj.draw(ctx);
    });
    
    // 检查围栏事件
    checkGeofenceEvents();
    
    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // 使用内部固定设计尺寸（设计坐标系），并使用 DPR 缩放到像素尺寸。
    const DESIGN_W = 900;
    const DESIGN_H = 700;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

    // 将画布像素尺寸设置为设计尺寸乘以 DPR
    canvas.width = DESIGN_W * dpr;
    canvas.height = DESIGN_H * dpr;

    // 使用 CSS 控制显示尺寸以适应父容器（保留宽高比）
    canvas.style.width = '100%';
    canvas.style.aspectRatio = `${DESIGN_W} / ${DESIGN_H}`;

    // 创建地图背景（基于画布像素尺寸）
    mapBackgroundRef.current = createMapBackground(canvas);

    // 缩放绘图上下文，使后续绘制按设计坐标（900x700）进行
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    
    // 创建对象和围栏
    objectsRef.current = [
      new MovingObject(150, 200, '#3498db', 'Vehicle-A'),
      new MovingObject(400, 350, '#f39c12', 'Device-B'),
      new MovingObject(650, 300, '#2ecc71', 'User-C')
    ];
    
    geofencesRef.current = [
      new Geofence(180, 250, 80),   // 西部区域
      new Geofence(450, 200, 100),  // 中部区域  
      new Geofence(750, 300, 90)    // 东部区域
    ];
    
    // 启动动画
    animate();

    // 清理函数
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div style={{
      margin: 0,
      padding: 0,
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100%'
    }}>
      <canvas
        ref={canvasRef}
        // pixel size set on mount; CSS makes it responsive
        style={{
          borderRadius: '10px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          marginBottom: '12px',
          width: '100%',
          height: 'auto',
          display: 'block'
        }}
      />

      <div style={{
        background: 'rgba(0, 0, 0, 0.6)',
        borderRadius: '10px',
        padding: '12px',
        width: '100%',
        maxHeight: '150px',
        overflowY: 'auto',
        border: '1px solid rgba(255,255,255,0.08)'
      }}>
        <h3 style={{
          color: '#ffffff',
          margin: '0 0 10px 0',
          fontSize: '16px'
        }}>
          📋 Event Log
        </h3>
        <div>
          {eventLog.map((event, index) => (
            <div
              key={index}
              style={{
                color: '#ffffff',
                fontSize: '12px',
                margin: '5px 0',
                padding: '5px 10px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '5px',
                borderLeft: '3px solid #3498db'
              }}
            >
              [{event.time}] {event.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}