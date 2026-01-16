import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function GutterStHelens() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Professional Gutter Cleaning in St Helens | R.R.M Exterior Cleaning',
      description: 'Expert gutter cleaning, downpipe clearing, and roofline cleaning services in St Helens. Professional debris removal and maintenance.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '9 Noon Ct, Newton-le-Willows',
        addressLocality: 'St Helens',
        postalCode: 'WA12 8QY',
        addressCountry: 'GB'
      },
      telephone: '+447845463877',
      areaServed: 'St Helens',
      serviceType: 'Gutter Cleaning',
      url: 'https://rrmexternalcleaning.co.uk/services/gutter-cleaning/st-helens'
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    document.title = 'Gutter Cleaning St Helens | Professional Roof Gutter Cleaning';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', 'Professional gutter cleaning in St Helens. Expert downpipe clearing, debris removal, and roofline maintenance. Call for free quote: 07845 463877');
    }

    return () => {
      if (script.parentNode) document.head.removeChild(script);
    };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <nav className="bg-secondary/50" aria-label="Breadcrumb">
        <div className="container-custom py-4">
          <ol className="flex items-center gap-2 text-sm flex-wrap">
            <li><Link to="/" className="text-primary hover:text-accent transition-colors">Home</Link></li>
            <li className="text-primary-foreground/50"><ChevronRight className="h-4 w-4" /></li>
            <li><Link to="/services/gutter-cleaning" className="text-primary hover:text-accent transition-colors">Gutter Cleaning</Link></li>
            <li className="text-primary-foreground/50"><ChevronRight className="h-4 w-4" /></li>
            <li className="text-primary-foreground/70" aria-current="page">St Helens</li>
          </ol>
        </div>
      </nav>

      <article className="border-b border-secondary bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom section-padding">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional Gutter Cleaning in St Helens
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            Expert <strong>gutter cleaning services</strong>, <strong>downpipe clearing</strong>, and <strong>roofline maintenance</strong> for homes and businesses across St Helens. Protect your property from water damage with professional debris removal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="group">
              <a href="tel:+447845463877" title="Call for free gutter cleaning quote">
                <Phone className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Get Free Quote: 07845 463877
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/contact" title="Request professional gutter cleaning assessment">
                Request Assessment
              </Link>
            </Button>
          </div>
        </div>
      </article>

      <div className="container-custom section-padding">
        <div className="max-w-4xl">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional Gutter Cleaning Services in St Helens</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              St Helens properties face unique gutter challenges with the region's climate and industrial heritage. At R.R.M Exterior Cleaning, we provide specialized <strong>gutter cleaning services</strong> tailored to St Helens' specific needs, keeping your <strong>roofline clean</strong> and your property protected from water ingress and structural damage.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team has extensive experience with St Helens' varied property types—from Victorian terraces to modern homes—ensuring your gutters receive expert care whatever your property style.
            </p>
          </section>

          <section className="mb-12 bg-secondary/30 rounded-lg p-8 border border-secondary">
            <h2 className="text-2xl font-bold text-foreground mb-6">Our Gutter Cleaning Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Gutter Debris Removal</h3>
                  <p className="text-muted-foreground text-sm">Complete removal of leaves, twigs, moss, and accumulated debris from gutters and gutter guards.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Downpipe Clearing</h3>
                  <p className="text-muted-foreground text-sm">Professional clearing of blocked downpipes ensuring water flows freely away from your property.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Roofline Cleaning</h3>
                  <p className="text-muted-foreground text-sm">Complete cleaning of roofline, fascia, and soffit using safe, low-pressure techniques.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Gutter Guard Installation</h3>
                  <p className="text-muted-foreground text-sm">Installation of protective gutter guards to reduce future maintenance needs.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Inspection & Assessment</h3>
                  <p className="text-muted-foreground text-sm">Professional inspection to identify damage, wear, or potential issues requiring repair.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Maintenance Programs</h3>
                  <p className="text-muted-foreground text-sm">Regular maintenance plans to keep gutters clear year-round and prevent emergencies.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Why Professional Gutter Cleaning Matters in St Helens</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Prevent Water Damage & Leaks</h3>
                <p className="text-muted-foreground">St Helens' frequent rainfall makes proper gutter function essential. Clogged gutters cause water overflow, leading to fascia rot, foundation damage, and interior leaks.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Protect Your Property's Structural Integrity</h3>
                <p className="text-muted-foreground">Standing water attracts pests and promotes mold growth. Regular <strong>gutter maintenance</strong> in St Helens' damp climate prevents serious structural deterioration.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Extend Roof Lifespan</h3>
                <p className="text-muted-foreground">Clean gutters reduce moisture exposure to your roof, extending its lifespan in challenging weather conditions.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Safety & Professional Access</h3>
                <p className="text-muted-foreground">Gutter cleaning at height is dangerous. Our professionals have proper equipment, insurance, and expertise to work safely.</p>
              </div>
            </div>
          </section>

          <section className="mb-12 bg-red-500/5 border border-red-500/20 rounded-lg p-8">
            <div className="flex gap-4 mb-6">
              <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-foreground">Risks of Neglecting Gutter Cleaning</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Water Damage:</strong> Overflowing water damages fascias, soffits, and foundation</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Mold & Pest Infestation:</strong> Standing water attracts insects and promotes mold growth</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Foundation Damage:</strong> Unchecked water can compromise structural foundations</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Expensive Repairs:</strong> Water damage repairs can easily exceed £5,000+</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">How Often Should Gutters Be Cleaned?</h2>
            <div className="bg-secondary/30 border border-secondary rounded-lg p-6">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Most St Helens homes benefit from <strong>gutter cleaning twice yearly</strong>—once in spring after winter debris accumulation, and again in autumn. St Helens' climate makes autumn cleaning particularly critical before winter rains.
              </p>
              <p className="text-muted-foreground">
                We recommend professional inspection annually to identify issues early and prevent costly damage.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Gutter Cleaning FAQs</h2>
            <div className="space-y-4">
              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  How long does professional gutter cleaning take?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Most residential properties take 1-2 hours. We provide time estimates during the initial quote.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Can you work in St Helens rainy weather?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Light rain doesn't prevent cleaning, though heavy rain may require rescheduling. We work safely in most conditions.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Do you have references from St Helens customers?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Yes! We have completed hundreds of gutter cleaning projects across St Helens. Ask for references during your free quote.</p>
              </details>
            </div>
          </section>

          <section className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg p-8 border border-accent/30 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Protect Your St Helens Property?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Contact R.R.M Exterior Cleaning today for professional gutter cleaning throughout St Helens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="tel:+447845463877">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: 07845 463877
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Request Assessment</Link>
              </Button>
            </div>
          </section>

          <section className="mt-12 pt-12 border-t border-secondary">
            <h2 className="text-2xl font-bold text-foreground mb-4">Gutter Cleaning Throughout St Helens</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Serving all residential and commercial properties throughout St Helens and the surrounding areas.
            </p>
            <div className="bg-secondary/30 border border-secondary rounded-lg p-6">
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <a href="tel:+447845463877" className="text-accent hover:text-primary transition-colors">+44 7845 463877</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
