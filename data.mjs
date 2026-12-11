import {book} from './assets.mjs';
const definitions = [
['J','Jeggy','J','Organized and ready to get things done.','I want a clear plan and the satisfaction of checking things off.'],
['Y','Yeggy','Yapping','So much to say, so many thoughts to share.','I have a dozen stories and someone needs to hear them.'],
['A','Aeggy','Anxious','Too much on your mind.','I keep thinking about what could go wrong.'],
['U','Ueggy','Uncertain','Still figuring out what comes next.','I can see several ways forward and don’t know which to take.'],
['R','Reggy','Rebellious','In the mood to do things your own way.','I want to ignore the usual rules and do it my way.'],
['B','Beggy','Bored','Nothing seems exciting enough.','I’m scrolling past everything, waiting for something interesting.'],
['N','Neggy','Negative','Seeing the less optimistic side of things.','I’m quick to notice the downside today.'],
['V','Veggy','Vulnerable','Feeling everything a little more deeply.','Even a small moment can get to me today.'],
['W','Weggy','Whining','Just need to complain a little.','I’d feel better after a small rant.'],
['C','Ceggy','Cooked','Too much to do, too little time.','My list is still growing and I’m running out of time.'],
['I','Ieggy','Insane','A little chaotic, a little wild.','My ideas are jumping everywhere and I’m going with it.'],
['K','Keggy','KO','Completely out of energy.','I might keep going after a nap. Right now my battery is zero.'],
['D','Deggy','Dead','Totally done for today.','I’m closing every tab. I’m calling it a day.'],
['P','Peggy','P','Going with the flow.','I want to see where the day takes me.'],
['Q','Qeggy','Quiet','Enjoying a little silence.','I’d like some time with nobody talking to me.'],
['Z','Zeggy','Zen','At peace with the present.','I feel settled, even if there are things left to do.'],
['L','Leggy','Lucky','Things are going your way.','Something unexpectedly good landed in my lap.'],
['E','Eggy','Eggy','Simply being yourself.','I feel like myself and that’s enough for today.'],
['F','Feggy','Funny','Finding humor in everything.','I keep turning little things into jokes.'],
['X','Xeggy','XOXO','Feeling full of love and affection.','I want to send someone a little love.'],
['M','Meggy','Magical','The world feels full of possibilities.','An ordinary little thing has me daydreaming.'],
['S','Speggy','Speedy','Moving faster than usual.','I’m already onto the next thing before I think about a plan.'],
['T','Teggy','Thriving','Everything seems to be coming together.','Things I’ve been working on are finally clicking.'],
['H','Heggy','Healthy','Feeling good in body and mind.','I feel rested, comfortable, and ready to move.'],
['O','Oeggy','OK','Nothing special, just doing okay.','It’s been a pretty ordinary day, and I’m okay with that.'],
['G','Geggy','Growing','Learning and becoming a little more.','Something I struggled with is starting to make sense.']
];
export const eggys=definitions.map(([id,name,keyword,description,answer])=>({id,name,keyword,description,answer,...book[id]}));
export const getEggy=id=>eggys.find(eggy=>eggy.id===id);

export const questions=[
 ['When you got moving today, what stood out?',[['I had energy and got straight to it.','JSHT'],['I started slowly and felt fine about it.','ZEOQ'],['I already felt behind or wiped out.','ACKD'],['I wanted to see what would happen.','PLMG']]],
 ['If you had an hour to yourself right now, what would you do?',[['Tick off something on my list.','JSTG'],['Message someone or share a story.','YFXW'],['Rest or sit somewhere quiet.','KDQZH'],['Try something on a whim.','PRMI'],['Probably scroll without finding much.','BUNO']]],
 ['What would you do if today’s plan fell through?',[['Make a new plan or start on the next thing.','JSG'],['See what else the day has in store.','PZL'],['Replay what went wrong or worry about the next step.','ANUV'],['Vent, joke about it, or toss out the plan entirely.','WFRI'],['Take it as permission to stop for a while.','KDCQ']]],
 ['What kind of company sounds good now?',[['Someone to listen while I talk things through.','YWUA'],['Someone to laugh with or check in on.','FX'],['A little quiet time to myself.','QKDEZ'],['I’m good with whoever happens to be around.','POH'],['Someone who’ll come along for a strange idea.','IRM']]],
 ['What has held your attention today?',[['The things I need to finish.','JCST'],['Something funny, sweet, or unexpectedly good.','FXLM'],['A problem I keep thinking about.','AUNV'],['Honestly, nothing much.','BQDO'],['Something I’m learning or doing my own way.','GIRE']]],
 ['How did the last thing you worked on feel?',[['I had a rhythm and got somewhere.','JST'],['I learned something or surprised myself.','GLMR'],['It took the last of my energy.','CKD'],['I’m still deciding how I feel about it.','AUVN'],['It was fine. I moved on.','OEZPB']]],
 ['What would make the next hour feel right?',[['A little movement or a win I can see.','HJSTG'],['A funny conversation, a hug, or a good rant.','YFXW'],['Space to breathe or call it a day.','QZKDC'],['Something new, weird, or unexpected.','LBIRM'],['Room to figure things out at my own pace.','AUNVPEO']]]
];
export function finalists(answers){
 const score=Object.fromEntries(eggys.map(e=>[e.id,0]));
 answers.forEach((answer,index)=>{
  for(const key of questions[index][1][answer][1]) score[key]++;
 });
 return [...eggys].sort((a,b)=>score[b.id]-score[a.id]).slice(0,5);
}
