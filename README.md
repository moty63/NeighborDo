NeighborDoApró

ház körüli munkák, jó kezekben.
A NeighborDo egy helyi mikro-munkaközvetítő oldal, ami összehozza azokat, akiknek jól jön egy kis segítség a hétköznapokban (időseknek, elfoglalt embereknek), azokkal a diákokkal, akik szívesen vállalnak apróbb melókat egy kis zsebpénzért – például fűnyírást, bevásárlást, kutyasétáltatást vagy korrepetálást.

Hogyan fog működni?
Megbízóként: feladsz egy hirdetést (mi a feladat, mikor és hol kell megcsinálni, mennyit fizetsz érte), kiválasztod a szimpatikus jelentkezőt, a végén pedig leigazolod a munkát és értékelsz.
Diákként: böngészel a környékbeli munkák között, jelentkezel, megcsinálod a feladatot, gyűjtöd az egyenlegedet, és te is értékeled a megbízót.
Minden feladat végigmegy négy állapoton (Nyitott → Elvállalt → Teljesített → Lezárt), a leigazolás után pedig a díj jóváíródik a diák egyenlegén, és a kölcsönös értékelések segítenek abban, hogy mindenki megbízható partnert találjon.   

Használt technológiák
Frontend: React (Vite)
Backend: Node.js, Express
Adatbázis: MySQL

Helyi indítás
Adatbázis: Futtasd le a schema.sql fájlt MySQL-ben a neighbordo adatbázis létrehozásához.   
Backend: Állítsd be a backend/.env fájlt, majd a backend mappában indítsd el (npm install, npm run dev).
Frontend: A frontend mappában indítsd el a felületet (npm install, npm run dev).

Hol tartunk most?
A repóban jelenleg még csak a PoC (Proof of Concept) verzió van fent az alap adatbázis-kapcsolattal és az első végpontokkal.
Később erre épül majd rá a teljes felület, a belső üzenetküldés, a térképes keresés, az admin rész és az összegyűjtött egyenleg beváltása is.   
