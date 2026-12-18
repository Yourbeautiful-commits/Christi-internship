# Decisions

## Dec 17, 2026: Slider library for Hot Collections

I chose Keen Slider because it uses hooks, just like the rest of our code, which keeps everything consistent. React Owl Carousel depends on jQuery, which is outdated and adds unnecessary weight. React Slick is easy to set up, but its examples use an older class-based style that doesn't match our code.

## Dec 17, 2026: Skeleton loading state

There are two ways that I could have added the skeleton state one is to add it right to the HotCollections.jsx or create its own file. I chose to create its own file because it looks a lot cleaner and easier to read.