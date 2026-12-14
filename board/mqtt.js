/* Tiny MQTT 3.1.1 over WebSocket client (QoS 0), shared by the board and its join page.
   Talks to several free public brokers at once and de-duplicates, so it keeps working if one is down. */
(function(){
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const ov=new URLSearchParams(location.search).get('broker');if(ov)BROKERS.splice(0,BROKERS.length,...ov.split(','));
const enc=new TextEncoder(),dec=new TextDecoder();
const mStr=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b];};
const mLen=n=>{const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d);}while(n>0);return o;};
const pkt=(h,body)=>new Uint8Array([h,...mLen(body.length),...body]);
class Conn{
  constructor(url,pool){this.url=url;this.pool=pool;this.up=false;this.tries=0;this.buf=new Uint8Array(0);this.open();}
  open(){let ws;try{ws=new WebSocket(this.url,['mqtt']);}catch(e){return this.retry();}
    this.ws=ws;ws.binaryType='arraybuffer';const id='hb'+Math.random().toString(36).slice(2,12);
    ws.onopen=()=>ws.send(pkt(0x10,[...mStr('MQTT'),4,2,0,30,...mStr(id)]));
    ws.onmessage=e=>this.feed(new Uint8Array(e.data));
    ws.onclose=ws.onerror=()=>{if(this.ws!==ws)return;this.ws=null;clearInterval(this.ping);const was=this.up;this.up=false;if(was)this.pool.changed();this.retry();};}
  retry(){if(this.pool.dead)return;clearTimeout(this.rt);this.tries++;this.rt=setTimeout(()=>this.open(),Math.min(15000,800*2**Math.min(this.tries,5))*(0.7+Math.random()*.6));}
  kill(){const w=this.ws;this.ws=null;try{w&&w.close();}catch(e){}clearInterval(this.ping);if(this.up){this.up=false;this.pool.changed();}this.retry();}
  feed(d){const b=new Uint8Array(this.buf.length+d.length);b.set(this.buf);b.set(d,this.buf.length);let p=0;
    while(p+2<=b.length){let len=0,m=1,i=p+1,ok=false;while(i<b.length){const c=b[i++];len+=(c&127)*m;m*=128;if(!(c&128)){ok=true;break;}}
      if(!ok||i+len>b.length)break;this.packet(b[p],b.subarray(i,i+len));p=i+len;}
    this.buf=b.slice(p);}
  packet(h,d){const t=h>>4;
    if(t===2){if(d[1]!==0)return this.kill();this.up=true;this.tries=0;this.lastPong=Date.now();
      let pid=1;for(const s of this.pool.subs)this.ws.send(pkt(0x82,[0,pid++,...mStr(s),0]));
      clearInterval(this.ping);this.ping=setInterval(()=>{if(Date.now()-this.lastPong>50000)return this.kill();try{this.ws.send(new Uint8Array([0xC0,0]));}catch(e){}},20000);
      this.pool.changed(this);}
    else if(t===3){const tl=(d[0]<<8)|d[1],topic=dec.decode(d.subarray(2,2+tl));let o=2+tl;if((h>>1)&3)o+=2;this.pool.onMsg(topic,dec.decode(d.subarray(o)));}
    else if(t===13)this.lastPong=Date.now();}
  pub(topic,str,retain){if(!this.up)return;try{this.ws.send(pkt(0x30|(retain?1:0),[...mStr(topic),...enc.encode(str)]));}catch(e){}}
}
class Pool{
  constructor(subs,onMsg,onUp,onStatus){this.subs=subs;this.onMsg=onMsg;this.onUp=onUp;this.onStatus=onStatus;this.cs=BROKERS.map(u=>new Conn(u,this));}
  changed(c){if(this.onStatus)this.onStatus(this.count(),BROKERS.length);if(c&&this.onUp)this.onUp(c);}
  count(){return this.cs.filter(c=>c.up).length;}
  pub(t,s,r){this.cs.forEach(c=>c.pub(t,s,r));}
  close(){this.dead=true;this.cs.forEach(c=>{clearTimeout(c.rt);clearInterval(c.ping);const w=c.ws;c.ws=null;c.up=false;try{w&&w.close();}catch(e){}});}
}
window.HBPool=Pool;
window.HBTopic=r=>'healcono/board/1/'+r;
window.HBrid=n=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let s='';for(const x of crypto.getRandomValues(new Uint8Array(n)))s+=a[x%a.length];return s;};
})();
