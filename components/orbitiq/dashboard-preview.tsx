"use client";

import { motion } from "framer-motion";
import { Activity, AlertTriangle, Globe2, RadioTower, Satellite } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const alerts = [
  { zone: "Polar corridor", level: "High scintillation", tone: "text-rose-200" },
  { zone: "North Atlantic", level: "GNSS accuracy drift", tone: "text-amber-200" },
  { zone: "LEO shell 550km", level: "Drag increasing", tone: "text-cyan-200" },
];

export function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="relative"
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-3xl" />
      <Card className="relative overflow-hidden rounded-lg border-cyan-200/15 bg-slate-950/72 p-4 shadow-glow">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-sm font-medium text-white">OrbitIQ Risk Console</p>
            <p className="text-xs text-slate-400">Live geospace impact forecast</p>
          </div>
          <Badge>API Live</Badge>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.35fr_0.9fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-white/10 bg-[#050814]">
            <div className="grid-mask absolute inset-0 opacity-90" />
            <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full earth-glow shadow-violet" />
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20" />
            <div className="absolute left-1/2 top-1/2 h-80 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/30 animate-orbit" />
            <div className="absolute left-1/2 top-1/2 h-44 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/25 animate-orbit-slow" />
            <div className="absolute left-[22%] top-[24%] h-2.5 w-2.5 rounded-full bg-rose-300 shadow-[0_0_24px_rgba(253,164,175,0.9)]" />
            <div className="absolute left-[66%] top-[30%] h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_20px_rgba(253,230,138,0.85)]" />
            <div className="absolute left-[62%] top-[68%] h-2.5 w-2.5 rounded-full bg-cyan-200 shadow-[0_0_20px_rgba(165,243,252,0.85)]" />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan-300/10 to-transparent animate-scan" />
            <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
              {["GNSS", "IONO", "LEO"].map((label, index) => (
                <div key={label} className="rounded-md border border-white/10 bg-slate-950/72 p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {[62, 78, 41][index]}%
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="rounded-lg bg-white/[0.055] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-md bg-cyan-300/10 p-2 text-cyan-200">
                  <Globe2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Global risk</p>
                  <p className="text-2xl font-semibold text-white">Moderate</p>
                </div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-cyan-300 to-violet-400" />
              </div>
            </Card>

            <Card className="rounded-lg bg-white/[0.055] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-violet-300/10 p-2 text-violet-200">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Solar activity</p>
                    <p className="font-semibold text-white">Elevated</p>
                  </div>
                </div>
                <RadioTower className="h-5 w-5 text-cyan-200" />
              </div>
              <div className="mt-5 flex items-end gap-1.5">
                {[28, 44, 38, 70, 62, 86, 74, 58, 68, 82, 64, 52].map((height, index) => (
                  <span
                    key={index}
                    className="w-full rounded-t bg-cyan-300/70 animate-pulse-line"
                    style={{ height }}
                  />
                ))}
              </div>
            </Card>

            <div className="space-y-2">
              {alerts.map((alert) => (
                <div key={alert.zone} className="flex items-center gap-3 rounded-md border border-white/10 bg-slate-950/48 p-3">
                  <AlertTriangle className={`h-4 w-4 ${alert.tone}`} />
                  <div>
                    <p className="text-sm font-medium text-white">{alert.level}</p>
                    <p className="text-xs text-slate-500">{alert.zone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Satellite className="h-5 w-5 text-cyan-200" />
            <span className="text-sm text-slate-300">Next forecast refresh in 46 seconds</span>
          </div>
          <span className="text-sm font-medium text-cyan-100">Confidence 91%</span>
        </div>
      </Card>
    </motion.div>
  );
}
