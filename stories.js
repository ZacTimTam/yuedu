import cases from './cases.js'
import extended from "./extended.js"
import {pinyin} from 'pinyin-pro'
const data=[
['窗边的小猫','The Cat by the Window',3,'Daily Life',`
我/I 家/home 有/have 一/a 只/animal-counter 小猫/kitten ， 叫/is-called 橘子/Tangerine 。|We have a kitten named Tangerine.
每天/every-day 早上/morning ， 它/it 都/always 坐/sit 在/at 窗边/by-the-window 。|Every morning she sits by the window.
它/she 在/in-progress 看/look-at 什么/what ？|What is she looking at?
窗外/outside-the-window 有/there-is 一/one 棵/tree-counter 大/big 树/tree 。|There’s a big tree outside the window.
树上/in-the-tree 有/there-are 两/two 只/animal-counter 小鸟/little-bird 。|There are two little birds in the tree.
今天/today ， 小鸟/little-bird 没有/did-not 来/come 。 橘子/Tangerine 不/not 开心/happy 。|Today the birds didn’t come. Tangerine is unhappy.
它/she 一边/while 叫/meow ， 一边/at-the-same-time 用/use 小/small 脚/paw 拍/pat 窗户/window 。|She meows as she pats the window with her little paw.
我/I 以为/thought 它/she 饿/hungry 了/change-of-state ， 就/so 给/give 它/her 拿来/bring 了/completed-action 一/a 条/long-object-counter 鱼/fish 。|I thought she was hungry, so I brought her a fish.
可是/but 它/she 连/even 看/look 都/emphasis 没/did-not 看/look 一眼/once ， 还是/still 坐/sit 在/at 窗边/by-the-window 。|But she didn’t even glance at it. She just sat by the window.
我/I 只好/have-to 打开/open 窗户/window 。 “ 喵/meow ！ ”|I open the window. “Meow!”
两/two 只/animal-counter 小鸟/little-bird 从/from 树/tree 后面/behind 飞/fly 了/completed-action 出来/out 。|Two little birds fly out from behind the tree.
原来/as-it-turns-out ， 它们/they 也/also 在/in-progress 等/wait-for 橘子/Tangerine ！|It turns out they were waiting for Tangerine too!`],
['早饭吃什么？','What’s for Breakfast?',3,'Food',`
早上/morning 七点/seven-o’clock ， 我/I 和/and 爸爸/dad 去/go 买/buy 早饭/breakfast 。|At seven in the morning, Dad and I go out to buy breakfast.
爸爸/dad 问/ask ： “ 你/you 想/want 吃/eat 什么/what ？ ”|Dad asks, “What would you like to eat?”
“ 我/I 想/want 吃/eat 包子/steamed-bun ， 还/also 想/want 喝/drink 豆浆/soy-milk 。 ”|“I’d like steamed buns and some soy milk.”
卖/sell 早饭/breakfast 的/nominalizer 阿姨/auntie 认识/know 我们/us ， 每次/every-time 都/always 记得/remember 我/I 喜欢/like 吃/eat 什么/what 。|The woman who sells breakfast knows us and always remembers what I like.
她/she 笑着/with-a-smile 说/say ： “ 今天/today 的/linking-particle 菜包子/vegetable-bun 比/compared-with 昨天/yesterday 的/one 更/even-more 好吃/tasty ！ ”|She smiles and says, “Today’s vegetable buns are even better than yesterday’s!”
爸爸/dad 买/buy 了/completed-action 三/three 个/counter 包子/steamed-bun 和/and 两/two 杯/cup 豆浆/soy-milk 。|Dad buys three buns and two cups of soy milk.
我/I 吃/eat 了/completed-action 一/one 个/counter ， 爸爸/dad 也/also 吃/eat 了/completed-action 一/one 个/counter 。|I eat one and Dad eats one too.
“ 还有/there-is-still 一/one 个/counter ， 给/for 谁/who ？ ”|“There’s one left. Who’s it for?”
爸爸/dad 笑/smile 了/change-of-state ： “ 你/you 忘/forget 了/completed-action 妈妈/mom 吗/question-particle ？ ”|Dad smiles. “Did you forget about Mom?”`],
['雨中的相遇','A Rainy Encounter',3,'Daily Life',`
下班/finish-work 的/linking-particle 时候/time ， 突然/suddenly 下雨/rain 了/change-of-state 。|It suddenly started raining as I left work.
我/I 没/did-not 带/bring 伞/umbrella ， 只好/have-no-choice-but 站/stand 在/at 门口/entrance 等/wait 。|I hadn’t brought an umbrella, so I had to wait by the door.
一/a 位/polite-counter 女孩/girl 拿着/holding 一/a 把/handle-counter 黄/yellow 伞/umbrella 走过来/walk-over 。|A girl walked over holding a yellow umbrella.
“ 你/you 也/also 去/go 地铁站/subway-station 吗/question-particle ？ 一起/together 走/go 吧/suggestion ！ ”|“Are you going to the subway station too? Let’s walk together!”
路上/on-the-way ， 我们/we 聊/talk-about 了/completed-action 很多/many 有意思的/interesting 事/things 。|On the way we talked about all kinds of interesting things.
没想到/unexpectedly ， 我们/we 不但/not-only 住/live 在/in 同一/the-same 条/long-object-counter 街/street 上/on ， 而且/but-also 在/at 同一/the-same 家/business-counter 公司/company 工作/work 。|To our surprise, we not only lived on the same street but also worked at the same company.
“ 那/then 为什么/why 以前/before 从来/ever 没/did-not 见过/have-met 你/you ？ ” 我/I 问/ask 。|“Then why have I never seen you before?” I asked.
“ 因为/because 今天/today 是/is 我/my 第一天/first-day 上班/go-to-work 啊/emphasis ！ ”|“Because today was my first day!”
到了/arrive-at 车站/station ， 雨/rain 停/stop 了/change-of-state 。|When we reached the station, the rain stopped.
我/I 第一次/for-the-first-time 觉得/feel ， 这/this 条/long-object-counter 路/road 太/too 短/short 了/emphasis 。|For the first time, I felt the walk was too short.`],
['元宵节的灯笼','Lanterns in the Night',3,'Culture',`
小时候/as-a-child ， 每年/every-year 元宵节/Lantern-Festival ， 外公/maternal-grandfather 都/always 会/would 亲手/with-his-own-hands 做/make 一/a 盏/lamp-counter 兔子/rabbit 灯/lantern 。|When I was little, Grandpa would make a rabbit lantern by hand for every Lantern Festival.
他/he 用/use 白纸/white-paper 做/make 兔子/rabbit 的/possessive 身体/body ， 用/use 红纸/red-paper 做/make 耳朵/ears 。|He made the rabbit’s body from white paper and its ears from red paper.
最/most 重要的/important 一/one 步/step 总是/always 留给/save-for 我/me ： 画/draw 眼睛/eyes 。|He always saved the most important step for me, drawing the eyes.
有一次/once ， 我/I 不小心/accidentally 把/object-marker 两/two 只/counter 眼睛/eyes 画/draw 得/result-particle 一/one 大/big 一/one 小/small 。|Once I accidentally drew one eye bigger than the other.
外公/grandpa 却/yet 说/say ， 那/that 是/is 兔子/rabbit 在/in-progress 眨眼/wink 。|Grandpa said the rabbit was just winking.
今年/this-year ， 女儿/daughter 问/ask 我/me 为什么/why 灯笼/lantern 上/on 的/linking-particle 兔子/rabbit 总是/always 眨眼/wink 。|This year my daughter asked why the rabbit on our lantern always winks.
我/I 把/object-marker 画笔/paintbrush 递给/hand-to 她/her ， 讲起/begin-to-tell 了/completed-action 外公/grandpa 的/possessive 故事/story 。|I handed her the brush and began to tell her about Grandpa.`],
['慢火车','The Slow Train',2,'Travel',`
去/go-to 奶奶/paternal-grandmother 家/home 有/there-are 两/two 种/kind 方法/way 。|There are two ways to get to Grandma’s house.
坐/take 高铁/high-speed-rail 只/only 要/take 一/one 个/counter 小时/hour ， 坐/take 慢/slow 火车/train 要/take 三/three 个/counter 小时/hour 。|The fast train takes just an hour. The slow one takes three.
我/I 每次/every-time 都/always 选/choose 慢/slow 火车/train 。|I always choose the slow train.
因为/because 它/it 会/will 经过/pass-through 一/a 个/counter 小/small 村子/village 。|That’s because it passes through a little village.
每次/every-time 火车/train 到/arrive-at 那里/there ， 都/always 有/there-is 一/a 位/polite-counter 老人/elderly-person 向/toward 我们/us 挥手/wave 。|Every time we get there, an elderly man waves at us.
今天/today 我/I 也/also 向/toward 他/him 挥手/wave 了/completed-action 。|Today I waved back.
他/he 笑/smile 得/result-particle 像/like 个/a 孩子/child 。|He smiled like a child.`],
['小兔子的花园','The Rabbit’s Garden',1,'Animals',`
小兔子/little-rabbit 有/have 一/a 个/counter 花园/garden 。|Little Rabbit has a garden.
花园/garden 里/inside 有/there-are 红/red 花/flowers 和/and 白/white 花/flowers 。|There are red and white flowers in the garden.
小兔子/little-rabbit 喜欢/like 红/red 花/flowers 。 小狗/puppy 喜欢/like 白/white 花/flowers 。|Little Rabbit likes red flowers. Puppy likes white ones.
小狗/puppy 的/possessive 生日/birthday 到/arrive 了/change-of-state 。|Puppy’s birthday arrives.
小兔子/little-rabbit 给/give 小狗/puppy 一/a 朵/flower-counter 白/white 花/flower 。|Little Rabbit gives Puppy a white flower.
小狗/puppy 说/say ： “ 谢谢/thank-you ！ 我/I 也/also 有/have 东西/something 给/for 你/you 。 ”|Puppy says, “Thank you! I have something for you too.”
是/is 一/a 朵/flower-counter 红/red 花/flower ！|It’s a red flower!`],
['湖上的信','A Letter on the Lake',4,'Travel',`
傍晚/at-dusk ， 我/I 在/at 湖边/lakeside 租/rent 了/completed-action 一/a 艘/boat-counter 小船/small-boat 。|At dusk, I rented a little boat by the lake.
刚/just 划/row 到/to 湖心/center-of-the-lake ， 我/I 就/then 发现/discover 座位/seat 下面/under 压着/held-down 一/a 封/letter-counter 信/letter 。|I had just rowed to the center of the lake when I found a letter tucked under the seat.
信封/envelope 上/on 写着/reads ： “ 给/for 下一位/the-next 乘客/passenger 。 ”|The envelope read, “For the next passenger.”
我/I 好奇地/curiously 拆开/open 信封/envelope ， 里面/inside 只有/only-have 一/one 句/sentence 话/words 。|Curious, I opened it and found just one sentence.
“ 请/please 放下/put-down 手机/phone ， 回头/look-back 看看/take-a-look 。 ”|“Please put down your phone and look behind you.”
身后/behind-me 的/linking-particle 群山/mountains 已经/already 被/passive-marker 夕阳/setting-sun 染成/dye 了/completed-action 金色/gold 。|The setting sun had turned the mountains behind me gold.
上岸/go-ashore 之前/before ， 我/I 把/object-marker 信/letter 放回/put-back 了/completed-action 原处/original-place ， 还/also 加上/add 了/completed-action 一/one 句/sentence 话/words 。|Before going ashore, I put the letter back and added a sentence.
“ 别/don’t 忘了/forget 看/look-at 水里/in-the-water 的/linking-particle 天空/sky 。 ”|“Don’t forget to look at the sky in the water.”`]]
export default data.concat(extended,cases).map(([zh,en,level,topic,body],id)=>{
const chapters=[]
const lines=[]
for(const line of body.trim().split('\n')){
if(line.startsWith('#')){
 const [title,translation]=line.slice(1).split('|')
 chapters.push({title,translation,start:lines.length})
 continue
}
const [s,english]=line.split('|')
const words=s.split(' ').map(t=>{
const [w,m]=t.split('/')
return {w,m:m?.replaceAll('-',' '),py:m?({背着:'bēi zhe',场:'chǎng',空:'kōng',重:'zhòng',为:'wèi',看:m==='watch-over'?'kān':'kàn',一共:'yí gòng',点儿:'diǎnr',差点儿:'chà diǎnr',哪儿:'nǎr',钥匙:'yào shi',弟弟:'dì di',姐姐:'jiě jie',椅子:'yǐ zi',箱子:'xiāng zi',孩子们:'hái zi men',衣服:'yī fu',这儿:"zhèr",一点儿:"yì diǎnr",一会儿:"yí huìr",不一会儿:"bù yí huìr",奶奶:"nǎi nai",朋友:"péng you",本事:"běn shi",地方:"dì fang",明白:"míng bai",对不起:"duì bu qǐ",得:m==="have-to"?"děi":"de",行:"háng",数:"shǔ",教:"jiāo",空地:"kòng dì",看店:"kān diàn",好好:"hǎo hāo",好奇地:'hào qí de',橘子:'jú zi',东西:'dōng xi',窗户:'chuāng hu',早上:'zǎo shang',眼睛:'yǎn jing',谢谢:'xiè xie',包子:'bāo zi',菜包子:'cài bāo zi',看看:'kàn kan',只:m==='only'?'zhǐ':'zhī',扎:'zā',了:'le',着:'zhe',的:'de',地:'de',还:'hái',种:'zhǒng'}[w]||pinyin(w)):''}
})
lines.push({words,english,cn:words.map(t=>t.w).join('')})
}
return {chapters,id,zh,en,level,topic,lines,minutes:id>=7?Math.ceil(lines.map(l=>l.cn).join("").length/65):level===3? [3,2,3,4][id]:level}
})
