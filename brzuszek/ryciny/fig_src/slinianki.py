from f1lib import *
ID='slinianki-polozenie'
S,TX,TY=1.12,-17,-2
def T(x,y): return (x*S+TX,y*S+TY)
g=[]  # w układzie głowy
defs=('<defs><radialGradient id="%s-skin" gradientUnits="userSpaceOnUse" cx="150" cy="168" r="186">'
 '<stop offset="0" style="stop-color:%s;stop-opacity:.62"/><stop offset=".7" style="stop-color:%s;stop-opacity:.5"/><stop offset="1" style="stop-color:%s;stop-opacity:0"/></radialGradient>'
 '<linearGradient id="%s-par" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:1"/><stop offset="1" style="stop-color:%s;stop-opacity:.75"/></linearGradient>'
 '<clipPath id="%s-cm"><path d="MASS"/></clipPath><clipPath id="%s-cb"><path d="BUCC"/></clipPath><clipPath id="%s-cy"><path d="MYLO"/></clipPath></defs>')%(ID,C['soft'],C['soft'],C['soft'],ID,C['soft3'],C['soft3'],ID,ID,ID)
prof=('M86 4C78 14 70 22 69 32C62 52 40 86 24 102C20 108 26 116 36 117C44 118 50 120 52 124C50 132 42 140 42 148C42 154 48 157 54 160'
      'C48 163 44 168 45 176C46 184 56 186 58 192C54 202 50 212 54 224C58 238 68 248 82 250C110 258 135 276 150 294C162 310 168 330 168 350L168 350')
g.append('<path d="%sL168 420L380 420L380 -20L86 -20Z" style="fill:url(#%s-skin)"/>'%(prof,ID))
g.append(path(prof,w=1.5,op=.5))
# oko, brew, skrzydełko nosa, szpara ust
g.append(path('M92 46C98 40 108 39 115 45C108 49 98 49 92 46M90 30C98 24 110 23 120 27M44 110C48 104 54 106 54 112M54 160C60 161 66 161 72 159',w=1.2,op=.38))
# --- mięsień żuchwowo-gnykowy (płyta) ---
MYLO='M180 187L86 233C104 252 136 274 160 289L183 285C182 250 181 215 180 187Z'
g.append(path(MYLO,fill=C['musc'],stroke='none',fo=.42))
fib=''.join('M%s %sL%s %s'%(f(180-i*9.4),f(187+i*4.6),f(180-i*9.4+ (34 if i<8 else 22)),f(187+i*4.6+100)) for i in range(1,10))
g.append('<g clip-path="url(#%s-cy)">%s</g>'%(ID,path(fib,stroke=C['musc'],w=1.1,op=.75)))
g.append(path('M183 285C182 250 181 215 180 187',w=1.3,op=.6))
g.append(path('M86 233C104 252 136 274 160 289',w=1.1,op=.45))
# --- kość gnykowa ---
g.append(path('M158 284C164 280 178 279 186 282C198 278 210 272 220 270C226 269 228 276 222 278C210 282 198 288 188 292C178 296 164 296 158 292C155 290 155 286 158 284Z',fill=C['bone'],w=1.6))
# --- ślinianka podjęzykowa, fałd, przewody ---
SL=[(78,214),(84,205),(100,198),(120,192),(138,187),(147,190),(144,199),(128,207),(108,216),(92,226),(82,224)]
g.append(path(scallop(SL,step=8,amp=1.5,seed=5),fill=C['soft4'],w=1.6))
g.append(path(lobules(SL,n=7,seed=2,r=3.2,margin=2.5),w=.9,op=.45))
# przewody mniejsze -> fałd
for x,y,x2,y2 in [(92,203,91,196.5),(104,198,103,192.5),(116,194,115,188.5),(128,190,127,184.5),(139,187,138.5,181)]:
    g.append(path('M%s %sL%s %s'%(x,y,x2,y2),stroke=C['mix'],w=1.3))
# fałd podjęzykowy = błona śluzowa dna jamy ustnej nad ślinianką
g.append(path('M70 182C70 190 71 196 75 198C80 199 84 197 90 195C108 190 128 184 150 177C160 174 170 174 178 178',w=1.6,op=.75))
for x,y in [(91,195.2),(103,191.6),(115,188),(127,184.3),(138.5,180.6)]:
    g.append('<circle cx="%s" cy="%s" r="1.7" style="fill:%s" stroke="currentColor" stroke-width=".8"/>'%(x,y,C['hi']))
# --- ślinianka podszczękowa: część główna + wyrostek górny ---
SM=[(160,234),(170,221),(184,214),(200,212),(218,216),(232,228),(234,242),(224,254),(206,259),(186,258),(168,253),(160,245)]
PR=[(186,220),(180,206),(178,194),(170,186),(158,186),(150,190),(152,196),(162,196),(169,200),(172,212),(176,226)]
g.append(path(scallop(PR,step=8,amp=1.3,seed=8),fill=C['soft2'],w=1.5,dash='4 2.5'))
# przewód ślinianki podszczękowej
duct='M154 192C140 195 124 200 108 205C96 209 84 207 76 200'
g.append(path(duct,stroke=C['bg'],w=4.6))
g.append(path(duct,stroke=C['grn'],w=2.4))
g.append(path('M100 213C92 212 84 208 77 201',stroke=C['mix'],w=1.6))
g.append(path(scallop(SM,step=9,amp=1.9,seed=4),fill=C['soft2'],w=1.9))
g.append(path(lobules(SM,n=12,seed=6,r=4,margin=3.5),w=.9,op=.45))
g.append(path('M183 252C196 260 214 258 226 250',stroke='currentColor',w=3,op=.12))
# brodawka podjęzykowa
g.append('<circle cx="75" cy="199" r="3.6" style="fill:%s" stroke="currentColor" stroke-width="1.3"/>'%C['hi'])
# --- zęby ---
up=[(58,66),(66,73),(73,82),(82,92),(92,102),(102,122),(122,141),(141,157)]
for a,b in up:
    g.append('<path d="M%s 146C%s 143 %s 143 %s 146L%s 158C%s 161 %s 161 %s 158Z" style="fill:%s" stroke="currentColor" stroke-width="1" opacity=".75"/>'%(a+.6,a+2,b-2,b-.6,b-.6,b-2,a+2,a+.6,C['bg']))
lo=[(61,67),(67,73),(73,82),(82,92),(92,102),(102,122),(122,141),(141,157)]
for a,b in lo:
    g.append('<path d="M%s 162C%s 159 %s 159 %s 162L%s 173C%s 176 %s 176 %s 173Z" style="fill:%s" stroke="currentColor" stroke-width="1" opacity=".75"/>'%(a+.6,a+2,b-2,b-.6,b-.6,b-2,a+2,a+.6,C['bg']))
# --- żuchwa (prześwietlona) ---
MAND=('M247 92C252 96 250 104 247 112C246 150 244 190 240 214C238 226 232 232 222 234C200 238 170 242 140 245C120 247 100 250 84 247'
      'C70 244 60 232 59 218C58 204 60 192 62 180C90 178 140 176 172 176C178 150 190 116 202 94C206 92 210 96 212 102C218 112 228 112 234 100C236 94 242 90 247 92Z')
g.append(path(MAND,fill=C['bone'],stroke='none',fo=.5))
g.append(path(MAND,w=1.5,op=.7,dash='5 3'))
# kresa żuchwowo-gnykowa (górny brzeg mięśnia)
g.append(path('M180 187L86 233',stroke=C['musc'],w=3.2))
g.append(path('M180 187L86 233',w=1,op=.5))
# --- mięsień policzkowy ---
BUCC='M88 150C100 136 150 130 182 138C186 152 186 168 182 182C150 190 100 184 88 170C82 164 82 156 88 150Z'
g.append(path(BUCC,fill=C['musc'],stroke='none',fo=.3))
fb=''.join('M84 160C110 %s 150 %s 190 %s'%(f(160+k*3.5),f(160+k*6.5),f(160+k*8)) for k in range(-3,4))
g.append('<g clip-path="url(#%s-cb)">%s</g>'%(ID,path(fb,stroke=C['musc'],w=1.1,op=.7)))
g.append(path(BUCC,w=1.2,op=.5))
# --- łuk jarzmowy ---
g.append(path('M150 82C160 80 172 84 190 86C210 88 232 87 253 87C257 90 257 96 253 99C228 99 206 99 190 100C176 101 164 103 154 99C146 96 144 85 150 82Z',fill=C['bone'],w=1.7))
# --- żwacz ---
MASS='M160 100L236 98C242 130 244 190 240 216C238 228 230 233 218 232C208 231 200 227 196 220C186 190 170 140 160 100Z'
g.append(path(MASS,fill=C['musc'],stroke='none',fo=.78))
fm=''.join('M%s 96L%s 236'%(f(150+k*9),f(150+k*9+30-k*2.2)) for k in range(1,11))
g.append('<g clip-path="url(#%s-cm)">%s</g>'%(ID,path(fm,stroke='currentColor',w=1,op=.28)))
g.append(path(MASS,w=1.8))
# --- przyusznica ---
PAR=[(210,104),(232,100),(256,102),(266,120),(272,142),(270,166),(262,192),(252,218),(242,240),(235,247),(230,236),(226,214),(214,186),(206,160),(203,132),(205,114)]
g.append(path(scallop(PAR,step=10,amp=2.1,seed=11),fill='url(#%s-par)'%ID,w=2))
# część głęboka (za gałęzią żuchwy, w dole zażuchwowym) – ciemniejsze pole
DEEP='M249 112C258 112 264 122 266 140C268 160 262 186 254 204C250 212 244 212 243 204C245 176 247 140 249 112Z'
g.append(path(DEEP,fill='currentColor',stroke='none',fo=.13))
g.append(path(DEEP,w=1.2,op=.7,dash='3.5 2.5'))
g.append(path(lobules(PAR,n=20,seed=13,r=4.4,margin=4),w=.9,op=.4))
# --- przewód przyuszniczy ---
pd='M207 121C194 119 180 119 166 121'
g.append(path(pd,stroke='currentColor',w=5.4)); g.append(path(pd,stroke=C['soft3'],w=3))
pd2='M166 121C156 123 150 130 144 137C140 141 136 144 133 146'
g.append(path(pd2,stroke='currentColor',w=5.4,op=.35)); g.append(path(pd2,stroke=C['soft3'],w=3)); g.append(path(pd2,stroke=C['yel'],w=1.2,dash='3 2.5'))
g.append(path('M207 121C194 119 180 119 166 121',stroke=C['yel'],w=1))
g.append('<circle cx="132" cy="146.5" r="3.8" style="fill:%s" stroke="currentColor" stroke-width="1.3"/>'%C['hi'])
# --- ucho ---
EAR='M262 72C274 58 298 64 298 90C298 110 286 122 280 140C276 152 263 150 263 137C263 124 259 112 258 98C257 88 258 78 262 72Z'
g.append(path(EAR,fill=C['soft'],w=1.6))
g.append(path('M268 80C276 72 290 76 289 92C288 104 280 112 276 124M266 98C272 98 274 104 270 110',w=1.2,op=.55))
body=defs.replace('MASS',MASS).replace('BUCC',BUCC).replace('MYLO',MYLO)+'<g transform="translate(%s %s) scale(%s)">%s</g>'%(TX,TY,S,'\n'.join(g))
o=[]
Y,G,V=C['soft3'],C['soft2'],C['soft4']
def N(hx,hy,n,fill=None,to=None):
    x,y=T(hx,hy); s=''
    if to:
        tx,ty=T(*to); d=math.hypot(tx-x,ty-y); s+=leader([(x+(tx-x)/d*8.2,y+(ty-y)/d*8.2),(tx,ty)])
    return s+num(x,y,n,fill)
o.append(N(206,66,1,to=(206,90)))
o.append(N(189,152,2))
o.append(N(232,144,3,Y))
o.append(N(284,186,4,Y,to=(257,172)))
o.append(N(268,244,5,Y,to=(239,241)))
o.append(N(184,62,6,Y,to=(184,119.5)))
o.append(N(78,132,7,to=(104,152)))
o.append(N(114,112,8,Y,to=(130.5,143.5)))
o.append(N(150,262,9))
o.append(N(166,160,10,G,to=(166,186)))
o.append(N(112,272,11,G,to=(118,202)))
o.append(N(27,170,12,V,to=(103,191.2)))
o.append(N(27,203,13,to=(72,199.3)))
o.append(N(232,300,14,to=(210,277)))
# nazwy trzech ślinianek
o.append(text(372,T(0,216)[1],['ślinianka','przyuszna'],size=13,weight=700,anchor='end'))
o.append(leader([(306,T(0,210)[1]),T(263,198)]))
x,y=T(252,274); o.append(text(x,y,['ślinianka','podszczękowa'],size=13,weight=700))
o.append(leader([T(250,268),T(224,246)]))
x,y=T(16,296); o.append(text(x,y,['ślinianka','podjęzykowa'],size=13,weight=700))
o.append(leader([T(60,284),T(92,219)]))
# legenda
LY=T(0,352)[1]+24
left=[(1,None,['łuk jarzmowy']),(2,None,['mięsień żwacz']),(3,Y,['część powierzchowna']),(4,Y,['część głęboka','(w dole zażuchwowym)']),(5,Y,['wyrostek szyjny']),(6,Y,['przewód przyuszniczy']),(7,None,['mięsień policzkowy'])]
right=[(8,Y,['brodawka ślinowa górna','(2. górny ząb trzonowy)']),(9,None,['mięsień żuchwowo-gnykowy']),(10,G,['wyrostek górny']),(11,G,['przewód ślinianki','podszczękowej']),(12,V,['fałd podjęzykowy']),(13,None,['brodawka podjęzykowa']),(14,None,['kość gnykowa'])]
o.append('<path d="M10 %sH370" stroke="currentColor" stroke-width="1" opacity=".25"/>'%f(LY-16))
def col(x,items):
    y=LY+2; s=''
    for n,fill,lines in items:
        s+=num(x+8.5,y-4,n,fill)+text(x+22,y,lines,size=12,weight=600,halo=False,lh=13.5)
        y+=18+13.5*(len(lines)-1)
    return s,y
a,ya=col(10,left); b,yb=col(196,right); o+= [a,b]
H=max(ya,yb)-4
write(ID,H,'Trzy duże ślinianki i ich przewody – głowa z boku',body+'\n'+'\n'.join(o))
