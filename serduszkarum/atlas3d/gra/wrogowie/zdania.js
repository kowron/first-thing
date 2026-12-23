// Zdania po przegranej: własnymi słowami, każde z faktu na liście treści (gra/tresc/lista15_*.json; makrofagi także s. 107 – rozdział o tkance łącznej).
export const ZDANIA = {
  kwas: { t: 'Osłonka się rozpuściła', z: [
    ['Sok żołądkowy był silniejszy. Ścianę żołądka chroni przed nim gruby, lepki śluz pełen wodorowęglanów.', '327'],
    ['Za długa kąpiel! W kwaśnym soku pepsynogen zmienia się w pepsynę, która tnie białka.', '332–333'],
    ['Pepsyna najlepiej pracuje przy pH 1,8–3,5, czyli właśnie w takim soku.', '333'],
    ['Zabrakło śluzu. Świeży robią komórki śluzowe na powierzchni i w dołeczkach – zatrzymaj się przy nich po drodze.', '327, 348'],
    ['Gdy żołądek ma za mało śluzu i wodorowęglanów, kwas uszkadza jego ścianę. Tak powstają wrzody.', '327']] },
  strumien: { t: 'Prosto w strumień kwasu', z: [
    ['Komórkę okładzinową pobudziły gastryna, histamina i nerwy przywspółczulne, więc trysnęła kwasem.', '332'],
    ['Komórka okładzinowa pompuje do światła H⁺ i Cl⁻, a z nich powstaje kwas solny. Przejdź, gdy przygaśnie.', '332'],
    ['Kwas robią duże, różowe komórki okładzinowe z okrągłym jądrem pośrodku. Od dziś łatwiej je poznać.', '330'],
    ['Komórki G oddają do krwi gastrynę, a ona każe wydzielać kwas. Trzeba przejść między porcjami.', '333–334']] },
  zwieracz: { t: 'Ścisnęło!', z: [
    ['Zwieracz odźwiernika się zamknął. To okrężna warstwa mięśni, która przy wyjściu z żołądka mocno grubieje.', '334'],
    ['Mięśnie gładkie zacisnęły się jak obręcz. Ruszaj od razu, gdy przejście się otworzy.', '334'],
    ['Ściana żołądka rytmicznie się kurczy i miesza treść ze śluzem, kwasem i enzymami. A teraz wymieszała też Ciebie.', '334']] },
  makrofag: { t: 'Makrofag był szybszy', z: [
    ['Wziął Cię za drobnoustrój. W blaszce właściwej, tuż pod nabłonkiem, makrofagów jest bardzo dużo.', '316', /^(?!sciana$|sciana-zoladka|gruczol)/],
    ['Makrofag zmienia kształt zależnie od tego, co robi. Fałdy i wypustki błony pomagają mu pochłaniać.', '107–108'],
    ['Makrofagi wyspecjalizowały się w fagocytozie, czyli pochłanianiu. Przez wąską szczelinę już nie przejdą.', '107'],
    ['Sprawdza wszystko, co wygląda obco. Makrofagi i limfocyty czekają też w kieszonce pod komórką M.', '340', /blaszka|grudka/],
    ['W tkance podśluzowej żołądka mieszka wiele limfocytów, makrofagów i komórek tucznych. Jeden właśnie Cię złapał.', '334', /^sciana$|sciana-zoladka/]] },
  panetha: { t: 'Grad ziaren', z: [
    ['Komórki Panetha wzięły Cię za bakterię i sypnęły ziarnami pełnymi lizozymu i defensyn.', '338'],
    ['Lizozym i defensyny przyczepiają się do błony i ściany bakterii, a potem je rozkładają. Futerko odrośnie.', '338'],
    ['Na dnie krypty, poniżej komórek macierzystych, pilnują komórki Panetha. Poznasz je po dużych ziarnach.', '338']] },
  cofka: { t: 'Kwas się cofnął', z: [
    ['Kwaśna treść żołądka wróciła do przełyku. Jego śluz daje tylko słabą ochronę – stąd zgaga.', '325'],
    ['Gdy dolny zwieracz przełyku nie działa, jak trzeba, kwas wraca raz po raz. To choroba refluksowa.', '325']] },
};
const nr = {};
/** kolejne zdanie danego powodu (bez powtórek z rzędu); wlasne: zdania podane przez krainę [{t, str, zr}]; gdzie: id świata (niektóre zdania pasują tylko do jednego miejsca) */
export function zdanie(powod, wlasne, gdzie = '') { const D = ZDANIA[powod] || ZDANIA.kwas, L = wlasne || D.z.filter(x => !x[2] || x[2].test(gdzie)), i = nr[powod] = nr[powod] == null ? Math.floor(Math.random() * L.length) : (nr[powod] + 1) % L.length, x = L[i]; return Array.isArray(x) ? { t: D.t, kr: x[0], str: x[1], zr: 'J' } : { t: x.tytul || D.t, kr: x.t, str: x.str, zr: x.zr || 'J' } }
