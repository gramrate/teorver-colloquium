(function(root){
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function cdf(x){if(x===0)return .5;const sign=x<0?-1:1,z=Math.abs(x)/Math.sqrt(2),t=1/(1+.3275911*z);const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);return clamp(.5*(1+sign*erf),0,1);}
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
function binomial(n,p){const a=Array(n+1).fill(0);if(p===0){a[0]=1;return a;}if(p===1){a[n]=1;return a;}for(let k=0;k<=n;k++){let log=0;for(let j=1;j<=k;j++)log+=Math.log(n-j+1)-Math.log(j);a[k]=Math.exp(log+k*Math.log(p)+(n-k)*Math.log1p(-p));}return a;}
function shapley(weights,quota){const perms=[],a=weights.map((_,i)=>i),counts=weights.map(()=>0);function visit(prefix,rest){if(!rest.length){let s=0,pivot=-1;for(const i of prefix){const before=s;s+=weights[i];if(before<quota&&s>=quota){counts[i]++;pivot=i;}}perms.push({order:prefix,pivot});return;}rest.forEach((v,i)=>visit([...prefix,v],rest.filter((_,j)=>j!==i)));}visit([],a);return {values:counts.map(v=>v/perms.length),perms};}
function bayes(p,a,b){const den=p*a+(1-p)*b;return den>0?p*a/den:null;}
function correlation(xs,ys){let n=xs.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n,c=0,vx=0,vy=0;xs.forEach((x,i)=>{c+=(x-mx)*(ys[i]-my);vx+=(x-mx)**2;vy+=(ys[i]-my)**2;});return vx*vy>1e-20?clamp(c/Math.sqrt(vx*vy),-1,1):null;}
function ranks(a){return a.map(v=>{const less=a.filter(x=>x<v).length,same=a.filter(x=>Math.abs(x-v)<1e-12).length;return less+(same+1)/2;});}
const M={clamp,cdf,phi,binomial,shapley,bayes,correlation,ranks,meeting:t=>1-(1-t)**2};root.StudyMath=M;if(typeof module!=='undefined')module.exports=M;
})(typeof window==='undefined'?globalThis:window);
