# Genesys Házifeladat

Itt található a megoldásom a frontend gyakornoki feladatra. Ez egy Vite alapú React Single Page Application, amely a Rick and Morty API-ból tölti be a karakterek adatait.

**Alapkövetelmények:**

- [x] Főoldal: Egy táblázat, ami megjeleníti az Avatárt, a Nevet, a Fajt és a Státuszt.
- [x] Profil oldal: Egy kiválasztott karakter részletes nézete.
- [x] Routing: Egy karakter nevére kattintva megnyílik a profilja, a vissza gombbal pedig vissza lehet térni a főoldalra.

**Bónusz feladatok:**

- [x] Lapozás: Előző/Következő gombok az API lapozó linkjeihez (next/prev) kötve.
- [x] Keresés: Valós idejű szűrés a karakterek neve alapján.

- **Stack:** React (Vite), `react-router-dom` és sima CSS.
- **Stílusozás:** Kihagytam a külsős UI keretrendszereket, mint a Tailwind vagy a Material UI. Arra szerettem volna fókuszálni, hogy bemutassam az alapvető React ismereteimet és a tiszta API integrációt, ahelyett, hogy egy komponenskönyvtárral trükköznék. A CSS egyszerű és egyedi.
- **Állapotkezelés:** Az adatáramlás egyszerű és egyértelmű. Az alapértelmezett `useState` és `useEffect` hookokat használtam.

## Projekt indítása (Localhost)

```bash
git clone <saját-github-linked>
cd rick-and-morty
npm install
npm run dev
```
