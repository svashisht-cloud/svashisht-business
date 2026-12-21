/**
 * /websites/seo: the "Get found" offer as its own page, so a creator searching
 * "SEO for photographers" or "how to show up in ChatGPT" lands on a page about
 * it. The three layers come from site.getFound. All copy is DRAFT. Rules:
 * - Use the words people search ("SEO", "AI search"); GEO/AEO only once, explained.
 * - Never promise a ranking or an AI mention, and never claim a client uses the
 *   add-on or the monthly plan (they're offers).
 */
export const seoPage = {
  path: "/websites/seo",
  /** Link text elsewhere on the site. */
  label: "SEO and AI search for creators",
  short: "SEO & AI search",
  seo: {
    title: "SEO and AI search for creators · Forte",
    description:
      "SEO for photographers, YouTubers, podcasters and realtors: get found on Google and in ChatGPT and other AI answers by the brands and clients looking for you.",
  },
  eyebrow: "Get found",
  title: "SEO and AI search for creators",
  line: "Brands and clients look for creators on Google, and more and more of them ask AI assistants. We set your site up so both can find you, understand what you do and send people your way.",
  explain: {
    title: "What SEO and AI search mean",
    items: [
      {
        title: "SEO",
        text: "Short for search engine optimisation: making it easy for Google to read your site, understand what you do and show it to people searching for it.",
      },
      {
        title: "AI search",
        text: "More people now ask ChatGPT, Perplexity or Google's AI answers instead of scrolling through links. Being named in those answers is sometimes called GEO or AEO. It depends on the same thing: clear, consistent facts about you that these tools can read and trust.",
      },
      {
        title: "Why your own site matters",
        text: "Search engines and AI tools can read little of an Instagram grid or a link-in-bio page. A site on your own domain gives them pages about your work, your niche and where you work, all pointing to you.",
      },
    ],
  },
  layersTitle: "How we get you found",
  byTypeTitle: "SEO by kind of creator",
  honestTitle: "What to expect",
  honest: [
    "Nobody can honestly promise a position on Google, or that an AI assistant will mention you. Anyone who does is guessing.",
    "Search takes time. New pages usually take weeks to be found, and broad searches take longer than your name or a narrow niche.",
    "What we can promise is the work: pages that say clearly who you are and what you do, set up properly, and Google Search Console in your name so you can see what people searched to find you.",
  ],
  work: {
    title: "Real work",
    text: "Mridul Pahwa, a wedding and film photographer, ran his business through Instagram and Pixieset. On his own site, being easy to find on Google and clear calls to action brought him clients who weren't already following him.",
    slug: "photographer-portfolio",
    linkLabel: "See Mridul's case study",
  },
  faq: [
    {
      q: "Does a creator website need SEO?",
      a: "If you want people who don't already follow you to find it, yes. Your followers will find your site through your bio link either way. SEO is what lets a brand, a couple or a buyer find you when they search for someone like you.",
    },
    {
      q: "What's the difference between SEO and GEO?",
      a: "SEO is about showing up in Google's results. GEO (or AEO) is about being named in answers from AI assistants like ChatGPT. They overlap a lot: both need clear pages and consistent facts about you, so we work on them together.",
    },
    {
      q: "How do I show up in ChatGPT's answers?",
      a: "Make it easy for AI tools to know who you are: a site that states what you do, for whom and where, the same name and bio on every profile, and pages that answer the questions people ask, such as your media kit or your packages. Nobody controls what an AI says, but these are the facts it works from.",
    },
    {
      q: "How long does SEO take to work?",
      a: "Usually weeks to months. Search engines need to find, read and trust new pages. Searches for your name tend to work first; broader searches in your niche take longer.",
    },
    {
      q: "Is there a monthly fee for SEO?",
      a: "Only if you want one. The basics are part of every site we build. The one-time setup and the monthly Discovery care plan are optional, and both are priced in your proposal.",
    },
    {
      q: "Can you get me to number one on Google?",
      a: "No one can honestly promise that. We build pages that give you the best chance for the searches that matter to you, and you can see in Search Console what people actually searched to find you.",
    },
  ],
};
