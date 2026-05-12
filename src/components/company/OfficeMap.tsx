import { WorldMap } from '@/components/ui/world-map';
import { MapPin, Phone, Mail } from 'lucide-react';

const offices = [
  {
    name: 'USA Office',
    address: '116 Village Blvd, Suite 200\nPrinceton, New Jersey – 08540',
    phone: '+1 703 665 4255',
    email: 'info@consult-4at.com',
  },
  {
    name: 'India Office',
    address: '3rd Floor, D-Block, I Labs Center\nMadhapur, Hyderabad, Telangana – 500081',
    phone: '+91 90104 33456 | +91 91332 03456',
    email: 'info@consult-4at.com',
  },
  {
    name: 'Australia Office',
    address: 'KG01-86 Courallie Avenue\nHomebush West, NSW – 2140',
    phone: '',
    email: 'info@consult-4at.com',
  },
];

const mapDots = [
  {
    start: { lat: 40.3573, lng: -74.6672, label: 'Princeton, USA' },
    end: { lat: 17.385, lng: 78.4867, label: 'Hyderabad, India' },
  },
  {
    start: { lat: 17.385, lng: 78.4867, label: 'Hyderabad, India' },
    end: { lat: -33.8688, lng: 151.2093, label: 'Sydney, Australia' },
  },
  {
    start: { lat: 40.3573, lng: -74.6672, label: 'Princeton, USA' },
    end: { lat: -33.8688, lng: 151.2093, label: 'Sydney, Australia' },
  },
];

export const OfficeMap = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-primary font-sans text-sm font-semibold uppercase tracking-widest mb-3">Global Presence</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Our Offices</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect with us across three continents.
          </p>
        </div>

        <div className="mb-12">
          <WorldMap dots={mapDots} lineColor="hsl(var(--primary))" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {offices.map((office) => (
            <div key={office.name} className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                {office.name}
              </h3>
              <p className="text-muted-foreground text-sm whitespace-pre-line mb-3">{office.address}</p>
              {office.phone && (
                <p className="text-muted-foreground text-sm flex items-center gap-2 mb-1">
                  <Phone className="w-3.5 h-3.5" />
                  {office.phone}
                </p>
              )}
              <p className="text-muted-foreground text-sm flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                <a href={`mailto:${office.email}`} className="text-primary hover:underline">{office.email}</a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
