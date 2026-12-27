import React from 'react';
import {AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import {scenes} from './story';
const Scene:React.FC<{index:number}> = ({index})=>{
 const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const s=scenes[index];
 const drift=interpolate(frame,[0,50*fps],[-22,22]); const fade=interpolate(frame,[0,20],[0,1],{extrapolateRight:'clamp'});
 const bounce=Math.sin(frame/7)*6;
 return <AbsoluteFill style={{background:s.sky,overflow:'hidden',opacity:fade}}>
  <div style={{position:'absolute',left:-120+drift/3,bottom:210,width:2200,height:520,background:s.ground,borderRadius:'50% 50% 0 0'}}/>
  <div style={{position:'absolute',right:250-drift,top:100,width:180,height:180,borderRadius:100,background:s.accent,boxShadow:'0 0 90px '+s.accent}}/>
  {Array.from({length:20}).map((_,i)=><div key={i} style={{position:'absolute',left:(i*47%100)+'%',top:(i*31%62)+'%',width:7,height:7,borderRadius:10,background:'#fff5d5',opacity:.35+(i%4)*.12}}/>)}
  <div style={{position:'absolute',right:250,bottom:205,width:230,height:170,background:'#e7b98c',border:'7px solid #664e48',borderRadius:10}}>
   <div style={{position:'absolute',left:30,top:-82,width:160,height:90,background:'#8d5c50',clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/>
   <div style={{position:'absolute',left:88,bottom:0,width:52,height:90,background:'#75534a'}}/>
  </div>
  <div style={{position:'absolute',left:'28%',bottom:210+bounce,width:105,height:205}}>
   <div style={{position:'absolute',left:20,width:72,height:72,borderRadius:50,background:'#f1bd91',border:'5px solid #553d39'}}/>
   <div style={{position:'absolute',left:8,top:64,width:100,height:100,borderRadius:'32px 32px 12px 12px',background:'#d66f58',border:'5px solid #553d39'}}/>
   <div style={{position:'absolute',left:35,top:88,width:9,height:9,borderRadius:9,background:'#342c35'}}/><div style={{position:'absolute',left:70,top:88,width:9,height:9,borderRadius:9,background:'#342c35'}}/>
   <div style={{position:'absolute',left:30,top:160,width:18,height:48,background:'#4b4d65',borderRadius:12}}/><div style={{position:'absolute',left:68,top:160,width:18,height:48,background:'#4b4d65',borderRadius:12}}/>
  </div>
  <div style={{position:'absolute',left:75,top:55,color:'#ffffffdd',fontSize:22,letterSpacing:5}}>A STORY IN TWELVE CHAPTERS</div>
  <div style={{position:'absolute',left:100,right:100,bottom:65,textAlign:'center',fontFamily:'Arial',color:'white',textShadow:'0 3px 12px #17202c'}}>
   <div style={{fontSize:25,letterSpacing:6,textTransform:'uppercase'}}>{s.place}</div>
   <div style={{fontSize:58,fontWeight:800,marginTop:12}}>{s.title}</div>
   <div style={{fontSize:25,maxWidth:1450,margin:'20px auto',lineHeight:1.35}}>{s.narration}</div>
  </div>
 </AbsoluteFill>;
};
export const StoryEpisode:React.FC=()=>{
 const {fps}=useVideoConfig(); const sceneFrames=50*fps;
 return <AbsoluteFill style={{background:'#18253d'}}>{scenes.map((s,i)=><Sequence key={s.title} from={i*sceneFrames} durationInFrames={sceneFrames}><Scene index={i}/></Sequence>)}</AbsoluteFill>;
};