/**
 * /guides: plain answers to questions creators search for. They help people (and
 * search engines and AI assistants) find Forte through useful answers, not ads.
 * All copy is DRAFT. Rules:
 * - Each guide answers one real question, with the short answer first (AI tools
 *   quote it) and the details after.
 * - Only facts we can stand behind: our own figures as the rest of the site states
 *   them, and other tools described truly and generally, with no competitor prices.
 * - Plain language, "we" voice. One link to our offer at the end; it's a guide, not a sales page.
 */
export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: { title: string; text: string }[];
};

export type Guide = {
  slug: string;
  /** h1 and link text: the question as people ask it. */
  title: string;
  seo: { title: string; description: string };
  /** Who it's for, shown above the title. */
  eyebrow: string;
  /** ISO dates. Update `updated` when the facts change. */
  published: string;
  updated: string;
  /** Two or three sentences that answer the question on their own. */
  answer: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  /** Pages on our site that go deeper. A creator page listed here links back to the guide. */
  related: { label: string; href: string }[];
  /**
   * Which row of a related creator page links back: cost → "Cost and timeline", found → its SEO
   * row, include → "What to put on…", compare → its comparison table.
   */
  topic: "cost" | "found" | "include" | "compare";
};

export const guidesIndex = {
  path: "/guides",
  label: "Guides",
  eyebrow: "Guides",
  title: "Guides for *creators*.",
  intro: "Plain answers to the questions creators ask us about websites, costs and getting found.",
  seo: {
    title: "Website guides for creators and photographers · Forte",
    description:
      "Plain answers to what creators ask about websites: what they cost to run, what to put on them, and how brands and clients find you.",
  },
  readLink: "Read the guide",
};

export const guidePath = (slug: string) => `${guidesIndex.path}/${slug}`;

export const guides: Guide[] = [
  {
    slug: "photographer-website-cost",
    title: "How much does a photographer website cost to run?",
    seo: {
      title: "How much does a photographer website cost to run? · Forte",
      description:
        "A photographer website can cost as little as the domain, about $15 a year. What you pay for, what's optional, and the hidden costs to watch for.",
    },
    eyebrow: "For photographers",
    published: "2026-12-20",
    updated: "2026-12-20",
    answer:
      "Once it's built, a photographer website can cost as little as its domain: about $15 a year for a .com. Website builders and gallery platforms usually charge a monthly plan instead, which includes hosting and the right to use your own domain. What you pay up front depends on who builds the site.",
    sections: [
      {
        heading: "The three costs of any website",
        paragraphs: ["Every website, whoever builds it, comes down to three things."],
        list: [
          {
            title: "The domain",
            text: "Your address, like yourname.com. About $15 a year for a .com, paid to a domain registrar. Register it in your own name so it stays yours whatever happens to the site.",
          },
          {
            title: "Hosting",
            text: "Where the site's files live so people can load them. Website builders include it in their monthly plan. A custom site can often run on a free plan from a hosting company such as Cloudflare, because a portfolio is mostly pages and photos that don't change every minute.",
          },
          {
            title: "The build",
            text: "Either your own time with a template, or a one-time fee to a designer or studio. This is the cost that varies most, with how many pages and galleries you need and what the site has to do.",
          },
        ],
      },
      {
        heading: "Why a photo-heavy site doesn't have to cost more to run",
        paragraphs: [
          "Photos are the heaviest part of a photographer's site, but they don't have to make it expensive or slow. A well-built site keeps one full-quality copy of each photo and sends each visitor a version sized for their screen, so a phone never downloads a file meant for a large monitor.",
          "Free hosting plans handle this well for a portfolio. You'd start paying when the site does more: delivering full client galleries for download, selling prints, or hosting long videos yourself instead of embedding them from YouTube or Vimeo.",
        ],
      },
      {
        heading: "A website builder plan or your own site",
        paragraphs: [
          "Builders like Squarespace and Wix, and gallery platforms like Pixieset, are a fine way to start: you can have something up in an afternoon. The trade-off is that you pay every month for as long as the site exists, the design is a template other photographers use too, and the site is hard to take with you if you leave.",
          "A custom site costs more up front and takes longer, usually a few weeks. After that, the running cost can drop to the domain, and the site, its design and its content are yours.",
          "Many photographers do both: their own site to win clients, and a gallery platform to deliver finished photos.",
        ],
      },
      {
        heading: "Hidden costs to watch for",
        paragraphs: [],
        list: [
          {
            title: "Domain renewals",
            text: "Some registrars charge a low price for the first year and more after. Check the renewal price, not just the first one.",
          },
          {
            title: "Email on your domain",
            text: "A mailbox like hello@yourname.com usually has its own small monthly fee. Forwarding that address to the inbox you already use can be free.",
          },
          {
            title: "Plan upgrades",
            text: "On builders, features such as more storage, a shop or removing their branding can need a higher plan.",
          },
          {
            title: "Fees on bookings and sales",
            text: "Shops and booking tools may take a cut of each payment on top of the card processing fee.",
          },
        ],
      },
      {
        heading: "What a Forte site costs",
        paragraphs: [
          "We quote one fixed price for the build in a written proposal, after a 30-minute call. Most photographer sites take 2–4 weeks. After launch we host it on Cloudflare's free plan, so you usually pay only for your domain, about $15 a year.",
          "Two things are optional and set out in the proposal if you want them: an AI assistant that answers inquiries (it has a small running cost) and a monthly plan that helps you get found on Google and in AI answers.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a free website builder plan enough for a photographer?",
        a: "To start, often yes. Free plans usually show the builder's branding and use their address instead of your own domain, which looks less professional to clients. Most photographers move to a paid plan or their own site once they're taking bookings.",
      },
      {
        q: "Do I need to pay for hosting if I have a custom site?",
        a: "Not always. A portfolio site can often run on a free hosting plan. You'd pay when the site needs to store and deliver a lot of files, such as full client galleries.",
      },
      {
        q: "Who should own my domain?",
        a: "You. Register it in your own name and account, even if someone else builds the site. Then you can change designers or platforms without losing your address.",
      },
    ],
    related: [
      { label: "Websites for photographers", href: "/websites/photographers" },
      { label: "SEO and AI search for creators", href: "/websites/seo" },
    ],
    topic: "cost",
  },
  {
    slug: "how-brands-find-creators",
    title: "How do brands find creators to sponsor?",
    seo: {
      title: "How do brands find creators to sponsor? · Forte",
      description:
        "Where brands look for YouTubers and creators to sponsor, what they check before reaching out, and how to make yourself easier to find.",
    },
    eyebrow: "For YouTubers and creators",
    published: "2026-12-21",
    updated: "2026-12-21",
    answer:
      "Brands find creators by searching Google and the platforms, asking AI assistants for a shortlist, using creator marketplaces, and watching who already works with similar brands. Before they reach out, they check your niche, your audience and how to contact you. The easier those three are to find, the easier you are to sponsor.",
    sections: [
      {
        heading: "Where brands look",
        paragraphs: [
          "There's no single place. A brand manager with a budget to spend usually tries a few of these at once.",
        ],
        list: [
          {
            title: "Search engines",
            text: "A search like “hiking YouTubers” or “wedding photographer Lisbon”. The results are often websites and articles, not channels, so a creator with their own site has one more way to show up.",
          },
          {
            title: "AI assistants",
            text: "Some marketers now ask ChatGPT, Perplexity or Google's AI answers for a shortlist, the way they'd search. An assistant can only suggest creators it has found clear information about.",
          },
          {
            title: "The platforms themselves",
            text: "Searching YouTube, Instagram or TikTok by topic and hashtag, then scrolling. This finds creators who are already popular in a niche more easily than newer ones.",
          },
          {
            title: "Creator marketplaces and databases",
            text: "Tools that list creators by niche, audience size and location, some of them built into the platforms. Brands filter, then reach out to the ones that fit.",
          },
          {
            title: "Who sponsors similar creators",
            text: "Brands watch which creators their competitors work with and look for others like them. Past brand work shown in public makes you easier to spot this way.",
          },
          {
            title: "Agencies and referrals",
            text: "Larger campaigns often go through an agency or a creator a brand already trusts. A good word from someone who's worked with you still counts.",
          },
        ],
      },
      {
        heading: "What a brand checks before reaching out",
        paragraphs: [
          "Finding you is the first step. Before writing, a brand wants quick answers to a few questions, and if they can't find them, they often move on to the next name on the list.",
        ],
        list: [
          {
            title: "Is this a fit?",
            text: "What you make, for whom, and whether their product belongs in it. A clear one-line description does more than a long bio.",
          },
          {
            title: "Who watches?",
            text: "Audience size, where viewers live, typical views per video and how engaged they are. Current numbers, with a date, are more convincing than a rounded figure from last year.",
          },
          {
            title: "Have they done this before?",
            text: "Past sponsored videos or posts, with the brand's name. It shows you know how to work with a brand and what the result looks like.",
          },
          {
            title: "How do I reach them?",
            text: "A business email or a form, and what you offer: a dedicated video, an integration, a mention, a post. An offer with clear options is easier to say yes to.",
          },
        ],
      },
      {
        heading: "Why your own site helps",
        paragraphs: [
          "Platform profiles have little room for any of this, and search engines and AI assistants read text, not videos. Your own site can answer all four questions on one page: what you make, who watches, who you've worked with and how to get in touch.",
          "It also ties your profiles together. When your site links to your channel and socials, and they link back, search engines and AI assistants can tell they're all the same person, which makes you easier to recommend.",
          "And it's yours. If a platform changes its rules or its search, your site, your address and your media kit stay where they are.",
        ],
      },
      {
        heading: "How to make yourself easier to find",
        paragraphs: ["None of this needs a big audience. It helps most when a brand hasn't heard of you yet."],
        list: [
          {
            title: "Describe your niche the same way everywhere",
            text: "Use the words a brand would search, like “budget travel” or “home espresso”, in your channel description, your bios and on your site.",
          },
          {
            title: "Put your media kit on a web page",
            text: "A page with your audience, formats and past brand work can be found by search and read by AI assistants. A PDF sent by email can't. Keep a downloadable copy too.",
          },
          {
            title: "Add a “Work with me” page",
            text: "Say what you offer and ask for the brand, budget and dates in a short form, so offers arrive ready to answer.",
          },
          {
            title: "Show past brand work",
            text: "Two or three sponsored pieces you're proud of, with the brand's name and a link.",
          },
          {
            title: "Link everything both ways",
            text: "Your site links to every profile, and every profile links to your site.",
          },
          {
            title: "Keep the numbers current",
            text: "Update your audience figures every few months and date them, so a brand can trust what it reads.",
          },
        ],
      },
      {
        heading: "How we help",
        paragraphs: [
          "Every site we build for creators includes the basics: clear titles, structured data that links your site to your profiles, and Search Console set up in your name. If you want more, an optional setup adds pages for the searches brands make in your niche, a media kit page and a “Work with me” page. No one can promise a ranking or a mention in an AI answer, and we don't; we make sure there's something clear to find.",
        ],
      },
    ],
    faq: [
      {
        q: "Do brands really use ChatGPT to find creators?",
        a: "Some do, the way they'd use a search engine for a first shortlist. An AI assistant can only suggest creators it has found clear information about, which is why plain facts on your own site help.",
      },
      {
        q: "Do I need a manager or an agency to get sponsors?",
        a: "No. Many creators handle brand deals themselves, especially early on. What matters is that brands can find you, see who watches and reach you easily. A manager can help later, once there are more offers than you can answer.",
      },
      {
        q: "Should I put my rates on my site?",
        a: "It's up to you. Many creators list the formats they offer and say rates are on request, so they can quote per campaign. A form that asks for the budget up front saves both sides time.",
      },
    ],
    related: [
      { label: "Websites for YouTubers", href: "/websites/youtubers" },
      { label: "Websites for podcasters", href: "/websites/podcasters" },
      { label: "SEO and AI search for creators", href: "/websites/seo" },
    ],
    topic: "found",
  },
  {
    slug: "youtuber-media-kit",
    title: "What should a YouTuber's media kit include?",
    seo: {
      title: "What to put in a YouTuber media kit · Forte",
      description:
        "What a YouTuber media kit should include, which numbers brands look at, and why it works better as a page on your own site than as a PDF.",
    },
    eyebrow: "For YouTubers",
    published: "2026-12-21",
    updated: "2026-12-21",
    answer:
      "A YouTuber's media kit should say what your channel is about and who watches it, show your recent average views and audience details, list the formats you offer and your past brand work, and end with how to get in touch. Keep it to one page, date the numbers, and put it on your own site as well as in a PDF.",
    sections: [
      {
        heading: "What a media kit is for",
        paragraphs: [
          "A media kit is the page a brand reads before deciding whether to work with you. It answers the questions they'd otherwise have to ask by email: what you make, who watches, what you offer and what it's worked like for other brands.",
          "It doesn't need a big audience. A small channel with a clear niche and honest numbers is easier to say yes to than a big one with vague ones.",
        ],
      },
      {
        heading: "What to include",
        paragraphs: [],
        list: [
          {
            title: "One line about the channel",
            text: "What you make and who it's for, in the words a brand would use: “Gear reviews and trail guides for weekend hikers.” Add a photo of you and a link to the channel.",
          },
          {
            title: "Audience size",
            text: "Subscribers, and more importantly your average views per video over recent uploads. Brands pay for the people who'll watch their part, so recent averages matter more than lifetime totals.",
          },
          {
            title: "Who watches",
            text: "Age range, top countries and anything else YouTube Studio shows that matters to a brand. Round sensibly and copy the numbers as they are.",
          },
          {
            title: "Your other channels",
            text: "Instagram, TikTok, a newsletter or a podcast, with their sizes, if a brand could add them to a deal.",
          },
          {
            title: "What you offer",
            text: "The formats you do, such as a dedicated video, an integration inside a video, Shorts or a mention in the description, and what's included, like how long the brand gets to use the video.",
          },
          {
            title: "Past brand work",
            text: "Two or three sponsored videos with the brand's name and a link, and a result if the brand is happy for you to share it. A short quote from a brand you've worked with helps too.",
          },
          {
            title: "Rates, or how to ask for them",
            text: "Either a starting price per format, or “rates on request” with a form that asks for the budget and dates.",
          },
          {
            title: "How to get in touch",
            text: "A business email or a “Work with me” form, and roughly how soon you reply.",
          },
        ],
      },
      {
        heading: "The numbers brands look at",
        paragraphs: [
          "Brand managers see a lot of media kits, so they look for numbers they can trust. Recent average views per video tell them more than subscribers. Audience location tells them whether your viewers can buy their product. Engagement, such as comments and how long people watch, tells them whether viewers pay attention.",
          "Put a date next to your numbers (“Last 90 days, as of March”) and update them every few months. A dated figure that's a little lower is more convincing than a round one with no date. Never inflate them: a brand can ask for a screenshot of your analytics.",
        ],
      },
      {
        heading: "A web page or a PDF",
        paragraphs: [
          "Most creators start with a PDF, and it's worth keeping one to attach to emails. But a PDF only reaches brands you've already written to.",
          "A media kit page on your own site works the other way round. Search engines can find it, AI assistants can read it when someone asks for creators in your niche, and you can update it in a minute without sending a new file. Link it from your channel's About tab and your bios, and add a button to download the PDF.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [],
        list: [
          {
            title: "Lifetime numbers only",
            text: "Total channel views say little about what one sponsored video will get today.",
          },
          {
            title: "Out-of-date figures",
            text: "A kit from two years ago makes a brand wonder what else has changed.",
          },
          {
            title: "Too long",
            text: "One page, or one screen of scrolling. Link to more if they want it.",
          },
          {
            title: "No clear next step",
            text: "End with one way to get in touch, not five.",
          },
        ],
      },
      {
        heading: "How we help",
        paragraphs: [
          "The YouTuber sites we build have room for a media kit page and a “Work with me” form that asks for the brand, budget and dates, and you can update your numbers yourself. Our optional Get discovered setup builds both pages for you, written so search engines and AI assistants can read them.",
        ],
      },
    ],
    faq: [
      {
        q: "How often should I update my media kit?",
        a: "Every few months, and whenever something big changes, like a video that brought in a lot of new viewers or a new format you offer. Always change the date with the numbers.",
      },
      {
        q: "Do I need a media kit if my channel is small?",
        a: "Yes, if you want brand deals. Some brands prefer smaller creators with a clear niche, and a media kit shows you take the work seriously.",
      },
      {
        q: "Should I make my media kit in Canva?",
        a: "Canva is a fine way to make the PDF. Put the same facts on a page of your own site too, so brands can find it without you sending it first.",
      },
    ],
    related: [
      { label: "Websites for YouTubers", href: "/websites/youtubers" },
      { label: "SEO and AI search for creators", href: "/websites/seo" },
    ],
    topic: "include",
  },
  {
    slug: "pixieset-vs-own-website",
    title: "Pixieset or your own website: which should a photographer use?",
    seo: {
      title: "Pixieset vs your own photography website · Forte",
      description:
        "What Pixieset is good at, where your own website does more, and why many photographers use both: their own site to win clients, Pixieset to deliver galleries.",
    },
    eyebrow: "For photographers",
    published: "2026-12-21",
    updated: "2026-12-21",
    answer:
      "Pixieset is built for delivering photos to clients, and it does that well. Your own website is built for winning clients: being found, showing your best work your way and collecting inquiries. Many photographers use both, with their own site at the front and Pixieset for client galleries behind it.",
    sections: [
      {
        heading: "What Pixieset is good at",
        paragraphs: [
          "Pixieset is made for photographers and is best known for client galleries: you upload a finished shoot, and clients can view it, pick favourites, download photos and order prints. It also offers website templates and tools for bookings and invoices, on paid monthly plans.",
          "For handing over finished work, it's a good fit, and it's quick to set up.",
        ],
      },
      {
        heading: "Where your own website does more",
        paragraphs: ["A gallery platform's website is a template. Your own site is built around how you want to be found and hired."],
        list: [
          {
            title: "Being found",
            text: "Your own site can have a page for each place you shoot and each kind of work you do, written in the words clients search. That gives Google and AI assistants something to show when someone looks for a photographer like you.",
          },
          {
            title: "A design that's yours",
            text: "Templates are shared by many photographers. A custom layout can put your strongest work first, the way your clients look for it.",
          },
          {
            title: "Inquiries with the details you need",
            text: "A form that asks for the date, the place and the package, so your first reply can be a real answer.",
          },
          {
            title: "Ownership",
            text: "Your domain, your photos and the site itself are yours. A template site is hard to take with you if you ever leave the platform.",
          },
          {
            title: "Running cost",
            text: "A website platform charges a monthly plan for as long as the site exists. A custom site can often run on free hosting, so you pay only for the domain, about $15 a year.",
          },
        ],
      },
      {
        heading: "Using both",
        paragraphs: [
          "You don't have to choose. A common setup is your own site for everything a new client sees, and Pixieset (or a similar gallery tool) for delivering finished photos. Your site links to your client galleries, and each tool does what it's best at.",
          "If you already use Pixieset's website too, you can keep your galleries there and move only the website. Point your domain at the new site; your client galleries stay where they are.",
        ],
      },
      {
        heading: "When a Pixieset site is enough",
        paragraphs: [
          "If you're just starting, most of your clients come from referrals and Instagram, and you mainly need somewhere to send people, a template site is a reasonable first step.",
          "Your own site starts to make sense when you want people who don't know you yet to find you through search, when you want your work to look different from other photographers', or when you'd rather stop paying a monthly plan for the website.",
        ],
      },
      {
        heading: "A real example",
        paragraphs: [
          "Mridul Pahwa, a wedding and film photographer, ran the business through Instagram and Pixieset. We built a gallery-first site with a showreel and clear services. Being easy to find on Google and clear calls to action now bring in inquiries from people who weren't already following along.",
          "We build photographer sites for a fixed price, usually in 2–4 weeks, and they link to whatever gallery tool you already use.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I keep using Pixieset if I get my own website?",
        a: "Yes. Many photographers keep Pixieset for client galleries and link to it from their own site. You only move the website.",
      },
      {
        q: "Will I lose my domain if I leave Pixieset's website?",
        a: "Not if the domain is registered in your name. You point it at your new site. If someone else registered it for you, ask them to transfer it to your own account first.",
      },
      {
        q: "Is a Pixieset website bad for SEO?",
        a: "Not bad, but limited: you work within a template, so it's harder to add the pages and words people search for. Your own site gives you full control over them. No one can promise a ranking either way.",
      },
    ],
    related: [
      { label: "Websites for photographers", href: "/websites/photographers" },
      { label: "Mridul Pahwa's site", href: "/work/photographer-portfolio" },
      { label: "How much does a photographer website cost to run?", href: "/guides/photographer-website-cost" },
    ],
    topic: "compare",
  },
  {
    slug: "squarespace-vs-custom-website",
    title: "Squarespace or a custom website: which is right for a creator?",
    seo: {
      title: "Squarespace vs a custom website for creators · Forte",
      description:
        "What Squarespace does well, where a custom website does more, how the costs compare over time, and how to move without losing your domain or your search traffic.",
    },
    eyebrow: "For creators",
    published: "2026-12-21",
    updated: "2026-12-21",
    answer:
      "Squarespace is the quicker, cheaper way to start: you can have a good-looking site in an afternoon and update it yourself, for a monthly plan. A custom website costs more up front and takes a few weeks, but it's designed around your work, can do exactly what you need, and can run for little more than the domain. Pick Squarespace to get going; pick custom when your site is how clients find and hire you.",
    sections: [
      {
        heading: "What Squarespace does well",
        paragraphs: [
          "Squarespace is a website builder: you pick a template, swap in your words and photos, and it handles hosting, security and updates for you. Its templates are polished, its editor is easy to learn, and it has built-in tools for things like selling, scheduling and email.",
          "For a creator who needs a site this week and wants to run it alone, that's a lot for very little effort.",
        ],
      },
      {
        heading: "Where a custom website does more",
        paragraphs: [],
        list: [
          {
            title: "Design",
            text: "A template is shared by many sites. A custom site is laid out around your work and the people you want to reach, like a sponsor strip for a YouTuber or a date checker for a wedding photographer.",
          },
          {
            title: "Doing exactly what you need",
            text: "Builders do what their features allow. A custom site can have the form, gallery, media kit or listing page you actually want, instead of the closest thing on the menu.",
          },
          {
            title: "Being found",
            text: "Squarespace covers the search basics, like page titles and descriptions. A custom site lets you shape every page, its structure and the information behind it for the searches people make in your niche, and for AI assistants that read it.",
          },
          {
            title: "Running cost",
            text: "A builder charges a plan for as long as the site is up. A custom site can often run on free hosting, so the ongoing cost can drop to the domain, about $15 a year.",
          },
          {
            title: "Ownership",
            text: "On a builder you rent the design and the hosting. You can export some of your content if you leave, but not the site itself. A custom site, its design and its content can be fully yours.",
          },
        ],
      },
      {
        heading: "How the costs compare over time",
        paragraphs: [
          "The two are paid for in opposite ways. Squarespace costs little or nothing up front and a plan every month or year after. A custom site costs a one-time fee to build and very little after that.",
          "So a custom site always costs more in its first year. Over several years the gap narrows, and what matters more is what the site does for you: if it brings in one extra booking or brand deal, it has usually paid for itself.",
          "Watch for costs on both sides: on a builder, a higher plan for features you need later; on a custom site, any paid extras such as a shop or an assistant. A good proposal names them all up front.",
        ],
      },
      {
        heading: "Can you update a custom site yourself?",
        paragraphs: [
          "It depends on how it's built, so ask before you hire anyone. A custom site can come with a simple way to add projects, videos, prices and photos without a developer. If every change means emailing someone, you've traded one dependency for another.",
        ],
      },
      {
        heading: "Which should you choose?",
        paragraphs: [],
        list: [
          {
            title: "Squarespace makes sense if",
            text: "you're just starting, your budget is tight, you want to build it yourself this week, or most of your work still comes from people who already know you.",
          },
          {
            title: "A custom site makes sense if",
            text: "your site is how new clients and brands find you, you want your work to look different from everyone else's, you need it to do something a template can't, or you'd rather stop paying a monthly plan.",
          },
        ],
      },
      {
        heading: "Moving from Squarespace to a custom site",
        paragraphs: ["If you already have a Squarespace site, moving is less work than it sounds. Three things matter."],
        list: [
          {
            title: "Keep your domain",
            text: "If you bought it through Squarespace, you can keep it there and point it at the new site, or move it to a registrar account in your own name.",
          },
          {
            title: "Keep your search traffic",
            text: "When a page's address changes, set up a redirect from the old address to the new one, so links and search results still lead somewhere.",
          },
          {
            title: "Bring your content",
            text: "Your photos, videos and text come with you. Use the move to cut what's out of date.",
          },
        ],
      },
      {
        heading: "How we help",
        paragraphs: [
          "We build custom websites for creators for one fixed price, usually in 2–4 weeks, with a way for you to update them yourself. We host them on Cloudflare's free plan, so you usually pay only for your domain. If you're moving from Squarespace, we handle the redirects and point your domain at the new site.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Squarespace good for SEO?",
        a: "It covers the basics well: titles, descriptions, a sitemap and mobile-friendly pages. A custom site gives you more control over every page and the data behind it. Neither can promise a ranking.",
      },
      {
        q: "Will I lose my Google ranking if I leave Squarespace?",
        a: "Not if the move is done carefully. Keep your domain, redirect old page addresses to the new ones, and keep the content that people found you for. Expect some ups and downs for a few weeks while search engines catch up.",
      },
      {
        q: "Is Wix any different?",
        a: "In this comparison, not much. Wix is also a website builder with templates and a monthly plan, so the same trade-offs apply.",
      },
    ],
    related: [
      { label: "Custom websites for creators", href: "/services/websites" },
      { label: "Websites for photographers", href: "/websites/photographers" },
      { label: "How much does a photographer website cost to run?", href: "/guides/photographer-website-cost" },
    ],
    topic: "compare",
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
