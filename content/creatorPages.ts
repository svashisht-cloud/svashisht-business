import type { CreatorType } from "@/components/explorer/CreatorSiteMock";

/**
 * Landing pages for one kind of creator each: /websites/[slug]. They exist so
 * someone searching "website design for photographers" finds a page about them.
 * All copy is DRAFT. Rules:
 * - Every page needs its own useful copy. Never clone a page and swap the
 *   creator type: search engines treat that as spam.
 * - Only claims made elsewhere on the site. No `work` = no client to show, so
 *   nothing on the page may imply one.
 * - Keep statements about other tools true and general, with no prices.
 */
export type CreatorPage = {
  slug: string;
  /** Link text: "Websites for photographers". */
  label: string;
  /** Short form for link lists: "Photographers". */
  short: string;
  type: CreatorType; // which mockup to show
  seo: { title: string; description: string };
  title: string; // h1
  line: string;
  does: { title: string; text: string }[];
  include: { title: string; text: string }[];
  includeTitle: string;
  /** "How people find you": what we set up so this kind of creator is found (Get found). */
  found: { title: string; text: string }[];
  /** Row title for `found`, with the words people search ("SEO for photographers"). */
  foundTitle: string;
  compare: { title: string; them: string; rows: { label: string; us: string; them: string }[]; note: string };
  work?: { text: string; slug: string; linkLabel: string };
  cost: string[];
  faq: { q: string; a: string }[];
};

export const creatorPath = (slug: string) => `/websites/${slug}`;

export const creatorPages: CreatorPage[] = [
  {
    slug: "photographers",
    label: "Websites for photographers",
    short: "Photographers",
    type: "photographer",
    seo: {
      title: "Website design for photographers · Forte",
      description:
        "Custom photography websites with fast galleries, clear packages and a “Check my dates” form. Your own domain, no monthly plan, live in 2–4 weeks.",
    },
    title: "Website design for photographers",
    line: "A portfolio that loads fast, shows your best work first, and makes it easy for the right client to ask about a date.",
    does: [
      { title: "Shows full-quality photos, fast", text: "Each photo is sent at the size the screen needs, so galleries stay sharp without making people on phones wait." },
      { title: "Sorts your work the way clients look", text: "A couple wants weddings and a brand wants commercial work. Each gets their own gallery instead of one long feed." },
      { title: "Collects the details you need", text: "A “Check my dates” form asks for the date, the place and the package, so your first reply can be a real answer." },
      { title: "Stays up to date", text: "Add a new shoot, change a price or swap the cover photo yourself, without a developer." },
    ],
    includeTitle: "What to put on a photography website",
    foundTitle: "SEO for photographers: how people find you",
    found: [
      { title: "A page for each place you shoot", text: "Cities, regions and venues, so a search for a photographer in your area has a page of yours to land on." },
      { title: "On Google Maps", text: "A Google Business Profile linked to your site, for people looking for a photographer nearby." },
      { title: "Photos search can read", text: "Each photo gets a short description, so image search and AI assistants know what's in it." },
    ],
    include: [
      { title: "Your best 15–25 photos per category", text: "A tight edit says more than a full shoot. If you wouldn't want to be hired for it, leave it out." },
      { title: "Packages with a starting price", text: "Even “from” pricing helps people decide whether to write to you, and saves you quoting people who were never a fit." },
      { title: "The places you work", text: "Name your city and the areas you travel to, in plain text. People search for a photographer and a place together." },
      { title: "One full story", text: "A complete wedding or campaign shows clients what they'd actually receive, not just the highlights." },
      { title: "What happens after they ask", text: "When you reply, how a booking is confirmed, and when the photos arrive." },
    ],
    compare: {
      title: "Compared with Instagram and Pixieset",
      them: "Instagram or a gallery platform",
      rows: [
        { label: "First impression", us: "A layout designed around your photos", them: "The same grid or template other photographers use" },
        { label: "Being found", us: "Pages with words search engines can read, on your own domain", them: "Mostly people who already follow you or have your link" },
        { label: "Inquiries", us: "One form, sent to your inbox", them: "DMs and messages in several places" },
        { label: "Running cost", us: "Your domain, about $15 a year", them: "Usually a monthly plan to use your own domain" },
      ],
      note: "Pixieset is good at delivering finished galleries to clients. You can keep using it for that and link to it from your site.",
    },
    work: {
      text: "Mridul Pahwa, a wedding and film photographer, ran his business through Instagram and Pixieset. We built him a gallery-first site with a showreel, clear services and a dashboard he runs himself. Search visibility and clear calls to action now bring in inquiries from people who weren't already following him.",
      slug: "photographer-portfolio",
      linkLabel: "See Mridul's site",
    },
    cost: [
      "You get one fixed price in a written proposal after a 30-minute call. What moves it most is how many galleries you need, and whether you want extras such as a projects dashboard.",
      "Most sites take 2–4 weeks, with a demo every week. The quickest way to speed it up is to have your photos chosen before we start.",
    ],
    faq: [
      { q: "Can I keep using Pixieset to deliver galleries?", a: "Yes. Many photographers want a site for winning clients and a separate tool for handing over finished photos. Your site can link to your client galleries." },
      { q: "Will large photos make my site slow?", a: "They shouldn't. Photos are resized for each screen and load as people scroll, so a phone never downloads a file meant for a large monitor." },
      { q: "Will my site show up on Google?", a: "We build pages search engines can read, with proper titles, text and fast loading. Nobody can promise a position, but a site with your city, your services and real projects on it gives you something to be found for." },
      { q: "I already own a domain. Can I use it?", a: "Yes. It stays registered in your name, and we connect it to the new site." },
      { q: "Can I add new shoots myself?", a: "Yes. You can add projects, galleries, packages and prices yourself." },
    ],
  },
  {
    slug: "youtubers",
    label: "Websites for YouTubers & video editors",
    short: "YouTubers & video editors",
    type: "youtuber",
    seo: {
      title: "Websites for YouTubers and video editors · Forte",
      description:
        "Custom websites for YouTubers and video editors: your latest videos, a media kit and a “Work with me” form for sponsors, on a domain you own.",
    },
    title: "Websites for YouTubers and video editors",
    line: "One place where a sponsor, a client or a new fan can see what you make, who watches it, and how to work with you.",
    does: [
      { title: "Gives sponsors a straight path", text: "A “Work with me” form asks for the brand, budget and dates, so offers arrive ready to answer instead of buried in comments and DMs." },
      { title: "Updates with your channel", text: "New uploads show up on your site without you lifting a finger." },
      { title: "Builds a list you own", text: "A newsletter signup lets you reach people directly, whatever the algorithm does next." },
      { title: "For editors: plays the proof", text: "Your edits play right on the page, grouped by long-form, Shorts and effects, next to the results they got." },
    ],
    includeTitle: "What to put on a YouTuber's website",
    foundTitle: "SEO for YouTubers: how people find you",
    found: [
      { title: "A page for each video that matters", text: "Your key videos get their own page with chapters and a summary, so a brand searching your topic finds you, not only the video." },
      { title: "One creator, everywhere", text: "Your site, channel and socials are linked together for search engines, so Google and AI assistants treat them as one person." },
      { title: "Answers to what brands ask", text: "Your media kit and “Work with me” page say who watches and what you offer, in plain words an AI assistant can quote." },
    ],
    include: [
      { title: "A one-line answer to “what's this channel?”", text: "A brand manager may never have seen a video of yours. Say who you make them for and what they're about." },
      { title: "A media kit page", text: "Who watches, typical views, where viewers live, and the formats you offer. Update it every few months so the numbers hold up." },
      { title: "Past brand work", text: "Two or three sponsored videos you're proud of, with the brand's name and a link." },
      { title: "Your best videos, not only your newest", text: "Pin the ones that would make a stranger subscribe." },
      { title: "For editors: before and after", text: "Show what a channel looked like before you worked on it and what changed. Use public numbers people can check." },
    ],
    compare: {
      title: "Compared with a link-in-bio page",
      them: "Linktree or a channel's About tab",
      rows: [
        { label: "What it is", us: "A full site that explains your channel", them: "A list of links that sends people elsewhere" },
        { label: "Sponsors", us: "A media kit and a form with budget and dates", them: "An email address" },
        { label: "Address", us: "Your own domain, in your name", them: "Usually an address on someone else's platform" },
        { label: "Being found", us: "Pages that can appear when someone searches for you", them: "Little text for a search engine to work with" },
      ],
      note: "You don't have to choose. Many creators keep a link-in-bio page and put their own site at the top of it.",
    },
    work: {
      text: "BoujeeWorks is a YouTube video editor whose old site was a Canva template. We built a custom one on their own domain: results up front, edits that play in place, and a case study for each client channel. Overall leads grew by 60%.",
      slug: "boujeeworks",
      linkLabel: "See the BoujeeWorks site",
    },
    cost: [
      "You get one fixed price in a written proposal after a 30-minute call. A channel site with a media kit and a sponsor form is simpler than one with a shop or members' area, and the proposal reflects that.",
      "Most sites take 2–4 weeks, with a demo every week. After launch you usually pay only for your domain, about $15 a year.",
    ],
    faq: [
      { q: "Isn't my YouTube channel enough?", a: "It's enough for viewers. A site is for everyone who wants to work with you: sponsors, clients, event organisers and press, who need your numbers and a way to reach you, not another video." },
      { q: "Do I need a big audience first?", a: "No. A clear site matters more when a brand hasn't heard of you. If you're just starting and have nothing to sell or pitch yet, though, a free link page is fine for now." },
      { q: "Will my videos slow the site down?", a: "No. Videos keep playing from YouTube and only load when someone presses play, so views still count on your channel." },
      { q: "I'm an editor, not a YouTuber. Does this fit?", a: "Yes. For editors, the site is built around your edits and the results behind them, with a short inquiry form. That's the kind of site we built for BoujeeWorks." },
      { q: "Can the site answer brand inquiries for me?", a: "Yes, with our optional AI assistant. It answers questions about pricing and availability, sorts new inquiries and sends follow-ups. It has a small running cost, set out in your proposal." },
    ],
  },
  {
    slug: "realtors",
    label: "Websites for realtors",
    short: "Realtors",
    type: "realtor",
    seo: {
      title: "Custom realtor website design · Forte",
      description:
        "Custom websites for realtors: listing pages with 3D building views, a “Book a viewing” form and your own brand, on a domain you keep if you move brokerage.",
    },
    title: "Custom website design for realtors",
    line: "Your listings, your name and your face on a site that belongs to you, not to your brokerage or a listings portal.",
    does: [
      { title: "Lets buyers explore before they visit", text: "Listing pages can include a 3D view of the building, so buyers see each floor and its size before they ask for a viewing." },
      { title: "Books viewings", text: "Buyers pick a time, and the request lands in your inbox with their details and the listing they mean." },
      { title: "Turns followers into clients", text: "The site matches your Instagram and YouTube, so someone who found you through a walkthrough video knows they're in the right place." },
      { title: "Goes where you go", text: "The domain is in your name. If you change brokerage, your address and your content come with you." },
    ],
    includeTitle: "What to put on a realtor website",
    foundTitle: "Realtor SEO: how people find you",
    found: [
      { title: "Neighbourhood pages", text: "Area guides in your own words, for the narrower searches where a personal site can stand out next to the portals." },
      { title: "On Google Maps", text: "A Google Business Profile linked to your site, so people looking for an agent nearby see you and your reviews." },
      { title: "Listings search understands", text: "Each listing page carries its address, size and price in a form search engines can read." },
    ],
    include: [
      { title: "A page for each area you know", text: "Prices, schools, transport and what it's like to live there. A portal can't write this, and you can." },
      { title: "Listings with real detail", text: "Floor plans, sizes, monthly costs and honest photos. Keep sold homes up too, marked as sold." },
      { title: "Separate paths for buyers and sellers", text: "They have different worries. A seller wants to know how you'd market their home; a buyer wants to see what's available." },
      { title: "Your video walkthroughs", text: "If you already film for Instagram or YouTube, put each one on the page for that listing or area." },
      { title: "Licence and brokerage details", text: "Most places have rules about how these are shown in advertising. Send us yours and we'll design them in from the start." },
    ],
    compare: {
      title: "Compared with a brokerage page or a portal",
      them: "Brokerage profile or listings portal",
      rows: [
        { label: "Whose brand", us: "Yours", them: "The brokerage's or the portal's" },
        { label: "Other agents", us: "None. Every inquiry is for you", them: "Often listed alongside you" },
        { label: "If you move", us: "Nothing changes; update the brokerage name", them: "A brokerage profile usually stays behind" },
        { label: "Local knowledge", us: "Area guides in your own words", them: "Standard layouts with limited space" },
      ],
      note: "Portals are still where many buyers start looking. Your own site is where they go once they've heard your name.",
    },
    cost: [
      "You get one fixed price in a written proposal after a 30-minute call. The main things that change it are 3D building views and how your listings get onto the site.",
      "Most sites take 2–4 weeks, with a demo every week. The 3D view on this page is a working example you can click.",
    ],
    faq: [
      { q: "Can listings come in automatically from my listing service?", a: "It depends on your local board's rules and the access they give you. Tell us which one you use on the call, and we'll tell you what's possible before you commit to anything. You can always add listings yourself." },
      { q: "What do you need to make a 3D building view?", a: "Floor plans with sizes are the best starting point. It's most useful for buildings with several floors or units, so we'll say if a simple floor plan would do the job better." },
      { q: "Can I keep the site if I change brokerage?", a: "Yes. The domain, the content and the site are yours. You'd update the brokerage name and logo." },
      { q: "Can buyers book a viewing straight into my calendar?", a: "Yes. We can connect Calendly, or use a request form if you'd rather confirm each viewing yourself." },
      { q: "Will my site rank above the big portals?", a: "For broad searches like “homes for sale”, no. A personal site does better on narrower ones: your name, a building, or a neighbourhood you've written about properly." },
    ],
  },
  {
    slug: "podcasters",
    label: "Websites for podcasters",
    short: "Podcasters",
    type: "podcaster",
    seo: {
      title: "Podcast website design · Forte",
      description:
        "Custom podcast websites with a page for every episode, a built-in player, show notes and guest applications. Keep your podcast host; own the site.",
    },
    title: "Podcast website design",
    line: "A home for your show where every episode has its own page, so people can find it by what you talked about.",
    does: [
      { title: "Gives every episode a page", text: "A player, show notes and links for each one, at an address you can share and people can search for." },
      { title: "Sends listeners to their own app", text: "“Listen on” buttons for Spotify, Apple Podcasts and the rest, so nobody has to switch." },
      { title: "Screens your guests", text: "Would-be guests apply with a short form: who they are, what they'd talk about, and where you can hear them." },
      { title: "Keeps listeners close", text: "A newsletter signup gives you a way to tell people about a new episode without relying on an app to do it." },
    ],
    includeTitle: "What to put on a podcast website",
    foundTitle: "Podcast SEO: how people find you",
    found: [
      { title: "Transcripts on every episode", text: "The whole conversation as text, so search engines and AI assistants can find what was said." },
      { title: "Guests bring new listeners", text: "Guest names and topics in each episode's title and page, so their followers find the episode when they search for them." },
      { title: "One show, everywhere", text: "Your site, Spotify, Apple Podcasts and YouTube are linked together for search engines, so they know it's the same show." },
    ],
    include: [
      { title: "A “start here” list", text: "Three to five episodes for someone new. A back catalogue of 120 is hard to walk into." },
      { title: "Show notes that stand alone", text: "A few paragraphs on what was said, with timestamps, not just a guest bio and five links." },
      { title: "Transcripts", text: "They help people who can't or don't want to listen, and they put the words of the conversation on the page where search can read them." },
      { title: "A page for sponsors", text: "Downloads per episode, who listens, and the ad spots you offer." },
      { title: "Guest names in the titles", text: "People who've never heard of your show may still search for your guest. Put the name and the topic in the episode title." },
    ],
    compare: {
      title: "Compared with your podcast host's page",
      them: "The free page from a podcast host",
      rows: [
        { label: "Design", us: "Built around your show and its artwork", them: "A standard layout with your cover on it" },
        { label: "Episodes", us: "Full pages with notes, links and transcripts", them: "Often a list with short descriptions" },
        { label: "Guests and sponsors", us: "Their own pages and forms", them: "Usually a contact link at most" },
        { label: "If you switch host", us: "Your site and its address stay the same", them: "The page goes with the old host" },
      ],
      note: "You still need a podcast host to send episodes to the apps. The site works alongside it.",
    },
    cost: [
      "You get one fixed price in a written proposal after a 30-minute call. The size of your back catalogue matters most: tell us how many episodes you have and whether you want all of them on the site from day one.",
      "Most sites take 2–4 weeks, with a demo every week. After launch you usually pay only for your domain, about $15 a year, plus whatever you already pay your podcast host.",
    ],
    faq: [
      { q: "Do I have to leave my podcast host?", a: "No. Your host keeps storing the audio and sending it to Spotify, Apple Podcasts and the other apps. Your site links to the same episodes." },
      { q: "Do plays on my site count as downloads?", a: "When the player uses your host's audio, plays are normally counted by your host like any other. We'll check how yours works before we build." },
      { q: "My show is new. Is a website worth it yet?", a: "If you have fewer than about ten episodes, your host's free page is probably enough. A site starts to pay off once you have a back catalogue worth finding, or you're pitching guests and sponsors." },
      { q: "Can I add episodes myself?", a: "Yes. You can add episodes, notes and links yourself, without a developer." },
      { q: "We also film the show. Can it go on the site?", a: "Yes. An episode page can have both the audio player and the YouTube video." },
    ],
  },
];

export function getCreatorPage(slug: string) {
  return creatorPages.find((p) => p.slug === slug);
}
