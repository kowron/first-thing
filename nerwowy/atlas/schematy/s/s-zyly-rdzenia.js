// Żyły rdzenia: z istoty szarej i białej na powierzchnię, korzeniowymi do splotów w kanale (t. IV, s. 419–420, 449)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-zyly-rdzenia', tytul: 'Żyły rdzenia', la: null, zyly: true,
  drzewo: `
    sploty-zylne-kregowe-zewnetrzne
      sploty-zylne-kregowe-wewnetrzne
        zyly-korzeniowe-przednie [miejsce]
        zyly-korzeniowe-tylne [miejsce]
        zyly-rdzeniowe-zewnetrzne
          zyly-rdzeniowe-wewnetrzne
            zyly-srodkowe-rdzenia-kregowego
            zyly-obwodowe-rdzenia-kregowego
        zyla-korzeniowa-wielka [1]
  `,
});
