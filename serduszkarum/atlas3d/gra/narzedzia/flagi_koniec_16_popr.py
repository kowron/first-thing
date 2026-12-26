# FLAGI-KONIEC-16: poprawki 12 pozycji z tresc2/flagi_koniec_16.json. Uruchom raz: python3 -I flagi_koniec_16_popr.py (kopie sprzed: *.przed_koniec16.json)
import json
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
Z = {
 'karty_E': [
  (' Zmiana dotyczy przede wszystkim sodu, więc to jego resorpcja rozstrzyga w zadaniach.', ' Gdy pytanie dotyczy zniszczonych przewodów prążkowanych, odpowiedzią jest Na+.')],
 'karty_F': [
  ('Przewód główny: półtora litra soku na dobę', 'Główny przewód trzustkowy i zasadowy sok'),
  ('zbiera sok z mniejszych dróg. Dziennie płynie nim ok. 1,5 litra zasadowej wydzieliny trafiającej wprost do dwunastnicy. Ku niemu nabłonek', 'zbiera sok z mniejszych dróg. Część zewnątrzwydzielnicza trzustki oddaje na dobę ok. 1,5 litra zasadowego soku, wprost do dwunastnicy. Ku głównemu przewodowi nabłonek')],
 'karty_G': [
  ('Wrota leżą na powierzchni dolnej, nie górnej.', 'Przy wrotach (s. 360) książka wymienia przewód wspólny, a przy drogach żółciowych (s. 364) pisze, że wątrobę opuszczają przewody prawy i lewy. Wrota leżą na powierzchni dolnej, nie górnej.'),
  ('łączy się z zaburzeniami nabytymi w ciągu życia, a nie wrodzonymi.', 'łączy się z różnymi zaburzeniami nabytymi w ciągu życia.'),
  ('wychodzi różowa. Zawdzięcza to licznym mitochondriom.', 'wychodzi różowa. Jest też bogata w mitochondria.'),
  ('Długa terapia takimi lekami zwiększa jej ilość.', 'Długa terapia takimi lekami może zwiększyć jej ilość.'),
  ('przedłużona terapia wymienionymi lekami zwiększa ilość gładkiej siateczki w hepatocytach, a przez to poprawia zdolność', 'przedłużona terapia wymienionymi lekami może zwiększyć ilość gładkiej siateczki w hepatocytach, a przez to poprawić zdolność'),
  ('przyjmującej takie środki rozbudowana będzie więc ona', 'przyjmującej takie środki rozbudowana może być więc ona'),
  ('długa terapia → więcej SER', 'długa terapia może zwiększyć ilość SER')],
 'karty_H': [
  ('## Wyróżnik przewodu pęcherzykowego', '## Gruczoły w przewodzie pęcherzykowym'),
  (' To jedyna cecha, która odróżnia go od pozostałych dużych dróg; reszta ściany ma ten sam plan.', ''),
  ('Jest więc druga, niezależna droga soku trzustkowego do dwunastnicy.', 'Sok trzustkowy ma więc dwa ujścia do dwunastnicy.'),
  ('mogą towarzyszyć suche oczy,', 'mogą towarzyszyć swędzące oczy,')],
 'pytania_EF': [
  ('Ziarna w szczycie komórki są cechą komórek wydzielających śluz.', 'Ziarna zymogenu w szczycie komórki to cecha komórek wydzielających śluz.')],
 'pytania_GH': [
  ('Fotoizomer wydalają głównie drogi żółciowe.', 'Fotoizomer powstaje z bilirubiny sprzężonej.'),
  ('Fałsz: mogą go wydalić nerki.', 'Fałsz: powstaje z niesprzężonej.'),
  # te same usterki powtórzone w pytaniach do poprawianych kart
  ('Które organellum hepatocytu rozrasta się przy długim braniu barbituranów?', 'Które organellum hepatocytu może się rozrosnąć przy długim braniu barbituranów?'),
  ('Prawda: to jego wyróżnik.', 'Prawda: tylko w niektórych, nie na całej długości.')],
 'fakty_GH': [('Obraz: suche oczy i usta,', 'Obraz: swędzące oczy, suchość w ustach,')],
}
T = {}
for p, L in Z.items():
    s = (TR / f'{p}.json').read_text(encoding='utf-8')
    for a, b in L:
        assert s.count(a) == 1, (p, s.count(a), a); s = s.replace(a, b)
    T[p] = s
# tabliczka z poziomu P0 wypada; postęp przechodzi na sąsiednią tabliczkę o wrotach (też Bochenek)
d = json.loads(T['karty_G']); k = next(c for c in d if c['id'] == 'k-16-watroba'); k['str'] = '360, 364'
d = [c for c in d if c['id'] != 'k-16-boch-watroba']; next(c for c in d if c['id'] == 'k-16-boch-watroba-wneka')['zast'] = ['k-16-boch-watroba']
kon = '\n' if T['karty_G'].endswith('\n') else ''; T['karty_G'] = json.dumps(d, ensure_ascii=False, indent=1) + kon
for p, s in T.items():
    json.loads(s); f = TR / f'{p}.json'; (N / f'{p}.przed_koniec16.json').write_bytes(f.read_bytes()); f.write_text(s, encoding='utf-8')
print('zapisane', *T)
