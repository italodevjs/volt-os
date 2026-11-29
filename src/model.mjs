export class Vehicle {
 constructor(){this.cells=Array.from({length:384},(_,i)=>({soc:.8+(i%11-5)*.0005,temp:25,r:.018}));this.speed=0;this.time=0;this.state="OFF";this.frames=[];this.energy=0;}
 start(){if(this.state==="OFF"){this.state="PRECHARGE";this.timer=0;}}
 step(dt, pedal=0, brake=0){if(!(dt>0&&dt<=.1))throw Error("Invalid timestep");pedal=Math.max(0,Math.min(1,pedal));brake=Math.max(0,Math.min(1,brake));this.time+=dt;
 if(this.state==="PRECHARGE"){this.timer+=dt;if(this.timer>=1)this.state="READY";}
 const ocv=c=>3+1.2*c.soc;
 const voltage=Array.from({length:96},(_,g)=>this.cells.slice(g*4,g*4+4).reduce((s,c)=>s+ocv(c),0)/4).reduce((a,b)=>a+b,0);
 if(this.cells.some(c=>c.temp>=60||c.soc<=.02))this.state="FAULT";
 const active=this.state==="READY";const force=active?pedal*7000:0;const regen=active&&this.speed>0&&this.cells.every(c=>c.soc<.98)?Math.min(brake*4000,35000/Math.max(this.speed,1)):0;
 const drag=.4*this.speed**2+(this.speed>0?180:0);const old=this.speed;this.speed=Math.max(0,old+(force-regen-brake*3000-drag)/1900*dt);
 const v=(old+this.speed)/2;const power=active?force*v/.92-regen*v*.75+400:0;
 const resistance=96*.018/4;const discriminant=voltage**2-4*resistance*power;const current=(voltage-Math.sqrt(Math.max(0,discriminant)))/(2*resistance);
 for(let g=0;g<96;g++){const group=this.cells.slice(g*4,g*4+4);const terminal=(group.reduce((s,c)=>s+ocv(c)/c.r,0)-current)/group.reduce((s,c)=>s+1/c.r,0);for(const c of group){const i=(ocv(c)-terminal)/c.r;c.soc=Math.max(0,Math.min(1,c.soc-i*dt/(50*3600)));c.temp+=(i*i*c.r-(c.temp-25)*.8)*dt/900;}}
 this.energy+=power*dt/3600000;this.frames=[{id:0x100,data:[Math.round(this.speed*36),Math.round(current*10)]},{id:0x200,data:[Math.round(voltage*10),Math.round(this.soc*1000)]}];return this.snapshot();}
 get soc(){return this.cells.reduce((s,c)=>s+c.soc,0)/384;}
 snapshot(){return {time:this.time,state:this.state,speed:this.speed*3.6,soc:this.soc,energy:this.energy,maxTemp:Math.max(...this.cells.map(c=>c.temp)),frames:this.frames};}
}
