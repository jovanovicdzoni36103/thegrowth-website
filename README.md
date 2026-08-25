# Webflow Animation Practice

A landing page template rebuilt in Webflow so I could practise the JavaScript that makes things move. The layout and copy come from the template. The animation code in `script.js` is mine.

![thegrowth-website screenshot](screenshot.jpg)

## What it does

Four pieces of custom JavaScript sit on top of the Webflow build:

- A Swiper slider in free mode with momentum, so it glides instead of snapping to the next slide
- A logo carousel that scrolls forever by cloning its own list and offsetting the copy, so the loop has no visible jump, and pauses on hover
- A marquee in the footer using the same clone-and-offset trick
- Statistics counters that only start counting once they scroll into view, using IntersectionObserver

## What this is and is not

This is practice, not client work and not my design. It is a rebuild of an existing landing page template, and the page still carries the template's placeholder copy. I did not write the text and I am not presenting the layout as my own.

What I was actually practising is in `script.js`. If you are looking at this repo, that file is the part worth reading.

## Built with

- Webflow
- JavaScript
- Swiper.js

## What I learned

- Cloning a node and offsetting the copy to make an infinite scroll with no visible jump
- Driving animation with `requestAnimationFrame` instead of `setInterval`
- IntersectionObserver, and remembering to `unobserve` so the counter animation runs once instead of restarting on every scroll
- Reading library documentation properly instead of copying a config and hoping

## Demo

[View the page](https://vezba---2-72defa.webflow.io)
