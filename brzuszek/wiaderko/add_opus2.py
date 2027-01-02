"""Słownik EN, przebieg 2 (Opus, tylko słownik, 15.12): terminy z nowych rozdziałów 1–11. FIPAT gdzie jest, '~' = własne."""
import json
M = json.load(open('work/en/match.json', encoding='utf-8'))
A = {k: v[0].replace('♂', '').replace('♀', '').strip() for k, v in M['found'].items()}
A.update({
 'mm. recti': '~Radial (straight) fibres',
 'a. labialis superior et inferior': 'Superior and inferior labial arteries',
 'corpus postbranchiale s. ultimobranchiale': '~Ultimobranchial body',
 'deciduus': '~Deciduous',
 'dens cuspidatus': 'Canine tooth',
 'dentes bicuspidati': 'Premolar teeth',
 'dentes multicuspidati': 'Molar teeth',
 'dens sapientiae': 'Third molar tooth',
 'tuberculum anomale s. carabelli': '~Carabelli tubercle',
 'foramen caecum': '~Blind pit of tooth',
 'fovea anterior': '~Anterior pit of tooth',
 'tuberculum molare': '~Molar tubercle',
 'fibrae gingivales circulares': '~Circular gingival fibres',
 'fibrae gingivodentales': '~Dentogingival fibres',
 'fibrae interdentales': '~Interdental fibres',
 'diastema': 'Diastema',
 'trema': '~Interdental gap',
 'caries': '~Dental caries',
 'plicae glossoepiglotticae laterales': 'Lateral glosso-epiglottic folds',
 'regio alveololingualis': '~Alveololingual region',
 'plicae sublinguales': 'Sublingual folds',
 'velum': '~Velum',
 'm. sphenosalpingostaphylinus': 'Tensor veli palatini',
 'epipharynx': 'Nasopharynx',
 'mesopharynx': 'Oropharynx',
 'hypopharynx': 'Laryngopharynx',
 'rhinoscopia posterior': '~Posterior rhinoscopy',
 'm. constrictor pharyngis inferior s. m. laryngopharyngeus': 'Inferior pharyngeal constrictor',
 'm. constrictor pharyngis medius s. m. hyopharyngeus': 'Middle pharyngeal constrictor',
 'm. constrictor pharyngis superior s. m. cephalopharyngeus': 'Superior pharyngeal constrictor',
 'ampulla oesophagi s. phrenica': '~Phrenic ampulla of oesophagus',
 'cardiospasmus': '~Cardiospasm',
 'diverticula oesophagi': '~Oesophageal diverticula',
 'v. pylorica s. mayo': '~Pyloric vein of Mayo',
 'tonus': '~Tone',
 'gastroptosis': '~Gastroptosis',
 'intestinum mesenteriale': '~Mesenteric intestine',
 'intestinum mobile': '~Mobile intestine',
 'margo liber s. antimesenterialis': '~Free (antimesenteric) border',
 'ileus': '~Ileus',
 'invaginatio': '~Intussusception',
 'necrosis': '~Necrosis',
 'bacterium coli': '~Bacterium coli',
 'megacolon': '~Megacolon',
 'megasigma': '~Megasigmoid',
 'sphincter valvulae coli s. ileocaecalis': '~Sphincter of ileocaecal valve',
 'frenulum valvulae coli anterius et posterius': '~Anterior and posterior frenula of ileocaecal valve',
 'caecum mobile': '~Mobile caecum',
 'perforatio': '~Perforation',
 'motus magnus colonis': '~Mass movement of colon',
 'a. appendicis vermiformis': 'Appendicular artery',
 'excavatio rectouterina s. cavum douglasi': 'Recto-uterine pouch',
 'recessus s. fossae pararectales': 'Pararectal fossae',
 'm. sphincter ani tertius s. nelatoni': '~Third anal sphincter of Nélaton',
 'incontinentia alvi': '~Faecal incontinence',
 'prolapsus recti': '~Rectal prolapse',
})
missing = [k for k in M['left'] if k not in A]
p = 'data/en_terms.json'
D = json.load(open(p, encoding='utf-8'))
n0 = len(D); added = 0
for k, v in A.items():
    if k not in D: D[k] = v; added += 1
json.dump(D, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(A, open('work/en_add_opus2.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('dodane:', added, '| było:', n0, '| jest:', len(D), '| bez tłumaczenia:', missing)
