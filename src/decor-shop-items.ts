import type { NewChapter } from './chapters'
import type { Collection, DecorItem, DecorSlot } from './decor'

type CatalogEntry=readonly [id:string,name:string,description:string,price:number,collection:Collection,mount?:DecorSlot]
const stock={
  garden:[
    ['garlanda-cuques','Garlanda de cuques de llum','Set cuques daurades fan una llumeta de bosc.',12,'lights'],
    ['fanalet-nit','Llum de nit amb forma de fanalet','Un fanalet de llautó per acompanyar les nits.',14,'lights','desk'],
    ['poster-jardi','Pòster del jardí nocturn','El pont i l’estany sota les llums de la vall.',8,'posters'],
    ['catifa-flors','Catifa de flors','Margarides brodades des del centre fins a la vora.',12,'furniture','rug'],
  ],
  workshop:[
    ['llit-moli','Llit de caseta de molí','Dorm sota una teulada de fusta i unes aspes menudes.',26,'furniture','bed'],
    ['rellotge-engranatges','Rellotge d’engranatges','Rodes de llautó i una esfera com les del taller.',14,'wall-decor'],
    ['caixa-eines','Caixa d’eines de joguina','Martell, claus i tornavisos al seu lloc.',11,'ornaments','shelf'],
    ['penjador-fusta','Penjador de fusta','Tres poms tallats per penjar allò que et vulguis endur.',12,'wall-decor'],
  ],
  market:[
    ['llit-ferro','Llit de ferro forjat','Corbes de ferro verd i poms de llautó als quatre cantons.',24,'furniture','bed'],
    ['cobrellit-floral','Cobrellit floral','Un ram de flors cosides per abrigar-te.',11,'textiles','cover'],
    ['mirall-ovalat','Mirall ovalat','Marc de fusta tallada amb dues fulles a dalt.',13,'wall-decor'],
    ['cistell-vimet','Cistell de vímet','Vímet trenat i una nansa per dur-lo a tot arreu.',9,'ornaments','floor'],
  ],
  orchard:[
    ['llit-conill','Llit niu de conillet','Un niu de roba suau amb un capçal d’orelles roses.',25,'furniture','bed'],
    ['puf-pastanaga','Puf de pastanaga','Un seient tou i taronja amb fulles de feltre.',12,'furniture','floor'],
    ['coixi-conill','Coixí amb orelles de conill','Un coixí de cotó tan tou com la cua d’un conill.',9,'textiles','pillow'],
    ['poster-conills','Pòster de conillets','Els conillets de l’hort vigilen les pastanagues.',8,'posters'],
  ],
  football:[
    ['poster-futbol','Pòster del camp de futbol','La clariana, amb la porteria i l’arbre d’en Marc.',8,'posters'],
    ['llum-pilota','Làmpada amb forma de pilota','La pilota del peu de llum brilla suaument.',15,'lights','desk'],
    ['catifa-gespa','Catifa de gespa','Línies blanques cosides sobre un camp verd.',13,'furniture','rug'],
    ['vitrina-trofeus','Vitrina de trofeus','Tres copes daurades en un moble de fusta.',19,'furniture','cabinet'],
  ],
  tower:[
    ['llit-dosser','Llit amb dosser rosa','Cortines lligades i una vànova amb estrelles cosides.',31,'furniture','bed'],
    ['garlanda-papallones','Garlanda de papallones','Papallones de roba que posen color a la paret.',10,'wall-decor'],
    ['calaixera-estrelles','Calaixera rosa amb estrelles','Tres calaixos roses amb tiradors d’estrella.',17,'furniture','cabinet'],
  ],
  mountain:[
    ['llit-muntanya','Llit de cabana de muntanya','Fusta de cedre, finestrons i una manta ben gruixuda.',28,'furniture','bed'],
    ['manta-quadres','Manta de quadres','Quadres vermells i verds amb serrell de llana.',10,'textiles','cover'],
    ['quadre-muntanya','Quadre de la muntanya','Pins i cims blaus rere el camí dels amics.',9,'posters'],
  ],
  words:[
    ['biblioteca-arquejada','Biblioteca arquejada','Una prestatgeria plena de llibres de tots colors.',19,'furniture','cabinet'],
    ['poster-alfabet','Pòster de l’alfabet il·lustrat','Vint-i-sis lletres per jugar a trobar paraules.',10,'posters'],
    ['llibre-desplegable','Llibre desplegable','En obrir-lo apareixen un bosc i una caseta de paper.',12,'ornaments','shelf'],
  ],
  caves:[
    ['llum-cristall','Làmpada de cristall blau','Un cristall blau translúcid sobre un peu de coure.',17,'lights','desk'],
    ['quadre-cova','Quadre de la cova de cristalls','El camí s’endinsa entre cristalls de color lila i turquesa.',9,'posters'],
    ['cristalls-llum','Cristalls decoratius lluminosos','Tres puntes minerals amb una claror suau.',13,'lights','shelf'],
  ],
  festival:[
    ['banderoles-colors','Banderoles de colors','Una filera de triangles de roba per vestir una paret.',9,'wall-decor'],
    ['garlanda-globus','Garlanda de globus','Globus de colors amb cintes de paper arrissat.',11,'wall-decor'],
    ['cofre-disfresses','Cofre de disfresses','Un cofre de fusta amb teles de festa a dins.',17,'furniture','floor'],
  ],
  hockey:[
    ['penjador-estics','Penjador d’estics d’hoquei','Dos estics encreuats amb poms per penjar-hi coses.',12,'wall-decor'],
    ['poster-hoquei','Pòster d’hoquei','La pista d’en Benet entre arbres i banderins.',8,'posters'],
    ['catifa-pista','Catifa amb forma de pista','Vores arrodonides i marques com a la pista.',14,'furniture','rug'],
  ],
  space:[
    ['llit-coet','Llit en forma de coet','Un coet de fusta amb finestra rodona i estrelles al cobrellit.',32,'furniture','bed'],
    ['mobil-planetes','Mòbil de planetes','Petits planetes pengen sota un anell de llautó.',17,'ornaments','ceiling'],
    ['vinils-constellacions','Vinils de constel·lacions','Estrelles unides per fils de llum daurada.',11,'wall-decor'],
  ],
  skating:[
    ['mirall-sencer','Mirall de cos sencer','Un mirall alt per assajar passos i girs.',15,'furniture','floor'],
    ['poster-patinatge','Pòster de patinatge','La pista de la Nerine, envoltada de neu.',8,'posters'],
    ['patins-decoratius','Patins decoratius','Dos patins de botes clares i cordons de color menta.',12,'ornaments','shelf'],
  ],
  trial:[
    ['bicicleta-trial','Bicicleta de trial en miniatura','La bici d’en Magí, a mida de prestatge.',16,'ornaments','shelf'],
    ['rellotge-roda','Rellotge amb forma de roda','Una roda amb radis i agulles de color coure.',14,'wall-decor'],
    ['poster-trial','Pòster del circuit de trial','Rampes i dreceres enmig del bosc.',8,'posters'],
  ],
  serpent:[
    ['llit-selva','Llit de selva','Capçal amb fulles tallades i cobrellit verd de fantasia.',29,'furniture','bed'],
    ['coixi-serp','Coixí de serp','Una serp de roba, enroscada i amb un somriure.',10,'textiles','pillow'],
    ['catifa-serp','Catifa de camí serpentejant','Un camí sinuós entre brodats de fulles i flors.',14,'furniture','rug'],
  ],
} as const satisfies Record<NewChapter,readonly CatalogEntry[]>

const toys:Record<NewChapter,CatalogEntry>={
  garden:['llum-lluna','Llum de lluna i estels','Una lluna que fa companyia quan es fa fosc.',13,'lights'],
  workshop:['tren-fusta','Tren de fusta','Un tren petit amb rodes vermelles que fa via cap al bosc.',11,'toys','shelf'],
  market:['parada-nina','Paradeta de joguina','Una parada menuda amb tendal i pomes de fusta.',15,'toys','shelf'],
  orchard:['peluix-conill','Conillet de peluix','Té les orelles toves i una bufanda a quadres.',9,'toys','pillow'],
  football:['mini-porteria','Miniporteria','Amb xarxa de fil i una pilota petita a dins.',12,'toys','desk'],
  tower:['castell-blocs','Castell de blocs','Torres de fusta per inventar històries.',13,'toys','desk'],
  mountain:['tenda-exploradora','Tenda d’exploració','Una tenda de joc amb pins brodats i una manta.',17,'toys','floor'],
  words:['titelles','Teatret de titelles','Dos animals esperen que s’obrin les cortines.',14,'toys','shelf'],
  caves:['drac-cristall','Drac de peluix','Un drac lila amb ales turqueses i una estrella cosida.',10,'toys','pillow'],
  festival:['tambor-festa','Tambor de festa','Un tambor petit amb dues baquetes i cordons de colors.',11,'toys','shelf'],
  hockey:['joc-hoquei','Hoquei de taula','Una pista de joguina amb porteries i jugadors de fusta.',15,'toys','desk'],
  space:['robot-estels','Robot dels estels','Un robot de joguina amb rodes i una antena de tela.',12,'toys','shelf'],
  skating:['quadre-patins','Banderí de patins','Patins brodats amb rodes roses i margarides.',9,'wall-decor'],
  trial:['rampa-joguina','Rampa de bicicletes','Una rampa de fusta amb una bicicleta blava menuda.',13,'toys','desk'],
  serpent:['tamboret-tortuga','Tortuga per seure','Un seient tou amb closca de roba i un somriure.',15,'furniture','floor'],
}

export const newDecorItems:readonly DecorItem[]=Object.entries(stock).flatMap(([shop,entries])=>
  [toys[shop as NewChapter],...entries as readonly CatalogEntry[]].map(([id,name,reference,price,collection,mount])=>({
    id,name,reference,price,collection,mount,shop:shop as NewChapter,image:'shop-'+id,
    kind:mount==='desk'||mount==='shelf'||mount==='ceiling'?'surface':mount?'furniture':'wall',
    representation:mount?'2.5D':'2D',
  })))
