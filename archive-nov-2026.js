/* Journey archive — North India · 8–20 November 2026
   ---------------------------------------------------------------------------
   Reviews and photographs reach tour-nov-2026.html by themselves: travellers
   submit them in the client portal, and each one the team publishes and marks
   "Show on website" (staff portal → the tour → Guest memories) is added by the
   portal's feed, loaded on the page right after this file.

   This file sets the tour's stops and can hold extra entries added by hand
   (for example a review that arrived by email). Leave the lists empty
   otherwise.

   A review:
     { name: "Linda R.", hometown: "Madison, Wisconsin", rating: 5,
       title: "One line that sums it up", text: "The full review…",
       stop: "Jaipur",                       // optional favourite stop
       photos: ["images/archive/nov-2026/linda-01.jpg"],   // optional
       featured: true,                       // optional — one review only
       reply: "A short note from Travel Pals" }            // optional

   A photograph:
     { src: "images/archive/nov-2026/linda-01.jpg", stop: "Jaipur",
       caption: "Chai stop in the Pink City", by: "Linda R." }

   Stops, in route order: Delhi, Agra, Jaipur, Pushkar, Jodhpur, Ghanerao,
   Udaipur, Mumbai. */
window.TP_ARCHIVE = {
  portal: "https://client.app.travelpals.us",
  stops: ["Delhi", "Agra", "Jaipur", "Pushkar", "Jodhpur", "Ghanerao", "Udaipur", "Mumbai"],
  reviews: [],
  photos: []
};
