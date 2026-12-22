import { describe, expect, it } from 'vitest';
import { bloki, parsujHtml, tekstHtml } from './html';

describe('parser HTML kart', () => {
  it('zwykły tekst zostaje tekstem', () => {
    expect(parsujHtml('Erytrocyty nie mają jądra.')).toEqual(['Erytrocyty nie mają jądra.']);
    expect(parsujHtml('')).toEqual([]);
  });

  it('rozpoznaje dozwolone znaczniki, także zagnieżdżone', () => {
    expect(parsujHtml('a <b>b <i>c</i></b> H<sub>2</sub>O, 10<sup>6</sup>')).toEqual([
      'a ',
      { z: 'b', dzieci: ['b ', { z: 'i', dzieci: ['c'] }] },
      ' H',
      { z: 'sub', dzieci: ['2'] },
      'O, 10',
      { z: 'sup', dzieci: ['6'] },
    ]);
  });

  it('przyjmuje <br>, <br/>, <br /> i wielkie litery', () => {
    expect(parsujHtml('a<br>b<BR/>c<br />d<B>e</B>')).toEqual([
      'a',
      { z: 'br' },
      'b',
      { z: 'br' },
      'c',
      { z: 'br' },
      'd',
      { z: 'b', dzieci: ['e'] },
    ]);
  });

  it('inne znaczniki i znaczniki z atrybutami wychodzą jako tekst', () => {
    expect(parsujHtml('<script>alert(1)</script>')).toEqual(['<script>alert(1)</script>']);
    expect(parsujHtml('<img src=x onerror=alert(1)>')).toEqual(['<img src=x onerror=alert(1)>']);
    expect(parsujHtml('<b onclick="x()">t</b>')).toEqual(['<b onclick="x()">t</b>']);
    expect(parsujHtml('<a href="javascript:x">t</a>')).toEqual(['<a href="javascript:x">t</a>']);
  });

  it('samotne zamknięcie to tekst, niedomknięte otwarcie domyka się na końcu', () => {
    expect(parsujHtml('a</b>c')).toEqual(['a</b>c']);
    expect(parsujHtml('<b>a')).toEqual([{ z: 'b', dzieci: ['a'] }]);
    expect(parsujHtml('<b><i>x</b>y')).toEqual([{ z: 'b', dzieci: [{ z: 'i', dzieci: ['x'] }] }, 'y']);
  });

  it('dekoduje podstawowe encje, nieznane zostawia', () => {
    expect(parsujHtml('a &lt; b &amp;&amp; c&#62;d &#x41; &bogus; &nbsp;')).toEqual(['a < b && c>d A &bogus; \u00a0']);
    expect(parsujHtml('&lt;b&gt;nie pogrubione&lt;/b&gt;')).toEqual(['<b>nie pogrubione</b>']);
    expect(parsujHtml('&#0; &#xD800;')).toEqual(['&#0; &#xD800;']);
  });

  it('daje sam tekst do czytnika ekranu', () => {
    expect(tekstHtml('– <b>erytrocyty</b><br>– <b>leukocyty</b>')).toBe('– erytrocyty – leukocyty');
  });
});

describe('bloki odpowiedzi', () => {
  it('wiersze z myślnikiem stają się listą', () => {
    const b = bloki(parsujHtml('Wstęp:<br>– <b>jeden</b><br>– dwa<br>Koniec.'));
    expect(b).toEqual([
      { rodzaj: 'akapit', wezly: ['Wstęp:'] },
      { rodzaj: 'lista', punkty: [[{ z: 'b', dzieci: ['jeden'] }], ['dwa']] },
      { rodzaj: 'akapit', wezly: ['Koniec.'] },
    ]);
  });

  it('jeden myślnik to jeszcze nie lista, puste wiersze znikają', () => {
    expect(bloki(parsujHtml('– tylko jeden<br><br>tekst'))).toEqual([
      { rodzaj: 'akapit', wezly: ['– tylko jeden'] },
      { rodzaj: 'akapit', wezly: ['tekst'] },
    ]);
  });
});
