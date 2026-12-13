// Мой планер — виджет для Scriptable
// Положи экспортированный planner.json в iCloud Drive/Scriptable/planner.json
const fm = FileManager.iCloud();
const path = fm.joinPath(fm.documentsDirectory(), "planner.json");
let events = [];
try {
  if (fm.fileExists(path)) {
    await fm.downloadFileFromiCloud(path);
    const data = JSON.parse(fm.readString(path));
    events = data.events || [];
  }
} catch(e) {}
const now = new Date();
const day = now.getDay();
const mins = now.getHours()*60 + now.getMinutes();
const today = events.filter(e => e.day === day).sort((a,b)=>a.start.localeCompare(b.start));
const next = today.find(e => { const [h,m]=e.start.split(":").map(Number); const [eh,em]=e.end.split(":").map(Number); return h*60+m <= mins && eh*60+em > mins; })
  || today.find(e => { const [h,m]=e.start.split(":").map(Number); return h*60+m > mins; });
const w = new ListWidget();
w.backgroundColor = new Color("#f3f4f5");
w.setPadding(14,15,14,15);
const head = w.addText("МОЙ ПЛАНЕР"); head.font=Font.semiboldSystemFont(10); head.textColor=new Color("#858a91");
w.addSpacer(7);
const title = w.addText(now.toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"})); title.font=Font.semiboldSystemFont(15); title.textColor=new Color("#27292d");
w.addSpacer(10);
if(next){
 const time=w.addText(next.start+" — "+next.end);time.font=Font.boldSystemFont(13);time.textColor=new Color("#6d737c");
 w.addSpacer(3);
 const name=w.addText(next.title);name.font=Font.semiboldSystemFont(18);name.textColor=new Color("#27292d");name.lineLimit=2;
 w.addSpacer(5);
 const kind=w.addText(next.kind+(next.done?" · выполнено":""));kind.font=Font.systemFont(11);kind.textColor=new Color("#858a91");
}else{
 const empty=w.addText("На сегодня всё ✦");empty.font=Font.semiboldSystemFont(17);empty.textColor=new Color("#27292d");
}
w.addSpacer();
const foot=w.addText("Открой планер, чтобы изменить расписание");foot.font=Font.systemFont(9);foot.textColor=new Color("#9ba1a8");
Script.setWidget(w);Script.complete();
