import { Layers, Settings, SquareStack, Wrench, Paintbrush, Grid3X3 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: Layers,
    title: 'Flooring Installation',
    description: 'Hardwood, laminate, vinyl, and engineered flooring installation. Expert leveling, removal of old floors, and flawless finishes.',
  },
  {
    icon: Settings,
    title: 'Appliance Repair',
    description: 'Washer, dryer, refrigerator, dishwasher, and oven diagnostics and repair. Fast turnaround to get your home running again.',
  },
  {
    icon: SquareStack,
    title: 'Drywall',
    description: 'Drywall installation, patching, mudding, and finishing. From small holes to full room builds, clean professional results.',
  },
  {
    icon: Wrench,
    title: 'General Repairs',
    description: 'No job too small. From leaky faucets to squeaky doors, we handle all your home maintenance and repair needs.',
  },
  {
    icon: Paintbrush,
    title: 'Painting',
    description: 'Interior and exterior painting, trim work, and surface preparation. Clean lines, smooth finishes, and lasting color.',
  },
  {
    icon: Grid3X3,
    title: 'Tile Work',
    description: 'Kitchen backsplashes, bathroom tile, floor tile installation and re-grouting. Precise cuts and professional layouts.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            Comprehensive handyman services for homes and businesses throughout Boston and the surrounding area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`animate-fade-in-up delay-${(i % 3 + 1) * 100} group relative p-8 bg-dark-900 rounded-2xl border border-dark-700/50 hover:border-brand-600/50 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="w-14 h-14 bg-brand-600/10 border border-brand-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600/20 transition-colors">
                <service.icon className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-dark-300 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
