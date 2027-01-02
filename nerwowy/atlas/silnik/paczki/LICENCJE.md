# Licencje modeli użytych w atlasie

Każda paczka w `silnik/paczki/` zawiera dane z jednego źródła; jego skrót jest w nazwie pliku i w pierwszej linii. Podpisy widać też w atlasie: Tło → Źródła modeli (dane: `dane/nerwy/zrodla.json`).

| Pliki | Źródło | Licencja |
|---|---|---|
| `cialo.js`, `kosci-*.js`, `miesnie*.js`, `narzady.js`, `mozg.js` | BodyParts3D, © The Database Center for Life Science – https://dbarchive.biosciencedbc.jp/en/bodyparts3d/ (uproszczone siatki, kolory, podział i nazwy) | CC BY 4.0 – https://creativecommons.org/licenses/by/4.0/ |
| `nerwy*-bp43.js` i odpowiadające im osie w `dane/nerwy/gotowe/*.json` (struktury z polem `"zr":"bp43"`) | BodyParts3D 4.3 (Anatomography), Copyright© 2008 ライフサイエンス統合データベースセンター licensed by CC表示－継承2.1 日本 – https://lifesciencedb.jp/bp3d/ (z siatek wyznaczone osie i grubości, wygładzenie, połączenie z resztą układu) | **CC BY-SA 2.1 JP** – https://creativecommons.org/licenses/by-sa/2.1/jp/ – te pliki są udostępnione na tej samej licencji |
| pozostałe `nerwy*.js`, `bryly-wlasne.js` | opracowanie własne według opisu w podręczniku, na bryłach BodyParts3D | jak BodyParts3D: CC BY 4.0 |
| `*-za.js` (jeśli są) | Z-Anatomy – The libre 3D atlas of anatomy (Gauthier Kervyn i in.), migawka z 16.12.2026 – https://github.com/Z-Anatomy/Models-of-human-anatomy | **CC BY-SA 4.0** – https://creativecommons.org/licenses/by-sa/4.0/ – na tej samej licencji |
| `*-o3d.js` (jeśli są) | Open3DModel (AnatomyTOOL.org), na podstawie Z-Anatomy i BodyParts3D – https://anatomytool.org/open3dmodel-about | **CC BY-SA 4.0** – na tej samej licencji |
| `../../spacer/dane/ucho-model.json` (na stronie: `spacer/ucho-dane.js`), `dane/nerwy/bryly/ucho.npz` i zbudowane z niej paczki brył | The OpenEar library of 3D models of the human temporal bone based on computed tomography and micro-slicing, D. Sieber i in., doi:10.1038/sdata.2018.297; dane https://zenodo.org/records/1473724 (obrót, uproszczenie, podział na części, dobudowane ściany, więzadła, mięśnie i nerwy) | CC BY 4.0 – https://creativecommons.org/licenses/by/4.0/ |
| `spacer/spacer.js` zawiera bibliotekę three.js | © three.js authors – https://threejs.org | MIT – https://github.com/mrdoob/three.js/blob/dev/LICENSE |

Z Z-Anatomy nie wolno brać ucha ani nerki (mają inne źródło i licencję niekomercyjną). Migawki nie aktualizować po 1.01.2027.
