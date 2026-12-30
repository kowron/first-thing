// Przekrój rdzenia – która droga w którym sznurze (t. IV, s. 71–72, 89–90, 92–94, 101–114)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-drogi-rdzenia-na-przekroju', tytul: 'Drogi w sznurach', la: 'substantia alba', temat: ['istota-biala'],
  podklad,
  grupy: {
    'drogi-rdzeniowo-mozgowe': ['droga-rdzeniowo-wzgorzowa-boczna', 'droga-rdzeniowo-wzgorzowa-przednia', 'peczek-smukly', 'peczek-klinowaty', 'droga-rdzeniowo-mozdzkowa-tylna', 'droga-rdzeniowo-mozdzkowa-przednia'],
    'drogi-rdzeniowo-wzgorzowe': ['droga-rdzeniowo-wzgorzowa-boczna', 'droga-rdzeniowo-wzgorzowa-przednia'], 'drogi-rdzeniowo-opuszkowe': ['peczek-smukly', 'peczek-klinowaty'], 'drogi-rdzeniowo-mozdzkowe': ['droga-rdzeniowo-mozdzkowa-tylna', 'droga-rdzeniowo-mozdzkowa-przednia'],
    'drogi-mozgowo-rdzeniowe': ['droga-korowo-rdzeniowa-boczna', 'droga-korowo-rdzeniowa-przednia', 'droga-czerwienno-rdzeniowa', 'droga-przedsionkowo-rdzeniowa', 'droga-siatkowo-rdzeniowa-boczna', 'droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-pokrywowo-rdzeniowa'],
    'drogi-korowo-rdzeniowe': ['droga-korowo-rdzeniowa-boczna', 'droga-korowo-rdzeniowa-przednia'], 'drogi-pozapiramidowe': ['droga-czerwienno-rdzeniowa', 'droga-przedsionkowo-rdzeniowa', 'droga-siatkowo-rdzeniowa-boczna', 'droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-pokrywowo-rdzeniowa'],
    'drogi-siatkowo-rdzeniowe': ['droga-siatkowo-rdzeniowa-boczna', 'droga-siatkowo-rdzeniowa-przysrodkowa'], 'peczki-wlasne': ['peczek-wlasny-sznura-bocznego', 'peczek-wlasny-sznura-przedniego', 'peczek-wlasny-sznura-tylnego'], 'drogi-wlasne-rdzenia-kregowego': ['peczek-wlasny-sznura-bocznego', 'peczek-wlasny-sznura-przedniego', 'peczek-wlasny-sznura-tylnego'],
  },
});
