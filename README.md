# Records Request

**Ask your city what surveillance tech it bought.**

License plate cameras, facial recognition, police drones and gunshot sensors are bought with public money, and you have a legal right to see the contracts, the rules for using them, and how much they're used. Most people never ask because writing a public records request sounds hard.

Records Request writes it for you. Pick your state, your agency and the technology, and you get a letter that names your state's records law, asks for specific records the way records offices expect, and is ready to email.

**[Write a request →](https://carr-sec.github.io/records-request/)**

![Records Request](docs/screenshot.png)

## What the letter asks for

| Technology | Records requested |
|---|---|
| License plate readers (Flock, Vigilant, Axon) | Contracts and invoices, camera count and locations, use policy and data retention, **every agency the data is shared with**, search audit logs, monthly scans and hits, hot list rules, training |
| Facial recognition | Contracts and trial accounts, policy, monthly search counts and photo databases used, audit logs, accuracy and bias testing |
| Drones | Contracts and grants, policy, flight logs, FAA waivers, video retention and sharing |
| Gunshot sensors (ShotSpotter) | Contracts, coverage area, alerts vs. confirmed gunfire, audio policy, evaluations |
| Real-time crime centers (Fusus, Ring) | Contracts, connected camera counts, partnerships with businesses and apps, access policy, access logs |
| Phone and data surveillance | Contracts for Cellebrite, cell-site simulators, location data and social media monitoring, warrant policy, use counts, NDAs |

It also asks for emails with the vendors you list, electronic copies (so there are no printing fees), an estimate before fees over $25, a fee waiver if you want one, and the specific exemption for anything withheld.

## Then what

1. Find your agency's records page or email (the tool gives you a search link). Many cities have a portal you can paste the letter into.
2. Save a copy with the date you sent it.
3. Follow up if you don't hear back. If they deny it, ask which exemption they used. You can often appeal.
4. Share what you get. Contracts and usage numbers are exactly what reporters and council members need.

[MuckRock](https://www.muckrock.com/) can file and track requests for you, and [NFOIC](https://www.nfoic.org/state-sunshine-laws/) has state-by-state guides.

## Good to know

- This is a template, not legal advice. Deadlines, fees and exemptions depend on your state.
- A few states only accept requests from their own residents.
- Nothing you type is saved or sent. The letter is built in your browser.

## Pairs with

[Council Watch](https://github.com/Carr-Sec/council-watch) emails you when these technologies show up on your city council's agenda. Records Request gets you the details.

## Build on it

The letter text and state law names are in `lib/letter.js` (works in Node too). Ideas: more technologies, Spanish and other languages, a per-state deadlines table with sources, or a tracker for requests you've sent. Corrections to law names are very welcome.

## License

MIT. Made by [Carr.Sec](https://carrsec.pages.dev).
