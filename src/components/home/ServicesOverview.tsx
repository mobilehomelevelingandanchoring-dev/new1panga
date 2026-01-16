import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Droplets, 
  Home, 
  Layers, 
  Wind,
  Sparkles,
  Square,
  ArrowRight 
} from 'lucide-react';

const services = [
  {
    icon: Droplets,
    title: 'Pressure Washing',
    description: 'Professional pressure washing for patios, pathways, and hard surfaces. Removes stubborn dirt, moss, algae, and stains with high-powered equipment.',
    href: '/services/pressure-washing',
  },
  {
    icon: Home,
    title: 'Driveway Cleaning',
    description: 'Expert driveway cleaning for block paving, concrete, tarmac, and natural stone. Restore curb appeal and safety with our comprehensive cleaning service.',
    href: '/services/driveway-cleaning',
  },
  {
    icon: Layers,
    title: 'Roof Cleaning',
    description: 'Safe and effective roof cleaning using soft wash techniques. Removes moss, lichen, algae, and weathering from tiles and flat roofs.',
    href: '/services/roof-cleaning',
  },
  {
    icon: Wind,
    title: 'Gutter Cleaning',
    description: 'Professional gutter cleaning and maintenance. Prevents water damage and extends gutter lifespan with thorough debris removal.',
    href: '/services/gutter-cleaning',
  },
  {
    icon: Sparkles,
    title: 'Window Cleaning',
    description: 'Crystal-clear windows for residential and commercial properties. Pure water technology delivers streak-free results every time.',
    href: '/services/window-cleaning',
  },
  {
    icon: Square,
    title: 'Render Cleaning',
    description: 'Specialist rendered wall cleaning. Safely removes algae growth, pollution stains, and organic discoloration from render surfaces.',
    href: '/services/render-cleaning',
  },
  {
    icon: Wind,
    title: 'Soft Washing',
    description: 'Low-pressure chemical cleaning for delicate surfaces including roofs, render, and brickwork. Effective and surface-safe.',
    href: '/services/soft-washing',
  },
  {
    icon: Layers,
    title: 'Moss Removal',
    description: 'Professional moss and algae removal from roofs, patios, and outdoor surfaces. Prevents regrowth with preventative treatment.',
    href: '/services/moss-removal',
  },
];

export function ServicesOverview() {
  return (
    <section className="section-padding bg-background" aria-labelledby="services-heading">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 id="services-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pressure Washing & Exterior Cleaning Services North West
          </h2>
          <p className="text-muted-foreground text-lg">
            From <strong>driveway cleaning</strong> and <strong>pressure washing</strong> to <strong>roof soft washing</strong> and gutter maintenance, 
            R.R.M Exterior Cleaning provides comprehensive exterior cleaning services. Based in Newton-le-Willows, we serve Warrington, St Helens, Widnes, Liverpool, Manchester, Golborne, Huyton, Lymm, Wigan, Skelmersdale, and across Greater Manchester.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.href}
              className="group card-elevated p-6 flex flex-col relative overflow-hidden"
            >
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 group-hover:opacity-20 transition-opacity duration-300"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 1200 800%27%3E%3Cdefs%3E%3ClinearGradient id=%27grad%27 x1=%270%25%27 y1=%270%25%27 x2=%27100%25%27 y2=%27100%25%27%3E%3Cstop offset=%270%25%27 style=%27stop-color:%23175ea3;stop-opacity:0.3%27 /%3E%3Cstop offset=%27100%25%27 style=%27stop-color:%2300a4ef;stop-opacity:0.3%27 /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%271200%27 height=%27800%27 fill=%27url(%23grad)%27/%3E%3Cpath d=%27M0 400 Q300 350 600 400 T1200 400 L1200 800 L0 800 Z%27 fill=%27%23175ea3%27 opacity=%270.1%27/%3E%3Ccircle cx=%27100%27 cy=%27150%27 r=%2750%27 fill=%27%2300a4ef%27 opacity=%270.08%27/%3E%3Ccircle cx=%271100%27 cy=%27700%27 r=%2780%27 fill=%27%23175ea3%27 opacity=%270.06%27/%3E%3C/svg%3E")',
                }}
                aria-hidden="true"
              />

              {/* Semi-transparent Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-br from-background/40 via-background/30 to-background/50 group-hover:from-background/30 group-hover:via-background/20 group-hover:to-background/40 transition-all duration-300" />

              {/* Content - Positioned Above Background */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shadow-sm">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-accent group-hover:text-accent-dark transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
