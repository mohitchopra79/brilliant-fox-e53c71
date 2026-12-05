/* Journey archive — North India · 8–20 November 2026
   ---------------------------------------------------------------------------
   This file holds the APPROVED traveller reviews and photographs shown on
   tour-nov-2026.html. Travellers submit through the client portal
   (client.app.travelpals.us); once the team approves a submission, add it
   here and the page updates itself — counts, rating, filters and all.
   While both lists are empty the page shows its "opening soon" state.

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
