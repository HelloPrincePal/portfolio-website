// Stories for the About Me section. Anything goes: a talk, a hobby, a song, a book. Add as many as you like (8 fits comfortably).
// ⚠ Placeholders are marked; replace with real content. `ratio` only matters for the "wall" layout.

type Base = { id: string; title: string; description: string; ratio?: "landscape" | "square" | "portrait" };

export type Story =
  | (Base & { kind: "images"; images: string[] })
  | (Base & { kind: "video"; video: string; poster?: string })
  | (Base & { kind: "music"; tracks: { title: string; artist: string; src?: string }[] })
  | (Base & { kind: "books"; books: { title: string; author: string; color: string; cover?: string }[] })
  | (Base & { kind: "soon" });

export const stories: Story[] = [
  {
    id: "kalindi",
    kind: "images",
    ratio: "landscape",
    title: "I taught Photoshop to a full classroom, and nobody left",
    description:
      "Kalindi College, University of Delhi, 2019. The film and photography society invited me to run a workshop on digital photo manipulation. The biggest highlight of my year, and proof that teaching is harder than doing.",
    images: ["/stories/kalindi-1.jpg", "/stories/kalindi-2.jpg"],
  },
  {
    id: "songs",
    kind: "music",
    ratio: "square",
    title: "Songs I won’t shut up about",
    description: "My most-played lately. Press play and judge my taste.",
    // Placeholder tracks. Add `src: "/music/track.mp3"` (a file in public/music/) to make a track actually play.
    tracks: [
      { title: "Track one", artist: "Artist" },
      { title: "Track two", artist: "Artist" },
      { title: "Track three", artist: "Artist" },
    ],
  },
  {
    id: "books",
    kind: "books",
    ratio: "portrait",
    title: "Books I keep pushing on people",
    description: "Reading now: Book one. Recommended: Book two, Book three, Book four.", // placeholders
    books: [
      { title: "Book one", author: "Author", color: "#dce8f7" },
      { title: "Book two", author: "Author", color: "#fde3d3" },
      { title: "Book three", author: "Author", color: "#e4efd8" },
      { title: "Book four", author: "Author", color: "#ece3f7" },
    ],
  },
  { id: "s4", kind: "soon", ratio: "portrait", title: "A story still loading", description: "Something I’ll be insufferable about later." },
  { id: "s5", kind: "soon", ratio: "landscape", title: "To be continued", description: "I have a feeling this one gets a good ending." },
  { id: "s6", kind: "soon", ratio: "square", title: "Plot twist pending", description: "Check back after I’ve done it." },
  { id: "s7", kind: "soon", ratio: "landscape", title: "Currently being lived", description: "Details when it’s a good story." },
  { id: "s8", kind: "soon", ratio: "portrait", title: "Yet another story", description: "There’s always one more." },
];
