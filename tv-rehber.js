export function story(item){
 if(item[0]==='uzay')return ['Bilim','Yörüngeler ve tutulmalar üzerine iki kısa görsel anlatım.'];
 return [item[7]?.genre||item[2],item[7]?.synopsis||''];
}
export function episodeCopy(item,i){
 const ep=item[7]?.episodes[i];
 return [ep?.name,ep?.description];
}
