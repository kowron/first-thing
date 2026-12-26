// ŚWIATY do zaliczenia (w kodzie: tematy; na ekranie zawsze słowo „świat”). Świat obejmuje jedną lub kilka krain dziennika; kraina, której tu nie ma, jest osobnym światem o swojej nazwie.
// z = „5 pytań …”; dalej = dokąd wychodzi się z niego główną drogą (tam pada propozycja pytań); dawne = id światów, które do niego dołączyły.
export const TEMATY = [
  { id: 'usta', n: 'Jama ustna i gardło', z: 'z jamy ustnej i gardła', krainy: ['usta', 'gardlo'], dalej: ['przelyk'], dawne: ['gardlo'] },
  { id: 'slinianki', n: 'Ślinianki', z: 'ze ślinianek', krainy: ['przewody-slinianek', 'przyuszna', 'podszczekowa', 'podjezykowa'], dalej: ['usta'] },
  { id: 'przelyk', n: 'Przełyk', z: 'z przełyku', krainy: ['przelyk'], dalej: ['zoladek'] },
  { id: 'zoladek', n: 'Żołądek', z: 'z żołądka', krainy: ['wpust', 'dno-trzon', 'odzwiernik'], dalej: ['dwunastnica'] },
  { id: 'dwunastnica', n: 'Dwunastnica', z: 'z dwunastnicy', krainy: ['dwunastnica'], dalej: ['czcze'] },
  { id: 'watroba', n: 'Wątroba', z: 'z wątroby', krainy: ['placik', 'hepatocyt-kr'], dalej: ['zolc', 'dwunastnica'] },
  { id: 'zolc', n: 'Drogi żółciowe', z: 'z dróg żółciowych', krainy: ['drogi-zolciowe', 'pecherzyk-zolciowy'], dalej: ['dwunastnica'] },
  { id: 'trzustka', n: 'Trzustka', z: 'z trzustki', krainy: ['przewody-trzustki', 'trzustka', 'wyspy'], dalej: ['dwunastnica', 'zolc'] },
  { id: 'czcze', n: 'Jelito czcze', z: 'z jelita czczego', krainy: ['czcze'], dalej: ['krete'] },
  { id: 'krete', n: 'Jelito kręte', z: 'z jelita krętego', krainy: ['krete'], dalej: ['katnica'] },
  { id: 'katnica', n: 'Kątnica i wyrostek', z: 'z kątnicy i wyrostka', krainy: ['katnica', 'wyrostek'], dalej: ['okreznica'] },
  { id: 'okreznica', n: 'Okrężnica', z: 'z okrężnicy', krainy: ['okreznica'], dalej: ['odbyt'] },
  { id: 'odbyt', n: 'Odbytnica i kanał odbytu', z: 'z odbytnicy i kanału odbytu', krainy: ['odbytnica', 'kanal'], dalej: [] },
];
const PO = Object.fromEntries(TEMATY.flatMap(t => t.krainy.map(k => [k, t.id])));
/** dawny id świata → dzisiejszy */ export const dzisSwiat = id => TEMATY.find(t => t.dawne?.includes(id))?.id || id;
/** kraina dziennika → id tematu */
export const tematKrainy = kr => PO[kr] || kr;
