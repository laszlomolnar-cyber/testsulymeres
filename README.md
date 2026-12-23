# Testsúly

Reggeli testsúlymérő app Androidra: naponta két mérés (pisilés előtt és után), grafikonnal.

## Telepítés a telefonra
1. Nyisd meg Chrome-ban: https://laszlomolnar-cyber.github.io/testsulymeres/
2. ⋮ menü → **Hozzáadás a kezdőképernyőhöz** → **Telepítés**.

Net nélkül is működik.

## Frissítés
Nincs vele teendő. Ha a `main` ág változik, az app a következő megnyitáskor magától az új változatot tölti be.
Kiadáskor növeld az `index.html` tetején az `app-version` értékét, így a nyitva hagyott app is frissül.

## Adatok
A mérések csak a telefonon vannak, a GitHubra nem kerülnek fel. Frissítéskor megmaradnak.
A Chrome webhelyadatainak törlése vagy az app adatokkal együtt végzett eltávolítása viszont törli őket, ezért néha használd a **Mentés fájlba** gombot.

Fejlesztéskor a `testsuly.v1` tárolókulcs és a benne lévő szerkezet nem változhat úgy, hogy a régi mérések olvashatatlanná váljanak.
