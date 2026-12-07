import type { NewChapter } from './chapters'

export type ArcadeRegion=Exclude<NewChapter,'orchard'>
export const arcadeTitles:Record<ArcadeRegion,[string,string]>={
  serpent:['Diamants del Serpent','Jocs al parc'],
  trial:['Obstacles del circuit','Equilibris en bici'],
  skating:['Figures a la pista','Ritme i girs'],
  space:['Estels del cel','Peces del coet'],
  hockey:['Cons de colors','Voltes a la pista'],
  festival:['Cèrcols del festival','Pilotes del circuit'],
  mountain:['Comptem provisions','Trams del camí'],
  words:['Piquem síl·labes','Comptem lletres'],
  caves:['Cristalls brillants','Llum i nombres'],
  garden:['Comptem cuques','Sèries de fanalets'],
  workshop:['Formes del taller','Costats i puntes'],
  market:['La parada de fruita','Comprem provisions'],
  football:['Passades pel camp','Mesurem la canya'],
  tower:['Blocs de l’Abril','Repartim blocs'],
}

/** Cada ronda varia les dades i alterna enunciats de la mateixa família. */
export function arcadeQuestion(region:ArcadeRegion,family:number,round:number){
  const kind=round%3, step=Math.floor(round/3)
  const a=2+(step*5+family*3+kind)%7, b=1+(step*3+kind+family)%5
  let question='',answer=0,hint='',unit=''
  if(region==='words'){
    const words=[['casa',2],['sol',1],['lluna',2],['flor',1],['papallona',4],['camí',2],['llibre',2],['gat',1],['cotxe',2],['finestra',3],['pilota',3],['muntanya',3],['estel',2],['taula',2],['taronja',3],['sabata',3],['núvol',2],['pastanaga',4]] as const
    const [word,syllables]=words[round%words.length],letters=[...word].length
    answer=family===0?syllables:letters
    question=family===0?`Quantes síl·labes té «${word}»?`:`Quantes lletres té «${word}»?`
    hint=family===0?'Pica de mans per separar els cops de veu.':'Compta les lletres una a una.'
  }else if(region==='mountain'||region==='caves'||region==='festival'||region==='hockey'||region==='space'||region==='skating'||region==='trial'||region==='serpent'){
    const noun=region==='mountain'?'provisions':region==='festival'?'pilotes':region==='hockey'?'cons':region==='space'?'estels':region==='skating'?'salts':region==='trial'?'rampes':region==='serpent'?'pinyes':'cristalls'
    answer=family===0?a+b:a
    question=family===0?`Hi ha ${a} ${noun} i n’arriben ${b} més. Quants n’hi ha?`:`Hi ha ${a+b} ${noun} i en traiem ${b}. Quants en queden?`
    hint=family===0?'Compta endavant.':'Compta enrere.'
  }else if(region==='garden'&&family===0){
    if(kind===0){answer=a+b;question=`Hi ha ${a} cuques sobre una flor i n’arriben ${b} més. Quantes n’hi ha ara?`;hint='Compta endavant a partir de les primeres cuques.'}
    else if(kind===1){answer=a;question=`Hi havia ${a+b} cuques i ${b} han volat. Quantes en queden?`;hint='Compta enrere les cuques que han marxat.'}
    else {answer=b;question=`En una fulla hi ha ${a} cuques. Si n’hi ha d’haver ${a+b}, quantes en falten?`;hint='Compta des de les cuques que ja hi ha fins al total.'}
  }else if(region==='garden'){
    const jump=kind===0?1:kind===1?2:-2, start=kind===2?a+5:a
    answer=start+3*jump;question=`Continua els fanalets: ${start}, ${start+jump}, ${start+2*jump}, …`;hint=jump===1?'Cada nombre és un més gran.':jump===2?'Cada vegada hi sumem dos.':'Cada vegada baixem dos nombres.'
  }else if(region==='workshop'){
    const shapes=['triangle','quadrat','pentàgon','hexàgon'], sides=[3,4,5,6], i=(round+Math.floor(round/12))%4
    answer=sides[i]
    if(family===0){question=kind===0?`Quants costats té un ${shapes[i]}?`:kind===1?`Una peça té forma de ${shapes[i]}. Quantes puntes té?`:`Comptem les vores d’un ${shapes[i]}. Quantes n’hi ha?`}
    else {question=kind===0?`Una peça té ${answer} puntes. Quants costats té?`:kind===1?`Una figura té ${answer} costats. Quantes puntes té?`:`El contorn d’una peça té ${answer} vores. Quantes puntes té?`}
    hint='Ressegueix el contorn i compta les vores o les puntes.'
  }else if(region==='market'){
    unit='€'
    if(family===0){answer=a+b;question=kind===0?`Una poma val ${a} € i una pera ${b} €. Quant valen totes dues?`:kind===1?`Una cistella val ${a} € i hi afegim fruita per ${b} €. Quin és el preu total?`:`A la parada gastem ${a} € en pomes i ${b} € en peres. Quants euros gastem?`;hint='Suma els preus dels dos productes.'}
    else if(kind===0){answer=b;question=`Tenim ${a+b} € i comprem fruita per ${a} €. Quants euros ens queden?`;hint='Resta el preu de les monedes que tenies.'}
    else if(kind===1){answer=b;question=`Tens ${a} € i una cistella val ${a+b} €. Quants euros et falten?`;hint='Compta des dels euros que tens fins al preu de la cistella.'}
    else {answer=a+b;question=`Comprem dues bosses que valen ${a} € i ${b} €. Quants euros necessitem?`;hint='Ajunta els euros dels dos preus.'}
  }else if(region==='football'&&family===0){
    if(kind===0){answer=a+b;question=`En Marc fa ${a} passades i després ${b} més. Quantes passades fa en total?`;hint='Suma les passades de les dues tandes.'}
    else if(kind===1){answer=a;question=`Volen fer ${a+b} passades i ja n’han fet ${b}. Quantes en falten?`;hint='Compta des de les passades fetes fins al total.'}
    else {answer=b;question=`La Bruna fa ${a+b} tocs i en Marc ${a}. Quants tocs més ha fet la Bruna?`;hint='Compara els dos nombres comptant la diferència.'}
  }else if(region==='football'){
    const x=a*10,y=b*10;unit='cm'
    if(kind===0){answer=x+y;question=`Una canya fa ${x} cm i n’hi afegim ${y} cm. Quant fa ara?`;hint='Suma les longituds en centímetres.'}
    else if(kind===1){answer=x;question=`Necessitem ${x+y} cm de canya i ja en tenim ${y} cm. Quants centímetres falten?`;hint='Resta la part que ja tenim de la longitud necessària.'}
    else {answer=y;question=`La pilota és a ${x+y} cm i la canya arriba a ${x} cm. Quants centímetres li falten?`;hint='Compta la diferència entre les dues mesures.'}
  }else if(family===0){
    if(kind===0){answer=a+b;question=`L’Abril apila ${a} blocs i n’hi afegeix ${b}. Quants blocs hi ha?`;hint='Suma els blocs de les dues tandes.'}
    else if(kind===1){answer=a;question=`Una torre tenia ${a+b} blocs i en retirem ${b}. Quants en queden?`;hint='Compta enrere els blocs que retirem.'}
    else {answer=b;question=`La torre ha de tenir ${a+b} blocs i ja en té ${a}. Quants en falten?`;hint='Compta des dels blocs que ja hi ha fins al total.'}
  }else {
    const groups=kind===2?3:2
    answer=a;question=kind===0?`Repartim ${a*groups} blocs entre ${groups} cistells iguals. Quants n’hi ha a cada cistell?`:kind===1?`L’Abril reparteix ${a*groups} blocs entre ${groups} torres iguals. Quants blocs té cada torre?`:`Repartim ${a*groups} blocs entre ${groups} amics, a parts iguals. Quants blocs rep cadascun?`;hint='Reparteix un bloc a cada grup fins que no en quedi cap.'
  }
  const gap=unit==='cm'?10:1
  const options=[answer,answer+gap,answer>=gap?answer-gap:answer+2*gap]
  const shift=round%3
  return {question,answer,hint,unit,options:[...options.slice(shift),...options.slice(0,shift)]}
}
