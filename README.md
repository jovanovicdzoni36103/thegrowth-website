# TheGrowth

Landing page for a small agency. Built in Webflow, with the animation and slider behaviour written by hand in JavaScript.

## What it does

Four pieces of custom JavaScript sit on top of the Webflow build:

- A Swiper slider with free mode and momentum, so it glides instead of snapping
- A continuously scrolling logo carousel that duplicates its own contents so the loop has no visible seam, and pauses on hover
- A marquee in the footer using the same duplicate-and-offset trick
- Statistics counters that start counting only when they scroll into view, using IntersectionObserver

## Built with

- Webflow
- JavaScript
- Swiper.js

## What I learned

- Cloning a node and offsetting the copy to make a seamless infinite scroll
- Driving animation with `requestAnimationFrame` instead of `setInterval`
- IntersectionObserver, and remembering to `unobserve` so the counter animation runs once
- Reading library documentation properly instead of copying a config and hoping

## Demo

[View the site](https://vezba---2-72defa.webflow.io)
