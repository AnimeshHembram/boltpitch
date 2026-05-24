const http = require('http');
const fs = require('fs');
const https = require('https');
const GROQ_KEY = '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';
function callGroq(sys, msg, cb) {
  const body = JSON.stringify({model:'llama3-70b-8192',messages:[{role:'system',content:sys},{role:'user',content:msg}],max_tokens:1500});
  const req = https.request({hostname:'api.groq.com',path:'/openai/v1/chat/completions',method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+GROQ_KEY}},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{try{const p=JSON.parse(d);cb(p.choices?.[0]?.message?.content||'{}',null);}catch(e){cb(null,e.message);}});});
  req.on('error',e=>cb(null,e.message));req.write(body);req.end();
}
const server = http.createServer((req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS'){res.writeHead(200);res.end();return;}
  if(req.method==='POST'&&req.url==='/api/claude'){let body='';req.on('data',c=>body+=c);req.on('end',()=>{try{const p=JSON.parse(body);callGroq(p.system||'',p.messages?.[0]?.content||'',(text,err)=>{if(err){res.writeHead(500);res.end(JSON.stringify({error:{message:err}}));return;}res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({content:[{type:'text',text}]}));});}catch(e){res.writeHead(400);res.end(JSON.stringify({error:{message:e.message}}));}});return;}
  const fp=req.url==='/'?'./landing_new.html':'.'+req.url;
  fs.readFile(fp,(err,c)=>{if(err){fs.readFile('./landing_new.html',(_,c2)=>{res.writeHead(200,{'Content-Type':'text/html'});res.end(c2);});}else{res.writeHead(200,{'Content-Type':'text/html'});res.end(c);}});
});
server.listen(3000,()=>console.log('GROQ LIVE at http://localhost:3000'));
