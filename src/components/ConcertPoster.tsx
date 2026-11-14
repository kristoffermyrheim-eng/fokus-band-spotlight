import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin, Ticket, ExternalLink } from "lucide-react";
import posterImage from "@/assets/fokus-goose-plakat.webp.asset.json";

const ticketUrl = "https://goose.hoopla.no/event/1346970082";
const articleUrl = "/nyheter/forjulskonsert-goose-storbandet-fokus";

const ConcertPoster = () => (
  <section id="konsert" className="py-20 px-4 bg-secondary/20 border-y border-border">
    <div className="container mx-auto max-w-5xl">
      <div className="grid md:grid-cols-[minmax(0,340px)_1fr] gap-10 md:gap-14 items-center">
        <a
          href={ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block mx-auto w-full max-w-[300px] sm:max-w-[340px] group"
        >
          <img
            src={posterImage.url}
            alt="Plakat for førjulskonsert med GOOSE og Storbandet Fokus på Støperiet scene lørdag 5. desember kl. 18.00"
            className="w-full h-auto rounded-lg border border-border shadow-xl group-hover:border-primary/40 transition-colors"
            loading="lazy"
          />
        </a>

        <div>
          <p className="text-primary text-xs tracking-[0.25em] uppercase mb-4">
            Førjulskonsert
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold mb-4">
            GOOSE og <span className="text-primary">Storbandet Fokus</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Mannskoret GOOSE og Storbandet Fokus går sammen om en felles konsert på
            Støperiet scene i Tønsberg. Publikum får fyldig mannskorsang, swingende
            storbandmusikk og en smak av jul på samme kveld.
          </p>

          <ul className="space-y-3 mb-10 text-sm">
            <li className="flex items-start gap-3">
              <CalendarDays size={18} className="text-primary mt-0.5 shrink-0" />
              <span>
                <span className="font-medium">Lørdag 5. desember 2026</span>
                <span className="block text-muted-foreground">
                  Konsertstart kl. 18.00 – dørene åpner kl. 17.00
                </span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
              <span>Støperiet scene, Tønsberg</span>
            </li>
            <li className="flex items-start gap-3">
              <Ticket size={18} className="text-primary mt-0.5 shrink-0" />
              <span>
                Billetter kr 380 – kjøpes på Hoopla.no og ved inngangen
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="px-7" asChild>
              <a href={ticketUrl} target="_blank" rel="noopener noreferrer">
                Kjøp billett
                <ExternalLink size={16} />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="px-7" asChild>
              <Link to={articleUrl}>Les mer</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ConcertPoster;
