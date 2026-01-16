import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function GutterHuyton() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Gutter Cleaning in Huyton | R.R.M Exterior Cleaning',
      description: 'Professional gutter cleaning in Huyton.',
      address: { '@type': 'PostalAddress', addressLocality: 'Huyton', addressCountry: 'GB' },
      telephone: '+447845463877',
      areaServed: 'Huyton'
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);
    document.title = 'Gutter Cleaning Huyton | Professional Services';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Professional gutter cleaning in Huyton. Call: 07845 463877');
    return () => { if (script.parentNode) document.head.removeChild(script); };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <nav className="bg-secondary/50" aria-label="Breadcrumb">
        <div className="container-custom py-4">
          <ol className="flex items-center gap-2 text-sm"><li><Link to="/" className="text-primary">Home</Link></li><li className="text-primary-foreground/50"><ChevronRight className="h-4 w-4" /></li><li className="text-primary-foreground/70">Huyton</li></ol>
        </div>
      </nav>
      <article className="border-b border-secondary bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom section-padding">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">Professional Gutter Cleaning in Huyton</h1>
          <Button size="lg" asChild><a href="tel:+447845463877"><Phone className="h-5 w-5 mr-2" />Get Free Quote</a></Button>
        </div>
      </article>
      <div className="container-custom section-padding">
        <div className="max-w-4xl">
          <section className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg p-8 border border-accent/30 text-center">
            <Button size="lg" asChild><a href="tel:+447845463877"><Phone className="h-5 w-5 mr-2" />Call: 07845 463877</a></Button>
          </section>
        </div>
      </div>
    </main>
  );
}
