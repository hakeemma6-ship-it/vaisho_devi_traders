"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, Zap, Shield, Factory } from "lucide-react";

function ElectricCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
    }

    const particles: Particle[] = [];

    function createParticle(): Particle {
      return {
        x: Math.random() * (canvas?.width ?? 800),
        y: Math.random() * (canvas?.height ?? 600),
        vx: (Math.random() - 0.5) * 0.5,
        vy: -Math.random() * 0.8 - 0.2,
        life: 0,
        maxLife: 120 + Math.random() * 80,
        size: Math.random() * 2 + 0.5,
      };
    }

    function drawLightningArc(
      ctx: CanvasRenderingContext2D,
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      opacity: number
    ) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const segments = 6;
      for (let i = 1; i < segments; i++) {
        const t = i / segments;
        const mx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 30;
        const my = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 20;
        ctx.lineTo(mx, my);
      }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(31, 106, 255, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 216, 77, ${opacity * 0.3})`;
      ctx.lineWidth = 3;
      ctx.filter = "blur(2px)";
      ctx.stroke();
      ctx.filter = "none";
    }

    let frame = 0;

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      // Spawn particles
      if (particles.length < 40 && Math.random() < 0.3) {
        particles.push(createParticle());
      }

      // Draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const lifeRatio = p.life / p.maxLife;
        const alpha = lifeRatio < 0.2 ? lifeRatio * 5 : lifeRatio > 0.8 ? (1 - lifeRatio) * 5 : 1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(31, 106, 255, ${alpha * 0.6})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(31, 106, 255, ${alpha * 0.1})`;
        ctx.fill();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      // Occasional lightning arcs
      if (frame % 90 === 0) {
        const x1 = Math.random() * canvas.width;
        const y1 = Math.random() * canvas.height * 0.3;
        const x2 = x1 + (Math.random() - 0.5) * 200;
        const y2 = y1 + Math.random() * 150;
        drawLightningArc(ctx, x1, y1, x2, y2, 0.4);
      }

      // Slow energy waves
      const waveY = canvas.height * 0.6;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += 2) {
        const y =
          waveY +
          Math.sin(x * 0.01 + frame * 0.02) * 15 +
          Math.sin(x * 0.005 + frame * 0.01) * 25;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(31, 106, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.stroke();

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  );
}



export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Product 1.jpeg"
          alt="Industrial power control room with servo voltage stabilizer"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0B1C2D]/80" />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0B1C2D] to-transparent" />
      </div>

      {/* Electric glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#1F6AFF]/20 animate-electric-pulse z-[5]" />
      <div
        className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full bg-[#FFD84D]/10 animate-electric-pulse z-[5]"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Canvas for electric effects */}
      <ElectricCanvas />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1F6AFF]/30 bg-[#1F6AFF]/10 px-4 py-1.5 backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-[#FFD84D] animate-pulse" />
            <span className="text-xs font-medium text-[#FFD84D]">
              Trusted Manufacturer Since 1997
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Servo Controlled{" "}
            <span className="text-[#1F6AFF]">Voltage Stabilizers</span>
          </h1>

          {/* Subheading */}
          <p className="mt-5 text-lg leading-relaxed text-white/70 sm:text-xl max-w-2xl mx-auto text-pretty">
            Manufacturer & Supplier of Stable Power Solutions for Homes, Lifts &
            Industrial Applications
          </p>



          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#25D366] hover:bg-[#25D366]/90 text-white font-semibold text-base px-6 shadow-lg shadow-[#25D366]/20 transition-all hover:shadow-xl hover:shadow-[#25D366]/30"
            >
              <a
                href="https://wa.me/919121264198?text=Hi%2C%20I%20need%20a%20quote%20for%20a%20Servo%20Stabilizer"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#1F6AFF]/50 text-white hover:bg-[#1F6AFF]/10 hover:text-white font-semibold text-base px-6 backdrop-blur-sm transition-all bg-transparent"
            >
              <a href="tel:+919849000168">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
