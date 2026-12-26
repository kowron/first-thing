from f2lib import *
ID='gardlo-przekroj'
AIR,FOOD=C['teal'],C['yel']
NAS,ORA,LAR=C['soft4'],C['soft3'],C['soft2']
DY=10
o=[]
defs='<defs><linearGradient id="%s-fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:%s;stop-opacity:0"/><stop offset="1" style="stop-color:%s;stop-opacity:1"/></linearGradient></defs>'%(ID,C['bg'],C['bg'])
# --- tkanki miękkie (przekrój) i zarys skóry
SKIN='M66 28C64 40 62 50 62 58C56 72 46 88 40 96C34 104 26 110 24 116C23 121 25 124 28 125C34 127 40 127 44 130C42 136 38 140 38 144C37 148 38 151 46 154C40 156 37 158 38 161C38 164 41 166 40 169C38 176 38 186 43 194C46 201 50 205 56 207C68 211 80 218 92 222C104 227 116 232 124 237C132 242 138 246 140 251C141 255 138 258 139 263C141 276 144 290 146 302C148 320 150 340 151 376'
o.append('<path d="%sL240 376L240 28Z" style="fill:%s;stroke:none" fill-opacity=".62"/>'%(SKIN,C['soft']))
o.append('<path d="M80 28C78 42 78 50 83 56C92 60 112 61 130 60C140 58 148 52 156 45C160 48 166 54 174 56C180 56 186 50 190 42C196 44 200 52 204 58C212 70 226 86 240 100L258 114L258 28Z" style="fill:%s;stroke:none"/>'%C['bg'])
o.append(path(SKIN,w=1.9))
# --- podstawa czaszki
o.append(path('M71 28L80 28C78 42 78 50 83 56C92 60 112 61 130 60C140 58 148 52 156 45C160 48 166 54 174 56C180 56 186 50 190 42C196 44 200 52 204 58C212 70 226 86 240 100C246 105 252 109 255 113C256 117 253 121 250 121C246 121 243 119 240 116C236 108 232 101 226 96C218 86 212 82 204 80C194 77 184 76 176 77C166 78 158 82 150 85C142 78 132 70 120 67C108 64 96 62 84 63C72 68 64 78 58 86C54 86 53 82 55 79C60 70 66 60 67 54C67 44 68 36 71 28Z',fill=C['bone'],w=1.6))
o.append('<rect x="60" y="26" width="200" height="14" transform="rotate(180 160 33)" style="fill:url(#%s-fd)"/>'%ID)
o.append(path('M156 66C156 60 164 58 173 58C183 58 190 61 190 67C190 72 183 74 173 74C164 74 156 72 156 66Z',fill=C['bg'],w=1.1,fo=.9))
# --- kręgi szyjne
V=path('M246 123C249 116 259 116 262 123L264 139C272 141 280 146 280 152L280 178C270 182 252 182 243 178L242 152C242 146 244 142 246 139Z',fill=C['bone'],w=1.5)
V+='<ellipse cx="250" cy="130" rx="4.600" ry="6.600" style="fill:%s;stroke:currentColor" stroke-width="1.4"/>'%C['bone']
for i,(y0,y1,dx) in enumerate([(186,210,-1),(216,240,-2),(246,270,-2),(276,302,-1),(308,334,0),(340,366,1)]):
    V+='<rect x="%s" y="%s" width="38" height="%s" rx="4.500" style="fill:%s;stroke:currentColor" stroke-width="1.5"/>'%(242+dx,y0,y1-y0,C['bone'])
    V+='<rect x="%s" y="%s" width="33" height="4" rx="2" style="fill:currentColor" opacity=".13"/>'%(244.5+dx,y0-5)
o.append(V)
# --- jama nosowa z małżowinami
o.append(path('M34 125C36 116 44 102 52 90C58 80 66 71 84 67C100 64 126 70 150 88L154 92L154 138L70 138C60 138 52 134 46 130C42 128 38 127 34 125Z',fill=C['bg'],w=1.4))
tur=path('M72 121C72 115 80 112 92 112C112 112 136 113 150 119C152 121 151 124 148 125C132 129 104 129 84 128C76 127 72 125 72 121Z',fill=C['soft'],w=1.1)
tur+=path('M84 100C84 95 92 93 104 93C120 93 136 95 146 100C147 102 146 104 143 105C130 107 106 107 94 106C88 105 84 103 84 100Z',fill=C['soft'],w=1.1)
o.append(tur)
# --- podniebienie twarde, zęby, żuchwa, kość gnykowa
o.append(path('M68 138L152 138C155 139 155 145 152 146L84 146C76 146 70 150 67 158L60 158C58 150 60 142 68 138Z',fill=C['bone'],w=1.5))
o.append(path('M60.500 156C58.500 164 59.500 171 63 175C66 171 67.500 164 66.500 156Z',fill=C['bg'],w=1.2))
o.append(path('M62 183C57 192 56 205 62 212C68 217 77 213 77 204C77 196 75 187 72 181Z',fill=C['bone'],w=1.5))
o.append(path('M66 182C64.500 174 65.500 168 68.500 164C71.500 168 72.500 174 71.500 182Z',fill=C['bg'],w=1.2))
# --- światła: część nosowa, ustna, krtaniowa
o.append(path('M154 92C162 84 190 80 208 92C220 100 228 114 231 130L232 150L184.500 150C176 143 164 138 154 138Z',fill=NAS,w=1.4))
o.append(path('M184.500 150C190 156 197 168 196 180C195 185 191 185 189.500 181L177 193C178 200 178 208 178 218L234 218L234 185L232 150Z',fill=ORA,w=1.4))
o.append(path('M178 218L178 226C179 230 182 231 184 228L188 218L192 218L201 258L207 264L209 300C210 304 212 306 214 307L219 306C224 300 227 294 229 286C231 276 232 266 232 258L234 218Z',fill=LAR,w=1.4))
# --- jama ustna (szczelina), język
o.append(path('M68 160C72 152 78 147 84 147L152 147C160 148 166 150 170 153C177 158 183 167 189 180L177 193C177 186 176 180 174 176C171 169 168 164 165 161C160 157 155 155 150 154.500C140 151 120 148.500 100 148C92 148 86 151 83 155C79 158 77 160 76 163C74 167 73 171 73 174L70 178Z',fill=C['bg'],w=1.2))
o.append(path('M76 180C72 172 74 160 83 155C100 147 130 148 150 154.500C164 160 174 174 177 193C178 204 178 214 178 226L160 228L146 226C134 222 122 218 110 214C98 210 88 208 80 206Z',fill=C['musc'],stroke='none',fo=.26))
o.append(path('M70 178C72 176 73 170 76 163C79 158 86 151 100 148C120 148.500 140 151 150 154.500C164 160 174 174 177 193C178 204 178 214 178 226C179 230 182 231 184 228',w=1.8))
# --- podniebienie miękkie z języczkiem
o.append(path('M152 138C164 138 178 142 188 154C194 162 198 172 196 180C194 186 190 185 189 180C186 170 180 160 170 153C164 149 158 147 152 146Z',fill=C['soft'],w=1.7))
o.append('<path d="M152 138C164 138 178 142 188 154C194 162 198 172 196 180C194 186 190 185 189 180C186 170 180 160 170 153C164 149 158 147 152 146Z" style="fill:%s;stroke:none" fill-opacity=".38"/>'%C['musc'])
# --- krtań i tchawica (światło), nagłośnia, chrząstki
o.append(path('M190 214L200 257L196 266L194 274L194 304L197 312L198 376L162 376L160 312C161 304 163 300 164 296L166 276L168 262L176 240L188 216Z',fill=C['bg'],w=1.4))
o.append(path('M166 270L178 272M166 281L180 282',w=1,op=.45))
o.append(path('M205 308C210 306 216 306 221 308L222 376L203 376Z',fill=C['musc'],w=1.3,fo=.32))
o.append(path('M213 308L212.500 376',w=1.2,op=.7))
o.append(path('M191 209C195.500 211 195.500 219 192.500 227C188 241 179 254 171 263C168 266 163 269 159 268C160 264 164 260 167 255C174 244 181 232 185 220C186 214 188 209 191 209Z',fill=C['bone'],w=1.5))
o.append(path('M155 248C158 250 158.500 256 157.500 262L156.500 284C155.500 288 151 288 150 284L150 262C149 256 151 250 155 248Z',fill=C['bone'],w=1.5))
o.append('<ellipse cx="155.500" cy="298" rx="4.600" ry="6.200" style="fill:%s;stroke:currentColor" stroke-width="1.5"/>'%C['bone'])
o.append(path('M197 273C197 268 205 268 206 273L207.500 300C207.500 305.500 198 305.500 197.500 300Z',fill=C['bone'],w=1.5))
o.append(path('M198.500 269C197.500 263 198.500 259 200.500 256C203.500 260 205 264 205 269Z',fill=C['bone'],w=1.3))
o.append('<ellipse cx="152" cy="230" rx="5.400" ry="7.200" style="fill:%s;stroke:currentColor" stroke-width="1.5"/>'%C['bone'])
rg=''
for y in (311,323,335,347,359): rg+='<rect x="154" y="%s" width="5.600" height="7.400" rx="2.600" style="fill:%s;stroke:currentColor" stroke-width="1.1"/>'%(y,C['bone'])
o.append(rg)
# --- migdałek gardłowy, ujście trąbki z wałem trąbkowym
o.append(path(scallop([(203,90),(213,94),(222,103),(228,116),(231,129),(225,127),(219,115),(212,105),(203,98)],step=6,amp=1.1,seed=2),fill=C['oth'],w=1.2,fo=.55))
TOR='M169 125C166 113 173 106 181 107.500C189 109 192 118 190 129'
o.append('<path d="%s" style="fill:none;stroke:currentColor" stroke-width="6.600" stroke-linecap="round"/><path d="%s" style="fill:none;stroke:%s" stroke-width="4" stroke-linecap="round"/>'%(TOR,TOR,C['soft']))
o.append(path('M175 115C178 113 183 116 184 120C183 124 179 127 176 127C174 123 174 119 175 115Z',fill='currentColor',w=.8,fo=.8))
# --- zanikanie u dołu
o.append('<rect x="100" y="338" width="190" height="40" style="fill:url(#%s-fd)"/>'%ID)
# --- granice części (linie przerywane) i otwory (wyróżnione)
def dash(a,b): return '<path d="M%s %sL%s %s" style="fill:none;stroke:currentColor" stroke-width="1.2" stroke-dasharray="3.4 2.6"/>'%(a[0],a[1],b[0],b[1])
def opening(a,b): return ('<path d="M%s %sL%s %s" style="fill:none;stroke:%s" stroke-width="6" stroke-linecap="round"/>'%(a[0],a[1],b[0],b[1],C['hi'])+
    '<path d="M%s %sL%s %s" style="fill:none;stroke:currentColor" stroke-width="1.5" stroke-dasharray="2.6 2.4"/>'%(a[0],a[1],b[0],b[1]))
o.append(dash((185,150),(232,150))+dash((179,218),(234,218))+dash((204,307),(223,307)))
o.append(opening((154,94),(154,136))+opening((189,181.500),(178,192))+opening((191.500,214),(200.500,256)))
# --- strzałki: droga oddechowa i pokarmowa
o.append('<circle cx="205.500" cy="213" r="13" style="fill:%s;stroke:currentColor" stroke-width="1" stroke-dasharray="2 2"/>'%C['hi'])
food=arrow([(22,160),(46,155),(70,151),(84,147.500),(120,146),(150,150),(168,160),(184,188),(200,208),(213,238),(218,280),(214,310),(212.500,364)],FOOD,w=3,head=10)
air=arrow([(10,146),(24,134),(40,124),(60,131),(100,133.500),(150,132),(182,135),(206,150),(216,180),(211,204),(197,230),(184,256),(179,290),(179,364)],AIR,w=3,head=10)
o.append(food+air)
body='<g transform="translate(0 %s)">%s</g>'%(DY,''.join(o))
def Y(p): return (p[0],p[1]+DY)
# --- podpisy
lab=text(190,13,'ujście gardłowe trąbki słuchowej',anchor='middle',halo=False)+leader([(178,18),Y((179,119))])
lab+=text(84,29,'nozdrza tylne',halo=False)+leader([(146,33),Y((154,100))])
lab+=text(372,29,'migdałek gardłowy',anchor='end',halo=False)+leader([(284,33),Y((222,108))])
lab+=text(8,54,'przód',size=11.5,weight=500,op=.75,halo=False)+text(372,54,'tył',size=11.5,weight=500,op=.75,anchor='end',halo=False)
lab+=text(*Y((96,86)),'jama nosowa',size=11.5,weight=500,op=.8,anchor='middle')
lab+=leader([Y((150,171)),Y((171,150))])+text(*Y((84,176)),['podniebienie','miękkie'])
lab+=leader([Y((152,208)),Y((181,190))])+text(*Y((90,212)),'cieśń gardła')
def chip(y,col): return '<rect x="291" y="%s" width="10" height="10" rx="2.500" style="fill:%s;stroke:currentColor" stroke-width="1.1"/>'%(f(y),col)
lab+=leader([(287,124),Y((214,128))])+chip(119,NAS)+text(306,121,['część','nosowa'])
lab+=leader([(287,186),Y((224,176))])+chip(181,ORA)+text(306,183,['część','ustna'])
lab+=leader([(287,246),Y((196.500,236))])+text(292,243,['wejście','do krtani'])
lab+=leader([(287,286),Y((222,270))])+chip(281,LAR)+text(306,283,['część','krtaniowa'])
lab+=leader([(288,328),Y((264,292))])+text(292,332,['6. kręg','szyjny'])
lab+=leader([(84,253),Y((148,231))])+text(8,257,'kość gnykowa')
lab+=leader([(68,277),Y((181,232))])+text(8,281,'nagłośnia')
lab+=leader([(98,313),Y((152,299))])+text(8,309,['chrząstka','pierścieniowata'])
lab+=text(176,401,'tchawica',anchor='middle',halo=False)+text(226,401,'przełyk',anchor='middle',halo=False)
# --- legenda
Y0=412
leg='<path d="M14 %s H366" stroke="currentColor" stroke-width="1" opacity=".3"/>'%Y0
leg+=arrow([(14,Y0+18),(40,Y0+18)],AIR,w=3,head=9,halo=False)+'<text x="48" y="%s" style="font-size:12.5px;font-weight:650;fill:currentColor">droga oddechowa<tspan style="font-size:11.5px;font-weight:500" opacity=".85">  jama nosowa → krtań</tspan></text>'%(Y0+22)
leg+=arrow([(14,Y0+38),(40,Y0+38)],FOOD,w=3,head=9,halo=False)+'<text x="48" y="%s" style="font-size:12.5px;font-weight:650;fill:currentColor">droga pokarmowa<tspan style="font-size:11.5px;font-weight:500" opacity=".85">  jama ustna → przełyk</tspan></text>'%(Y0+42)
leg+='<circle cx="290" cy="%s" r="9" style="fill:%s;stroke:currentColor" stroke-width="1" stroke-dasharray="2 2"/>'%(Y0+28,C['hi'])+text(304,Y0+25,['drogi się','krzyżują'],size=11.5,weight=600,halo=False)
write(ID,Y0+54,'Przekrój strzałkowy głowy i szyi: trzy części gardła',defs+body+lab+leg)
