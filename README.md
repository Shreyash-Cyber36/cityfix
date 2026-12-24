# CityFix

A civic issue reporting website where citizens can report **potholes, garbage and broken streetlights** and track the status of their complaint.

Micro Project - Skill Based Laboratory I (Web Technology)
First Year, Cyber Security | Shah & Anchor Kutchhi Engineering College
**SDG 11: Sustainable Cities and Communities**

**Live demo:** https://Shreyash-Cyber36.github.io/cityfix/

## Features
- Report an issue with form validation (name, mobile number, category, location, description)
- Get a unique Ticket ID (example: `CF-123456`) after submitting
- Track a complaint with a 4-step status timeline (Submitted, In Review, In Progress, Resolved)
- Public issues board with category and status filters
- Status can be updated from the issues page (demo of the authority side)
- Live counts of total, resolved and pending complaints on the home page
- Responsive design with a mobile menu

## Technologies
- HTML5
- CSS3 (Flexbox, Grid, media queries)
- JavaScript (DOM, events, form validation, localStorage)

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home page with statistics |
| `report.html` | Complaint form |
| `track.html` | Track a complaint by Ticket ID |
| `issues.html` | Public issues board |
| `about.html` | About the project and team |
| `style.css` | Styling |
| `script.js` | All JavaScript |

## How to run
No installation needed. Download the project and open `index.html` in a browser.

## Note
Complaints are saved in the browser using `localStorage`, so data stays on the device that was used. There is no backend or database.

## Team - Group 11
- Raut Yuvraj Gajanan (126BTCS1029)
- Sawant Shreyash (126BTCS1009)
- Nikam Ekansh Amol (126BTCS1068)
- Dedhia Meet Nilesh (126BTCS1056)

Guide: Ms. Deepika Burte

## License
MIT License
