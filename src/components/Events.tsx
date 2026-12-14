import { CalendarDays, MapPin, Clock, ExternalLink } from "lucide-react";

const events: {
  date: string;
  title: string;
  venue: string;
  time: string;
  url: string;
  cta: string;
}[] = [];

const Events = () => (
  <section id="events" className="py-24 px-4">
    <div className="container mx-auto max-w-3xl">
      <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-center mb-4">
        Kommende <span className="text-primary">konserter</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16 text-lg">
        Se hvor du kan oppleve oss live.
      </p>

      {events.length === 0 ? (
        <p className="text-center text-muted-foreground border border-border rounded-lg bg-card px-6 py-10">
          Ingen planlagte konserter akkurat nå.
        </p>
      ) : (
        <div className="space-y-4">
          {events.map((event, i) => (
            <a
              key={i}
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border rounded-lg p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center gap-3 text-primary font-medium min-w-[160px]">
                <CalendarDays size={20} />
                <span>{event.date}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-serif-display font-bold text-lg group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground text-sm mt-1">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    <span>{event.venue}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    <span>{event.time}</span>
                  </span>
                </div>
              </div>
              <span className="text-sm font-medium text-primary group-hover:underline shrink-0 flex items-center gap-1.5">
                {event.cta}
                <ExternalLink size={16} className="transition-colors" />
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default Events;
