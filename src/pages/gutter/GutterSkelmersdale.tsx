import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function GutterSkelmersdale() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Gutter Cleaning in Skelmersdale | R.R.M Exterior Cleaning',
      description: 'Professional gutter cleaning in Skelmersdale.',
      address: { '@type': 'PostalAddress', addressLocality: 'Skelmersdale', addressCountry: 'GB' },
      telephone: '+447845463877',
      areaServed: 'Skelmersdale'
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);
    document.title = 'Gutter Cleaning Skelmersdale | Professional Services';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Professional gutter cleaning in Skelmersdale. Call: 07845 463877');
    return () => { if (script.parentNode) document.head.removeChild(script); };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <article className="border-b border-secondary bg-gradient-to-b from-secondary/50 to-background">
        <div className="container-custom section-padding">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">Professional Gutter Cleaning in Skelmersdale</h1>
          <Button size="lg" asChild><a href="tel:+447845463877"><Phone className="h-5 w-5 mr-2" />Get Free Quote</a></Button>
        </div>
      </article>
      <div className="container-custom section-padding">
        <section className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg p-8 border border-accent/30 text-center">
          <Button size="lg" asChild><a href="tel:+447845463877"><Phone className="h-5 w-5 mr-2" />Call: 07845 463877</a></Button>
        </section>
      </div>
    </main>
  );
}
