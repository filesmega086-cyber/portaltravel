import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tripTabs = [
  { value: "round", label: "Round Trip" },
  { value: "oneway", label: "One Way" },
  { value: "multi3", label: "Multi City (3 Segment)" },
  { value: "multi", label: "Multi City" },
]

const sellingPoints = [
  {
    title: "24/7 Customer Support",
    description: "Round the clock assistance for all your airticket and travel needs.",
    icon: "24/7",
  },
  {
    title: "Central Location Lahore",
    description: "Conveniently located in Lahore for easy access to travel solutions.",
    icon: "LHR",
  },
  {
    title: "Unbeatable Travel Fares",
    description: "Exclusive offers on airtickets, hotels, and vacation packages.",
    icon: "PKR",
  },
  {
    title: "35+ Years Experience",
    description: "Trusted partner for seamless travel services across Pakistan.",
    icon: "35+",
  },
]

const destinations = [
  {
    name: "Dubai",
    location: "Dubai, United Arab Emirates",
    price: "PKR 69,605",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Jeddah",
    location: "Jeddah, Saudi Arabia",
    price: "PKR 94,282",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "London",
    location: "London, United Kingdom",
    price: "PKR 104,005",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Madinah",
    location: "Madinah, Saudi Arabia",
    price: "PKR 79,200",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
]

const exploreCards = [
  {
    title: "Dubai",
    description: "Explore Dubais iconic skyline, luxury shopping, and desert adventures.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Makkah",
    description: "Experience the spiritual heart of Saudi Arabia with curated packages.",
    image:
      "https://images.unsplash.com/photo-1504512485720-7d83a16ee930?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bangkok",
    description: "Discover temples, street food, and vibrant city life.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
]

const testimonials = [
  {
    quote:
      "Excellent service, sorted my payment issue quickly and issued my tickets within minutes. Highly recommended.",
    name: "Ayesha Ahmed",
    role: "CEO",
  },
  {
    quote: "I have booked many times with TGS and they always provide the best service.",
    name: "Navyd Khan",
    role: "Manager",
  },
  {
    quote:
      "Great prices and professional team. The staff kept me updated on WhatsApp and email.",
    name: "Zaid Munir",
    role: "Teacher",
  },
]

function SearchForm() {
  return (
    <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[2.2fr_0.8fr_0.8fr_1.1fr_0.6fr]">
      <div className="relative grid items-stretch gap-4 sm:grid-cols-2">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>From</span>
          </div>
          <Input
            placeholder="Origin"
            className="h-11 rounded-full border-0 bg-slate-100 px-4 text-base placeholder:text-slate-500 focus-visible:ring-0"
          />
        </div>
        <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>To</span>
          </div>
          <Input
            placeholder="Destination"
            className="h-11 rounded-full border-0 bg-slate-100 px-4 text-base placeholder:text-slate-500 focus-visible:ring-0"
          />
        </div>
        <button
          type="button"
          aria-label="Swap origin and destination"
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200 bg-white p-2 text-amber-500 shadow-md"
        >
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 7h11m0 0-3-3m3 3-3 3M17 17H6m0 0 3 3m-3-3 3-3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>Departure</span>
        </div>
        <Input
          placeholder="1 Jan 2026"
          className="h-11 rounded-full border-0 bg-slate-100 px-4 text-base placeholder:text-slate-500 focus-visible:ring-0"
        />
      </div>
      <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M7 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>Return</span>
        </div>
        <Input
          placeholder="2 Jan 2026"
          className="h-11 rounded-full border-0 bg-slate-100 px-4 text-base placeholder:text-slate-500 focus-visible:ring-0"
        />
      </div>
      <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="16" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2 20c1-3 4-5 6-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M22 20c-1-3-4-5-6-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span>Passengers and Class</span>
        </div>
        <Input
          placeholder="1 Traveller, Economy"
          className="h-11 rounded-full border-0 bg-slate-100 px-4 text-base placeholder:text-slate-500 focus-visible:ring-0"
        />
      </div>
      <Button className="h-full min-h-[92px] w-full rounded-2xl bg-amber-500 px-8 text-lg font-semibold text-white hover:bg-amber-600">
        Search
      </Button>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900">
      <header className="bg-[#4b8f8c] text-white">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-2 font-bold uppercase tracking-wide">
              TGS
            </div>
            <div>
              <p className="text-lg font-semibold">Tawaf Global Services</p>
              <p className="text-xs uppercase tracking-[0.28em] text-white/70">Travel Portal</p>
            </div>
          </div>
          <nav className="hidden flex-wrap items-center gap-6 text-sm font-semibold lg:flex">
            <span>Flight</span>
            <span>PKR</span>
            <span>Call +92 42111111003</span>
            <span>Retrieve Booking</span>
          </nav>
          <Button className="rounded-full bg-amber-500 px-6 text-white hover:bg-amber-600">Sign In</Button>
        </div>
      </header>

      <main>
        <section
          className="relative min-h-[320px] overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-black/35" />
          <div className="container relative py-20 text-center text-white">
            <h1 className="text-4xl font-bold tracking-wide drop-shadow md:text-5xl">TGS TRAVEL YOUR WAY!</h1>
            <p className="mt-3 text-lg text-white/90">
              Search flights, hotels, and tours with a clean and modern booking experience.
            </p>
          </div>
        </section>

        <div className="container relative z-10 -mt-14 pb-10">
          <Card className="rounded-2xl border-0 shadow-2xl">
            <CardContent className="space-y-4 p-6">
              <Tabs defaultValue="round">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <TabsList className="flex flex-wrap gap-2 rounded-full bg-slate-100 p-1">
                    {tripTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="rounded-full px-4 py-2 text-sm font-semibold data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <input type="checkbox" className="h-4 w-4 accent-amber-500" />
                    Flexible dates +/- 3 days
                  </label>
                </div>
                {tripTabs.map((tab) => (
                  <TabsContent key={tab.value} value={tab.value}>
                    <SearchForm />
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <section className="bg-white section-shell">
          <div className="container space-y-10 text-center">
            <div className="space-y-3">
              <h2 className="text-3xl font-semibold">Why Book With Us?</h2>
              <p className="mx-auto max-w-2xl text-slate-600">
                Discover the unbeatable benefits and exclusive advantages of booking directly with TGS.
              </p>
            </div>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {sellingPoints.map((point) => (
                <div key={point.title} className="space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-lg font-bold text-amber-600">
                    {point.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{point.title}</h3>
                  <p className="text-sm text-slate-600">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell">
          <div className="container space-y-8 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold">Top Destination For You</h2>
              <p className="mx-auto max-w-2xl text-slate-600">
                Explore the best travel destinations for your next adventure with TGS.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {destinations.map((destination) => (
                <Card key={destination.name} className="overflow-hidden border border-amber-200 text-left">
                  <img src={destination.image} alt={destination.name} className="h-40 w-full object-cover" loading="lazy" />
                  <CardContent className="space-y-2 p-4">
                    <p className="text-sm font-semibold text-slate-500">One Way</p>
                    <CardTitle className="text-lg">{destination.name}</CardTitle>
                    <CardDescription className="text-sm text-slate-600">{destination.location}</CardDescription>
                    <p className="pt-2 text-right text-lg font-semibold text-slate-800">{destination.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell bg-[#a55b16] text-white">
          <div className="container space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold">Explore with TGS</h2>
                <p className="text-white/80">Discover destinations that match your mood and travel style.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="h-10 w-10 rounded-full border-white/40 bg-white/10 px-0 text-white">
                  {"<"}
                </Button>
                <Button className="h-10 w-10 rounded-full bg-white px-0 text-[#a55b16] hover:bg-white/90">{">"}</Button>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {exploreCards.map((card) => (
                <Card key={card.title} className="overflow-hidden border-0 bg-white text-slate-900">
                  <img src={card.image} alt={card.title} className="h-56 w-full object-cover" loading="lazy" />
                  <CardContent className="space-y-2 p-4">
                    <CardTitle className="text-lg">{card.title}</CardTitle>
                    <CardDescription className="text-sm text-slate-600">{card.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell bg-[#4b8f8c] text-white">
          <div className="container space-y-10">
            <p className="mx-auto max-w-3xl text-center text-white/90">
              Discover how we have made a difference for our clients and see why they trust TGS to deliver exceptional
              travel experiences every time.
            </p>
            <div className="grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="border-0 bg-white text-slate-900">
                  <CardContent className="space-y-4 p-6">
                    <p className="text-sm text-slate-700">{testimonial.quote}</p>
                    <div className="text-amber-500">*****</div>
                    <div>
                      <p className="font-semibold text-amber-600">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell bg-white">
          <div className="container text-center">
            <h2 className="text-3xl font-semibold">Prepare yourself and explore the beauty of the world</h2>
            <p className="mt-2 text-slate-600">Join our newsletter</p>
            <div className="mx-auto mt-6 flex w-full max-w-2xl flex-col gap-3 rounded-full bg-slate-100 p-2 sm:flex-row">
              <Input
                placeholder="Enter your email"
                className="h-12 rounded-full border-0 bg-transparent px-4 text-base focus-visible:ring-0"
              />
              <Button className="h-12 rounded-full bg-amber-500 px-8 text-white hover:bg-amber-600">
                Join our newsletter
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#4b8f8c] py-12 text-white">
        <div className="container grid gap-8 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-500 px-3 py-2 font-bold uppercase tracking-wide">TGS</div>
              <div>
                <p className="text-lg font-semibold">Tawaf Global Services</p>
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">Travel Portal</p>
              </div>
            </div>
            <p className="text-sm text-white/80">G 26-Hill View Arcade, 5 Davis Road, Lahore, Pakistan</p>
            <p className="text-sm text-white/80">(+92) 42111111003</p>
          </div>
          <div className="space-y-2 text-sm text-white/80">
            <p className="font-semibold text-white">About</p>
            <p>About TGS</p>
            <p>Contact Us</p>
            <p>Privacy Policy</p>
            <p>Blogs</p>
          </div>
          <div className="space-y-2 text-sm text-white/80">
            <p className="font-semibold text-white">Support</p>
            <p>Insurance Terms</p>
            <p>Bank Transfer Guide</p>
            <p>English</p>
          </div>
          <div className="space-y-2 text-sm text-white/80">
            <p className="font-semibold text-white">Top Domestic Routes</p>
            <p>Karachi to Islamabad</p>
            <p>Karachi to Lahore</p>
            <p>Karachi to Faisalabad</p>
            <p>Karachi to Peshawar</p>
            <p>Lahore to Karachi</p>
            <p>Karachi to Skardu</p>
            <p>Karachi to Quetta</p>
            <p>Karachi to Gwadar</p>
            <p>Islamabad to Skardu</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
