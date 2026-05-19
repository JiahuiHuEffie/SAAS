"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Binary,
  BrainCircuit,
  CloudLightning,
  Compass,
  DatabaseZap,
  Gauge,
  Globe2,
  Plane,
  Radar,
  RadioTower,
  Route,
  Satellite,
  Shield,
  Ship,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/orbitiq/contact-form";
import { DashboardPreview } from "@/components/orbitiq/dashboard-preview";
import { Section } from "@/components/orbitiq/section";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65 },
};

const problemItems = [
  "GPS accuracy degradation",
  "Drone navigation instability",
  "Aviation route exposure",
  "Satellite orbit prediction drift",
  "Telecom timing disruption",
  "Defense and maritime risk",
];

const solutionItems = [
  { icon: Gauge, title: "Real-time GNSS risk score" },
  { icon: Radar, title: "Ionospheric disturbance detection" },
  { icon: CloudLightning, title: "Space-weather impact forecasting" },
  { icon: Satellite, title: "Satellite drag risk prediction" },
  { icon: Terminal, title: "API access for developers" },
  { icon: Shield, title: "Enterprise dashboard and alerts" },
];

const demoCards = [
  { label: "Global GNSS Risk", value: "Moderate", meta: "Risk score 0.62", icon: Globe2 },
  { label: "Solar Activity Index", value: "Elevated", meta: "Kp forecast rising", icon: Zap },
  { label: "Ionospheric Scintillation", value: "High", meta: "Polar regions", icon: CloudLightning },
  { label: "Satellite Drag Risk", value: "Increasing", meta: "LEO density uplift", icon: Satellite },
  { label: "API Status", value: "Live", meta: "99.98% last 30 days", icon: Binary },
];

const useCases = [
  { icon: Compass, title: "Drone & autonomous navigation", copy: "Route and mission planning that accounts for GNSS uncertainty before vehicles lose precision." },
  { icon: Plane, title: "Aviation operations", copy: "Forecast communications, navigation, and polar route exposure with operational lead time." },
  { icon: Satellite, title: "Satellite operators", copy: "Track drag, orbit prediction confidence, and conjunction workflow risk during geomagnetic events." },
  { icon: RadioTower, title: "Telecom timing infrastructure", copy: "Protect timing-dependent networks from ionospheric disturbance and GNSS correction failure." },
  { icon: Ship, title: "Maritime navigation", copy: "Surface regional positioning confidence for fleets operating beyond resilient terrestrial backup." },
  { icon: Shield, title: "Defense and government", copy: "Unify space-weather intelligence for mission assurance, logistics, and critical infrastructure." },
];

const techItems = [
  "AI foundation models for geospace",
  "Physics-informed machine learning",
  "Satellite and GNSS data fusion",
  "Space-weather forecasting",
  "Probabilistic risk scoring",
  "Real-time API infrastructure",
];

const apiResponse = `{
  "gnss_risk": "moderate",
  "risk_score": 0.62,
  "scintillation_probability": 0.48,
  "satellite_drag_risk": "low",
  "recommended_action": "Monitor GNSS correction systems"
}`;

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/72 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-cyan-300 text-slate-950 shadow-glow">
              <Route className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">OrbitIQ</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#product" className="transition hover:text-white">Product</a>
            <a href="#api" className="transition hover:text-white">API</a>
            <a href="#use-cases" className="transition hover:text-white">Use Cases</a>
            <a href="#research" className="transition hover:text-white">Research</a>
          </div>
          <Button asChild size="sm">
            <a href="#early-access">Request Access</a>
          </Button>
        </div>
      </nav>

      <section className="relative min-h-screen pb-16 pt-28 sm:pt-32">
        <div className="grid-mask absolute inset-0 opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050816] to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <Badge className="mb-6">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              AI-powered space weather intelligence for satellite and GNSS risk.
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Predict space-weather risk before it disrupts your systems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              OrbitIQ transforms satellite, GNSS, ionosphere, and solar activity data into real-time risk intelligence for aviation, drones, telecom, autonomous systems, and satellite operators.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#early-access">
                  Request Early Access
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#product">View Demo</a>
              </Button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {["91% confidence", "46s refresh", "Global coverage"].map((item) => (
                <p key={item} className="text-sm font-medium text-slate-300">{item}</p>
              ))}
            </div>
          </motion.div>
          <DashboardPreview />
        </div>
      </section>

      <Section
        eyebrow="Operational exposure"
        title="Space weather is now a reliability problem for every system that depends on precise position, timing, or orbit state."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problemItems.map((item, index) => (
            <motion.div key={item} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.04 }}>
              <Card className="h-full rounded-lg p-5">
                <div className="mb-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400" />
                <p className="text-lg font-medium text-white">{item}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Solar storms, ionospheric disturbances, scintillation, and atmospheric density changes can cascade into measurable operational risk.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="product"
        eyebrow="OrbitIQ platform"
        title="Risk intelligence built for teams that operate through geospace volatility."
        className="bg-white/[0.015]"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutionItems.map(({ icon: Icon, title }, index) => (
            <motion.div key={title} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.04 }}>
              <Card className="h-full rounded-lg p-5">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-md bg-cyan-300/10 text-cyan-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Continuously fused signals become actionable, probabilistic forecasts for operators and developer workflows.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Live product demo"
        title="A single operating picture for GNSS, solar activity, ionosphere conditions, drag risk, and API health."
      >
        <div className="grid gap-4 lg:grid-cols-5">
          {demoCards.map(({ icon: Icon, label, value, meta }, index) => (
            <motion.div key={label} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.04 }}>
              <Card className="h-full rounded-lg p-5">
                <div className="mb-6 flex items-center justify-between">
                  <Icon className="h-5 w-5 text-cyan-200" />
                  <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
                <p className="mt-3 text-sm text-slate-400">{meta}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="use-cases" eyebrow="Use cases" title="Purpose-built for high-consequence systems that cannot wait for outage reports.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map(({ icon: Icon, title, copy }, index) => (
            <motion.div key={title} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.04 }}>
              <Card className="h-full rounded-lg p-6">
                <Icon className="h-6 w-6 text-violet-200" />
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="api" eyebrow="Developer API" title="Integrate local risk forecasts directly into mission planning, routing, timing, and monitoring systems." className="bg-white/[0.015]">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="rounded-lg p-6">
            <Terminal className="h-6 w-6 text-cyan-200" />
            <h3 className="mt-5 text-2xl font-semibold text-white">Query any coordinate, asset, or operating window.</h3>
            <p className="mt-4 leading-7 text-slate-300">
              OrbitIQ exposes normalized risk scores, probability bands, and recommended operational actions through low-latency APIs designed for enterprise infrastructure.
            </p>
          </Card>
          <Card className="overflow-hidden rounded-lg bg-slate-950/78">
            <div className="border-b border-white/10 px-5 py-3 text-sm text-slate-400">
              GET /api/v1/risk?lat=39.7&lon=-104.9&time=2026-05-08T12:00Z
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-50">
              <code>{apiResponse}</code>
            </pre>
          </Card>
        </div>
      </Section>

      <Section id="research" eyebrow="Technology" title="Geospace AI that combines modern foundation models with physics-aware forecasting.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techItems.map((item, index) => (
            <motion.div key={item} {...fadeUp} transition={{ duration: 0.55, delay: index * 0.04 }}>
              <Card className="flex h-full items-start gap-4 rounded-lg p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-violet-300/10 text-violet-200">
                  {index % 2 === 0 ? <BrainCircuit className="h-5 w-5" /> : <DatabaseZap className="h-5 w-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Engineered for explainable forecasts, regional uncertainty, and high-availability operational use.
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <section id="early-access" className="relative py-20 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.14),transparent_32rem)]" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-cyan-300">Early access</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Build resilient systems for the space-weather era.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-300">
              Join the OrbitIQ pilot program for asset-specific risk models, alerting workflows, and developer API access.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-cyan-300 text-slate-950">
              <Route className="h-4 w-4" />
            </span>
            <span className="font-semibold text-white">OrbitIQ</span>
          </div>
          <div className="flex flex-wrap gap-5">
            {["Product", "API", "Use Cases", "Research", "Contact"].map((item) => (
              <a key={item} href={item === "Contact" ? "#early-access" : `#${item.toLowerCase().replace(" ", "-")}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
