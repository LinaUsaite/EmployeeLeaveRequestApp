npm create vite@latest .

npm install

npm install:
 react-router-dom - puslapiams
 json-server - backendui
  concurrently - kad butu galima vienu metu pajungti frontenda ir backenda
  tailwindcss @tailwindcss/vite - stiliams

  susitvarkyti package.json scriptus:


"scripts": {
  "dev": "vite",
  "server": "json-server --watch members.json --port 3001",
  "start": "concurrently \"npm run server\" \"npm run dev\"",
  "build": "vite build"
}
 tada paleidimui pakanka npm run start

 1.susitvarkyti requests.json {}

 2.src/api.js -  const API_URL = 'http://localhost:3002/requests';


 3.susikurti puslapiu struktura 
 src/pages
 src/components
 src/utils

 ir failus:

 src/pages/Home.jsx
 src/pages/Register.jsx
 src/pages/Requests.jsx
 src/pages/RequestDetails.jsx
 src/pages/NotFound.jsx
 src/api.js
 src/utils/validation.js

 4.pasidaryti navigacija ir routes faile App.jsx pradeti nuo puslapiu sujungimo:

 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/register" element={<Register />} />
  <Route path="/requests" element={<Requests />} />
  <Route path="/request/:id" element={<RequestDetails />} />
</Routes>

Kai veikia navigacija, tada pildyti kiekviena puslapi.

5.Tada rasyti API funkcijas faile src/api.js:

getRequests()
getRequest(id)
createMember(member)
updateMember(id, member)
deleteMember(id)

6. Tada daryti puslapius tokia tvarka:
   1.Requests.jsx
   2.Home.jsx
   3.Register
   4.RequestDetails.jsx

   Kodėl?

Request.jsx greitai parodo, ar json-server ir fetch veikia.

Tada Home.jsx statistika irgi remiasi tais pačiais duomenimis.

Tada Register.jsx prideda naują request.

Galiausiai RequestDetails.jsx daro sudėtingiausią dalį: vienas narys, edit, delete.

7. Pabaigoje pridėti validaciją ir minimalų dizainą

Kai funkcionalumas jau veikia, tada tvarkyti:

- klaidų pranešimus
- inputų stilius
- korteles
- mygtukus
- tarpus
- filtrą



1. Suprasti reikalavimus
2. Sukurti Vite React projektą
3. Įdiegti paketus
4. Susitvarkyti json-server
5. Susikurti routes
6. Susikurti API funkcijas
7. Padaryti narių sąrašą
8. Padaryti home statistiką
9. Padaryti registraciją
10. Padaryti vieno nario puslapį
11. Pridėti update/delete
12. Pridėti validaciją
13. Sutvarkyti minimalų dizainą
14. Paleisti build patikrinimą
Svarbiausia mintis: pirmiausia padarai, kad duomenys vaikščiotų tarp React ir json-server, o tik tada gražini dizainą.



