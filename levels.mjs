// Thirty deterministic layouts; each world has ten individually named stages.
// Horizontal groups keep early stages approachable; staggered islands add bank shots later.
import {rng,columns,key,anchored} from './engine.mjs';
export const WORLDS=[{name:'Der Obstgarten',tag:'SONNE IM GEPÄCK',file:'orchard.jpg',color:'#cde9bb',description:'Ein erster kleiner Plopp zwischen Apfelbäumen.'},{name:'Die Sommerwiese',tag:'BUNT BIS ZUM HORIZONT',file:'meadow.jpg',color:'#ffe2a6',description:'Mehr Farben, neue Winkel und ein bisschen Blütenglück.'},{name:'Das Abendleuchten',tag:'NOCH EINEN AUGENBLICK',file:'dusk.jpg',color:'#d9c8f1',description:'Kleine Lichtpunkte. Große Kettenreaktionen.'}];
const names=[['Hallo, Obst!','Drei sind ein Team','Kleine Kirschen','Ein guter Winkel','Birnenglück','Hoch hinaus','Über die Bande','Apfelpause','Ein Korb voll Sonne','Gartenfest'],['Blütenflug','Zitronensommer','Bunte Nachbarn','Wiesenwellen','Die lange Lücke','Kirschen im Wind','Große Traube','Um die Ecke','Sommerlaune','Picknick mit Plopp'],['Blaue Stunde','Leise Sterne','Licht im Garten','Die versteckte Birne','Mondkirschen','Noch ein Winkel','Zwischen den Zweigen','Ein letzter Sonnenstrahl','Kleine Sternstunden','Das große Obstleuchten']];
export const LEVELS=Array.from({length:30},(_,i)=>{const world=Math.floor(i/10),n=i%10,random=rng(2371+i*127),palette=3+world,rows=3+Math.floor(n/4)+world,board={};const offset=Math.floor(random()*palette);
 for(let r=0;r<rows;r++)for(let c=0;c<columns(r);c++){if(r>1&&((n%3===1&&c===4)||(n%3===2&&(c+r)%7===0)))continue;board[key(r,c)]=(Math.floor((c+(r%2))/3)+Math.floor(r/2)+offset+(n>5?Math.floor(r/3):0))%palette;}
 const held=anchored(board);for(const id of Object.keys(board))if(!held.has(id))delete board[id];
 return {id:i+1,name:names[world][n],world,shots:12+world*4+Math.floor(n/3)*2,board};});
// A readable first level: three large fruit groups, immediately in reach.
LEVELS[0].board=Object.fromEntries(['0001112220','000111222','0001112220'].flatMap((row,r)=>[...row].map((value,c)=>[key(r,c),Number(value)])));
