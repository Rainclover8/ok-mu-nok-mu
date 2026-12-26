// MediaPipe hand tracking, loaded only when the visitor turns the camera on.
export async function elleriAc(video,sayi,boyut={width:640,height:480}){
  if(!navigator.mediaDevices?.getUserMedia)throw new Error("kamera-yok");
  const akis=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:boyut.width},height:{ideal:boyut.height}},audio:false});
  video.srcObject=akis;await video.play();
  const {FilesetResolver,HandLandmarker}=await import(new URL("el/vision_bundle.mjs",location.href).href);
  const f=await FilesetResolver.forVisionTasks(new URL("el",location.href).href);
  const ac=d=>HandLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:"el/hand.task",delegate:d},runningMode:"VIDEO",numHands:sayi,minHandDetectionConfidence:.3,minHandPresenceConfidence:.4,minTrackingConfidence:.4});
  let l;try{l=await ac("GPU")}catch{l=await ac("CPU")}
  let son=-1,sonuc=[];
  return{oku(){if(video.readyState>1&&video.currentTime!==son){son=video.currentTime;sonuc=l.detectForVideo(video,performance.now()).landmarks||[]}return sonuc},kapat(){akis.getTracks().forEach(t=>t.stop());video.srcObject=null;l.close()}}
}
const u=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const cimdik=p=>u(p[4],p[8])/u(p[5],p[17])<.5;
export function parmak(p){let n=0;for(const[t,k]of[[8,6],[12,10],[16,14],[20,18]])if(u(p[t],p[0])>u(p[k],p[0])*1.1)n++;if(u(p[4],p[17])>u(p[2],p[17])*1.22)n++;return n}
// 1 = thumb up, -1 = thumb down, 0 = anything else
export function basparmak(p){const b=u(p[0],p[9])||1,kapali=[[8,5],[12,9],[16,13],[20,17]].filter(([t,k])=>u(p[t],p[0])<u(p[k],p[0])*1.45&&u(p[t],p[k])<b*.75).length,d=(p[2].y-p[4].y)/b,kn=[5,9,13,17].reduce((s,i)=>s+p[i].y,0)/4;if(kapali<3||u(p[8],p[0])>u(p[6],p[0])*1.1)return 0;if(d>.28&&p[4].y<kn-b*.1)return 1;if(d<-.28&&p[4].y>kn+b*.1)return-1;return 0}
