export const SAVE_KEY='obst-n-plopp-progress-v1';
export const emptyProgress=()=>Array.from({length:30},()=>({stars:0,score:0}));
export function validProgress(data){return data?.version===1&&Array.isArray(data.levels)&&data.levels.length===30&&data.levels.every(p=>p&&Number.isInteger(p.stars)&&p.stars>=0&&p.stars<=3&&Number.isSafeInteger(p.score)&&p.score>=0&&p.score<=1000000);}
export function load(storage){try{const data=JSON.parse(storage.getItem(SAVE_KEY));return validProgress(data)?data.levels.map(p=>({stars:p.stars,score:p.score})):null;}catch{return null;}}
export function save(storage,levels){const data={version:1,levels};if(!validProgress(data))return false;try{storage.setItem(SAVE_KEY,JSON.stringify(data));return true;}catch{return false;}}
export function erase(storage){try{storage.removeItem(SAVE_KEY);return true;}catch{return false;}}
