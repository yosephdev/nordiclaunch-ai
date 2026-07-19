import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame} from "remotion";

const C = {ink:"#102b24", dark:"#081d18", forest:"#17483b", lime:"#cfff57", cream:"#f3efe6", white:"#fff", muted:"#687771", coral:"#ff8e72", blue:"#8fc8ff"};
const font = "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif";

const enter = (frame:number, delay=0):CSSProperties => {
  const p = spring({frame:frame-delay, fps:30, config:{damping:18, stiffness:105}});
  return {opacity:p, transform:`translateY(${interpolate(p,[0,1],[42,0])}px)`};
};

const Brand = ({dark=false}:{dark?:boolean}) => <div style={{display:"flex",alignItems:"center",gap:16,color:dark?C.ink:C.white}}>
  <div style={{width:50,height:50,borderRadius:15,background:C.lime,color:C.ink,display:"grid",placeItems:"center",fontWeight:900,fontSize:25,transform:"rotate(-5deg)"}}>N</div>
  <div style={{fontSize:28,fontWeight:850,letterSpacing:-1}}>NordicLaunch AI</div>
</div>;

const Shell = ({children,light=false}:{children:ReactNode;light?:boolean}) => <AbsoluteFill style={{fontFamily:font,color:light?C.ink:C.white,padding:"76px 96px",overflow:"hidden",background:light?`radial-gradient(circle at 86% 8%,#e8ffd0 0,${C.cream} 34%,#e9e5dc 100%)`:`radial-gradient(circle at 80% 8%,#296653 0,${C.ink} 48%,${C.dark} 100%)`}}>{children}</AbsoluteFill>;

const Header = ({eyebrow,title,body,light=false}:{eyebrow:string;title:ReactNode;body:string;light?:boolean}) => {
  const frame=useCurrentFrame();
  return <div style={{maxWidth:1000,...enter(frame,2)}}>
    <div style={{fontSize:18,fontWeight:900,textTransform:"uppercase",letterSpacing:2.2,color:light?C.forest:C.lime}}>{eyebrow}</div>
    <div style={{fontSize:72,fontWeight:880,lineHeight:1.03,letterSpacing:-4,marginTop:23}}>{title}</div>
    <div style={{fontSize:27,lineHeight:1.48,color:light?C.muted:"#bcd0c9",marginTop:26}}>{body}</div>
  </div>;
};

const Hook = () => {
  const frame=useCurrentFrame();
  return <Shell><Brand/><div style={{marginTop:145,maxWidth:1500,...enter(frame,4)}}>
    <div style={{fontSize:94,fontWeight:900,lineHeight:1.01,letterSpacing:-5}}>Translation doesn’t create<br/><span style={{color:C.lime}}>Nordic trust.</span></div>
    <div style={{fontSize:34,lineHeight:1.4,color:"#bfd0ca",marginTop:38,maxWidth:1200}}>One product brief becomes a culturally aware, claim-safe campaign for Sweden, Denmark and Norway.</div>
  </div></Shell>;
};

const Brief = () => {
  const frame=useCurrentFrame();
  const fields=[["Product truth","Oat drink made for slow coffee rituals"],["Audience","Urban Nordic coffee lovers, 24–40"],["Primary market","Sweden"],["Objective","Build launch awareness"]];
  return <Shell light><Brand dark/><div style={{display:"grid",gridTemplateColumns:".9fr 1.1fr",gap:90,alignItems:"center",marginTop:75}}>
    <Header light eyebrow="Start with product truth" title="A better brief in under a minute." body="NordicLaunch asks for facts before it asks AI to write—making every downstream decision safer and more useful."/>
    <div style={{background:C.white,borderRadius:30,padding:32,boxShadow:"0 25px 80px rgba(16,43,36,.13)",...enter(frame,12)}}>
      {fields.map(([label,value],i)=><div key={label} style={{background:i===0?"#efffd3":"#f3f5f1",borderRadius:16,padding:"17px 21px",marginBottom:14,...enter(frame,18+i*7)}}><div style={{fontSize:14,fontWeight:900,textTransform:"uppercase",letterSpacing:1.2,color:C.muted}}>{label}</div><div style={{fontSize:23,fontWeight:760,marginTop:6}}>{value}</div></div>)}
      <div style={{background:C.forest,color:C.white,borderRadius:16,padding:20,textAlign:"center",fontSize:22,fontWeight:850}}>Build my Nordic launch →</div>
    </div>
  </div></Shell>;
};

const Thinking = () => {
  const frame=useCurrentFrame();
  const steps=["Read product truth","Find audience tension","Adapt Nordic voice","Challenge risky claims","Build platform roles"];
  const active=Math.min(4,Math.floor(frame/66));
  return <Shell><Brand/><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:110,alignItems:"center",marginTop:70}}>
    <Header eyebrow="Powered by GPT‑5.6" title="Five visible reasoning stages." body="Not a generic caption button. The model creates strategy, critiques claims, assigns platform roles and returns one validated campaign contract."/>
    <div style={{display:"flex",flexDirection:"column",gap:17}}>{steps.map((step,i)=>{
      const current=i===active,done=i<active; return <div key={step} style={{display:"flex",alignItems:"center",gap:20,padding:"21px 25px",borderRadius:20,background:current?C.lime:"rgba(255,255,255,.09)",color:current?C.ink:C.white,...enter(frame,i*8)}}><div style={{width:42,height:42,borderRadius:13,display:"grid",placeItems:"center",background:done?"#70cea4":current?C.white:"rgba(255,255,255,.12)",fontWeight:900}}>{done?"✓":i+1}</div><div style={{fontSize:25,fontWeight:820}}>{step}</div></div>})}</div>
  </div></Shell>;
};

const Markets = () => {
  const frame=useCurrentFrame();
  const cards=[["SE","Sweden","Havre, kaffe och lagom mycket väsen.",C.lime],["DK","Denmark","Nordisk havre. Kaffe i eget tempo.","#ffb86b"],["NO","Norway","Rolig kaffe. Ærlig havre.",C.blue]];
  return <Shell light><Brand dark/><div style={{textAlign:"center",marginTop:56}}><Header light eyebrow="Localization beyond translation" title="One truth. Three market expressions." body="Each adaptation preserves the product while changing rhythm, emphasis and cultural signal."/></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28,marginTop:58}}>{cards.map(([code,name,line,accent],i)=><div key={code} style={{background:C.white,borderRadius:27,padding:32,minHeight:360,boxShadow:"0 24px 70px rgba(16,43,36,.11)",borderTop:`9px solid ${accent}`,...enter(frame,10+i*10)}}><div style={{width:62,height:62,borderRadius:18,background:accent,display:"grid",placeItems:"center",fontWeight:900,fontSize:20}}>{code}</div><div style={{fontSize:22,fontWeight:850,color:C.muted,marginTop:25}}>{name}</div><div style={{fontSize:34,fontWeight:850,lineHeight:1.25,letterSpacing:-1,marginTop:18}}>“{line}”</div><div style={{fontSize:18,color:C.muted,marginTop:28}}>Same defensible product truth • Culturally calibrated</div></div>)}</div>
  </Shell>;
};

const Calendar = () => {
  const frame=useCurrentFrame();
  const cards=[["MON","Instagram","The ritual",C.coral],["TUE","LinkedIn","Founder story",C.blue],["WED","Pinterest","Coffee guide",C.lime],["THU","X","Point of view","#d6b5ff"],["FRI","Threads","Conversation","#ffd97b"]];
  return <Shell><Brand/><div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginTop:58}}><Header eyebrow="Platform-native by design" title="A launch calendar, ready to move." body="Every network gets a distinct campaign job—not the same caption copied five times."/></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:18,marginTop:55}}>{cards.map(([day,platform,role,accent],i)=><div key={platform} style={{background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.12)",borderRadius:23,padding:17,minHeight:390,...enter(frame,i*8)}}><div style={{fontSize:16,fontWeight:900,color:"#a9beb7",padding:"5px 4px 15px"}}>{day}</div><div style={{background:C.white,color:C.ink,borderRadius:17,padding:20,minHeight:250,borderTop:`8px solid ${accent}`}}><div style={{fontSize:14,fontWeight:900,textTransform:"uppercase",letterSpacing:1.1,color:C.muted}}>{platform}</div><div style={{fontSize:26,fontWeight:870,lineHeight:1.15,marginTop:17}}>{role}</div><div style={{fontSize:17,color:C.muted,lineHeight:1.4,marginTop:17}}>Scheduled when this story fits best.</div></div><div style={{fontSize:16,color:"#a9beb7",marginTop:20}}>↕ Drag to reschedule</div></div>)}</div>
  </Shell>;
};

const Critic = () => {
  const frame=useCurrentFrame();
  const score=Math.round(interpolate(frame,[12,105],[0,94],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}));
  return <Shell light><Brand dark/><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:85,alignItems:"center",marginTop:75}}><Header light eyebrow="Trust is a feature" title="The AI challenges the campaign before customers do." body="Risky sustainability and origin claims are surfaced with evidence requests and safer language."/>
    <div style={{background:C.white,borderRadius:30,padding:32,boxShadow:"0 25px 80px rgba(16,43,36,.13)",...enter(frame,12)}}><div style={{background:"#fff0eb",borderRadius:19,padding:25,borderLeft:`8px solid ${C.coral}`}}><div style={{fontSize:16,fontWeight:900,color:"#b44f38",textTransform:"uppercase",letterSpacing:1.2}}>Claim risk detected</div><div style={{fontSize:25,fontWeight:850,marginTop:11}}>“The most sustainable oat drink”</div><div style={{fontSize:19,lineHeight:1.45,color:C.muted,marginTop:11}}>Needs comparative lifecycle evidence. Use a specific production fact instead.</div></div><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13,marginTop:22}}>{["Cultural fit","Platform fit","Claim safety"].map((label,i)=><div key={label} style={{background:"#f1f4ef",borderRadius:17,padding:20,textAlign:"center"}}><div style={{fontSize:40,fontWeight:900,color:C.forest}}>{Math.max(0,score-i*2)}</div><div style={{fontSize:14,fontWeight:850,color:C.muted,marginTop:6}}>{label}</div></div>)}</div></div>
  </div></Shell>;
};

const Outro = () => {const frame=useCurrentFrame();return <Shell><Brand/><div style={{margin:"auto 0",textAlign:"center",...enter(frame,4)}}><div style={{fontSize:90,fontWeight:920,lineHeight:1.01,letterSpacing:-5}}>Launch locally.<br/><span style={{color:C.lime}}>Sound like you belong.</span></div><div style={{fontSize:30,color:"#bfd0ca",marginTop:35}}>NordicLaunch AI • Built with Codex + GPT‑5.6</div><div style={{display:"inline-flex",marginTop:48,background:C.lime,color:C.ink,padding:"21px 33px",borderRadius:18,fontSize:23,fontWeight:880}}>From product truth to Nordic campaign →</div><div style={{fontSize:16,color:"#8da39b",marginTop:34}}>Synthetic narration</div></div></Shell>};

const voiceover = [
  [0, 150, "01-problem.mp3"],
  [150, 270, "02-brief.mp3"],
  [420, 330, "03-workflow.mp3"],
  [750, 390, "04-markets.mp3"],
  [1140, 420, "05-calendar.mp3"],
  [1560, 300, "06-critic.mp3"],
  [1860, 300, "07-close.mp3"],
] as const;

export const NordicLaunchDemo=()=> <AbsoluteFill style={{background:C.ink}}>
  <Sequence from={0} durationInFrames={150}><Hook/></Sequence><Sequence from={150} durationInFrames={270}><Brief/></Sequence><Sequence from={420} durationInFrames={330}><Thinking/></Sequence><Sequence from={750} durationInFrames={390}><Markets/></Sequence><Sequence from={1140} durationInFrames={420}><Calendar/></Sequence><Sequence from={1560} durationInFrames={300}><Critic/></Sequence><Sequence from={1860} durationInFrames={300}><Outro/></Sequence>
  {voiceover.map(([from, durationInFrames, filename]) => <Sequence key={filename} from={from} durationInFrames={durationInFrames}><Audio src={staticFile(`voiceover/${filename}`)} volume={0.92}/></Sequence>)}
</AbsoluteFill>;

export const NordicLaunchThumbnail=()=> <AbsoluteFill style={{fontFamily:font,color:C.white,padding:84,background:`radial-gradient(circle at 82% 18%,#2b725d 0,${C.ink} 45%,${C.dark} 100%)`}}><Brand/><div style={{display:"grid",gridTemplateColumns:"1.08fr .92fr",gap:65,alignItems:"center",flex:1}}><div><div style={{fontSize:79,fontWeight:920,lineHeight:1.01,letterSpacing:-4.5}}>Launch locally.<br/><span style={{color:C.lime}}>Sound like you belong.</span></div><div style={{fontSize:27,color:"#bfd0ca",lineHeight:1.4,marginTop:28}}>Autonomous Nordic campaign studio<br/>powered by GPT‑5.6</div></div><div style={{background:C.white,color:C.ink,padding:28,borderRadius:29,boxShadow:"0 30px 80px rgba(0,0,0,.3)",transform:"rotate(2deg)"}}><div style={{fontSize:17,fontWeight:900,color:C.muted,textTransform:"uppercase",letterSpacing:1.3}}>Campaign ready</div>{[["SE","Sweden",C.lime],["DK","Denmark","#ffb86b"],["NO","Norway",C.blue]].map(([code,market,accent])=><div key={code} style={{display:"flex",gap:17,alignItems:"center",background:"#f1f4ef",borderRadius:17,padding:16,marginTop:14}}><div style={{width:50,height:50,borderRadius:14,display:"grid",placeItems:"center",background:accent,fontWeight:900}}>{code}</div><div><div style={{fontSize:20,fontWeight:850}}>{market}</div><div style={{fontSize:14,color:C.muted}}>Culturally adapted</div></div><div style={{marginLeft:"auto",color:"#31825c",fontSize:24}}>✓</div></div>)}<div style={{marginTop:17,background:C.forest,color:C.white,padding:16,borderRadius:15,textAlign:"center",fontSize:18,fontWeight:850}}>5 platform-native posts ready</div></div></div></AbsoluteFill>;
