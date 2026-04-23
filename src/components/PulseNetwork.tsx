import { useRef, useEffect } from 'react';

export default function PulseNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const nodes: Array<{
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      pulsePhase: number;
      color: string;
    }> = [];

    const mouse = { x: 0, y: 0, active: false };
    let time = 0;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      initNodes();
    }

    function initNodes() {
      nodes.length = 0;
      const isMobile = window.innerWidth < 768;
      const cols = isMobile ? 8 : 15;
      const rows = isMobile ? 6 : 10;
      const spacingX = canvas!.width / cols;
      const spacingY = canvas!.height / rows;
      const colors = ['#ff4d6d', '#7c3aed', '#06b6d4', '#f1f5f9'];

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          nodes.push({
            x: i * spacingX + (Math.random() * 40 - 20),
            y: j * spacingY + (Math.random() * 40 - 20),
            baseX: i * spacingX,
            baseY: j * spacingY,
            size: Math.random() * 3 + 2,
            pulsePhase: Math.random() * Math.PI * 2,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }
    }

    function drawNode(
      node: (typeof nodes)[0],
      glowSize: number
    ) {
      const pulse = Math.sin(time * 0.05 + node.pulsePhase) * 0.3 + 0.7;
      ctx!.globalAlpha = pulse * 0.8;

      const gradient = ctx!.createRadialGradient(
        node.x, node.y, 0,
        node.x, node.y, glowSize
      );
      const colorHex = node.color;
      gradient.addColorStop(0, colorHex);
      gradient.addColorStop(1, colorHex + '00');

      ctx!.fillStyle = gradient;
      ctx!.beginPath();
      ctx!.arc(node.x, node.y, glowSize, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.fillStyle = '#FFFFFF';
      ctx!.globalAlpha = pulse;
      ctx!.beginPath();
      ctx!.arc(node.x, node.y, node.size * 0.5, 0, Math.PI * 2);
      ctx!.fill();
    }

    function animate() {
      ctx!.fillStyle = '#080b14';
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      ctx!.globalCompositeOperation = 'lighter';
      ctx!.globalAlpha = 1;

      for (let n = 0; n < nodes.length; n++) {
        const node = nodes[n];
        let dx = 0;
        let dy = 0;
        const returnStrength = 0.02;

        dx += (node.baseX - node.x) * returnStrength;
        dy += (node.baseY - node.y) * returnStrength;

        if (mouse.active) {
          const mdx = mouse.x - node.x;
          const mdy = mouse.y - node.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          const mouseRadius = 250;
          if (mDist < mouseRadius) {
            const force = (mouseRadius - mDist) / mouseRadius;
            dx += (mdx / mDist) * force * 5;
            dy += (mdy / mDist) * force * 5;
          }
        }

        const breathingX = Math.sin(time * 0.02 + node.pulsePhase) * 2;
        const breathingY = Math.cos(time * 0.02 + node.pulsePhase) * 2;

        node.x += dx + breathingX * 0.1;
        node.y += dy + breathingY * 0.1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeA = nodes[i];
          const nodeB = nodes[j];
          const cdx = nodeB.x - nodeA.x;
          const cdy = nodeB.y - nodeA.y;
          const dist = Math.sqrt(cdx * cdx + cdy * cdy);
          const connectThreshold = 100;

          if (dist < connectThreshold) {
            const connectionStrength = 1 - dist / connectThreshold;
            const synapsePulse = Math.sin(time * 0.1 + dist * 0.1) * 0.5 + 0.5;

            const grad = ctx!.createLinearGradient(
              nodeA.x, nodeA.y, nodeB.x, nodeB.y
            );
            grad.addColorStop(
              0,
              nodeA.color +
                Math.floor(connectionStrength * synapsePulse * 128)
                  .toString(16)
                  .padStart(2, '0')
            );
            grad.addColorStop(
              1,
              nodeB.color +
                Math.floor(connectionStrength * synapsePulse * 128)
                  .toString(16)
                  .padStart(2, '0')
            );

            ctx!.strokeStyle = grad;
            ctx!.lineWidth = connectionStrength * 2;
            ctx!.beginPath();
            ctx!.moveTo(nodeA.x, nodeA.y);
            ctx!.lineTo(nodeB.x, nodeB.y);
            ctx!.stroke();
          }
        }
      }

      for (const node of nodes) {
        drawNode(node, node.size * 4);
      }

      ctx!.globalCompositeOperation = 'source-over';
      time++;
      animationFrameId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();

    canvas.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });

    canvas.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
