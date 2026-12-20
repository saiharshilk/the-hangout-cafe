import React, { useState as state, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, useLocation } from "react-router-dom";
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import "@fontsource/bagel-fat-one/latin-400.css";
import "@fontsource/caveat/latin-700.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "./style.css";
const Model = React.lazy(() => import("./Scene"));
function Scene(props: React.ComponentProps<typeof Model>) {
  return (
    <React.Suspense fallback={<div className="stage" />}>
      <Model {...props} />
    </React.Suspense>
  );
}
import {
  address,
  tel,
  phone,
  hours,
  opens,
  closes,
  mapEmbed,
  zone,
  reviews,
  maps,
  items,
  groups,
  topics,
  faq,
  drinks,
  notes,
  rating,
  count,
  price,
} from "./data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
let nav = ["Menu", "The Backyard", "Visit", "Help"].map((n, i) => (
    <a key={n} href={"#/" + ["menu", "backyard", "visit", "help"][i]}>
      {n}
    </a>
  )),
  call = (
    <a href={tel}>
      <Phone size={17} /> Call Us
    </a>
  ),
  directions = (
    <a className="btn" href={maps}>
      Get Directions <ArrowUpRight />
    </a>
  ),
  menu = (
    <a className="btn" href="#/menu">
      Explore the Menu <ArrowUpRight />
    </a>
  ),
  logo = (
    <a className="logo" href="#/" aria-label="The Hangout Cafe home">
      <small>The</small>Hangout<small>Cafe</small>
    </a>
  );
function Sun() {
  return (
    <svg viewBox="-60 -60 120 120" className="sun" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + (i * 360) / 14 + ")"}
          stroke="#ffb91a"
          strokeWidth="8"
          strokeLinecap="round"
          d="M0 -43V-53"
        />
      ))}
      <circle r="36" fill="#ffd343" />
      <g fill="currentColor">
        <ellipse cx="-11" cy="-5" rx="3" ry="7" />
        <ellipse cx="11" cy="-5" rx="3" ry="7" />
      </g>
      <path
        d="M-15 8Q0 27 15 8"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
function Hero() {
  let [paused, pause] = state(false);
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">
            <MapPin size={18} fill="#e54836" color="#fff6e5" /> EAST NASHVILLE,
            TENNESSEE
          </div>
          <h1>
            Let’s
            <Sun />
            <br />
            Hang Out.
          </h1>
          <p>
            Coffee, chai, bagels, and a backyard big enough for the whole crew.
          </p>
          <div className="actions">
            {menu}
            <a className="outline" href={maps}>
              <MapPin size={18} /> Get Directions
            </a>
          </div>
          <div className="info">
            <a href={reviews}>
              {rating} <b>★</b> on Google
            </a>{" "}
            • {count} reviews • {price}
          </div>
        </div>
        <div className="mini">
          <div className="note">
            Take a look around!
            <svg width="75" height="54">
              <path
                d="M2 8Q56 -1 54 46M40 35L54 47L66 29"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
              />
            </svg>
          </div>
          <Scene />
        </div>
      </section>
      <div className="strip">
        <div style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((i) => (
            <span key={i}>
              {" "}
              GOOD COFFEE ✦ GOOD COMPANY ✦ OAT CHAI ✦ BAGELS ✦ DOG-FRIENDLY
              BACKYARD ✦ DRIVE-THROUGH ✦ EAST NASHVILLE ✦{" "}
            </span>
          ))}
        </div>
        <button
          aria-label={paused ? "Play" : "Pause"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </>
  );
}
function Visit() {
  let [now, set] = state(new Date());
  useEffect(() => {
    let t = setInterval(() => set(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  let time = now.toLocaleTimeString("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <section className="split mint">
      <div>
        <h2>Come hang out.</h2>
        <p>{address}</p>
        <a href={tel}>{phone}</a>
        <div className="actions">
          {directions}
          {menu}
        </div>
      </div>
      <div>
        <h3>{time >= opens && time < closes ? "Open now" : "Closed now"}</h3>
        <p>
          Monday through Sunday
          <br />
          {hours} Central
        </p>
        Call ahead for holiday hours.
        <p>Dine in or use the drive-through. Dogs are welcome outdoors.</p>
      </div>
    </section>
  );
}
function Feature({ type }: { type: string }) {
  let [i, set] = state(0),
    [on, toggle] = state(false),
    ref = useRef<HTMLElement>(null),
    drink = type === "drink",
    pour = type === "Pour",
    bag = type === "Bagels",
    drive = type === "drive",
    yard = type === "yard" || type === "backyard";
  useEffect(() => {
    if (pour) {
      let a = ScrollTrigger.create({
        trigger: ref.current,
        start: "top 45%",
        onEnter: () => toggle(true),
        onLeaveBack: () => toggle(false),
      });
      return () => a.kill();
    }
  }, []);
  let swipe = useRef(0);
  return (
    <section
      ref={ref}
      className="split"
      style={{
        background: drink
          ? ["#f4b8b4", "#ebd5b3", "#bce1cb", "#b9ddf1", "#f8d65c", "#fff6e5"][
              i
            ]
          : yard
            ? "#bce1cb"
            : drive
              ? "#b9ddf1"
              : "#fff6e5",
      }}
      onKeyDown={(e) => {
        if (drink && e.key.startsWith("Arrow"))
          set((i + (e.key === "ArrowRight" ? 1 : 5)) % 6);
      }}
    >
      <div>
        <h2>
          {drink
            ? "What’s your usual?"
            : pour
              ? "Over ice."
              : bag
                ? "Bagel break."
                : drive
                  ? "On the go?"
                  : "Meet us out back."}
        </h2>
        {drink ? (
          <>
            <h3>{drinks[i]}</h3>
            <p>{notes[i]}</p>
            <div className="actions">
              <button
                aria-label="Previous drink"
                onClick={() => set((i + 5) % 6)}
              >
                <ArrowLeft />
              </button>
              <button aria-label="Next drink" onClick={() => set((i + 1) % 6)}>
                <ArrowRight />
              </button>
              {menu}
            </div>
          </>
        ) : yard ? (
          <>
            <p>
              Picnic tables for catching up, a playground for the kids and space
              for dogs to enjoy the sunshine.
            </p>
            {type === "yard" ? (
              <a className="btn" href="#/backyard">
                Explore the backyard ↗
              </a>
            ) : (
              directions
            )}
          </>
        ) : (
          <>
            <p>
              {drive
                ? "Swing through for coffee or chai on Gallatin Pike."
                : bag
                  ? "Bagels, scones and cookies. Call for today’s bakery selection."
                  : "Ice, milk and a ribbon of coffee."}
            </p>
            <button className="btn" onClick={() => toggle(!on)}>
              {on
                ? "Reset"
                : drive
                  ? "Try the drive-through"
                  : bag
                    ? "Split the bagel"
                    : "Pour coffee"}
            </button>
          </>
        )}
      </div>
      <div
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          let dx = swipe.current - e.changedTouches[0].clientX;
          if (drink && Math.abs(dx) > 90) set((i + (dx > 0 ? 1 : 5)) % 6);
        }}
      >
        <Scene
          key={i}
          name={drink ? drinks[i] : yard || drive ? "cafe" : type}
          start={yard ? 4 : drive && on ? 3 : 0}
          active={on}
        />
      </div>
    </section>
  );
}
function Detail({ name, close }: { name: string; close: () => void }) {
  let d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    d.current?.showModal();
  }, []);
  return (
    <dialog ref={d} onClose={close}>
      <button aria-label="Close" onClick={close}>
        <X />
      </button>
      <h3>{name}</h3>
      <Scene name={name} />
      {notes[drinks.indexOf(name)]}
      <p>Call for sizes, prices and availability.</p>
      {call}
    </dialog>
  );
}
function Browse({ help = false }) {
  let [q, query] = state(""),
    [cat, select] = state(-1),
    [detail, show] = state(""),
    [answers, answer] = state<string[]>([]);
  let rows = help
      ? faq
      : items.flatMap((g, i) =>
          g.map((n) => [i, n, ""] as [number, string, string]),
        ),
    results = rows.filter(
      ([i, n, a]) =>
        (cat < 0 || cat === i) &&
        (n + " " + a).toLowerCase().includes(q.trim().toLowerCase()),
    );
  let [temp, kind, style] = answers,
    pick =
      kind === "Tea"
        ? style === "Classic"
          ? "Tea"
          : temp === "Hot"
            ? "Oat Chai"
            : "Matcha"
        : kind === "Something different"
          ? temp === "Cold"
            ? "Mint To Be Refresher"
            : "Oat Chai"
          : temp === "Cold"
            ? style === "Classic"
              ? "Cold Brew"
              : "Mocha"
            : style === "Classic"
              ? "Latte"
              : drinks[0];
  return (
    <article>
      <div className="head">
        <div>
          <h2>{help ? "How can we help?" : "The good stuff."}</h2>
          <p>
            {help
              ? "A few things you might want to know before hanging out."
              : "Coffee, chai, something fresh, and a bite to go with it."}
          </p>
        </div>
        <Scene name={help ? "Bean" : "Oat Chai"} />
      </div>
      <input
        type="search"
        aria-label="Search"
        value={q}
        placeholder={help ? "Search questions" : "Search the menu"}
        onChange={(e) => query(e.target.value)}
      />
      <div className="tabs">
        {["All", ...(help ? topics : groups)].map((g, i) => (
          <button
            key={g}
            aria-pressed={cat === i - 1}
            onClick={() => select(i - 1)}
          >
            {g}
          </button>
        ))}
      </div>
      {results.map(([i, n, a]) =>
        help ? (
          <details key={n}>
            <summary>{n}</summary>
            {a} {i === 5 && (a === phone ? call : directions)}
          </details>
        ) : (
          <button className="row" key={n} onClick={() => show(n)}>
            {n}
            <small>{groups[i]} ↗</small>
          </button>
        ),
      )}
      {!results.length && <p>No matches. Try another search or call us.</p>}
      {!help && (
        <div className="quiz">
          <h3>Find your hangout drink.</h3>
          <p>
            {
              [
                "Hot or cold?",
                "What sounds good?",
                "Classic or adventurous?",
                pick,
              ][answers.length]
            }
          </p>
          <div className="actions">
            {[
              ["Hot", "Cold"],
              ["Coffee", "Tea", "Something different"],
              ["Classic", "Adventurous"],
            ][answers.length]?.map((a) => (
              <button key={a} onClick={() => answer([...answers, a])}>
                {a}
              </button>
            )) || (
              <>
                <button onClick={() => show(pick)}>View drink</button>
                <button onClick={() => answer([])}>Try again</button>
              </>
            )}
          </div>
        </div>
      )}
      <h3>
        {help ? "Still have a question?" : "Ask about today’s selection."}
      </h3>
      <div className="actions">
        <a href={tel}>Call {phone}</a>
        {directions}
      </div>
      {detail && <Detail name={detail} close={() => show("")} />}
    </article>
  );
}
function App() {
  let path = useLocation().pathname,
    d = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    scrollTo(0, 0);
    d.current?.close();
  }, [path]);
  return (
    <>
      <header>
        {logo}
        <nav>{nav}</nav>
        <div className="desktop">
          {call}
          {directions}
        </div>
        <button
          className="mobile"
          aria-label="Open navigation"
          onClick={() => d.current?.showModal()}
        >
          <Menu />
        </button>
      </header>
      <dialog ref={d} className="mobileNav" onClick={() => d.current?.close()}>
        <button aria-label="Close navigation">
          <X />
        </button>
        {nav}
        {call}
        {directions}
      </dialog>
      <main key={path}>
        {path === "/" ? (
          <>
            <Hero />
            {["drink", "Pour", "yard", "drive", "Bagels"].map((type) => (
              <Feature key={type} type={type} />
            ))}
            <section className="split rose">
              <h2>The neighborhood has spoken.</h2>
              <div>
                <h3>{rating} / 5</h3>Based on {count} Google reviews
                <p>
                  “I rarely write reviews, but Hangout Cafe completely deserves
                  one!”
                </p>
                — Deline K
                <p>
                  “Coffee gotta do the magic and hit the right spot. And it
                  did.”
                </p>
                — Aash Mehta
                <br />
                <a href={reviews}>Read Google Reviews ↗</a>
              </div>
            </section>
            <Visit />
          </>
        ) : path === "/menu" ? (
          <Browse />
        ) : path === "/help" ? (
          <Browse help />
        ) : path === "/visit" ? (
          <>
            <Visit />
            <section className="split map">
              <div>
                <h3>Getting here</h3>
                <p>
                  Find The Hangout Cafe on Gallatin Pike in East Nashville. Grab
                  a coffee at the drive-through or bring the kids out back to
                  the playground.
                </p>
                <strong>Typical spend • {price}</strong>
                <Scene name="Location" />
              </div>
              <iframe
                title="The Hangout Cafe on Google Maps"
                src={mapEmbed}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </section>
          </>
        ) : path === "/backyard" ? (
          <>
            <Feature type="backyard" />
            <Visit />
          </>
        ) : (
          <article>
            <h2>404. Lost Bean?</h2>
            <Scene name="Bean" />
            <a href="#/">Return home ↗</a>
          </article>
        )}
      </main>
      <footer>
        {logo}
        {nav}
        {call}
        {directions}
        <small>
          Illustrative models of the café and menu. Actual layout and selection
          may vary.
        </small>
      </footer>
      <aside>
        {call}
        <a href={maps}>Directions</a>
        <a href="#/help">Help</a>
      </aside>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
const schema = document.createElement("script");
schema.type = "application/ld+json";
schema.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "The Hangout Cafe",
  address: {
    "@type": "PostalAddress",
    streetAddress: address.split(",")[0],
    addressLocality: "Nashville",
    addressRegion: "TN",
    postalCode: "37216",
    addressCountry: "US",
  },
  telephone: tel.slice(4),
  openingHours: "Mo-Su " + opens + "-" + closes,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.2292914,
    longitude: -86.7247497,
  },
  hasMap: reviews,
  url: location.href.split("#")[0],
});
document.head.append(schema);
