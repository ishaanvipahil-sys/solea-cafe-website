// SŌLÉA student-project backend. Node.js 18+; no third-party packages required.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const ROOT = __dirname;
// Set DATA_DIR to a mounted persistent folder on hosting if available.
const DATA = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, 'data');
const PORT = Number(process.env.PORT || 3000);
fs.mkdirSync(DATA, { recursive: true });
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.md':'text/markdown; charset=utf-8'};
function send(res, status, body, type='application/json; charset=utf-8') { res.writeHead(status, {'Content-Type':type,'Access-Control-Allow-Origin':'*'}); res.end(typeof body === 'string' ? body : JSON.stringify(body)); }
function readBody(req) { return new Promise((resolve,reject)=>{let s='';req.on('data',c=>{s+=c;if(s.length>20000){reject(new Error('Request too large'));req.destroy();}});req.on('end',()=>{try{resolve(JSON.parse(s||'{}'));}catch{reject(new Error('Invalid JSON'));}});req.on('error',reject);}); }
function save(name, value) { const file=path.join(DATA,name); let all=[]; try { all=JSON.parse(fs.readFileSync(file,'utf8')); } catch {} all.push(value); fs.writeFileSync(file, JSON.stringify(all,null,2)); }
const menu = 'Brown Butter Latte, Rose Cardamom Cold Brew, Roasted Tomato Melt, Whipped Ricotta Toast, Olive Oil Citrus Cake, Dark Chocolate Pot';
function dashboardAllowed(req) { const expected=process.env.DASHBOARD_PASSWORD; return Boolean(expected) && req.headers['x-dashboard-password'] === expected; }
const server = http.createServer(async (req,res)=>{
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'OPTIONS') { res.writeHead(204, {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'}); return res.end(); }
  try {
    if (url.pathname === '/api/health') return send(res,200,{ok:true,aiConfigured:Boolean(process.env.OPENAI_API_KEY)});
    if (url.pathname === '/api/dashboard' && req.method === 'GET') {
      if (!dashboardAllowed(req)) return send(res,401,{error:'Enter the dashboard password configured by the project team.'});
      const read=(name)=>{try{return JSON.parse(fs.readFileSync(path.join(DATA,name),'utf8'));}catch{return [];}};
      return send(res,200,{bookings:read('bookings.json'),messages:read('messages.json'),preferences:read('preferences.json')});
    }
    if (url.pathname === '/api/preferences' && req.method === 'POST') {
      const body = await readBody(req);
      const allowedItems = ['Brown Butter Latte','Rose Cardamom Cold Brew','Whipped Ricotta Toast','Roasted Tomato Melt','Olive Oil Citrus Cake','Dark Chocolate Pot'];
      const allowedMilk = ['Regular','Oat','Almond','Lactose-free','Not applicable'];
      const allowedSweetness = ['Regular','Less sweet','No added sweetness','Extra sweet'];
      const item = String(body.item || '');
      const milk = String(body.milk || 'Regular');
      const sweetness = String(body.sweetness || 'Regular');
      const note = String(body.note || '').trim().slice(0,160);
      if (!allowedItems.includes(item) || !allowedMilk.includes(milk) || !allowedSweetness.includes(sweetness)) {
        return send(res,400,{error:'Please check the menu preference selections.'});
      }
      const preference = {id:Date.now().toString(36),item,milk,sweetness,note,createdAt:new Date().toISOString()};
      save('preferences.json',preference);
      return send(res,201,{message:'Your preference is saved. View it on the Team Dashboard under Saved Menu Preferences. This is not an order or payment.',preferenceId:preference.id});
    }
    if (url.pathname === '/api/chat' && req.method === 'POST') {
      const body=await readBody(req); const history=Array.isArray(body.history)?body.history.slice(-8):[];
      const clean=history.filter(x=>x && ['user','assistant'].includes(x.role) && typeof x.content==='string').map(x=>({role:x.role,content:x.content.slice(0,700)}));
      if (!clean.length || clean[clean.length-1].role!=='user') return send(res,400,{error:'Send a message first.'});
      // A no-credit or unavailable AI account must not make the café chat box unusable.
      // Use a clearly identified, menu-grounded FAQ fallback when live AI cannot answer.
      const localCafeReply = (message) => {
        const q=message.toLowerCase();
        if (/hello|hi\b|hey|good morning|good evening/.test(q)) return 'Hello! Welcome to SŌLÉA. I can help with our menu, customisations, saved preferences, contact form and table-request process.';
        if (/menu|what.*(serve|have)|food|drink|coffee|cake|toast|latte/.test(q)) return 'Our listed menu includes Brown Butter Latte, Rose Cardamom Cold Brew, Roasted Tomato Melt, Whipped Ricotta Toast, Olive Oil Citrus Cake and Dark Chocolate Pot. You can customise selected items on the Menu page.';
        if (/price|cost/.test(q)) return 'Please check the Menu page for the displayed prices of each item. I do not want to guess or give you an outdated price.';
        if (/reserve|reservation|table|book/.test(q)) return 'Use the Request a Table form and submit your name, guest count, date and time. The request appears in the team dashboard, but it is not confirmed until the café team confirms availability.';
        if (/preference|custom|saved|order|buy|checkout/.test(q)) return 'The Make It Yours button saves your item customisation in Saved Menu Preferences on the team dashboard. It is a preference record only, not an order or payment.';
        if (/contact|message|enquir|email/.test(q)) return 'Use the Contact page form and submit your name, email, subject and message. A successful submission appears under Contact Enquiries in the team dashboard.';
        if (/hour|open|location|address|where/.test(q)) return 'Please refer to the Contact page for the café demo address and illustrative opening hours.';
        return 'I can help with the SŌLÉA menu, item customisations, saved preferences, contact enquiries and table requests. What would you like to know?';
      };
      const fallback=(reason)=>send(res,200,{reply:localCafeReply(clean[clean.length-1].content),mode:'demo-fallback',notice:'Live AI is unavailable because the configured AI account has no available credits. This is a menu-based demo response, not a live AI reply.'});
      if (!process.env.OPENAI_API_KEY) return fallback('not-configured');
      try {
        const api=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4o-mini',temperature:0.4,max_tokens:260,messages:[{role:'system',content:`You are the SŌLÉA Café website chatbot. Help visitors with the café concept, listed menu, customisation options, reservation-request process, and contact page. Menu: ${menu}. Never invent items, prices, opening hours, availability, or policies. If unsure, say so. Do not claim a reservation is confirmed; the form only submits a pending request. Do not ask for payment details or sensitive personal information. Keep answers concise and friendly. Only answer café-related questions; politely redirect unrelated topics.`},...clean]})});
        const result=await api.json();
        if(!api.ok) return fallback('provider-error');
        return send(res,200,{reply:result.choices?.[0]?.message?.content||localCafeReply(clean[clean.length-1].content)});
      } catch { return fallback('network-error'); }
    }
    if (url.pathname === '/api/recommend' && req.method === 'POST') {
      const body=await readBody(req); const mood=String(body.mood||'').slice(0,40); const note=String(body.note||'').slice(0,500);
      if (!mood) return send(res,400,{error:'Please choose a mood.'});
      if (!process.env.OPENAI_API_KEY) return send(res,503,{error:'AI is not configured yet. Add an OPENAI_API_KEY on the computer running the website, or use the sample suggestions below.'});
      const api=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-4o-mini',temperature:0.5,max_tokens:220,messages:[{role:'system',content:`You are SŌLÉA Café's menu concierge. Recommend only from this menu: ${menu}. Give 1-2 suitable items, a short friendly reason, and mention customisation if relevant. Never invent menu items or prices. Keep response concise.`},{role:'user',content:`Mood: ${mood}. Preferences: ${note||'No extra preferences.'}`} ]})});
      const result=await api.json(); if(!api.ok) return send(res,502,{error:result.error?.message || 'The AI service could not respond.'});
      return send(res,200,{recommendation:result.choices?.[0]?.message?.content || 'Please try again.'});
    }
    if (url.pathname === '/api/bookings' && req.method === 'POST') {
      const b=await readBody(req); const name=String(b.name||'').trim().slice(0,80); const guests=Number(b.guests); const date=String(b.date||''); const time=String(b.time||''); const note=String(b.note||'').trim().slice(0,240);
      if(!name||!Number.isInteger(guests)||guests<1||guests>20||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)||/^(?:0?[1-9]|1[0-2]):[0-5]\d\s?(?:AM|PM)$/i.test(time))) return send(res,400,{error:'Please check the booking details.'});
      const booking={id:Date.now().toString(36),name,guests,date,time,note,createdAt:new Date().toISOString(),status:'Request received — pending confirmation'}; save('bookings.json',booking); return send(res,201,{message:`Thanks, ${name}. Your table request has been saved. The café would still need to confirm availability.`,bookingId:booking.id});
    }
    if (url.pathname === '/api/contact' && req.method === 'POST') {
      const b=await readBody(req); const name=String(b.name||'').trim().slice(0,80); const email=String(b.email||'').trim().slice(0,120); const subject=String(b.subject||'').trim().slice(0,120); const message=String(b.message||'').trim().slice(0,2000);
      if(!name||!/^\S+@\S+\.\S+$/.test(email)||!subject||!message) return send(res,400,{error:'Please complete all fields with a valid email.'});
      save('messages.json',{name,email,subject,message,createdAt:new Date().toISOString()}); return send(res,201,{message:'Thank you. Your message has been saved for the café team.'});
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res,405,{error:'Method not allowed'});
    let pathname=decodeURIComponent(url.pathname); if(pathname==='/') pathname='/index.html'; const file=path.resolve(ROOT,'.'+pathname);
    if(!file.startsWith(ROOT+path.sep) || file.startsWith(DATA+path.sep)) return send(res,403,{error:'Forbidden'});
    fs.readFile(file,(err,data)=>{if(err)return send(res,404,'Not found','text/plain; charset=utf-8');res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);});
  } catch(e) { send(res,400,{error:e.message||'Request failed'}); }
});
server.listen(PORT,'0.0.0.0',()=>console.log(`SŌLÉA is running on http://localhost:${PORT}`));
