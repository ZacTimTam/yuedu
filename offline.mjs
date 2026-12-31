import stories from "./stories.js"
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
const read=path=>readFileSync('dist'+path,'utf8')
const uri=(path,type)=>'data:'+type+';base64,'+readFileSync('dist'+path).toString('base64')
const images=Array.from({length:stories.length},(_,i)=>uri('/'+i+'.webp','image/webp'))
const recordings=Object.fromEntries(readdirSync('dist/audio').filter(x=>x.endsWith('.mp3')).map(file=>[file.slice(0,-4),uri('/audio/'+file,'audio/mpeg')]))
const html=read('/index.html')
.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/,(_,path)=>{
 const css=read(path).replaceAll('/0.webp',images[0]).replace(/\/assets\/[\w-]+\.woff2/g,p=>uri(p,'font/woff2'))
 return '<style>'+css+'</style>'
})
.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,(_,path)=>{
 const code=read(path).replace(/src="\/\$\{([^}]+)\}\.webp"/g,'src="${covers[$1]}"').replaceAll('</script','<\\/script')
 return '<script type="module">window.yueduAudio='+JSON.stringify(recordings)+';const covers='+JSON.stringify(images)+';'+code+'</script>'
})
writeFileSync('./Yuedu.html',html)
