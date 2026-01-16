import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone, MapPin, Clock, CheckCircle, AlertCircle, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function RoofNewtonLeWillows() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Professional Roof Cleaning in Newton-le-Willows | R.R.M Exterior Cleaning',
      description: 'Expert roof cleaning, moss removal, algae removal, and soft washing services in Newton-le-Willows. Protect your roof and extend its lifespan.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '9 Noon Ct',
        addressLocality: 'Newton-le-Willows',
        postalCode: 'WA12 8QY',
        addressCountry: 'GB'
      },
      telephone: '+447845463877',
      areaServed: 'Newton-le-Willows',
      serviceType: 'Roof Cleaning',
      url: 'https://rrmexternalcleaning.co.uk/services/roof-cleaning/newton-le-willows'
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    document.title = 'Roof Cleaning Newton-le-Willows | Professional Moss & Algae Removal';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', 'Professional roof cleaning in Newton-le-Willows. Expert moss removal, algae removal, and soft washing. Extend your roof lifespan. Call: 07845 463877');
    }

    return () => {
      if (script.parentNode) document.head.removeChild(script);
    };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <nav className="bg-secondary/50" aria-label="Breadcrumb">
        <div className="container-custom py-4">
          <ol className="flex items-center gap-2 text-sm flex-wrap">
            <li><Link to="/" className="text-primary hover:text-accent transition-colors">Home</Link></li>
            <li className="text-primary-foreground/50"><ChevronRight className="h-4 w-4" /></li>
            <li><Link to="/services/roof-cleaning" className="text-primary hover:text-accent transition-colors">Roof Cleaning</Link></li>
            <li className="text-primary-foreground/50"><ChevronRight className="h-4 w-4" /></li>
            <li className="text-primary-foreground/70" aria-current="page">Newton-le-Willows</li>
          </ol>
        </div>
      </nav>

      {/* Hero Header */}
      <article className="border-b border-secondary bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom section-padding">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Professional Roof Cleaning in Newton-le-Willows
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            Expert <strong>roof cleaning services</strong>, <strong>moss removal</strong>, and <strong>algae removal</strong> for residential and commercial properties across Newton-le-Willows. Protect your roof with professional soft washing and extend its lifespan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="group">
              <a href="tel:+447845463877" title="Call for free roof cleaning quote">
                <Phone className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Get Free Quote: 07845 463877
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/contact" title="Request professional roof cleaning assessment">
                Request Assessment
              </Link>
            </Button>
          </div>
        </div>
      </article>

      {/* Main Content */}
      <div className="container-custom section-padding">
        <div className="max-w-4xl">
          
          {/* Service Overview */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional Roof Cleaning Services in Newton-le-Willows</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Your roof is constantly exposed to Newton-le-Willows' weather conditions—rain, wind, and organic growth. Moss, algae, and lichen accumulate silently, compromising your roof's integrity and appearance. At R.R.M Exterior Cleaning, we provide comprehensive <strong>roof cleaning services</strong> using professional soft washing techniques that protect your investment while extending your roof's lifespan.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Unlike pressure washing, which can damage tiles and slates, our <strong>soft washing</strong> method safely removes moss, algae, and debris without causing harm, preserving your roof's structural integrity.
            </p>
          </section>

          {/* What We Offer */}
          <section className="mb-12 bg-secondary/30 rounded-lg p-8 border border-secondary">
            <h2 className="text-2xl font-bold text-foreground mb-6">Our Professional Roof Cleaning Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Moss & Algae Removal</h3>
                  <p className="text-muted-foreground text-sm">Professional removal of moss, algae, and lichen using safe, soft washing techniques that protect roof materials.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Soft Washing Technology</h3>
                  <p className="text-muted-foreground text-sm">Low-pressure cleaning with specialized biodegradable solutions that eliminate organic growth sustainably.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Stain & Discoloration Removal</h3>
                  <p className="text-muted-foreground text-sm">Professional treatment of roof stains, discoloration, and biological growth that diminishes curb appeal.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Roof Inspection & Assessment</h3>
                  <p className="text-muted-foreground text-sm">Professional inspection to identify damage, wear, missing tiles, and potential issues requiring repair.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Residential & Commercial Roofs</h3>
                  <p className="text-muted-foreground text-sm">Expert cleaning for all roof types: tiles, slates, asphalt shingles, metal roofs, and flat roofs.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Maintenance Programs</h3>
                  <p className="text-muted-foreground text-sm">Regular roof maintenance to prevent regrowth and keep your roof clean and protected year-round.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Professional Service */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Why Choose Professional Roof Cleaning?</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Prevent Leaks & Water Damage</h3>
                <p className="text-muted-foreground">Accumulated moss and debris retain moisture, causing tiles to deteriorate and water to penetrate beneath. Professional <strong>roof cleaning</strong> prevents costly water damage and interior leaks.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Extend Roof Lifespan</h3>
                <p className="text-muted-foreground">A clean roof lasts significantly longer. By removing damaging organic growth, professional <strong>roof maintenance</strong> can add years to your roof's life, saving thousands in replacement costs.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Maintain Property Value</h3>
                <p className="text-muted-foreground">A clean, well-maintained roof dramatically improves curb appeal and property value. Potential buyers and renters perceive clean roofs as well-maintained properties.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Safety & Professional Equipment</h3>
                <p className="text-muted-foreground">Roof work at height is dangerous. Our professionals have proper safety equipment, insurance, and expertise to work safely on all roof types and pitches.</p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Soft Washing Protects Your Investment</h3>
                <p className="text-muted-foreground">Unlike pressure washing which can damage tiles and slates, <strong>soft washing</strong> uses low pressure with specialized solutions to clean safely without causing harm.</p>
              </div>
            </div>
          </section>

          {/* Risks Section */}
          <section className="mb-12 bg-red-500/5 border border-red-500/20 rounded-lg p-8">
            <div className="flex gap-4 mb-6">
              <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-foreground">Risks of Neglecting Roof Maintenance</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Water Leaks & Rot:</strong> Moss and debris trap moisture, causing tile/slate deterioration and interior water damage</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Structural Damage:</strong> Accumulated weight and moisture compromise structural integrity</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Mold & Health Issues:</strong> Organic growth promotes mold, affecting air quality and health</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Reduced Property Value:</strong> Dirty, unkempt roofs signal poor maintenance, reducing resale value</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-500 font-bold">•</span>
                <span><strong>Expensive Replacement:</strong> Premature roof replacement due to neglect costs £5,000-£15,000+</span>
              </li>
            </ul>
          </section>

          {/* How Often */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">How Often Should Roofs Be Cleaned?</h2>
            <div className="bg-secondary/30 border border-secondary rounded-lg p-6 mb-6">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Most Newton-le-Willows properties benefit from <strong>professional roof cleaning every 2-3 years</strong>. In areas with high rainfall, trees, or poor drainage, annual cleaning may be necessary.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Newton-le-Willows' damp climate accelerates moss and algae growth. Regular inspection and <strong>roof maintenance</strong> prevent costly damage before it occurs.
              </p>
              <p className="text-muted-foreground">
                We recommend a professional inspection annually to identify issues early and determine the best cleaning schedule for your specific property.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Roof Cleaning FAQs</h2>
            <div className="space-y-4">
              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Is soft washing safe for all roof types?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Yes! Soft washing is specifically designed to be safe for all roof types—tiles, slates, asphalt shingles, and metal roofs. The low pressure and specialized solutions protect materials while removing moss, algae, and stains effectively.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Will roof cleaning damage my tiles?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Professional soft washing will not damage tiles when performed correctly. High-pressure washing can damage tiles, which is why we use gentle, low-pressure techniques with biodegradable solutions.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  How long does professional roof cleaning take?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Most residential properties take 3-6 hours depending on roof size, pitch, and debris accumulation. We provide time estimates during the initial free quote.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Does roof cleaning prevent moss from returning?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Professional cleaning removes existing moss and treats surfaces to slow regrowth. However, in Newton-le-Willows' damp climate, some regrowth is natural. Regular maintenance (every 2-3 years) is the best prevention.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Can you clean roofs during rainy weather?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Light rain doesn't prevent cleaning, though heavy rain may require rescheduling. We work safely in most weather conditions and will advise if conditions aren't suitable.</p>
              </details>

              <details className="bg-secondary/30 rounded-lg p-6 cursor-pointer group">
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  Do you offer roof inspections?
                  <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-foreground mt-4">Yes, professional roof inspection is included with every cleaning. We identify damage, wear, missing tiles, and potential issues. Additional repairs can be quoted separately.</p>
              </details>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg p-8 border border-accent/30 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Protect Your Newton-le-Willows Roof Today</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Don't wait for leaks and water damage to occur. Contact R.R.M Exterior Cleaning for professional roof cleaning, moss removal, and maintenance throughout Newton-le-Willows.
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
            <p className="text-sm text-muted-foreground mt-4">
              Available 24/7 | Free Quote | Professional & Insured | Soft Washing Experts
            </p>
          </section>

          {/* Related Services */}
          <section className="mt-12 pt-12 border-t border-secondary">
            <h2 className="text-2xl font-bold text-foreground mb-6">Related Services in Newton-le-Willows</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link to="/services/gutter-cleaning" className="group p-6 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors border border-secondary">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-2">Gutter Cleaning</h3>
                <p className="text-sm text-muted-foreground">Professional gutter and downpipe maintenance</p>
              </Link>
              <Link to="/services/pressure-washing" className="group p-6 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors border border-secondary">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-2">Pressure Washing</h3>
                <p className="text-sm text-muted-foreground">Deep cleaning for driveways and patios</p>
              </Link>
              <Link to="/services/soft-washing" className="group p-6 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors border border-secondary">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-2">Soft Washing</h3>
                <p className="text-sm text-muted-foreground">Gentle cleaning for delicate surfaces</p>
              </Link>
            </div>
          </section>

          {/* Local Info */}
          <section className="mt-12 pt-12 border-t border-secondary">
            <h2 className="text-2xl font-bold text-foreground mb-4">Professional Roof Cleaning Throughout Newton-le-Willows</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Based right here in Newton-le-Willows, R.R.M Exterior Cleaning serves all residential and commercial properties throughout the area. Whether you're in the town center or surrounding villages, we're just a quick call away for professional roof cleaning and maintenance.
            </p>
            <div className="bg-secondary/30 border border-secondary rounded-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Our Location</h3>
                  <p className="text-muted-foreground">9 Noon Ct, Newton-le-Willows, WA12 8QY</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-4">
                <Phone className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <a href="tel:+447845463877" className="text-accent hover:text-primary transition-colors">+44 7845 463877</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Hours</h3>
                  <p className="text-muted-foreground">Available 24/7 for emergency service</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
