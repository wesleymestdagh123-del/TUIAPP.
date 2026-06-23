import React, { useState } from "react";

const tuiBlue = "#18004f";
const brightBlue = "#0b55ff";

const Icon = ({ children, className = "", style = {}, size = 22 }) => (
  <span
    className={className}
    style={{
      ...style,
      width: size,
      height: size,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.9,
      lineHeight: 1
    }}
  >
    {children}
  </span>
);

const icons = {
  home: "🏠",
  search: "🔎",
  bookings: "👜",
  account: "👤",
  holidays: "🏖️",
  flights: "✈️",
  experiences: "🎡",
  cruises: "🚢",
  river: "🚤",
  hotels: "🏨",
  transfers: "🚌",
  airport: "🧳",
  car: "🚗"
};

function StatusBar() {
  return (
    <div className="h-8 flex items-center justify-between px-4 text-xs text-gray-800 bg-white">
      <span>11:14</span>
      <span className="w-4 h-4 rounded-full bg-black" />
      <span>⌁ ◉ 64</span>
    </div>
  );
}

function BottomNav({ page, go }) {
  const items = [
    ["home", "Home"],
    ["search", "Search"],
    ["bookings", "Bookings"],
    ["account", "Account"]
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[360px] bg-white border-t border-gray-100 h-[72px] flex justify-around items-center z-50 rounded-b-[24px]">
      {items.map(([key, label]) => (
        <button
          key={key}
          onClick={() => go(key)}
          className="flex flex-col items-center gap-1 text-[11px]"
          style={{ color: page === key ? tuiBlue : "#777" }}
        >
          <Icon size={23}>{icons[key]}</Icon>
          <span className={page === key ? "font-bold" : "font-semibold"}>{label}</span>
        </button>
      ))}
    </div>
  );
}

function Header({ title, closeTo, menu = false }) {
  return (
    <div className="h-12 flex items-center px-4 gap-3 border-b bg-white sticky top-0 z-30">
      <button onClick={closeTo} className="w-9 h-9 rounded-full bg-[#f0eef8] text-3xl" style={{ color: tuiBlue }}>
        ‹
      </button>
      <h1 className="font-black truncate flex-1" style={{ color: tuiBlue }}>{title}</h1>
      {menu && <button className="text-3xl" style={{ color: tuiBlue }}>⋮</button>}
    </div>
  );
}

function AppIcon({ label, active, onClick, icon }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 min-w-[72px] active:scale-95 transition">
      <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl overflow-visible ${active ? "bg-[#1d075f] text-white" : "bg-[#e9fbff] text-[#1d075f]"}`}>
        {icon}
      </div>
      <div className={`text-[10px] whitespace-nowrap ${active ? "bg-gray-200 px-2 py-1" : ""}`} style={{ color: tuiBlue }}>
        {label}
      </div>
    </button>
  );
}
function TuiLogo({ size = "normal" }) {
  const scale = size === "large" ? 1.5 : 1;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: `${1 * scale}px` }}>
      <svg width={46 * scale} height={28 * scale} viewBox="0 0 46 28" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 7 H15" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M13 7 C10 25, 28 24, 34 12" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        <circle cx="37.8" cy="3.8" r="2.5" fill="#E30613" />
      </svg>

      <span
        style={{
          color: "#E30613",
          fontWeight: 800,
          fontSize: `${16 * scale}px`,
          fontFamily: "Arial Black, Arial, sans-serif",
          letterSpacing: "-1px",
          lineHeight: 1,
        }}
      >
        TUI
      </span>
    </div>
  );
}
function HomePage({ openFrom }) {
  const top = [
    ["Holidays", "holidaysForm", icons.holidays],
    ["Flights", "flightsForm", icons.flights],
    ["Experiences", "experiencesPage", icons.experiences],
    ["Marella Cruises", "holidaysForm", icons.cruises],
    ["Hotels", "hotelsForm", icons.hotels],
    ["River Cruises", "riverCruises", icons.river],
    ["Transfers", "transfers", icons.transfers],
    ["Airport Extras", "airportExtras", icons.airport],
    ["Car Hire", "carHire", icons.car],
    ["eCharge", null, "▣"]
  ];

  return (
    <>
      <div className="sticky top-0 bg-white z-40">
        <StatusBar />
        <div className="flex items-center justify-center py-1 relative">
        <TuiLogo />
          <button className="absolute right-7" style={{ color: tuiBlue }}>🔔</button>
        </div>
        <div className="scroll-row overflow-x-auto flex gap-2 px-2 py-2">
          {top.map(([label, target, icon], i) => (
            <AppIcon key={label} icon={icon} label={label} active={i === 0} onClick={() => target && openFrom(target, "home")} />
          ))}
        </div>
        <div className="px-4 py-2 bg-white border-b border-gray-100">
          <button onClick={() => openFrom("holidaysForm", "home")} className="w-full rounded-full border border-blue-600 py-3 font-extrabold" style={{ color: brightBlue }}>
            Search Holidays
          </button>
        </div>
      </div>

      <main className="px-2 pb-24">
      <HeroCard
  title="Save up to £500 this summer"
  subtitle="Book the getaway you've been waiting for. Saving based on 2 adults. Travel by 31st Oct. T&Cs apply."
  image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
/>
        <Section title="Plus, you'll love...">
          <ScrollRow>
          <SmallCard
  title="Use your code to get away for less"
  subtitle="Selected holidays up until Oct 2026. T&Cs apply."
  image="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=600&q=80"
/>

<SmallCard
  title="Save £125 on May 2027 holidays"
  subtitle="...using your code."
  image="https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=600&q=80"
/>
          </ScrollRow>
        </Section>
        <Section title="Holiday deals on a budget">
          <ScrollRow>
          {["£300pp", "£500pp", "£1000pp"].map(p => (
  <div
    key={p}
    className="min-w-[140px] h-[150px] rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col"
  >
    <div className="h-20 overflow-hidden">
  <img
    src={
      p === "£300pp"
        ? "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80"
        : p === "£500pp"
        ? "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80"
        : "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80"
    }
    alt={p}
    className="w-full h-full object-cover"
  />
</div>

    <div className="flex-1 flex items-center justify-center px-3 text-center">
      <div
        className="text-xl font-black leading-tight"
        style={{ color: tuiBlue }}
      >
        Deals under<br />{p}
      </div>
    </div>
  </div>
))}
          </ScrollRow>
        </Section>
        <InfoTile
  title="Price-Match Promise"
  subtitle="Get the best price guaranteed, thanks to the TUI Price-Match"
  icon={
    <svg
      width="42"
      height="24"
      viewBox="0 0 46 28"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 7 H15"
        stroke="#E30613"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M13 7 C10 25, 28 24, 34 12"
        stroke="#E30613"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="37.8" cy="3.8" r="2.5" fill="#E30613" />
    </svg>
  }
/>
        
        <Section title="Book with confidence">
        <div className="space-y-4 mt-4">

<div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
  <img
    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=200&q=80"
    alt="Holiday"
    className="w-16 h-16 min-w-16 max-w-16 rounded-xl object-cover flex-shrink-0"
  />

  <div
    className="text-sm font-bold leading-tight"
    style={{ color: tuiBlue }}
  >
    Hotels, flights, transfers and more all packed up
  </div>
</div>

<div className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
  <img
    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=200&q=80"
    alt="Payment"
    className="w-16 h-16 min-w-16 max-w-16 rounded-xl object-cover flex-shrink-0"
  />

  <div
    className="text-sm font-bold leading-tight"
    style={{ color: tuiBlue }}
  >
    Book and pay, your way
  </div>
</div>

</div>
        </Section>
        <div className="relative rounded-xl border border-gray-200 shadow-sm overflow-hidden my-4">
  <div
    className="absolute inset-0 opacity-25"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  />

  <div className="absolute inset-0 bg-white/70" />

  <div className="relative z-10 p-3 flex items-center gap-3">
    <div className="w-20 h-20 rounded-lg flex items-center justify-center text-3xl">
      📍
    </div>

    <div>
      <div className="text-xl font-extrabold leading-tight" style={{ color: tuiBlue }}>
        Things to do near you
      </div>
      <div className="text-sm text-gray-700">
        Discover Tours, Activities and more
      </div>
    </div>
  </div>
</div>
        
        <Section title="Your latest myTUI deals">
  <ScrollRow>
    <SmallCard
      title="Save £125 on May 2027 holidays"
      subtitle="...using your code."
      image="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80"
    />

    <SmallCard
      title="TUI Deals"
      subtitle="Our best offers."
      image="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80"
    />
  </ScrollRow>
</Section>
        <Section title="Top picks" right="VIEW MORE" subtitle="Find your perfect holiday with our great-value deals.">
          <ScrollRow>
          <SmallCard title="Croatia" image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80" />
<SmallCard title="Greece" image="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80" />
<SmallCard title="Majorca" image="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80" />
          </ScrollRow>
        </Section>
        <Section title="Planning your next getaway?" right="View more" subtitle="Find your perfect holiday, any time of the year.">
          <ScrollRow>
          <SmallCard title="May deals" image="https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=600&q=80" />
          <SmallCard title="June deals" image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" />
<SmallCard title="July deals" image="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80" />
          </ScrollRow>
        </Section>
        <ImagePromo
  title="Florida's Space Coast"
  image="https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&w=900&q=80"
/>
<ImagePromo
  title="Visit Croatia"
  image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
/>
        <BlueBox title="Log in or sign up" text="For offers and more." />
        <Section title="Holiday Break Video's" right="TUI Website" subtitle="Last chance to catch the sun!">
          <ScrollRow>
          <VideoCard
  title="Majorca"
  image="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80"
/>
<VideoCard
  title="Mexico"
  image="https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=500&q=80"
/>
<VideoCard
  title="Gran Canaria"
  image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80"
/>
          </ScrollRow>
        </Section>
        <Section title="City Break Video's" subtitle="Last chance to catch the sun!">
          <ScrollRow>
          <VideoCard
  title="Venice"
  image="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=500&q=80"
/>
<VideoCard
  title="Rome"
  image="https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=500&q=80"
/>
<VideoCard
  title="Antwerp"
  image="https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=500&q=80"
/>
          </ScrollRow>
        </Section>
        <div className="bg-black rounded-lg text-white p-5 my-4 flex items-center justify-center">
  <div className="font-black text-2xl text-center">
    💡 TUI Magic Life
  </div>
</div>
        <HeroCard  title="Get your discount!" subtitle="Discount automatically applied. Jan 2026 - Apr 2027. T&Cs apply. Ends in..." button="Browse Deals" dark />
        <div className="-mt-16">
  <ImagePromo
    title="TUI-Quila Mexico"
    subtitle="Discover beaches, culture and unforgettable resorts in Mexico"
    image="https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=900&q=80"
  />
</div>
        <HeroCard
  title="TUI-Tans"
  subtitle="Get up to £600 off per couple on holidays to Greece, Turkey and more!"
  button="Browse deals"
  countdown
  image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
/>
        <Section title="International inspiration" right="View all" subtitle="Our recommended holidays worldwide">
  <ScrollRow>
    <SmallCard
      title="Guayarmina Princess Hotel - Adults Only"
      image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    />

    <SmallCard
      title="Holiday Village"
      image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80"
    />
  </ScrollRow>
</Section>
        <InfoTile title="Experiences near your place 📍" subtitle="Have a peek!" icon="📍" />
      </main>
    </>
  );
}

function SearchPage({ openFrom }) {
  const products = [
    ["Holidays", "holidaysForm", icons.holidays],
    ["Flights", "flightsForm", icons.flights],
    ["Experiences", "experiencesPage", icons.experiences],
    ["Marella Cruises", "holidaysForm", icons.cruises],
    ["Hotels", "hotelsForm", icons.hotels],
    ["River Cruises", "riverCruises", icons.cruises]
  ];
  const extras = [
    ["Transfers", "transfers", icons.transfers],
    ["eCharge", null, "▣"],
    ["Airport Extras", "airportExtras", "ⓗ"],
    ["Car Hire", "carHire", icons.car]
  ];

  return (
    <main className="px-4 pb-24">
      <StatusBar />
      <h1 className="font-extrabold mt-2 mb-7" style={{ color: tuiBlue }}>Search all products</h1>
      <div className="rounded-full border border-gray-200 px-4 py-4 text-gray-500 mb-6">⌕ &nbsp; Search destination...</div>
      <ListGroup title="Products" items={products} openFrom={openFrom} />
      <ListGroup title="Extras" items={extras} openFrom={openFrom} />
    </main>
  );
}

function BookingsPage({ go, openFrom }) {
  return (
    <main className="pb-24 bg-white">
      <div className="relative overflow-hidden" style={{ height: 265 }}>
  <img
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    alt="Balearic Islands"
    className="absolute inset-0 w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#18004f]/75" />

  <StatusBar />

  
<div className="absolute bottom-10 text-white text-center w-full z-20">
    <h1 className="font-black text-2xl">Balearic Islands, Spain</h1>
    <p className="font-bold text-sm">08 May 2026 - 11 May 2026</p>
  </div>
  <div
  className="absolute left-[-60px] right-[-60px] bottom-[-48px] h-[95px] bg-white z-10 pointer-events-none"
  style={{
    borderTopLeftRadius: "50% 60%",
    borderTopRightRadius: "50% 60%",
  }}
/>
</div>

<div className="px-4 -mt-6 relative z-20">
        <MenuCard
          rows={["📅  Itinerary", "☑️  Travel Checklist", "🔔  Updates and Messages 🔴"]}
          actions={[() => go("itinerary"), () => go("travelChecklist"), null]}
        />

        <Section title="Recommended Extras" right="View all">
          <ScrollRow>
          <SmallCard
  title="Taxi Transfers"
  image="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"
/>
            <SmallCard
              title="Airport Extras"
              image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80"
            />
          </ScrollRow>
        </Section>
      </div>

      <Divider />

      <div className="px-4">
      <h2 className="text-xl font-black my-4">Flight and Transfers</h2>

      <div className="flex items-start gap-3 mb-2">
      <div
  className="rounded-lg border border-gray-200 flex items-center justify-center bg-white"
  style={{ width: 40, height: 40, minWidth: 40, maxWidth: 40, flex: "0 0 40px" }}
>
<svg width="22" height="14" viewBox="0 0 46 28" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7 H15" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M13 7 C10 25, 28 24, 34 12" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <circle cx="37.8" cy="3.8" r="2.5" fill="#E30613" />
    </svg>
  </div>

  <div>
    <h3 className="font-black leading-none" style={{ color: tuiBlue }}>
      Outbound
    </h3>

    <p className="text-xs text-gray-500 mt-1">
      Friday 8, May at 06:00 · TOM2538
    </p>
  </div>
</div>

<MenuCard rows={["✈️  Fly to Ibiza Airport", "🚌  Hotel transfer"]} actions={[() => go("flightDetails"), () => go("transferDetails")]} />

<div className="flex items-start gap-3 mt-4 mb-2">
<div
  className="rounded-lg border border-gray-200 flex items-center justify-center bg-white"
  style={{ width: 40, height: 40, minWidth: 40, maxWidth: 40, flex: "0 0 40px" }}
>
<svg width="22" height="14" viewBox="0 0 46 28" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7 H15" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M13 7 C10 25, 28 24, 34 12" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <circle cx="37.8" cy="3.8" r="2.5" fill="#E30613" />
    </svg>
  </div>

  <div>
    <h3 className="font-black leading-none" style={{ color: tuiBlue }}>
      Inbound
    </h3>

    <p className="text-xs text-gray-500 mt-1">
      Monday 11, May at 11:55 · TOM2123
    </p>
  </div>
</div>

<MenuCard rows={["✈️  Fly to Manchester Airport", "💺  Seats and luggage", "🚌  Airport Transfer"]} actions={[() => go("returnFlightDetails"), () => go("flightExtras"), () => go("transferDetails")]} />
      </div>

      <Divider />

      <div className="px-4">
  <h2 className="text-xl font-black my-4">My Hotel</h2>

  <div className="flex items-start gap-3 mb-3">
    <div className="w-9 h-9 rounded-lg bg-[#18004f] text-white flex items-center justify-center text-xl">
    🏢
    </div>

    <div>
      <h3 className="font-black leading-tight" style={{ color: tuiBlue }}>
        Invisa Figueral Resort Cala Blanca & Cala Verde
      </h3>
      <p className="text-xs text-gray-500">3 Nights</p>
    </div>
  </div>

  <MenuCard rows={["🏨  Hotel"]} actions={[() => go("hotelOverview")]} />
</div>

      <Divider />

      <div className="px-4">
        <h2 className="text-xl font-black my-4">My Destination</h2>
        <MenuCard rows={["Important Information"]} />
      </div>

      <Divider />

      <div className="px-4">
        <h2 className="text-xl font-black my-4">Manage my booking</h2>
        <p className="text-xs text-gray-600 mb-1">Booking reference: 27927365</p>
        <p className="text-xs text-gray-600 mb-4">Passengers: Mr Ferdinand Scarborough, Miss Amado Theodoric</p>
        <MenuCard
  rows={["Travel Wallet", "Manage Booking", "Contact Us"]}
  actions={[
    () => go("travelWallet"),
    () => go("manageBooking"),
    () => openFrom("contactUs", "bookings")
  ]}
/>
      </div>
    </main>
  );
}

function ItineraryPage({ go }) {
  return (
    <main className="pb-24 bg-white">
      <StatusBar />
      <Header title="Itinerary" closeTo={() => go("bookings")} />

      <div className="px-5 pt-8 pb-5 relative">
        <div className="absolute left-5 top-8 bottom-10 border-l border-gray-300"></div>

        <TimelineDay title="Friday, 8 May">
          <ItineraryCard top="06:00 Manchester Airport" main="MAN - IBZ" sub="TOM2538" icon="✈" onClick={() => go("flightDetails")} />
          <ItineraryCard main="Hotel transfer" sub="Full transfer details will be ready upon your arrival" icon="🚘" onClick={() => go("transferDetails")} />
          <ItineraryCard main="Invisa Figueral Resort Cala Blanca & Cala Verde" sub="2 adults, 1 child · 3 nights" icon="🏨" image onClick={() => go("hotelOverview")} />
        </TimelineDay>

        <div className="ml-6 py-6 text-lg font-black text-gray-600">09 May <span className="mx-3">→</span> 10 May</div>

        <TimelineDay title="Monday, 11 May">
          <ItineraryCard main="Invisa Figueral Resort Cala Blanca & Cala Verde" sub="2 adults, 1 child · 3 nights" icon="🏨" image onClick={() => go("hotelOverview")} />
          <ItineraryCard main="Airport transfer" sub="Your travel from your hotel to the airport" icon="🚘" onClick={() => go("transferDetails")} />
          <ItineraryCard top="11:55 Ibiza Airport" main="IBZ - MAN" sub="TOM2123" icon="✈" onClick={() => go("returnFlightDetails")} />
        </TimelineDay>
      </div>
    </main>
  );
}

function TimelineDay({ title, children }) {
  return (
    <section className="relative pl-6 mb-5 pt-3">
      <div className="absolute left-[-3px] top-5 w-2 h-2 rounded-full border bg-white z-10"></div>

      <h2 className="relative z-10 font-black text-gray-600 text-lg mb-3 leading-7 bg-white">
        {title}
      </h2>

      <div className="space-y-2">{children}</div>
    </section>
  );
}

function ItineraryCard({ top, main, sub, icon, image = false, onClick }) {
  return (
    <button onClick={onClick} className="w-full rounded-xl border border-gray-200 bg-white shadow-sm text-left overflow-hidden">
      {image && (
  <div className="h-32 overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80"
      alt="Hotel"
      className="w-full h-full object-cover"
    />
  </div>
)}
      <div className="p-4 flex items-center gap-3" style={{ color: tuiBlue }}>
        <div className="text-2xl">{icon}</div>
        <div className="flex-1">
          {top && <div className="text-sm"><b>{top.split(" ")[0]}</b> {top.split(" ").slice(1).join(" ")}</div>}
          <div className="font-black text-lg leading-tight">{main}</div>
          <div className="text-xs text-gray-500">{sub}</div>
        </div>
        <div className="text-3xl">›</div>
      </div>
    </button>
  );
}

function HotelOverviewPage({ go }) {
  const [tab, setTab] = useState("overview");
  const [expanded, setExpanded] = useState({});
  const toggle = key => setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  const tabs = [
    ["overview", "Overview"],
    ["facilities", "Facilities"],
    ["location", "Location"],
    ["rooms", "Rooms"]
  ];

  return (
    <main className="pb-24 bg-white">
      <div className="relative h-72 bg-gradient-to-br from-sky-200 to-orange-200 overflow-hidden">
        <StatusBar />
        <button
  onClick={() => go("itinerary")}
  className="absolute top-10 left-4 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center z-20"
  style={{ color: tuiBlue }}
>
  <span className="text-2xl leading-none">‹</span>
</button>
        <button className="absolute top-10 right-4 w-10 h-10 rounded-full bg-white text-2xl z-20" style={{ color: tuiBlue }}>⤴</button>
        <img
  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
  alt="Hotel"
  className="absolute inset-0 w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-black/10" />
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">1/31</div>
      </div>

      <div className="px-5 py-4">
        <h1 className="text-4xl font-black leading-tight" style={{ color: tuiBlue }}>Invisa Figueral Resort Cala Blanca & Cala Verde</h1>

        <div className="grid grid-cols-4 mt-8 border-b">
          {tabs.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`pb-3 capitalize font-black text-sm ${tab === key ? "border-b-4" : ""}`}
              style={{ color: tab === key ? tuiBlue : "#666", borderColor: tuiBlue }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "overview" && <HotelOverviewTab expanded={expanded.overview} toggle={() => toggle("overview")} />}
        {tab === "facilities" && <FacilitiesTab expanded={expanded} toggle={toggle} />}
        {tab === "location" && <LocationTab expanded={expanded.locationInfo} toggle={() => toggle("locationInfo")} />}
        {tab === "rooms" && <RoomsTab />}
      </div>
    </main>
  );
}

function HotelOverviewTab({ expanded, toggle }) {
  return (
    <div>
      <div className="flex justify-between items-center py-5 border-b">
        <div>
          <div className="text-gray-500">Friday</div>
          <div className="text-3xl font-black">08/05/2026</div>
          <div className="text-gray-500">Check in</div>
        </div>
        <div className="text-3xl text-gray-400">•──•</div>
        <div className="text-right">
          <div className="text-gray-500">Monday</div>
          <div className="text-3xl font-black">11/05/2026</div>
          <div className="text-gray-500">Check out</div>
        </div>
      </div>

      <section className="py-6 border-b">
        <h2 className="text-xl font-black mb-4">TUI service in destination</h2>
        <p className="text-gray-600 leading-7">TUI reps will be on hand to help with all your questions and to sort out any niggles both in the hotel during your stay and 24/7 in the chat</p>
      </section>

      <section className="py-6">
        <h2 className="text-xl font-black mb-4">Overview</h2>
        <p className="text-gray-600 leading-7">
          {expanded
            ? "Grown-ups get their own child-free pool, plus a no youngsters allowed bar terrace for evening tipples. Thanks to the clifftop plot, panoramic views of Playa Es Figueral are on full display, too. And it only takes five minutes to stroll to the nearest belt of sand."
            : "Grown-ups get their own child-free pool, plus a no youngsters allowed bar terrace for evening tipples. Thanks to the clifftop plot, panoramic views of Playa Es Figueral are on full display..."}
        </p>
        <button onClick={toggle} className="mt-5 font-black text-blue-600 text-lg">{expanded ? "Read less" : "Read more"}</button>
      </section>
    </div>
  );
}

function FacilitiesTab({ expanded, toggle }) {
  const sections = [
    ["Food & Drink", "There are four buffet restaurants including the Nun at the Cala Verde.", "There are four buffet restaurants including the Nun at the Cala Verde. Between them they serve up a great mix of fish, seafood, roasts, burgers and pizza, and a sea view at the Marina buffet. Along with paella and chicken, look out for nightly specials like Chinese and Mexican."],
    ["Swimming Pool", "The four main pools include an adults-only number and chillout space.", "The four main pools include an adults-only number and chillout space complete with Balinese-style sunloungers and thatched pergolas. There's an indoor pool with a whirlpool as well. The Pirate Island splash park is shared between the two hotels. The bar here does a good line in soft drinks and snacks. There's one more kids' pool in the mini club, too."],
    ["Entertainment", "Both parts lay on a good spread of entertainment.", "Both parts lay on a good spread of entertainment, with cabaret, karaoke and quiz nights taking the applause alongside bingo, folklore shows and themed evenings. Down at Cala Blanca, the Buddha Chillout area is a tranquil spot for cocktails and mood music."],
    ["Health & Beauty", "Each hotel has a gym. When it comes to relaxation, you might want to treat yourself to a massage.", "Each hotel has a gym. When it comes to relaxation, you might want to treat yourself to a massage."]
  ];

  return (
    <div className="py-6 space-y-8">
      {sections.map(([title, short, full]) => (
        <ExpandableSection key={title} title={title} short={short} full={full} expanded={expanded[title]} toggle={() => toggle(title)} />
      ))}
      <StaticSection title="Sports" text="The multi-sports court has tennis and football, plus there's rifle shooting, archery and water polo." />
      <StaticSection title="Best for" text="Families" />
      <OtherSection expanded={expanded.other} toggle={() => toggle("other")} />
    </div>
  );
}

function ExpandableSection({ title, short, full, expanded, toggle }) {
  return (
    <div className="border-b pb-6">
      <h2 className="text-xl font-black mb-4">{title}</h2>
      <p className="text-gray-600 leading-7">{expanded ? full : short}</p>
      {short !== full && <button onClick={toggle} className="mt-5 font-black text-blue-600">{expanded ? "Read less" : "Read more"}</button>}
    </div>
  );
}

function StaticSection({ title, text }) {
  return (
    <div className="border-b pb-6">
      <h2 className="text-xl font-black mb-4">{title}</h2>
      <p className="text-gray-600 leading-7">{text}</p>
    </div>
  );
}

function OtherSection({ expanded, toggle }) {
  const short = "Kids' club\nEvening entertainment programme\nBuffet restaurant\nBuffet restaurant...";
  const full = "Kids' club\nEvening entertainment programme\nBuffet restaurant\nKids' pool\nOutdoor pool\nSplash park\nHot tub/whirlpool\nGym\nTennis\nMulti-sports court\nTable tennis\nGames room\nPlayground\nLaundry service\nBaby equipment\nMassage\nPool bar\nWatersports\nAdult only areas\nFree Wi-Fi\nMini-disco\nGardens\nBingo\nPool towels\n24-hour reception\nParking\nIndoor pool";

  return (
    <div>
      <h2 className="text-xl font-black mb-4">Other</h2>
      <p className="text-gray-600 leading-7 whitespace-pre-line">{expanded ? full : short}</p>
      <button onClick={toggle} className="mt-5 font-black text-blue-600">{expanded ? "Read less" : "Read more"}</button>
    </div>
  );
}

function LocationTab({ expanded, toggle }) {
  const short = "Where to stay in Ibiza\nIt all depends on your vibe. San Antonio is famous for its buzzing nightlife and gorgeous sunsets...";
  const full = "Where to stay in Ibiza\nIt all depends on your vibe. San Antonio is famous for its buzzing nightlife and gorgeous sunsets. Playa d'en Bossa has the island's longest beach and superclubs that turn up the volume, with Ibiza Town just next door. Portinatx sits on the other end of the scale, pairing the island's scenic north with a family-friendly feel.\n\nBest time to visit Ibiza\nJuly and August are when things really ramp up, with the peak heat coinciding with peak clubbing season.\n\nDalt Vila and hippy markets\nDalt Vila, Ibiza's UNESCO Old Town, is cocooned by Medieval stone walls and watched over by a fortress that dates back to the 10th century.\n\nA day trip to Formentera\nA ferry from Ibiza Town gets you to its little sister Formentera in just 30 minutes.";

  return (
    <div className="py-6 space-y-8">
      <div className="border-b pb-6">
        <h2 className="text-xl font-black mb-4">Location</h2>
        <p className="text-gray-600">On the beach</p>
      </div>
      <div className="border-b pb-6">
        <h2 className="text-xl font-black mb-4">Resort Information</h2>
        <p className="text-gray-600 leading-7 whitespace-pre-line">{expanded ? full : short}</p>
        <button onClick={toggle} className="mt-5 font-black text-blue-600">{expanded ? "Read less" : "Read more"}</button>
      </div>
      <div>
        <h2 className="text-xl font-black mb-4">See location in map</h2>
        <div className="h-48 rounded-lg overflow-hidden border bg-gradient-to-br from-cyan-100 to-blue-200 flex items-center justify-center text-6xl">📍</div>
      </div>
    </div>
  );
}

function RoomsTab() {
  return (
    <div className="py-5">
      <h2 className="text-lg font-black mb-7">About your room</h2>

      <section className="mb-7">
        <h3 className="font-black mb-4">Guests</h3>
        <p className="text-gray-600 leading-6">Mr Ferdinand Scarborough, Miss Amado Theodoric, Miss Abram Scarborough</p>
      </section>

      <section className="mb-7">
        <h3 className="font-black mb-4">Room Type</h3>
        <p className="text-gray-600">Twin Room</p>
      </section>

      <section className="mb-7">
        <h3 className="font-black mb-4">Board Type</h3>
        <p className="text-gray-600">All Inclusive</p>
      </section>
    </div>
  );
}

function TransferDetailsPage({ go }) {
  const [tab, setTab] = useState("hotel");

  return (
    <main className="pb-24 bg-white">
      <StatusBar />
      <Header title="Transfer" closeTo={() => go("itinerary")} />
      <div className="grid grid-cols-2 border-b">
        <button onClick={() => setTab("hotel")} className={`py-4 font-black ${tab === "hotel" ? "border-b-4" : ""}`} style={{ color: tuiBlue, borderColor: tab === "hotel" ? tuiBlue : "transparent" }}>Hotel</button>
        <button onClick={() => setTab("airport")} className={`py-4 font-black ${tab === "airport" ? "border-b-4" : ""}`} style={{ color: tuiBlue, borderColor: tab === "airport" ? tuiBlue : "transparent" }}>Airport</button>
      </div>

      <div className="px-5 py-8">
        <div className="h-32 flex items-center justify-center text-7xl mb-6">🚌</div>
        {tab === "hotel" ? (
          <div>
            <h2 className="text-2xl font-black mb-2" style={{ color: tuiBlue }}>Transfer to your hotel</h2>
            <p className="text-gray-600 mb-6">Friday, 8 May 2026</p>
            <TransferInfo label="From" value="Ibiza Airport (IBZ)" />
            <TransferInfo label="To" value="Invisa Figueral Resort Cala Blanca & Cala Verde" />
            <TransferInfo label="Meeting point" value="TUI arrivals desk in the arrivals hall" />
            <TransferInfo label="Estimated departure" value="10:30" />
            <TransferInfo label="Estimated journey time" value="1 hour 15 minutes" />
            <p className="text-sm text-gray-500 mt-5">Please look out for the TUI team after baggage collection. They will direct you to your transfer coach.</p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-black mb-2" style={{ color: tuiBlue }}>Transfer to the airport</h2>
            <p className="text-gray-600 mb-6">Monday, 11 May 2026</p>
            <TransferInfo label="From" value="Invisa Figueral Resort Cala Blanca & Cala Verde" />
            <TransferInfo label="To" value="Ibiza Airport (IBZ)" />
            <TransferInfo label="Pick-up point" value="Main hotel entrance" />
            <TransferInfo label="Pick-up time" value="08:15" />
            <TransferInfo label="Flight departure" value="11:55" />
            <p className="text-sm text-gray-500 mt-5">Please be at the pick-up point at least 10 minutes before your scheduled transfer time.</p>
          </div>
        )}
        <div className="flex justify-between mt-8">
          <span className="text-gray-500">Need help?</span>
          <button className="font-black text-blue-600">Contact us</button>
        </div>
      </div>
    </main>
  );
}

function TransferInfo({ label, value }) {
  return (
    <div className="border-t py-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="font-bold" style={{ color: tuiBlue }}>{value}</div>
    </div>
  );
}

function FlightDetailsPage({ go, openShare, returnFlight = false }) {
  const details = returnFlight
    ? {
        heading: "Return Mon 11 May 2026",
        leftTime: "11:55",
        leftAirport: "Ibiza Airport",
        leftCode: "IBZ",
        rightTime: "13:35",
        rightAirport: "Manchester Airport",
        rightCode: "MAN",
        flightNumber: "TOM2123",
        pnr: "I688NC"
      }
    : {
        heading: "Outbound Fri 08 May 2026",
        leftTime: "06:00",
        leftAirport: "Manchester Airport",
        leftCode: "MAN",
        rightTime: "09:40",
        rightAirport: "Ibiza Airport",
        rightCode: "IBZ",
        flightNumber: "TOM2538",
        pnr: "J688NC"
      };

  return (
    <main className="pb-24 bg-white">
      <StatusBar />
      <Header title="Flight details" closeTo={() => go("itinerary")} />
      <div className="px-5 py-6">
        <h2 className="text-2xl font-black mb-8" style={{ color: tuiBlue }}>{details.heading}</h2>

        <div className="flex items-center justify-between mb-6" style={{ color: tuiBlue }}>
          <div>
            <div className="text-4xl font-black">{details.leftTime}</div>
            <div className="text-gray-600 mt-2">{details.leftAirport}<br />({details.leftCode})</div>
          </div>
          <div className="flex-1 px-3 text-center text-2xl text-sky-300">✈━━</div>
          <div className="text-right">
            <div className="text-4xl font-black">{details.rightTime}</div>
            <div className="text-gray-600 mt-2">{details.rightAirport}<br />({details.rightCode})</div>
          </div>
        </div>

        <div className="space-y-4 text-sm border-t pt-4" style={{ color: tuiBlue }}>
          <div className="flex justify-between"><span className="flex items-center gap-1"><TuiLogo /> Airways</span><span>TOM</span></div>
          <div className="flex justify-between border-t pt-4"><span>Flight number:</span><span>{details.flightNumber}</span></div>
          <div className="flex justify-between border-t pt-4"><span>PNR number:</span><span>{details.pnr}</span></div>
          <div className="flex justify-between border-t pt-4"><span>Aircraft type:</span><span>Boeing 738-189</span></div>
        </div>

        <button onClick={() => go("flightExtras")} className="w-full rounded-full border border-blue-600 py-4 mt-10 font-black text-lg" style={{ color: brightBlue }}>View all extras</button>
        <button onClick={openShare} className="w-full rounded-full border border-blue-600 py-4 mt-4 font-black text-lg" style={{ color: brightBlue }}>Share my flight details</button>

        <p className="text-gray-500 text-sm mt-6">Please note that flights are subject to change at any time. All times are quoted in local time.</p>
      </div>
    </main>
  );
}

function FlightExtrasPage({ go }) {
  return (
    <main className="pb-24 bg-white">
      <StatusBar />
      <Header title="Extras" closeTo={() => go("flightDetails")} />
      <div className="px-5 py-4">
        <Section title="Flight extras">
          <ExtrasRow title="Extra luggage" subtitle="Add checked baggage before you fly" emoji="🧳" />
          <ExtrasRow title="Select your seats" subtitle="Choose where you want to sit" emoji="💺" />
        </Section>
        <Section title="Holiday extras">
          <ExtrasRow title="Travel Money" subtitle="0% commission" emoji="💶" />
          <ExtrasRow title="Gift Cards" subtitle="Give the gift of travel" emoji="🎁" />
        </Section>
        <Section title="Experiences">
          <ExtrasRow title="Ibiza Sunset Catamaran" subtitle="Cruise and drinks included" emoji="⛵" />
        </Section>
      </div>
    </main>
  );
}

function ExtrasRow({ title, subtitle, emoji = "🧳" }) {
  return (
    <button className="w-full flex items-center gap-4 py-4 border-b text-left">
      <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center text-4xl">{emoji}</div>
      <div className="flex-1">
        <div className="font-medium text-lg" style={{ color: tuiBlue }}>{title}</div>
        <div className="text-gray-500">{subtitle}</div>
      </div>
      <div className="text-3xl" style={{ color: tuiBlue }}>›</div>
    </button>
  );
}

function TravelChecklistPage({ go }) {
  return (
    <main className="pb-32 bg-white min-h-screen relative">
      <StatusBar />
      <Header title="Travel Checklist" closeTo={() => go("bookings")} />
      <div className="px-5 py-5">
        <h2 className="font-black text-lg mb-2">Things to-do</h2>
        <p className="text-gray-600">0 out of 6 item(s) completed</p>
      </div>
      <div className="absolute bottom-[88px] left-0 right-0 flex justify-center">
        <button onClick={() => go("createChecklist")} className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg">
          Create new checklist
        </button>
      </div>
    </main>
  );
}

function CreateChecklistPage({ go }) {
  return (
    <main className="bg-white min-h-screen">
      <StatusBar />
      <div className="flex items-center gap-4 px-5 py-3 border-b bg-white">
        <button onClick={() => go("travelChecklist")} className="text-3xl leading-none">×</button>
        <h1 className="font-black text-lg flex-1" style={{ color: tuiBlue }}>Create new checklist</h1>
        <button className="font-black text-blue-300">Save</button>
      </div>
      <div className="px-7 pt-7">
        <div className="h-10 text-3xl text-gray-500">|</div>
        <div className="border-b-2 border-blue-600"></div>
      </div>

      
    </main>
  );
}

function KeyButton({ children }) {
  return <button className="bg-white rounded-md py-2 text-lg shadow-sm">{children}</button>;
}

function AccountPage({ go, openFrom }) {
  return (
    <main className="px-4 pb-24">
      <StatusBar />
      <div className="text-center pt-10 pb-8">
        <div className="mx-auto w-24 h-24 rounded-full border-4 flex items-center justify-center text-4xl" style={{ borderColor: tuiBlue }}>♥</div>
        <h1 className="font-black text-xl mt-6 leading-tight" style={{ color: tuiBlue }}>Log in or register to<br />unlock your myTUI<br />benefits</h1>
        <p className="text-sm mt-6" style={{ color: tuiBlue }}>Unlock deals, view searches and<br />manage your bookings all in one place<br />with myTUI</p>
        <button className="bg-blue-600 text-white rounded-full py-3 w-[85%] mt-7 font-bold">Log in</button>
        <button className="border border-blue-600 text-blue-600 rounded-full py-3 w-[85%] mt-3 font-bold">Register</button>
      </div>
      <Section title="Deals and discounts"><InfoTile title="myTUI members get more" subtitle="Tap here to log in or sign up and access deals tailored just for you" icon="%" /></Section>
      <Section title="Shortlists"><MenuCard rows={["My shortlist"]} /></Section>
      <Section title="App settings">
  <MenuCard
    rows={["Country selection", "Privacy Preferences", "Push notifications", "App information"]}
    actions={[
      () => go("countrySelection"),
      () => go("privacyPreferences"),
      () => go("pushNotifications"),
      () => go("appInformation")
    ]}
  />
</Section>
<Section title="App feedback">
  <MenuCard
    rows={["What do you think of the app?"]}
    actions={[() => openFrom("reportIssue", "account")]}
  />
</Section>
      <Section title="Legal and data"><MenuCard rows={["Terms and conditions", "TUI Experiences terms and conditions", "Privacy policy", "Accessibility Statement"]} /></Section>
    </main>
  );
}

function SearchFormPage({ type, closeTo }) {
  const isFlights = type === "Flights";

  return (
    <main className="min-h-full bg-[#e8fbff] px-4 pb-24">
      <StatusBar />
      <div className="flex items-center gap-4 mb-7">
        <button onClick={closeTo} className="w-9 h-9 rounded-full border text-3xl" style={{ color: tuiBlue }}>×</button>
        <h1 className="font-black" style={{ color: tuiBlue }}>{type}</h1>
      </div>
      {isFlights && <div className="flex justify-between mb-5 text-sm" style={{ color: tuiBlue }}><span>🔘 Return trip</span><span>○ One way trip</span></div>}
      <div className="space-y-2">
        <FormField icon="✈" label="Flying from" value="Choose airports" />
        {isFlights ? <FormField icon="⌁" label="Flying to" value="Choose airports" /> : <FormField icon="⌖" label="Where to" value="Any destination" />}
        {isFlights ? (
          <div className="grid grid-cols-2 gap-2">
            <FormField icon="▣" label="Outbound" value="Select date" />
            <FormField icon="▣" label="Return" value="Select date" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <FormField icon="▣" label="When" value="Select a date" />
            <FormField icon="⌄" label="How flexible" value="+- 3 days" />
          </div>
        )}
        {!isFlights && <FormField icon="◴" label="How long" value="7 nights" />}
        <FormField icon="♙" label={isFlights ? "Passengers" : "Rooms & Guests"} value={isFlights ? "1 Adult" : "2 Adults"} />
      </div>
      <button className="w-full rounded-full bg-blue-600 text-white py-4 font-black mt-7 text-lg">Search</button>
      {!isFlights && <button className="w-full border mt-11 bg-white py-4 text-left px-5 font-black text-lg" style={{ color: tuiBlue }}>♡ Shortlist</button>}
    </main>
  );
}

function ContentPage({ title, closeTo, children, menu = false }) {
  return (
    <main className="pb-24">
      <StatusBar />
      <Header title={title} closeTo={closeTo} menu={menu} />
      <div className="px-3 py-4">{children}</div>
    </main>
  );
}

function ExperiencesPage({ closeTo }) {
  return (
    <ContentPage title="Experiences" closeTo={closeTo}>
      <InfoTile title="Things to do near you" subtitle="Discover Tours, Activities and more" icon="📍" />
      <Section title="No passport needed" right="View More" subtitle="Our top experiences in the UK">
        <div className="grid grid-cols-3 gap-4 mt-3">
        <SmallGrid
  title="London Eye"
  image="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=500&q=80"
/>
<SmallGrid
  title="Harry Potter Studios"
  image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80"
/>
<SmallGrid
  title="Loch Ness"
  image="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
/>
<SmallGrid
  title="Madame Tussauds"
  image="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80"
/>
<SmallGrid
  title="London City Pass"
  image="https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=500&q=80"
/>
<SmallGrid
  title="The Shard"
  image="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=500&q=80"
/>
        </div>
      </Section>
      <ImagePromo title="TUI Collection experiences" subtitle="Explore destinations like never before" emoji="🍹" />
    </ContentPage>
  );
}

function RiverCruisesPage({ closeTo }) {
  return (
    <ContentPage title="River Cruise Holidays 2026/..." closeTo={closeTo} menu>
      <ImagePromo title="Last-minute Danube sailings" subtitle="Explore Austria, Germany and Hungary with a River cruise." emoji="🚢" />
      <ImagePromo title="Hop aboard TUI Aria this summer" subtitle="Discover Europe's waterways and save up to £200pp." emoji="🌅" />
      <ImagePromo title="Get your Christmas 2026 sailing sorted" subtitle="...and enjoy Europe's best Christmas markets." emoji="🎄" />
      <Section title="Our latest deals">
        <DealCard name="Nile" price="£1529pp" date="Sept 2026 - March 2027" />
        <DealCard name="Christmas" price="£1,229pp" date="Nov - Dec 2026" />
        <DealCard name="Summer" price="£1,649pp" date="April - Oct 2027" />
      </Section>
      <button className="mx-auto block border border-blue-600 rounded-full px-6 py-2 text-blue-600 font-bold my-5">View all deals here</button>
      <Section title="Reasons to book a TUI River Cruise" subtitle="Find out more here">
        <ScrollRow>
          <Benefit title="Holiday Protection" text="ATOL and ABTA protected." emoji="🛡️" />
          <Benefit title="Award winning" text="Winners at the 2025 British Travel Awards" emoji="🏆" />
          <Benefit title="Flexible payments" text="Manage payments your way." emoji="💳" />
          <Benefit title="Service" text="Our onboard team are there for you 24/7." emoji="🎧" />
        </ScrollRow>
      </Section>
    </ContentPage>
  );
}

function TransfersPage({ closeTo }) {
  return (
    <ContentPage title="Transfers" closeTo={closeTo}>
      <button className="w-full rounded-full border border-blue-600 py-3 font-extrabold mb-4" style={{ color: brightBlue }}>Search Transfers</button>
      <InfoTile title="Taxi Transfers" subtitle="Private transfer options for your trip" icon="🚕" />
      <InfoTile title="Airport Parking" subtitle="Save up to 75%. From only £2.64 per day." icon="🅿️" />
      <InfoTile title="Airport Hotels" subtitle="Early flight? Miss the traffic jams with our Airport hotel options." icon="🏨" />
      <InfoTile title="Airport Lounge" subtitle="Start your holiday off in style." icon="🍸" />
    </ContentPage>
  );
}

function AirportExtrasPage({ closeTo }) {
  return (
    <ContentPage title="Airport Extras" closeTo={closeTo}>
      <InfoTile title="Airport Parking" subtitle="Save up to 75%. From only £2.64 per day." icon="🅿️" />
      <InfoTile title="Airport Hotels" subtitle="Early flight? Miss the traffic jams with our Airport hotel options." icon="🏨" />
      <InfoTile title="Airport Lounge" subtitle="Start your holiday off in style. These get prebooked early." icon="🍸" />
      <InfoTile title="Airport Fast Track" subtitle="Skip the queues and breeze through airport security." icon="🏃" />
    </ContentPage>
  );
}

function CarHirePage({ closeTo }) {
  return (
    <main className="pb-8">
      <StatusBar />
      <Header title="TUI UK | Car Hire" closeTo={closeTo} menu />
      <div className="p-4 flex items-center justify-between">
  <TuiLogo size="large" />
  <span className="text-3xl text-[#123c70]">☰</span>
</div>
      <div className="relative h-[330px] bg-gradient-to-br from-stone-600 to-yellow-900 text-white px-5 pt-5">
        <h1 className="text-2xl font-black">Great savings on car hire</h1>
        <p>Working with over 1700 suppliers to ensure your journey starts with the perfect car</p>
        <div className="bg-white text-gray-600 rounded p-4 mt-8 text-lg">What's your pick-up location? <span className="float-right text-2xl text-[#123c70]">⌕</span></div>
      </div>
      <section className="p-6">
        <h2 className="text-center text-2xl font-black mb-6">Why book with us</h2>
        <BenefitWide title="Free cancellation" text="Book now with no stress" icon="↻" />
        <BenefitWide title="No hidden charges" text="Know exactly what you're paying for before booking" icon="▰" />
        <BenefitWide title="Award-winning support" text="24/7 customer support that's here to help you" icon="☎" />
      </section>
      <h2 className="text-center text-2xl font-black px-6 mb-6">Visit top destinations for less with great deals</h2>
      <Destination name="Faro" price="from £17 per day" />
      <Destination name="Paphos" price="from £11 per day" />
      <Destination name="Orlando" price="from £23 per day" />
      <Destination name="Alicante" price="from £11 per day" />
      <p className="text-xs text-center px-10 my-8">Per day rates are based on a 14 day rental. This offer is subject to availability.</p>
      <div className="bg-[#123c70] text-white p-5 text-sm">
        <p>We're part of TUI Group - one of the world's leading travel companies. And all of our holidays are designed to help you Discover Your Smile.</p>
        <hr className="my-5" />
        <p>© TUI Group 2026. All rights reserved.</p>
        <p className="mt-5 leading-7">Terms and conditions<br />Cookies policy<br />Privacy policy<br />Accessibility Statement</p>
        <h2 className="font-black text-2xl mt-4">Powered by<br />CarTrawler</h2>
      </div>
    </main>
  );
}

function FormField({ icon, label, value }) {
  return (
    <div className="bg-white rounded-md p-3 flex items-center gap-3 min-h-[58px]">
      <div className="text-2xl" style={{ color: tuiBlue }}>{icon}</div>
      <div>
        <div className="text-[11px] font-black" style={{ color: tuiBlue }}>{label}</div>
        <div className="text-gray-600">{value}</div>
      </div>
    </div>
  );
}

function ListGroup({ title, items, openFrom }) {
  return (
    <section className="mb-8">
      <h2 className="font-black text-sm mb-4" style={{ color: tuiBlue }}>{title}</h2>
      {items.map(([label, target, icon]) => (
        <button key={label} onClick={() => target && openFrom(target, "search")} className="w-full flex items-center gap-4 py-3">
          <div className="w-11 h-11 bg-[#e9fbff] rounded-full flex items-center justify-center text-xl" style={{ color: tuiBlue }}>{icon}</div>
          <span className="flex-1 text-left" style={{ color: tuiBlue }}>{label}</span>
          <span className="text-3xl text-blue-600">›</span>
        </button>
      ))}
    </section>
  );
}

function MenuCard({ rows, actions = [] }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden my-2">
      {rows.map((r, i) => (
        <button key={r} onClick={actions[i] || undefined} className={`w-full flex items-center px-4 py-4 text-left ${i ? "border-t" : ""}`} style={{ color: tuiBlue }}>
          <span className="flex-1">{r}</span>
          <span className="text-3xl">›</span>
        </button>
      ))}
    </div>
  );
}

function HeroCard({
  title,
  subtitle,
  button = "View deals",
  dark = false,
  countdown = false,
  hideButton = false,
  image
}) {
  return (
    <div className="rounded-xl overflow-hidden bg-[#b9efff] shadow-sm border my-4">
      <div className="h-52 overflow-hidden">
        <img
          src={image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <h2 className="text-[23px] leading-tight font-extrabold" style={{ color: tuiBlue }}>
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm mt-1" style={{ color: tuiBlue }}>
            {subtitle}
          </p>
        )}

        {!hideButton && button && (
          <button
            className={`mt-4 w-full rounded-full py-3 text-white font-bold ${
              dark ? "bg-green-950" : "bg-red-600"
            }`}
          >
            {button}
          </button>
        )}

        {countdown && (
          <div className="grid grid-cols-4 gap-3 mt-5">
            {["234\ndays", "01\nhrs", "37\nmins", "18\nsecs"].map(x => {
              const [n, u] = x.split("\n");

              return (
                <div className="bg-white rounded-md py-2 text-center" key={x}>
                  <div className="font-black text-xl" style={{ color: tuiBlue }}>
                    {n}
                  </div>

                  <div className="text-[10px]">{u}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, right, subtitle, children }) {
  return (
    <section className="mt-5">
      <div className="flex justify-between items-end px-1">
        <div>
          <h3 className="text-xl font-extrabold leading-tight" style={{ color: tuiBlue }}>{title}</h3>
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
        {right && <button className="font-bold text-sm" style={{ color: brightBlue }}>{right}</button>}
      </div>
      {children}
    </section>
  );
}

function ScrollRow({ children }) {
  return (
    <div className="scroll-row flex gap-4 overflow-x-auto py-3 px-1">
      {children}
    </div>
  );
}

function SmallCard({ title, subtitle, emoji = "🌴", image }) {
  return (
    <div style={{ width: 140, minWidth: 140, flex: "0 0 140px" }}>
      <div style={{ width: 140, height: 105, borderRadius: 8, overflow: "hidden", background: "#f3f4f6" }}>
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cyan-100 to-blue-300 flex items-center justify-center text-4xl">
            {emoji}
          </div>
        )}
      </div>

      <div className="font-bold text-sm mt-2" style={{ color: tuiBlue }}>
        {title}
      </div>

      {subtitle && <div className="text-xs text-gray-600 leading-tight">{subtitle}</div>}
    </div>
  );
}

function SmallGrid({ title, image }) {
  return (
    <div style={{ width: 96, minWidth: 96 }}>
      <div
        style={{
          width: 96,
          height: 70,
          borderRadius: 8,
          overflow: "hidden",
          background: "#f3f4f6"
        }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: "96px",
            height: "70px",
            objectFit: "cover",
            display: "block"
          }}
        />
      </div>

      <div
        className="font-black text-sm mt-2 leading-tight"
        style={{ color: tuiBlue }}
      >
        {title}
      </div>
    </div>
  );
}

function InfoTile({ title, subtitle, icon = "🏨" }) {
  return (
    <div className="rounded-xl border border-gray-200 shadow-sm bg-white p-3 flex items-center gap-3 my-4">
      <div className="w-20 h-20 rounded-lg bg-sky-100 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <div className="text-xl font-extrabold leading-tight" style={{ color: tuiBlue }}>{title}</div>
        <div className="text-sm text-gray-600">{subtitle}</div>
      </div>
    </div>
  );
}

function ImagePromo({ title, subtitle = "", emoji = "🏝️", image }) {
  return (
    <div className="rounded-xl border overflow-hidden bg-white my-4">
      <div className="h-44 overflow-hidden bg-gray-100">
  {image ? (
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="w-full h-full bg-gradient-to-br from-blue-200 to-cyan-400 flex items-center justify-center text-6xl">
      {emoji}
    </div>
  )}
</div>
      <div className="p-3">
        <h3 className="text-xl font-black" style={{ color: tuiBlue }}>{title}</h3>
        {subtitle && <p className="text-gray-600">{subtitle}</p>}
      </div>
    </div>
  );
}

function BlueBox({ title, text }) {
  return (
    <div className="bg-[#b9efff] rounded-lg p-4 my-4">
      <h3 className="font-black text-xl" style={{ color: tuiBlue }}>{title}</h3>
      <p className="text-sm mt-1" style={{ color: tuiBlue }}>{text}</p>
    </div>
  );
}

function VideoCard({ title, image }) {
  return (
    <div style={{ width: 105, minWidth: 105, flex: "0 0 105px" }}>
      <div
        style={{
          width: 105,
          height: 70,
          borderRadius: 8,
          overflow: "hidden",
          position: "relative",
          background: "#e5e7eb"
        }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0b55ff",
              fontSize: 16
            }}
          >
            ▶
          </div>
        </div>
      </div>

      <div className="font-bold text-sm mt-2 leading-tight" style={{ color: tuiBlue }}>
        {title}
      </div>
    </div>
  );
}

function DealCard({ name, price, date }) {
  return (
    <div className="rounded-xl overflow-hidden border bg-white my-4">
      <div className="bg-[#9ce7ff] p-5">
        <h3 className="font-black text-3xl" style={{ color: tuiBlue }}>{name}</h3>
        <div className="font-black text-5xl mt-3" style={{ color: tuiBlue }}><span className="text-xl">£</span>{price.replace("£", "")}</div>
      </div>
      <div className="p-4 text-2xl" style={{ color: tuiBlue }}>{date}<span className="float-right bg-blue-600 text-white rounded-full w-12 h-12 inline-flex items-center justify-center">→</span></div>
    </div>
  );
}

function Benefit({ title, text, emoji }) {
  return (
    <div className="min-w-[158px] border rounded-lg p-4 text-center">
      <div className="text-5xl">{emoji}</div>
      <h4 className="font-black mt-3" style={{ color: tuiBlue }}>{title}</h4>
      <p className="text-sm" style={{ color: tuiBlue }}>{text}</p>
    </div>
  );
}

function BenefitWide({ title, text, icon }) {
  return (
    <div className="bg-[#e5f7ff] p-4 flex gap-4 items-center mb-4">
      <div className="text-4xl text-[#123c70]">{icon}</div>
      <div>
        <h3 className="text-lg text-gray-700">{title}</h3>
        <p className="text-sm text-gray-600">{text}</p>
      </div>
    </div>
  );
}

function Destination({ name, price }) {
  return (
    <div className="mx-5 mb-4 bg-gradient-to-br from-blue-300 to-orange-300 h-48 flex items-center justify-center text-center text-white">
      <div>
        <h3 className="text-2xl font-black">{name}</h3>
        <p className="text-xl">{price}</p>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="h-3 bg-gray-200 my-5" />;
}
function CountrySelectionPage({ go }) {
  const [country, setCountry] = useState("United Kingdom");

  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="Select home country" closeTo={() => go("account")} />

      <div className="px-4 py-6">
        <p className="text-gray-600 leading-6 mb-6">
          Your selected home country will be used to make sure you're receiving the best offers and experience tailored to you.
        </p>

        <button
          onClick={() => setCountry("United Kingdom")}
          className={`w-full rounded-xl border px-4 py-4 flex items-center gap-3 mb-3 text-left ${
            country === "United Kingdom" ? "border-blue-600 border-2" : "border-gray-200"
          }`}
          style={{ color: tuiBlue }}
        >
          <span className="text-3xl">🇬🇧</span>
          <span>United Kingdom</span>
        </button>

        <button
          onClick={() => setCountry("Ireland")}
          className={`w-full rounded-xl border px-4 py-4 flex items-center gap-3 text-left ${
            country === "Ireland" ? "border-blue-600 border-2" : "border-gray-200"
          }`}
          style={{ color: tuiBlue }}
        >
          <span className="text-3xl">🇮🇪</span>
          <span>Ireland</span>
        </button>
      </div>

      <div className="absolute bottom-[88px] left-4 right-4">
        <button
          onClick={() => go("account")}
          className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
        >
          Done
        </button>
      </div>
    </main>
  );
}
function PrivacyPreferencesPage({ go }) {
  const [marketing, setMarketing] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const Toggle = ({ enabled, onClick }) => (
    <button
      onClick={onClick}
      style={{
        width: "52px",
        height: "28px",
        borderRadius: "999px",
        backgroundColor: enabled ? "#2563eb" : "#d1d5db",
        border: "none",
        padding: "3px",
        display: "flex",
        alignItems: "center",
        justifyContent: enabled ? "flex-end" : "flex-start",
        transition: "all 0.2s ease",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          backgroundColor: "white",
          display: "block",
        }}
      />
    </button>
  );

  return (
    <main className="pb-32 bg-white min-h-screen">
      <StatusBar />
      <Header title="Privacy preferences" closeTo={() => go("account")} />

      <div className="px-5 py-5 space-y-8">
        <p className="text-gray-600 leading-7">
          Here you can manage the preferences data we collect from you to enhance your experience on the app.
        </p>

        <section>
          <h2 className="font-black text-xl mb-4" style={{ color: tuiBlue }}>
            Strictly Necessary
          </h2>

          <p className="text-gray-600 leading-7">
            These services are required for the app to function and cannot be switched off in our systems. The anonymised information we collect here helps request the right services to enable the app to function properly.
          </p>
        </section>

        <section>
          <div className="flex justify-between items-center gap-4 mb-4">
            <h2 className="font-black text-xl" style={{ color: tuiBlue }}>
              Marketing and Social media
            </h2>

            <Toggle
              enabled={marketing}
              onClick={() => setMarketing(!marketing)}
            />
          </div>

          <p className="text-gray-600 leading-7">
            We collect data to record your interests and tailor content and offers to your preferences. We also use this information to measure the effectiveness of engagement campaigns.
          </p>
        </section>

        <section>
          <div className="flex justify-between items-center gap-4 mb-4">
            <h2 className="font-black text-xl" style={{ color: tuiBlue }}>
              Functional
            </h2>

            <Toggle
              enabled={functional}
              onClick={() => setFunctional(!functional)}
            />
          </div>

          <p className="text-gray-600 leading-7">
            This data collected here is anonymised again and allows us to ensure functional and performance use of this app. We collect this data to improve your user experience.
          </p>
        </section>

        <section>
          <div className="flex justify-between items-center gap-4 mb-4">
            <h2 className="font-black text-xl" style={{ color: tuiBlue }}>
              Analytics
            </h2>

            <Toggle
              enabled={analytics}
              onClick={() => setAnalytics(!analytics)}
            />
          </div>

          <p className="text-gray-600 leading-7">
            This data collection allows us to count visits and traffic sources so that we can measure and improve the performance of our app.
          </p>
        </section>
      </div>

      <div className="absolute bottom-[88px] left-4 right-4 space-y-3">
        <button
          onClick={() => go("account")}
          className="w-full rounded-full border border-blue-600 py-4 font-black text-lg text-blue-600"
        >
          Save Preferences
        </button>

        <button
          onClick={() => {
            setMarketing(true);
            setFunctional(true);
            setAnalytics(true);
          }}
          className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
        >
          Accept All
        </button>
      </div>
    </main>
  );
}
function PushNotificationsPage({ go }) {
  const [pushEnabled, setPushEnabled] = useState(true);

  const Toggle = ({ enabled, onClick }) => (
    <button
      onClick={onClick}
      style={{
        width: "52px",
        height: "28px",
        borderRadius: "999px",
        backgroundColor: enabled ? "#2563eb" : "#d1d5db",
        border: "none",
        padding: "3px",
        display: "flex",
        alignItems: "center",
        justifyContent: enabled ? "flex-end" : "flex-start",
        transition: "all 0.2s ease",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          backgroundColor: "white",
          display: "block",
        }}
      />
    </button>
  );

  return (
    <main className="pb-24 bg-white min-h-screen">
      <div className="relative h-[300px] bg-gradient-to-b from-white to-gray-300 overflow-hidden">
        <StatusBar />

        <button
          onClick={() => go("account")}
          className="absolute top-10 left-5 text-3xl z-20"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <div className="absolute inset-0 flex items-center justify-center pt-5">
          <div className="relative">
            <div className="text-[130px] leading-none">📱</div>
            <div className="absolute top-16 left-20 bg-white border border-gray-300 rounded-md shadow-md px-3 py-2 flex items-center gap-2">
              <span className="text-blue-400">🔔</span>
              <div>
                <div className="w-16 h-2 bg-[#18004f] rounded mb-2"></div>
                <div className="w-24 h-1 bg-gray-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6">
        <h1 className="text-2xl font-black mb-6">Push notifications</h1>

        <p className="text-gray-600 leading-6 mb-8">
          Keep updated on important information about your booking, such as flight changes, transfer times, new messages and more. Also, be the first to get notified about our latest deals for your next holiday.
        </p>

        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-black">Receive push notifications</h2>

          <Toggle
            enabled={pushEnabled}
            onClick={() => setPushEnabled(!pushEnabled)}
          />
        </div>

        <p className="text-gray-600 leading-6">
          You can change push notification permissions within your device settings.
        </p>
      </div>
    </main>
  );
}
function AppInformationPage({ go, openFrom }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="App information" closeTo={() => go("account")} />

      <div className="px-5 py-5">
        <h2 className="font-black text-lg mb-5">About the app</h2>

        {[
          ["App version", "18.18.51"],
          ["Operating system", "Android 16"],
          ["Device", "samsung SM-S948B"],
          ["Open source licenses", "See licenses"],
          ["End point", "https://uat.tda.tui-api.com"]
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between border-b py-3 text-sm">
            <span className="text-gray-600">{label}</span>
            <span className={label === "Open source licenses" ? "text-blue-600 font-bold" : "text-gray-600"}>
              {value}
            </span>
          </div>
        ))}

        <h2 className="font-black text-lg mt-7 mb-3">App issues?</h2>

        <p className="text-gray-600 text-sm leading-5 mb-5">
          If you’re experiencing any technical problems using our app, please report it to us. We'll resolve it as quick as possible.
        </p>

        <button
          onClick={() => openFrom("reportIssue", "appInformation")}
          className="w-full rounded-full border border-gray-300 py-4 font-black text-lg"
          style={{ color: tuiBlue }}
        >
          REPORT ISSUE
        </button>
      </div>
    </main>
  );
}

function ReportIssuePage({ go, previousPage }) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="Qualtrics Survey | Qualtrics ..." closeTo={() => go(previousPage)} menu />

      <div className="px-4 py-5">
        <div className="rounded-b-xl shadow-md border p-5 mb-8">
          <TuiLogo />
        </div>

        <select className="w-full border border-gray-400 text-gray-500 py-1 mb-4">
          <option>English (United Kingdom)</option>
        </select>

        <p className="leading-6 mb-5" style={{ color: tuiBlue }}>
          Use this feature only to send specific App feedback or issues.
          <br />
          To send customer service queries, booking queries, or questions which require a response, .
        </p>

        <hr className="mb-5" />

        <h2 className="font-black mb-4" style={{ color: tuiBlue }}>
          What would you like to share?
        </h2>

        {[
          "Something is missing or unclear",
          "Suggestion for improvement",
          "Technical problem",
          "Can't add or see my booking(s)",
          "Other"
        ].map(item => (
          <button
            key={item}
            className="w-full border border-gray-400 rounded px-4 py-3 text-left text-gray-500 mb-2"
          >
            {item}
          </button>
        ))}

        <hr className="my-6" />

        <h2 className="font-black leading-6 mb-4" style={{ color: tuiBlue }}>
          Please tell us more.
          <br />
          Provide as much detail to help us understand
        </h2>

        <textarea className="w-full h-40 border border-gray-400 rounded resize-none mb-8" />

        <div className="flex justify-end">
          <button className="border border-blue-500 text-blue-600 px-7 py-3 rounded">
            SUBMIT
          </button>
        </div>

        <div className="text-center text-gray-500 text-sm mt-12">
          Powered by Qualtrics ↗
        </div>
      </div>
    </main>
  );
}
function TravelWalletPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="Travel Wallet" closeTo={() => go("bookings")} />

      <div className="px-7 pt-6">
      <div className="flex justify-center mb-7">
  <img
    src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
    alt="Travel wallet"
    className="w-52 h-52 object-contain"
  />
</div>

        <h1 className="text-2xl font-black leading-tight mb-5">
          Travel easy by storing travel documents, such as tickets and visas
        </h1>

        <p className="text-gray-600 leading-6 mb-5">
          You can use this tool to store all of your travel documents in one place making them easily accessible throughout your journey. You can use it for tickets, visa paperwork or any other useful travel documents you may need.
        </p>

        <p className="text-gray-600 leading-6 mb-5">
          We can’t verify that documents are valid, so please always check the latest guidance before travel, for both adults and children.
        </p>

        <p className="text-gray-600 leading-6 mb-7">
          Anything you upload will be encrypted and stored on your phone; they cannot be accessed by TUI.
        </p>

        <button className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg">
          Upload document
        </button>
      </div>
    </main>
  );
}
function ManageBookingPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen relative">
      <div className="relative h-64 overflow-hidden">
        <StatusBar />

        <img
  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  alt="Manage booking"
  className="absolute inset-0 w-full h-full object-cover"
/>

        <button
          onClick={() => go("bookings")}
          className="absolute top-10 left-4 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center z-20"
          style={{ color: tuiBlue }}
        >
          <span className="text-2xl leading-none">‹</span>
        </button>
      </div>

      <div className="px-7 py-6">
      <h1
  className="text-3xl font-black leading-tight mb-2 whitespace-nowrap"
  style={{ color: tuiBlue }}
>
  Manage booking
</h1>

        <p className="text-gray-500 text-lg mb-7">
          Make changes to your booking and make payments
        </p>

        <p className="text-gray-600 mb-4">Here you can:</p>

        <ul className="text-gray-600 leading-8 list-disc pl-5">
          <li>Make a payment</li>
          <li>Check your balance</li>
          <li>Amend your holiday booking</li>
          <li>Manage your departure checklist</li>
          <li>Check-in for your flight</li>
          <li>Add passport information</li>
          <li>Select your seat</li>
        </ul>
      </div>

      <div className="absolute bottom-6 left-5 right-5">
        <button className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg">
          MANAGE BOOKING
        </button>
      </div>
    </main>
  );
}
function ContactUsPage({ go, previousPage, openFrom }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <div className="relative h-64 overflow-hidden">
        <StatusBar />

        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
          alt="Contact us"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <button
          onClick={() => {
            go("bookings");
            setTimeout(() => {
              const phone = document.getElementById("phone-scroll");
              if (phone) phone.scrollTo({ top: phone.scrollHeight, behavior: "auto" });
            }, 0);
          }}
          className="absolute top-10 left-4 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center z-20"
          style={{ color: tuiBlue }}
        >
          <span className="text-2xl leading-none">‹</span>
        </button>
      </div>

      <div className="px-5 py-5">
        <h1 className="text-xl font-black mb-2">Need some help? Get in touch</h1>
        <p className="text-gray-600 leading-6 mb-5">
          We're happy to help with any questions you might have regarding your holiday.
        </p>

        <h2 className="font-black mb-1">Ask our team</h2>
        <p className="text-gray-600 leading-6 mb-5">
          Send us a message and we'll be happy to help. Please be respectful. It’s important to us that you have a fantastic holiday, and everybody at TUI is here to help you achieve this.
        </p>

        <button
  onClick={() => openFrom("messenger", "contactUs")}
  className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg mb-5"
>
  Send message
</button>
<hr className="my-5" />

<h2 className="font-black mb-4">TUI service in destination</h2>

<div className="flex items-center gap-4 mb-5">
  <img
    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80"
    alt="Rep"
    className="w-16 h-16 rounded-full object-cover"
  />

  <div>
    <div className="font-black">Diana</div>
    <div className="text-sm text-gray-600 leading-tight">
      Your rep at Globales Santa Lucia Hotel Adults Only
    </div>
  </div>
</div>

<button
  onClick={() => go("repDetails")}
  className="w-full rounded-full border border-gray-300 py-3 font-black mb-5"
  style={{ color: tuiBlue }}
>
  Rep visiting times and details
</button>
        <hr className="my-5" />

        <h2 className="font-black mb-2">Complaints</h2>
        <p className="text-gray-600 leading-6 mb-5">
          We're keen to hear about your holiday experience so please get in touch.
        </p>

        <button
  onClick={() => openFrom("complaints", "contactUs")}
  className="w-full rounded-full border border-gray-300 py-3 font-black mb-3"
  style={{ color: tuiBlue }}
>
  Raise complaint
</button>

<button
  onClick={() => go("existingComplaints")}
  className="w-full rounded-full border border-gray-300 py-3 font-black mb-5"
  style={{ color: tuiBlue }}
>
  View existing complaints
</button>

        <hr className="my-5" />

        <h2 className="font-black mb-1">TUI Store Finder</h2>
        <p className="text-gray-600 leading-6 mb-5">
          Our expert travel professionals across our UK stores are ready to help you with your holiday.
        </p>

        <button className="w-full rounded-full border border-gray-300 py-3 font-black mb-5" style={{ color: tuiBlue }}>
          Find nearest store
        </button>

        <hr className="my-5" />

        <h2 className="font-black mb-1">On holiday contact</h2>
        <p className="text-gray-600 leading-6 mb-5">
          If you need support on holiday, talk to an expert and get your questions answered.
        </p>

        <div className="font-black mb-1">Phone:</div>
        <div className="text-blue-600 font-black mb-6">+442038303111</div>

        <hr className="my-5" />

        <h2 className="font-black mb-4">Customer Support Department - TUI UK</h2>

        <div className="font-black mb-1">Phone:</div>
        <div className="text-blue-600 font-black mb-5">+4420 38 303 111</div>

        <div className="font-black mb-1">Address:</div>
        <p className="text-gray-600 leading-6 mb-6">
          10th-12th Floor, Alexandra House<br />
          Alexandra Road<br />
          Swansea<br />
          SA1 5ED
        </p>

        <hr className="my-5" />

        <h2 className="font-black mb-3">More help</h2>

        <MenuCard rows={["Travel Alerts"]} />
      </div>
    </main>
  );
}
function MessengerPage({ go }) {
  return (
    <main className="bg-white min-h-screen flex flex-col">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5 border-b bg-white">
        <button
          onClick={() => go("contactUs")}
          className="text-3xl leading-none"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <h1 className="font-black" style={{ color: tuiBlue }}>
          Messenger
        </h1>
      </div>

      <div className="flex-1 px-6 pt-14 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-[#e8fbff] flex items-center justify-center mb-4">
          <svg width="54" height="38" viewBox="0 0 46 28" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 7 H15" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M13 7 C10 25, 28 24, 34 12" stroke="#E30613" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <circle cx="37.8" cy="3.8" r="2.5" fill="#E30613" />
          </svg>
        </div>

        <h2 className="font-black text-lg mb-4" style={{ color: tuiBlue }}>
          TUI Customer Support Team
        </h2>

        <p className="text-sm leading-6 text-gray-700">
          We're here to assist you with any questions about your holiday destination.
          Feel free to type your message below, and don't hesitate to explore the{" "}
          <span className="text-blue-600 font-black">CONTACT US</span> page whenever you need help.
        </p>
      </div>

      <div className="px-4 pb-6">
        <div className="border border-blue-600 rounded px-3 py-2 flex items-center gap-2">
          <input
            className="flex-1 outline-none text-sm"
            placeholder=""
          />
          <button className="text-2xl text-blue-600">🛩️</button>
        </div>
      </div>
    </main>
  );
}
function RepDetailsPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5">
        <button
          onClick={() => go("contactUs")}
          className="w-11 h-11 rounded-full bg-[#f5f5f5] flex items-center justify-center text-3xl"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <h1 className="font-black text-xl" style={{ color: tuiBlue }}>
          Rep Visiting Times
        </h1>
      </div>

      <div className="px-7 pt-4">
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80"
            alt="Rep"
            className="w-28 h-28 rounded-full border-2 border-blue-500 object-cover"
          />
        </div>

        <h2
          className="text-center font-black text-2xl mt-4"
          style={{ color: tuiBlue }}
        >
          Diana
        </h2>

        <div className="flex items-center justify-center gap-2 mt-3 mb-8 text-gray-500">
          <span>🇪🇸</span>
          <span>From Ibiza Spain</span>
        </div>

        <h3 className="font-black text-2xl leading-tight mb-6">
          Welcome to Invisa Figueral Resort Cala Blanca & Cala Verde
        </h3>

        <section className="mb-8">
          <h4 className="font-black text-xl mb-2">Whilst on holiday</h4>

          <p className="text-gray-600 leading-8">
            I am part of the team here and we are really looking forward to
            meeting you. When you arrive we'd love to tell you all of our top
            tips so you can make the best of your stay here in resort.
          </p>
        </section>

        <section className="mb-8">
          <h4 className="font-black text-xl mb-2">Recommendations</h4>

          <p className="text-gray-600 leading-8">
          Take a trip into Ibiza Town and explore the beautiful old town of Dalt Vila, a UNESCO World Heritage Site. Wander through the charming cobbled streets, browse the little shops and cafés, and enjoy stunning views over the harbour. In the evening, Ibiza Town is perfect for a relaxed dinner, cocktails, and soaking up the island atmosphere.
          </p>
        </section>

        <section className="mb-8">
          <h4 className="font-black text-xl mb-2">Favourite Excursion</h4>

          <p className="text-gray-600 leading-8">
            I highly recommend a boat trip to Formentera and Es Vedrà. Spend the day enjoying crystal-clear waters, beautiful beaches and spectacular coastal views before seeing the magical Es Vedrà rock from the sea. It is one of the most iconic sights in Ibiza and a truly unforgettable way to experience the island.
          </p>
        </section>

        <hr className="my-8" />

        <h4 className="font-black text-xl mb-4">
          Next visit to the hotel
        </h4>

        <div className="flex items-center gap-3 text-gray-700 mb-4">
          <span className="text-xl">📅</span>
          <span>Saturday, 30 May, 09:00 - 18:30</span>
        </div>

        <button
  onClick={() => go("visitingSchedule")}
  className="font-black text-blue-600"
>
  View full visiting hours
</button>
      </div>
    </main>
  );
}
function VisitingSchedulePage({ go }) {
  const visits = [
    ["Saturday, 30 May", ["09:00 - 18:30"]],
    ["Sunday, 31 May", ["09:00 - 13:00", "16:00 - 18:30"]],
    ["Monday, 1 June", ["09:00 - 18:30"]],
    ["Tuesday, 2 June", ["09:00 - 13:00"]],
    ["Wednesday, 3 June", ["09:00 - 18:30"]],
    ["Thursday, 4 June", ["09:00 - 18:30"]],
  ];

  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5 border-b">
        <button
          onClick={() => go("repDetails")}
          className="w-11 h-11 rounded-full bg-[#f0eef8] flex items-center justify-center text-2xl"
        >
          ×
        </button>

        <h1 className="font-black text-lg" style={{ color: tuiBlue }}>
          Visiting schedule
        </h1>
      </div>

      <div className="px-7 py-5">
        <h2 className="font-black text-2xl mb-5" style={{ color: tuiBlue }}>
          Visiting schedule
        </h2>

        {visits.map(([day, times]) => (
          <div key={day} className="border-b py-4">
            <div className="font-medium" style={{ color: tuiBlue }}>
              {day}
            </div>

            {times.map(time => (
              <div key={time} className="text-gray-600 text-sm mt-1">
                {time}
              </div>
            ))}
          </div>
        ))}

        <p className="text-gray-600 leading-tight mt-5">
          If you need support when I'm not around you can get in touch on{" "}
          <span className="text-blue-600 font-medium">+442038303111</span>
        </p>
      </div>
    </main>
  );
}
function ComplaintsPage({ go }) {
  const Field = ({ label, value, required = false }) => (
    <div className="relative border border-gray-300 rounded mb-5 px-3 pt-5 pb-3">
      <div className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-500">
        {label} {required && <span className="text-red-500">*</span>}
      </div>
      <div className="text-gray-600">{value}</div>
    </div>
  );

  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5 border-b bg-white">
        <button
          onClick={() => go("contactUs")}
          className="text-3xl leading-none"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <h1 className="font-black" style={{ color: tuiBlue }}>
          Complaints
        </h1>
      </div>

      <div className="px-5 py-5">
        <h2 className="font-black text-lg mb-4">Booking details</h2>

        <p className="text-gray-600 leading-5 mb-6">
          We’ve pre populated this information based on your booking details, but please check them over and make any necessary amendments.
        </p>

        <Field label="Your booking reference" value="28213295" />
        <Field label="Holiday departure date" value="28/05/2026" required />
        <Field label="First name" value="Soraya" />
        <Field label="Surname" value="Botolph" />

        <hr className="my-5" />

        <h2 className="font-black text-lg mb-4">Contact details</h2>

        <p className="text-gray-600 leading-5 mb-6">
          These details will be used to contact you about your complaint.
        </p>

        <Field label="Email address" value="test@test.com" />
        <Field label="Phone number" value="+4967676767" />

        <button
  onClick={() => go("complaintDetails")}
  className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg mt-2"
>
  Continue
</button>
      </div>
    </main>
  );
}
function ComplaintDetailsPage({ go }) {
  const Field = ({ label, value, dropdown = false }) => (
    <div className="relative border border-gray-300 rounded mb-7 px-3 pt-5 pb-3">
      <div className="absolute -top-2 left-3 bg-white px-1 text-sm text-gray-500">
        {label}
      </div>

      <div className="flex justify-between items-center text-gray-600">
        <span>{value}</span>
        {dropdown && <span className="text-gray-500">⌄</span>}
      </div>
    </div>
  );

  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5 border-b bg-white sticky top-0 z-30">
        <button
          onClick={() => go("complaints")}
          className="text-3xl leading-none"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <h1 className="font-black" style={{ color: tuiBlue }}>
          Complaints
        </h1>
      </div>

      <div className="px-5 py-5">
        <p className="text-gray-600 leading-5 mb-7">
          Next we’ll need some details about your experience. Please complete the following information to help us.
        </p>

        <Field label="My issue relates to" value="Accommodation & Destination" dropdown />
        <Field label="Topic" value="Facilities" dropdown />
        <Field label="Issue" value="Pool" dropdown />
        <Field label="Reason" value="Dirty/Cleanliness" dropdown />
        <Field label="Description" value="Pool is dirty" />
        <Field label="Hotel name" value="Invisa Figueral Resort Cala Blanca & Cala Verde" />

        <hr className="my-7" />

        <h2 className="font-black mb-7">You’re almost done</h2>

        <p className="text-gray-600 leading-6 mb-7">
          Please provide as much detail as possible before saving your issue.
        </p>

        <button
  onClick={() => go("complaintSummary")}
  className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
>
  Save Issue
</button>
      </div>
    </main>
  );
}
function ComplaintSummaryPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="Summary" closeTo={() => go("complaintDetails")} />

      <div className="px-5 py-6">
        <h2 className="font-black mb-4">Your issues</h2>

        <div className="border border-gray-400 rounded p-4 flex items-center mb-6">
          <div className="flex-1">
            <div className="font-black mb-2">Accommodation & Destination</div>
            <div className="text-gray-600">Facilities</div>
          </div>

          <div className="flex items-center gap-4 text-2xl text-gray-600">
  <button onClick={() => go("complaintDetails")}>✎</button>
  <button>🗑</button>
</div>
        </div>

        <button
          onClick={() => go("complaintDetails")}
          className="w-full rounded-full border border-blue-600 py-4 font-black text-lg mb-10"
          style={{ color: brightBlue }}
        >
          Add new issue
        </button>

        <p className="text-gray-500 mb-4">
          You can add attachments on the next screen
        </p>

        <button
  onClick={() => go("complaintUpload")}
  className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
>
  Continue
</button>
      </div>
    </main>
  );
}
function ComplaintUploadPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />
      <Header title="Upload" closeTo={() => go("complaintSummary")} />

      <div className="px-7 py-6">
        <h2 className="font-black text-lg mb-4">Supporting documents</h2>

        <p className="text-gray-600 text-sm leading-5 mb-6">
          Please take a photo of any receipts, certificates or other documents you would like to use to support your complaint.
        </p>

        <div className="border border-gray-500 rounded-sm h-24 flex flex-col items-center justify-center mb-2">
          <div className="text-4xl text-gray-500 leading-none">↥</div>
          <div className="font-black mt-2">Upload photo / document</div>
        </div>

        <p className="text-xs text-gray-600 mb-5">
          Upload up to 10 documents, max 7.5MB each.
        </p>

        <hr className="mb-5" />

        <button
  onClick={() => go("complaintSubmitted")}
  className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
>
  Submit complaint
</button>
      </div>
    </main>
  );
}
function ComplaintSubmittedPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center px-5 border-b">
        <h1
          className="font-black text-lg"
          style={{ color: tuiBlue }}
        >
          Complaint Submission
        </h1>
      </div>

      <div className="px-5 py-6">
        <h2 className="font-black text-2xl mb-6">
          Your complaint has been submitted.
        </h2>

        <div className="bg-[#eaf6ff] rounded-lg p-5 flex items-center gap-4 mb-8">
          <div
            className="w-12 h-12 rounded-full border-4 flex items-center justify-center text-2xl"
            style={{ borderColor: tuiBlue, color: tuiBlue }}
          >
            ✓
          </div>

          <div
            className="font-medium"
            style={{ color: tuiBlue }}
          >
            Complaint submitted.
          </div>
        </div>

        <p className="text-gray-600 leading-7 mb-6">
          You'll receive an acknowledgement email to the email
          address you provided, which was:{" "}
          <strong>test@test.com</strong>
        </p>

        <p className="text-gray-600 leading-7 mb-10">
          We will review your complaint and will be in touch
          within 24 hours.
        </p>

        <button
          onClick={() => go("contactUs")}
          className="w-full rounded-full bg-blue-600 text-white py-4 font-black text-lg"
        >
          Done
        </button>
      </div>
    </main>
  );
}
function ExistingComplaintsPage({ go }) {
  return (
    <main className="pb-24 bg-white min-h-screen">
      <StatusBar />

      <div className="h-14 flex items-center gap-4 px-5 border-b bg-white">
        <button
          onClick={() => go("contactUs")}
          className="text-3xl leading-none"
          style={{ color: tuiBlue }}
        >
          ‹
        </button>

        <h1 className="font-black" style={{ color: tuiBlue }}>
          Existing complaints
        </h1>
      </div>

      <div className="px-5 py-8">
        <p className="font-bold text-gray-600 mb-5">
          Keep track of complaints related to this booking.
        </p>

        <p className="text-gray-600 leading-5 text-sm">
          If your complaint was raised before 26th June 2023, then once a new update has been made, it will be displayed here.
          Please note that submitted complaints after this date may take up to 24 hours to be displayed.
        </p>
      </div>
    </main>
  );
}
export default function TuiAppHomeDemo() {
  const [page, setPage] = useState("home");
  const [previousPage, setPreviousPage] = useState("home");
  const [shareSheet, setShareSheet] = useState(false);

  const go = target => {
    setPage(target);
  };
  const openFrom = (target, from) => {
    setPreviousPage(from);
    setPage(target);
  };
  const closeToPrevious = () => setPage(previousPage || "home");
  React.useEffect(() => {
    const phone = document.getElementById("phone-scroll");
    if (!phone) return;
  
    if (page === "bookings" && previousPage === "bookings") {
      phone.scrollTo({ top: phone.scrollHeight, left: 0, behavior: "auto" });
      return;
    }
    
    phone.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [page]);
  const activePage = ["experiencesPage", "transfers", "airportExtras"].includes(page)
    ? "home"
    : ["itinerary", "flightDetails", "returnFlightDetails", "flightExtras", "transferDetails", "hotelOverview", "travelChecklist", "createChecklist"].includes(page)
      ? "bookings"
      : page;

  const showBottom = [
    "home",
    "search",
    "bookings",
    "account",
    "countrySelection",
    "privacyPreferences",
    "pushNotifications",
    "appInformation",
    "reportIssue",
    "experiencesPage",
    "transfers",
    "airportExtras",
    "itinerary",
    "flightDetails",
    "returnFlightDetails",
    "flightExtras",
    "transferDetails",
    "hotelOverview",
    "travelChecklist",
    "contactUs",
    "complaints",
    "repDetails",
    "visitingSchedule",
    "complaintDetails",
    "complaintSummary",
    "complaintUpload",
    "complaintSubmitted"
  ].includes(page);

  let screen = <HomePage openFrom={openFrom} />;

  if (page === "search") screen = <SearchPage openFrom={openFrom} />;
  if (page === "bookings") screen = <BookingsPage go={go} openFrom={openFrom} />;
  if (page === "account") screen = <AccountPage go={go} openFrom={openFrom} />;
  if (page === "countrySelection") screen = <CountrySelectionPage go={go} />;
  if (page === "privacyPreferences") screen = <PrivacyPreferencesPage go={go} />;
  if (page === "pushNotifications") screen = <PushNotificationsPage go={go} />;
  if (page === "appInformation") screen = <AppInformationPage go={go} openFrom={openFrom} />;
  if (page === "reportIssue") screen = <ReportIssuePage go={go} previousPage={previousPage} />;
  if (page === "holidaysForm") screen = <SearchFormPage type="Holidays" closeTo={closeToPrevious} />;
  if (page === "flightsForm") screen = <SearchFormPage type="Flights" closeTo={closeToPrevious} />;
  if (page === "hotelsForm") screen = <SearchFormPage type="Hotels" closeTo={closeToPrevious} />;
  if (page === "experiencesPage") screen = <ExperiencesPage closeTo={closeToPrevious} />;
  if (page === "riverCruises") screen = <RiverCruisesPage closeTo={closeToPrevious} />;
  if (page === "transfers") screen = <TransfersPage closeTo={closeToPrevious} />;
  if (page === "airportExtras") screen = <AirportExtrasPage closeTo={closeToPrevious} />;
  if (page === "carHire") screen = <CarHirePage closeTo={closeToPrevious} />;
  if (page === "itinerary") screen = <ItineraryPage go={go} />;
  if (page === "flightDetails") screen = <FlightDetailsPage go={go} openShare={() => setShareSheet(true)} />;
  if (page === "returnFlightDetails") screen = <FlightDetailsPage go={go} openShare={() => setShareSheet(true)} returnFlight />;
  if (page === "flightExtras") screen = <FlightExtrasPage go={go} />;
  if (page === "transferDetails") screen = <TransferDetailsPage go={go} />;
  if (page === "hotelOverview") screen = <HotelOverviewPage go={go} />;
  if (page === "travelChecklist") screen = <TravelChecklistPage go={go} />;
  if (page === "transferDetails") screen = <TransferDetailsPage go={go} />;
if (page === "hotelOverview") screen = <HotelOverviewPage go={go} />;
if (page === "travelChecklist") screen = <TravelChecklistPage go={go} />;
if (page === "travelWallet") screen = <TravelWalletPage go={go} />;
if (page === "manageBooking") screen = <ManageBookingPage go={go} />;
if (page === "contactUs")
  screen = <ContactUsPage go={go} previousPage={previousPage} openFrom={openFrom} />;
  if (page === "messenger") screen = <MessengerPage go={go} />;
if (page === "createChecklist") screen = <CreateChecklistPage go={go} />;
  if (page === "createChecklist") screen = <CreateChecklistPage go={go} />;
  if (page === "repDetails") screen = <RepDetailsPage go={go} />;
  if (page === "visitingSchedule") screen = <VisitingSchedulePage go={go} />;
  if (page === "complaints") screen = <ComplaintsPage go={go} />;
  if (page === "complaintDetails") screen = <ComplaintDetailsPage go={go} />;
  if (page === "complaintSummary") screen = <ComplaintSummaryPage go={go} />;
  if (page === "complaintUpload") screen = <ComplaintUploadPage go={go} />;
  if (page === "complaintSubmitted") screen = <ComplaintSubmittedPage go={go} />;
  if (page === "existingComplaints") screen = <ExistingComplaintsPage go={go} />;
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div
  id="phone-scroll"
  className="phone-scroll w-[360px] h-screen bg-white overflow-y-auto relative shadow-2xl rounded-[28px] border-4 border-black"
>
        {screen}
        {showBottom && <BottomNav page={activePage} go={go} />}

        {shareSheet && (
          <div className="absolute inset-0 bg-black/30 z-[100] flex items-end">
            <div className="bg-white w-full rounded-t-[28px] p-5 pb-8">
              <div className="w-16 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
              <h2 className="text-2xl font-black mb-6">Sharing text</h2>
              <div className="bg-gray-100 rounded-xl p-3 flex items-center gap-3 mb-10">
                <div className="w-10 h-10 rounded bg-gray-300 flex items-center justify-center text-xl">📄</div>
                <div className="flex-1 text-sm text-gray-700">Flight details for travel Flight Out under booking reference 27927365 on 08 ...</div>
                <div className="text-2xl">⧉</div>
              </div>
              <div className="text-center text-gray-400 text-sm mb-8">No recommended people to share with</div>
              <div className="flex justify-around text-center">
                {[["💬", "Messages"], ["✉️", "Gmail"], ["🟦", "Bluetooth"], ["🌐", "Chrome"], ["🌀", "Edge"]].map(([i, t]) => (
                  <button key={t} onClick={() => setShareSheet(false)} className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-2xl">{i}</div>
                    <div className="text-xs">{t}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => setShareSheet(false)} className="w-full mt-8 py-3 text-center text-blue-600 font-bold">Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
