// TEMATY = odcinki do zaliczenia (decyzja z 23.12, 19:50). Temat obejmuje jedną lub kilka krain dziennika; kraina, której tu nie ma, jest osobnym tematem o swojej nazwie.
export const TEMATY = [
  { id: 'usta', n: 'Jama ustna', gdzie: 'w jamie ustnej', krainy: ['usta'] },
  { id: 'slinianki', n: 'Ślinianki', gdzie: 'w śliniankach', krainy: ['przewody-slinianek', 'przyuszna', 'podszczekowa', 'podjezykowa'] },
  { id: 'gardlo', n: 'Gardło', gdzie: 'w gardle', krainy: ['gardlo'] },
  { id: 'przelyk', n: 'Przełyk', gdzie: 'w przełyku', krainy: ['przelyk'] },
  { id: 'zoladek', n: 'Żołądek', gdzie: 'w żołądku', krainy: ['wpust', 'dno-trzon', 'odzwiernik'] },
  { id: 'dwunastnica', n: 'Dwunastnica', gdzie: 'w dwunastnicy', krainy: ['dwunastnica'] },
  { id: 'watroba', n: 'Wątroba', gdzie: 'w wątrobie', krainy: ['placik', 'hepatocyt-kr'] },
  { id: 'zolc', n: 'Drogi żółciowe', gdzie: 'w drogach żółciowych', krainy: ['drogi-zolciowe', 'pecherzyk-zolciowy'] },
  { id: 'trzustka', n: 'Trzustka', gdzie: 'w trzustce', krainy: ['przewody-trzustki', 'trzustka', 'wyspy'] },
  { id: 'czcze', n: 'Jelito czcze', gdzie: 'w jelicie czczym', krainy: ['czcze'] },
  { id: 'krete', n: 'Jelito kręte', gdzie: 'w jelicie krętym', krainy: ['krete'] },
  { id: 'katnica', n: 'Kątnica i wyrostek', gdzie: 'w kątnicy i wyrostku', krainy: ['katnica', 'wyrostek'] },
  { id: 'okreznica', n: 'Okrężnica', gdzie: 'w okrężnicy', krainy: ['okreznica'] },
  { id: 'odbyt', n: 'Odbytnica i kanał odbytu', gdzie: 'w odbytnicy i kanale odbytu', krainy: ['odbytnica', 'kanal'] },
];
const PO = Object.fromEntries(TEMATY.flatMap(t => t.krainy.map(k => [k, t.id])));
/** kraina dziennika → id tematu */
export const tematKrainy = kr => PO[kr] || kr;
