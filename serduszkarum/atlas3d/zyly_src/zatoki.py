"""Region żylny „zatoki” (50 id): zatoki opony twardej, żyły mózgu, wypustowe, śródkościa, oczodół, ż. kręgowa, sploty kręgowe – wg Bochenka t. V s. 463–485 i 507–512. python3 zyly_src/zatoki.py
Baza nie ma żadnej z tych żył: wszystkie osie są własne, wyznaczone z siatek kości, mózgu, mięśni oka i gotowych tętnic. Oś zaczyna się przy ujściu."""
from zatoki_nar import *
for _f in ('zatoki_czaszka.py', 'zatoki_oczodol.py', 'zatoki_kregoslup.py'):
    _p = os.path.join(os.path.dirname(os.path.abspath(__file__)), _f)
    if os.path.exists(_p): exec(compile(open(_p).read(), _p, 'exec'))
R.zapisz()
