// The A/B test of the homepage.
//
// Each visitor is given one variant at random, according to the weights, and keeps it on later
// visits (localStorage). Nothing identifies the visitor: the page only requests
// /exp/home.txt?v=<variant>&e=view|click, so that the test can be read from the access log of
// the web server with `node scripts/ab-report.mjs access.log`.
//
// - To look at a variant without being counted: /?home=current, /?home=a, /?home=b
// - To take a variant out of the test: give it a weight of 0 (it stays available by its link).
// - To end the test: set `enabled` to false and `fallback` to the winner.
export const homeExperiment = {
  id: 'home',
  enabled: true,
  // The variant in the HTML itself: what crawlers and visitors without JavaScript get, and
  // the only one served once the test is disabled.
  fallback: 'current',
  variants: [
    { id: 'current', weight: 1 }, // the homepage of master
    { id: 'a', weight: 1 }, // hero screenshot, then a small window beside the texts
    { id: 'b', weight: 1 }, // one window that docks and follows the scroll
  ],
};
