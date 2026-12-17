# Sukoon-e-Deen

Islamic reminders website for Instagram @deen.diary.pk.
Roz ek Ayat, ek Hadith aur ek Dua — Roman Urdu, authentic sources ke sath.

## Structure
- `index.html` home, `archive/` roz ki posts, `day-N/` har din ka page
- `categories/` ayat, hadith, duas, namaz, sabr, jummah
- `duas/` dua library (search + filters), `tasbih/` digital counter
- `about/`, `contact/`, `privacy-policy/`
- `data/days.json`, `data/duas.json` content data

## Nayi post add karna
`build_site.py` mein DAYS list mein naya din add karke script dobara chalayen,
phir deploy karein. Har ayat/hadith ka source lazmi verify karein.

## Deploy
Netlify/Vercel par is folder ko drag-drop ya CLI se deploy karein. Koi build step nahi.
