/* UDSM Navigator V19 Live Visual Tracking
 * Dependency-free tracker. Feed it verified checkpoint records from Supabase.
 * Coordinates are NEVER hard-coded here.
 */
(() => {
  const defaults = {
    container: "#v19-panel", radiusMeters: 35, accuracyLimit: 60,
    autoAdvance: true, checkpointKey: "id", latKeys: ["latitude","lat"],
    lngKeys: ["longitude","lng"], titleKeys: ["name","title","label"],
    instructionKeys: ["instructions","description","notes"],
    imageKeys: ["image_url","photo_url","image"], orderKeys: ["sequence","sort_order","order"]
  };
  const first = (obj, keys) => keys.map(k=>obj?.[k]).find(v=>v!==undefined && v!==null && v!=="");
  const haversine = (a,b) => {
    const R=6371000, rad=x=>x*Math.PI/180;
    const dLat=rad(b.lat-a.lat), dLng=rad(b.lng-a.lng);
    const q=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
    return 2*R*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));
  };
  class Tracker {
    constructor(options={}) {
      this.o={...defaults,...options}; this.records=[]; this.completed=new Set();
      this.position=null; this.watchId=null; this.container=document.querySelector(this.o.container);
      this.onUpdate=this.o.onUpdate||(()=>{}); this.render();
    }
    setCheckpoints(rows) {
      this.records=(Array.isArray(rows)?rows:[]).map(r=>{
        const lat=Number(first(r,this.o.latKeys)), lng=Number(first(r,this.o.lngKeys));
        return {...r,_lat:lat,_lng:lng,_title:String(first(r,this.o.titleKeys)||"Checkpoint"),
          _instruction:String(first(r,this.o.instructionKeys)||"Maelekezo hayajaongezwa."),
          _image:first(r,this.o.imageKeys)||"",_order:Number(first(r,this.o.orderKeys)||0)};
      }).filter(r=>Number.isFinite(r._lat)&&Number.isFinite(r._lng)&&Math.abs(r._lat)<=90&&Math.abs(r._lng)<=180)
        .sort((a,b)=>a._order-b._order);
      this.render(); this.update();
    }
    start() {
      if(!navigator.geolocation){this.showError("Browser hii haitoi GPS. Tumia browser nyingine au location permission.");return}
      if(this.watchId!==null)return;
      this.setStatus("Inatafuta GPS…");
      this.watchId=navigator.geolocation.watchPosition(p=>{
        this.position={lat:p.coords.latitude,lng:p.coords.longitude,accuracy:p.coords.accuracy};
        if(this.position.accuracy>this.o.accuracyLimit) this.setStatus(`GPS imepatikana lakini usahihi ni ±${Math.round(this.position.accuracy)} m. Subiri signal bora.`);
        else this.setStatus(`GPS active · usahihi ±${Math.round(this.position.accuracy)} m`);
        this.update();
      },e=>this.showError(this.geoMessage(e)),{enableHighAccuracy:true,maximumAge:3000,timeout:20000});
    }
    stop(){if(this.watchId!==null){navigator.geolocation.clearWatch(this.watchId);this.watchId=null}this.setStatus("GPS imesimamishwa.");}
    geoMessage(e){return e.code===1?"GPS permission imekataliwa. Ruhusu Location kwenye browser settings.":e.code===2?"GPS signal haipatikani. Jaribu nje au karibu na dirisha.":"GPS imechukua muda. Jaribu tena."}
    showError(t){this.setStatus(t,true)}
    setStatus(t,err=false){const n=this.container?.querySelector("[data-v19-status]");if(n){n.textContent=t;n.className=err?"v19-error":"v19-status"}}
    update(){
      if(!this.position||!this.records.length){this.render();return}
      const ranked=this.records.map(r=>({...r,_distance:haversine(this.position,{lat:r._lat,lng:r._lng})}));
      const next=ranked.find(r=>!this.completed.has(String(r[this.o.checkpointKey])));
      if(next&&this.position.accuracy<=this.o.accuracyLimit&&next._distance<=this.o.radiusMeters&&this.o.autoAdvance){
        this.completed.add(String(next[this.o.checkpointKey]));
      }
      const all=ranked.map(r=>({...r,_done:this.completed.has(String(r[this.o.checkpointKey]))}));
      this.render(all); this.onUpdate({position:this.position,checkpoints:all,completed:this.completed.size,total:this.records.length});
    }
    markDone(id){this.completed.add(String(id));this.update()}
    reset(){this.completed.clear();this.update()}
    render(ranked=null){
      if(!this.container)return;
      const rows=ranked||this.records.map(r=>({...r,_distance:null,_done:this.completed.has(String(r[this.o.checkpointKey]))}));
      const total=this.records.length, done=rows.filter(r=>r._done).length, next=rows.find(r=>!r._done);
      const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
      let nextCard="";
      if(next){
        nextCard=`<article class="v19-checkpoint">
        ${next._image?`<img loading="lazy" src="${safe(next._image)}" alt="Picha ya checkpoint" onerror="this.style.display='none'">`:""}
        <h3>${safe(next._title)}</h3><p>${safe(next._instruction)}</p>
        ${next._distance!==null?`<strong>Umbali: ${Math.round(next._distance)} m</strong>`:""}
        <button data-v19-done="${safe(next[this.o.checkpointKey])}">Nimefika hapa</button></article>`;
      } else {
        nextCard=`<p>${total?"🎉 Checkpoints zote zimekamilika!":"Hakuna checkpoints zilizopakiwa. Ongeza data zilizothibitishwa."}</p>`;
      }
      this.container.innerHTML=`<style>
        .v19-status,.v19-error{padding:10px;border-radius:10px;margin:8px 0;font-size:13px;background:#eaf4ff;color:#24578c}
        .v19-error{background:#fff2e8;color:#8c4d17}.v19-checkpoint{padding:14px;border:1px solid #dbe4ef;border-radius:16px;margin:10px 0}
        .v19-checkpoint img{width:100%;max-height:230px;object-fit:cover;border-radius:12px}
        .v19-checkpoint button{padding:10px 12px;border:0;border-radius:10px;background:#315eff;color:white;font-weight:700;margin-top:8px}
        .v19-progress{height:8px;background:#e8eef5;border-radius:20px;overflow:hidden}.v19-progress>i{display:block;height:100%;width:${total?done/total*100:0}%;background:#13a77d}
        .v19-small{color:#64748b;font-size:12px}
      </style><h2>🧭 Visual Checkpoints</h2><div class="v19-progress"><i></i></div>
        <p>${done}/${total} zimekamilika <span class="v19-small">· ${total?Math.round(done/total*100):0}%</span></p>
        <div data-v19-status class="v19-status">Ready. Pakia checkpoints na anza GPS.</div>
        ${nextCard}<button data-v19-start>Start GPS</button> <button data-v19-stop>Stop GPS</button> <button data-v19-reset>Reset progress</button>
        <ol>${rows.map(r=>`<li>${r._done?"✓":""} ${safe(r._title)} ${r._distance!==null?`— ${Math.round(r._distance)} m`:""}</li>`).join("")}</ol>`;
      this.container.querySelector("[data-v19-start]").onclick=()=>this.start();
      this.container.querySelector("[data-v19-stop]").onclick=()=>this.stop();
      this.container.querySelector("[data-v19-reset]").onclick=()=>this.reset();
      const doneBtn=this.container.querySelector("[data-v19-done]");
      if(doneBtn)doneBtn.onclick=()=>this.markDone(doneBtn.dataset.v19Done);
    }
  }
  window.UDSMV19Tracker=Tracker;
})();
