// Continuous corners, 16 px with full smoothing, constrained by half the height.
const corners = new ResizeObserver(entries=>{
  for(const {target} of entries){
    const w=target.offsetWidth,h=target.offsetHeight;
    if(!w||!h)continue;
    const r=Math.min(parseFloat(getComputedStyle(target).borderTopLeftRadius)||16,w/2,h/2),p=Math.min(2*r,w/2,h/2);
    const arcAngle=(2-p/r)*Math.PI/2, d=r*Math.tan((Math.PI/2-arcAngle)/4);
    const c=d*Math.cos((Math.PI/2-arcAngle)/2),s=d*Math.sin((Math.PI/2-arcAngle)/2);
    const b=(p-Math.SQRT2*r*Math.sin(arcAngle/2)-c-s)/3,a=b*2;
    let path='M '+p+' 0';
    for(const [x,y,ux,uy] of [[w,0,1,0],[w,h,0,1],[0,h,-1,0],[0,0,0,-1]]){
      const xy=(u,v)=>[x-u*ux-v*uy,y-u*uy+v*ux].join(' ');
      path+=' L '+xy(p,0)+' C '+xy(p-a,0)+' '+xy(p-a-b,0)+' '+xy(p-a-b-c,s);
      if(arcAngle>0)path+=' A '+r+' '+r+' 0 0 1 '+xy(s,p-a-b-c);
      path+=' C '+xy(0,p-a-b)+' '+xy(0,p-a)+' '+xy(0,p);
    }
    target.style.clipPath='path("'+path+' Z")';
  }
});
document.querySelectorAll('.btn,.tile,.examples article,.toggle,.channels a').forEach(el=>corners.observe(el,{box:"border-box"}));
