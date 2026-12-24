import{b as Eo}from"../playground.js";import{M as So,n as Ao,ak as Xi,aM as jr,aQ as En,aN as Mo,c5 as Co,c6 as Sn,c7 as ji,$ as qr,r as oe,_ as me,W as Zr,w as te,c8 as An,c9 as Lo,E as Mn,ca as qi,a as Zi,aq as Cn,cb as Do,aH as Ir,aI as Br,cc as Ln,z as Dn,A as Yi,cd as No,aO as Po,aP as Ro,ce as Oo,ap as ee,H as ca,cf as Io,cg as Bo,ch as Fo,ci as Uo,cj as zo,ck as Ho,m as ko,cl as Vo,cm as Go,cn as Wo,co as Xo,cp as jo,cq as qo,cr as Zo,cs as Yo,ct as Ko,cu as Qo,cv as Jo,cw as $o,cx as ts,cy as es,cz as rs,cA as is,cB as as,cC as fa,cD as ns,cE as os,cF as Nn,cG as ss,cH as us,cI as ls,cJ as hs,cK as cs,cL as Pn,cM as fs,cN as ds,cO as ps,cP as ms,cQ as _s,cR as gs,cS as vs,cT as ys,cU as xs,cV as Ts,cW as bs,cX as ws,cY as Es,cZ as Ss,aG as Rn,bi as On,N as Ri,c_ as yr,c$ as da,K as In,d0 as As,d1 as Ms,d2 as Cs,Y as pa,d3 as Ls,d4 as or,bC as ma,aW as Ds,h as Pr,bF as _a,d5 as Ns,d6 as ri,d7 as ga,d8 as Ps,d9 as Rs,da as Os,c as va,G as Is,aj as Oi,k as ya,db as Bs,dc as Fs,dd as Us,aE as zs,bs as Hs,b0 as ks,de as xa,df as Vs,dg as Ta,t as Gs,dh as Xt,y as Ws,J as Xs,di as js,dj as ba,dk as ii,dl as qs,dm as Zs,dn as Ys,dp as Ks,dq as Qs}from"./installCanvasRenderer-B4suoK9g-DopW8mLr.js";var Je=Math.PI*2,ve=qs.CMD,Js=["top","right","bottom","left"];function $s(t,e,r,i,a){var n=r.width,o=r.height;switch(t){case"top":i.set(r.x+n/2,r.y-e),a.set(0,-1);break;case"bottom":i.set(r.x+n/2,r.y+o+e),a.set(0,1);break;case"left":i.set(r.x-e,r.y+o/2),a.set(-1,0);break;case"right":i.set(r.x+n+e,r.y+o/2),a.set(1,0);break}}function tu(t,e,r,i,a,n,o,s,u){o-=t,s-=e;var l=Math.sqrt(o*o+s*s);o/=l,s/=l;var h=o*r+t,c=s*r+e;if(Math.abs(i-a)%Je<1e-4)return u[0]=h,u[1]=c,l-r;if(n){var d=i;i=or(a),a=or(d)}else i=or(i),a=or(a);i>a&&(a+=Je);var f=Math.atan2(s,o);if(f<0&&(f+=Je),f>=i&&f<=a||f+Je>=i&&f+Je<=a)return u[0]=h,u[1]=c,l-r;var p=r*Math.cos(i)+t,m=r*Math.sin(i)+e,_=r*Math.cos(a)+t,g=r*Math.sin(a)+e,x=(p-o)*(p-o)+(m-s)*(m-s),T=(_-o)*(_-o)+(g-s)*(g-s);return x<T?(u[0]=p,u[1]=m,Math.sqrt(x)):(u[0]=_,u[1]=g,Math.sqrt(T))}function Ii(t,e,r,i,a,n,o,s){var u=a-t,l=n-e,h=r-t,c=i-e,d=Math.sqrt(h*h+c*c);h/=d,c/=d;var f=u*h+l*c,p=f/d;s&&(p=Math.min(Math.max(p,0),1)),p*=d;var m=o[0]=t+p*h,_=o[1]=e+p*c;return Math.sqrt((m-a)*(m-a)+(_-n)*(_-n))}function Bn(t,e,r,i,a,n,o){r<0&&(t=t+r,r=-r),i<0&&(e=e+i,i=-i);var s=t+r,u=e+i,l=o[0]=Math.min(Math.max(a,t),s),h=o[1]=Math.min(Math.max(n,e),u);return Math.sqrt((l-a)*(l-a)+(h-n)*(h-n))}var Wt=[];function eu(t,e,r){var i=Bn(e.x,e.y,e.width,e.height,t.x,t.y,Wt);return r.set(Wt[0],Wt[1]),i}function ru(t,e,r){for(var i=0,a=0,n=0,o=0,s,u,l=1/0,h=e.data,c=t.x,d=t.y,f=0;f<h.length;){var p=h[f++];f===1&&(i=h[f],a=h[f+1],n=i,o=a);var m=l;switch(p){case ve.M:n=h[f++],o=h[f++],i=n,a=o;break;case ve.L:m=Ii(i,a,h[f],h[f+1],c,d,Wt,!0),i=h[f++],a=h[f++];break;case ve.C:m=Ys(i,a,h[f++],h[f++],h[f++],h[f++],h[f],h[f+1],c,d,Wt),i=h[f++],a=h[f++];break;case ve.Q:m=Zs(i,a,h[f++],h[f++],h[f],h[f+1],c,d,Wt),i=h[f++],a=h[f++];break;case ve.A:var _=h[f++],g=h[f++],x=h[f++],T=h[f++],v=h[f++],w=h[f++];f+=1;var b=!!(1-h[f++]);s=Math.cos(v)*x+_,u=Math.sin(v)*T+g,f<=1&&(n=s,o=u);var L=(c-_)*T/x+_;m=tu(_,g,T,v,v+w,b,L,d,Wt),i=Math.cos(v+w)*x+_,a=Math.sin(v+w)*T+g;break;case ve.R:n=i=h[f++],o=a=h[f++];var A=h[f++],P=h[f++];m=Bn(n,o,A,P,c,d,Wt);break;case ve.Z:m=Ii(i,a,n,o,c,d,Wt,!0),i=n,a=o;break}m<l&&(l=m,r.set(Wt[0],Wt[1]))}return l}var Ae=new Xt,Tt=new Xt,Ut=new Xt,He=new Xt,$e=new Xt;function wa(t,e){if(t){var r=t.getTextGuideLine(),i=t.getTextContent();if(i&&r){var a=t.textGuideLineConfig||{},n=[[0,0],[0,0],[0,0]],o=a.candidates||Js,s=i.getBoundingRect().clone();s.applyTransform(i.getComputedTransform());var u=1/0,l=a.anchor,h=t.getComputedTransform(),c=h&&Gs([],h),d=e.get("length2")||0;l&&Ut.copy(l);for(var f=0;f<o.length;f++){var p=o[f];$s(p,0,s,Ae,He),Xt.scaleAndAdd(Tt,Ae,He,d),Tt.transform(c);var m=t.getBoundingRect(),_=l?l.distance(Tt):t instanceof Ws?ru(Tt,t.path,Ut):eu(Tt,m,Ut);_<u&&(u=_,Tt.transform(h),Ut.transform(h),Ut.toArray(n[0]),Tt.toArray(n[1]),Ae.toArray(n[2]))}iu(n,e.get("minTurnAngle")),r.setShape({points:n})}}}var Ea=[],ye=new Xt;function iu(t,e){if(e<=180&&e>0){e=e/180*Math.PI,Ae.fromArray(t[0]),Tt.fromArray(t[1]),Ut.fromArray(t[2]),Xt.sub(He,Ae,Tt),Xt.sub($e,Ut,Tt);var r=He.len(),i=$e.len();if(!(r<.001||i<.001)){He.scale(1/r),$e.scale(1/i);var a=He.dot($e),n=Math.cos(e);if(n<a){var o=Ii(Tt.x,Tt.y,Ut.x,Ut.y,Ae.x,Ae.y,Ea,!1);ye.fromArray(Ea),ye.scaleAndAdd($e,o/Math.tan(Math.PI-e));var s=Ut.x!==Tt.x?(ye.x-Tt.x)/(Ut.x-Tt.x):(ye.y-Tt.y)/(Ut.y-Tt.y);if(isNaN(s))return;s<0?Xt.copy(ye,Tt):s>1&&Xt.copy(ye,Ut),ye.toArray(t[1])}}}}function ai(t,e,r,i){var a=r==="normal",n=a?t:t.ensureState(r);n.ignore=e;var o=i.get("smooth");o=o===!0?.3:Math.max(+o,0)||0,n.shape=n.shape||{},n.shape.smooth=o;var s=i.getModel("lineStyle").getLineStyle();a?t.useStyle(s):n.style=s}function au(t,e){var r=e.smooth,i=e.points;if(i)if(t.moveTo(i[0][0],i[0][1]),r>0&&i.length>=3){var a=ba(i[0],i[1]),n=ba(i[1],i[2]);if(!a||!n){t.lineTo(i[1][0],i[1][1]),t.lineTo(i[2][0],i[2][1]);return}var o=Math.min(a,n)*r,s=ii([],i[1],i[0],o/a),u=ii([],i[1],i[2],o/n),l=ii([],s,u,.5);t.bezierCurveTo(s[0],s[1],s[0],s[1],l[0],l[1]),t.bezierCurveTo(u[0],u[1],u[0],u[1],i[2][0],i[2][1])}else for(var h=1;h<i.length;h++)t.lineTo(i[h][0],i[h][1])}function nu(t,e,r){var i=t.getTextGuideLine(),a=t.getTextContent();if(!a){i&&t.removeTextGuideLine();return}for(var n=e.normal,o=n.get("show"),s=a.ignore,u=0;u<xa.length;u++){var l=xa[u],h=e[l],c=l==="normal";if(h){var d=h.get("show"),f=c?s:Oi(a.states[l]&&a.states[l].ignore,s);if(f||!Oi(d,o)){var p=c?i:i&&i.states[l];p&&(p.ignore=!0),i&&ai(i,!0,l,h);continue}i||(i=new Vs,t.setTextGuideLine(i),!c&&(s||!o)&&ai(i,!0,"normal",e.normal),t.stateProxy&&(i.stateProxy=t.stateProxy)),ai(i,!1,l,h)}}if(i){me(i.style,r),i.style.fill=null;var m=n.get("showAbove"),_=t.textGuideLineConfig=t.textGuideLineConfig||{};_.showAbove=m||!1,i.buildPath=au}}function ou(t,e){e=e||"labelLine";for(var r={normal:t.getModel(e)},i=0;i<Ta.length;i++){var a=Ta[i];r[a]=t.getModel([a,e])}return r}function su(t){if(t){for(var e=[],r=0;r<t.length;r++)e.push(t[r].slice());return e}}function uu(t,e){var r=t.label,i=e&&e.getTextGuideLine();return{dataIndex:t.dataIndex,dataType:t.dataType,seriesIndex:t.seriesModel.seriesIndex,text:t.label.style.text,rect:t.hostRect,labelRect:t.rect,align:r.style.align,verticalAlign:r.style.verticalAlign,labelLinePoints:su(i&&i.shape.points)}}var Sa=["align","verticalAlign","width","height","fontSize"],Ct=new Ls,ni=Xi(),lu=Xi();function xr(t,e,r){for(var i=0;i<r.length;i++){var a=r[i];e[a]!=null&&(t[a]=e[a])}}var Tr=["x","y","rotation"],hu=(function(){function t(){this._labelList=[],this._chartViewList=[]}return t.prototype.clearLabels=function(){this._labelList=[],this._chartViewList=[]},t.prototype._addLabel=function(e,r,i,a,n){var o=a.style,s=a.__hostTarget,u=s.textConfig||{},l=a.getComputedTransform(),h=a.getBoundingRect().plain();pa.applyTransform(h,h,l),l?Ct.setLocalTransform(l):(Ct.x=Ct.y=Ct.rotation=Ct.originX=Ct.originY=0,Ct.scaleX=Ct.scaleY=1),Ct.rotation=or(Ct.rotation);var c=a.__hostTarget,d;if(c){d=c.getBoundingRect().plain();var f=c.getComputedTransform();pa.applyTransform(d,d,f)}var p=d&&c.getTextGuideLine();this._labelList.push({label:a,labelLine:p,seriesModel:i,dataIndex:e,dataType:r,layoutOptionOrCb:n,layoutOption:null,rect:h,hostRect:d,priority:d?d.width*d.height:0,defaultAttr:{ignore:a.ignore,labelGuideIgnore:p&&p.ignore,x:Ct.x,y:Ct.y,scaleX:Ct.scaleX,scaleY:Ct.scaleY,rotation:Ct.rotation,style:{x:o.x,y:o.y,align:o.align,verticalAlign:o.verticalAlign,width:o.width,height:o.height,fontSize:o.fontSize},cursor:a.cursor,attachedPos:u.position,attachedRot:u.rotation}})},t.prototype.addLabelsOfSeries=function(e){var r=this;this._chartViewList.push(e);var i=e.__model,a=i.get("labelLayout");(ma(a)||Ds(a).length)&&e.group.traverse(function(n){if(n.ignore)return!0;var o=n.getTextContent(),s=Pr(n);o&&!o.disableLabelLayout&&r._addLabel(s.dataIndex,s.dataType,i,o,a)})},t.prototype.updateLayoutConfig=function(e){var r=e.getWidth(),i=e.getHeight();function a(T,v){return function(){wa(T,v)}}for(var n=0;n<this._labelList.length;n++){var o=this._labelList[n],s=o.label,u=s.__hostTarget,l=o.defaultAttr,h=void 0;ma(o.layoutOptionOrCb)?h=o.layoutOptionOrCb(uu(o,u)):h=o.layoutOptionOrCb,h=h||{},o.layoutOption=h;var c=Math.PI/180;u&&u.setTextConfig({local:!1,position:h.x!=null||h.y!=null?null:l.attachedPos,rotation:h.rotate!=null?h.rotate*c:l.attachedRot,offset:[h.dx||0,h.dy||0]});var d=!1;if(h.x!=null?(s.x=_a(h.x,r),s.setStyle("x",0),d=!0):(s.x=l.x,s.setStyle("x",l.style.x)),h.y!=null?(s.y=_a(h.y,i),s.setStyle("y",0),d=!0):(s.y=l.y,s.setStyle("y",l.style.y)),h.labelLinePoints){var f=u.getTextGuideLine();f&&(f.setShape({points:h.labelLinePoints}),d=!1)}var p=ni(s);p.needsUpdateLabelLine=d,s.rotation=h.rotate!=null?h.rotate*c:l.rotation,s.scaleX=l.scaleX,s.scaleY=l.scaleY;for(var m=0;m<Sa.length;m++){var _=Sa[m];s.setStyle(_,h[_]!=null?h[_]:l.style[_])}if(h.draggable){if(s.draggable=!0,s.cursor="move",u){var g=o.seriesModel;if(o.dataIndex!=null){var x=o.seriesModel.getData(o.dataType);g=x.getItemModel(o.dataIndex)}s.on("drag",a(u,g.getModel("labelLine")))}}else s.off("drag"),s.cursor=l.cursor}},t.prototype.layout=function(e){var r=e.getWidth(),i=e.getHeight(),a=[];te(this._labelList,function(u){u.defaultAttr.ignore||a.push(Ns({},u))});var n=ri(a,function(u){return u.layoutOption.moveOverlap==="shiftX"}),o=ri(a,function(u){return u.layoutOption.moveOverlap==="shiftY"});ga(n,0,0,r),ga(o,1,0,i);var s=ri(a,function(u){return u.layoutOption.hideOverlap});Ps(s),Rs(s)},t.prototype.processLabelsOverall=function(){var e=this;te(this._chartViewList,function(r){var i=r.__model,a=r.ignoreLabelLineUpdate,n=i.isAnimationEnabled();r.group.traverse(function(o){if(o.ignore&&!o.forceLabelAnimation)return!0;var s=!a,u=o.getTextContent();!s&&u&&(s=ni(u).needsUpdateLabelLine),s&&e._updateLabelLine(o,i),n&&e._animateLabels(o,i)})})},t.prototype._updateLabelLine=function(e,r){var i=e.getTextContent(),a=Pr(e),n=a.dataIndex;if(i&&n!=null){var o=r.getData(a.dataType),s=o.getItemModel(n),u={},l=o.getItemVisual(n,"style");if(l){var h=o.getVisual("drawType");u.stroke=l[h]}var c=s.getModel("labelLine");nu(e,ou(s),u),wa(e,c)}},t.prototype._animateLabels=function(e,r){var i=e.getTextContent(),a=e.getTextGuideLine();if(i&&(e.forceLabelAnimation||!i.ignore&&!i.invisible&&!e.disableLabelAnimation&&!Os(e))){var n=ni(i),o=n.oldLayout,s=Pr(e),u=s.dataIndex,l={x:i.x,y:i.y,rotation:i.rotation},h=r.getData(s.dataType);if(o){i.attr(o);var c=e.prevStates;c&&(Ri(c,"select")>=0&&i.attr(n.oldLayoutSelect),Ri(c,"emphasis")>=0&&i.attr(n.oldLayoutEmphasis)),va(i,l,r,u)}else if(i.attr(l),!Is(i).valueAnimation){var d=Oi(i.style.opacity,1);i.style.opacity=0,ya(i,{style:{opacity:d}},r,u)}if(n.oldLayout=l,i.states.select){var f=n.oldLayoutSelect={};xr(f,l,Tr),xr(f,i.states.select,Tr)}if(i.states.emphasis){var p=n.oldLayoutEmphasis={};xr(p,l,Tr),xr(p,i.states.emphasis,Tr)}Bs(i,u,h,r,r)}if(a&&!a.ignore&&!a.invisible){var n=lu(a),o=n.oldLayout,m={points:a.shape.points};o?(a.attr({shape:o}),va(a,{shape:m},r)):(a.setShape(m),a.style.strokePercent=0,ya(a,{style:{strokePercent:1}},r)),n.oldLayout=m}},t})(),oi=Xi();function cu(t){t.registerUpdateLifecycle("series:beforeupdate",function(e,r,i){var a=oi(r).labelManager;a||(a=oi(r).labelManager=new hu),a.clearLabels()}),t.registerUpdateLifecycle("series:layoutlabels",function(e,r,i){var a=oi(r).labelManager;te(i.updatedSeries,function(n){a.addLabelsOfSeries(r.getViewOfSeriesModel(n))}),a.updateLayoutConfig(r),a.layout(r),a.processLabelsOverall()})}jr([En,Mo]);const fu={init:function(){return Nn.apply(null,arguments)}};jr(cu);const du=Object.freeze(Object.defineProperty({__proto__:null,Axis:Yi,ChartView:Zr,ComponentModel:Zi,ComponentView:Cn,List:On,Model:Rn,PRIORITY:Ss,SeriesModel:qr,color:Es,connect:ws,dataTool:bs,default:fu,dependencies:Ts,disConnect:xs,disconnect:ys,dispose:vs,env:gs,extendChartView:_s,extendComponentModel:ms,extendComponentView:ps,extendSeriesModel:ds,format:fs,getCoordinateSystemDimensions:Pn,getInstanceByDom:cs,getInstanceById:hs,getMap:ls,graphic:us,helper:ss,init:Nn,innerDrawElementOnCanvas:qi,matrix:os,number:ns,parseGeoJSON:fa,parseGeoJson:fa,registerAction:as,registerCoordinateSystem:is,registerCustomSeries:rs,registerLayout:es,registerLoading:ts,registerLocale:$o,registerMap:Jo,registerPostInit:Qo,registerPostUpdate:Ko,registerPreprocessor:Yo,registerProcessor:Zo,registerTheme:qo,registerTransform:jo,registerUpdateLifecycle:Xo,registerVisual:Wo,setCanvasCreator:Go,setPlatformAPI:Vo,throttle:ko,time:Ho,use:jr,util:zo,vector:Uo,version:Fo,zrUtil:Bo,zrender:Io},Symbol.toStringTag,{value:"Module"}));function Aa(t,e,r){typeof e=="object"&&(r=e,e=null);var i=this,a;if(!(t instanceof Function)){a=[];for(var n in t)t.hasOwnProperty(n)&&a.push(n)}var o=function(u){if(i.apply(this,arguments),t instanceof Function?Ma(this,t.call(this,u)):pu(this,t,a),this.constructor===o)for(var l=o.__initializers__,h=0;h<l.length;h++)l[h].apply(this,arguments)};o.__super__=i,i.__initializers__?o.__initializers__=i.__initializers__.slice():o.__initializers__=[],e&&o.__initializers__.push(e);var s=function(){};return s.prototype=i.prototype,o.prototype=new s,o.prototype.constructor=o,Ma(o.prototype,r),o.extend=i.extend,o.derive=i.extend,o}function Ma(t,e){if(e)for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r])}function pu(t,e,r){for(var i=0;i<r.length;i++){var a=r[i];t[a]=e[a]}}const mu={extend:Aa,derive:Aa};function _u(t,e){this.action=t,this.context=e}var Ki={trigger:function(t){if(this.hasOwnProperty("__handlers__")&&this.__handlers__.hasOwnProperty(t)){var e=this.__handlers__[t],r=e.length,i=-1,a=arguments;switch(a.length){case 1:for(;++i<r;)e[i].action.call(e[i].context);return;case 2:for(;++i<r;)e[i].action.call(e[i].context,a[1]);return;case 3:for(;++i<r;)e[i].action.call(e[i].context,a[1],a[2]);return;case 4:for(;++i<r;)e[i].action.call(e[i].context,a[1],a[2],a[3]);return;case 5:for(;++i<r;)e[i].action.call(e[i].context,a[1],a[2],a[3],a[4]);return;default:for(;++i<r;)e[i].action.apply(e[i].context,Array.prototype.slice.call(a,1));return}}},on:function(t,e,r){if(!(!t||!e)){var i=this.__handlers__||(this.__handlers__={});if(!i[t])i[t]=[];else if(this.has(t,e))return;var a=new _u(e,r||this);return i[t].push(a),this}},once:function(t,e,r){if(!t||!e)return;var i=this;function a(){i.off(t,a),e.apply(this,arguments)}return this.on(t,a,r)},before:function(t,e,r){if(!(!t||!e))return t="before"+t,this.on(t,e,r)},after:function(t,e,r){if(!(!t||!e))return t="after"+t,this.on(t,e,r)},success:function(t,e){return this.once("success",t,e)},error:function(t,e){return this.once("error",t,e)},off:function(t,e){var r=this.__handlers__||(this.__handlers__={});if(!e){r[t]=[];return}if(r[t]){for(var i=r[t],a=[],n=0;n<i.length;n++)e&&i[n].action!==e&&a.push(i[n]);r[t]=a}return this},has:function(t,e){var r=this.__handlers__;if(!r||!r[t])return!1;for(var i=r[t],a=0;a<i.length;a++)if(i[a].action===e)return!0}},gu=0,vu=Array.prototype,yu=vu.forEach,ct={genGUID:function(){return++gu},relative2absolute:function(t,e){if(!e||t.match(/^\//))return t;for(var r=t.split("/"),i=e.split("/"),a=r[0];a==="."||a==="..";)a===".."&&i.pop(),r.shift(),a=r[0];return i.join("/")+"/"+r.join("/")},extend:function(t,e){if(e)for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r]);return t},defaults:function(t,e){if(e)for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t},extendWithPropList:function(t,e,r){if(e)for(var i=0;i<r.length;i++){var a=r[i];t[a]=e[a]}return t},defaultsWithPropList:function(t,e,r){if(e)for(var i=0;i<r.length;i++){var a=r[i];t[a]==null&&(t[a]=e[a])}return t},each:function(t,e,r){if(t&&e)if(t.forEach&&t.forEach===yu)t.forEach(e,r);else if(t.length===+t.length)for(var i=0,a=t.length;i<a;i++)e.call(r,t[i],i,t);else for(var n in t)t.hasOwnProperty(n)&&e.call(r,t[n],n,t)},isObject:function(t){return t===Object(t)},isArray:function(t){return Array.isArray(t)},isArrayLike:function(t){return t?t.length===+t.length:!1},clone:function(t){if(ct.isObject(t)){if(ct.isArray(t))return t.slice();if(ct.isArrayLike(t)){for(var e=new t.constructor(t.length),r=0;r<t.length;r++)e[r]=t[r];return e}else return ct.extend({},t)}else return t}},At=function(){this.__uid__=ct.genGUID()};At.__initializers__=[function(t){ct.extend(this,t)}];ct.extend(At,mu);ct.extend(At.prototype,Ki);var Rr=1e-6,Et=Array,ke=Math.random,y={};y.create=function(){var t=new Et(3);return t[0]=0,t[1]=0,t[2]=0,t};y.clone=function(t){var e=new Et(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e};y.fromValues=function(t,e,r){var i=new Et(3);return i[0]=t,i[1]=e,i[2]=r,i};y.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t};y.set=function(t,e,r,i){return t[0]=e,t[1]=r,t[2]=i,t};y.add=function(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t};y.subtract=function(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t};y.sub=y.subtract;y.multiply=function(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t};y.mul=y.multiply;y.divide=function(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t};y.div=y.divide;y.min=function(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t};y.max=function(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t};y.scale=function(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t};y.scaleAndAdd=function(t,e,r,i){return t[0]=e[0]+r[0]*i,t[1]=e[1]+r[1]*i,t[2]=e[2]+r[2]*i,t};y.distance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1],a=e[2]-t[2];return Math.sqrt(r*r+i*i+a*a)};y.dist=y.distance;y.squaredDistance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1],a=e[2]-t[2];return r*r+i*i+a*a};y.sqrDist=y.squaredDistance;y.length=function(t){var e=t[0],r=t[1],i=t[2];return Math.sqrt(e*e+r*r+i*i)};y.len=y.length;y.squaredLength=function(t){var e=t[0],r=t[1],i=t[2];return e*e+r*r+i*i};y.sqrLen=y.squaredLength;y.negate=function(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t};y.inverse=function(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t};y.normalize=function(t,e){var r=e[0],i=e[1],a=e[2],n=r*r+i*i+a*a;return n>0&&(n=1/Math.sqrt(n),t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n),t};y.dot=function(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]};y.cross=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=r[0],s=r[1],u=r[2];return t[0]=a*u-n*s,t[1]=n*o-i*u,t[2]=i*s-a*o,t};y.lerp=function(t,e,r,i){var a=e[0],n=e[1],o=e[2];return t[0]=a+i*(r[0]-a),t[1]=n+i*(r[1]-n),t[2]=o+i*(r[2]-o),t};y.random=function(t,e){e=e||1;var r=ke()*2*Math.PI,i=ke()*2-1,a=Math.sqrt(1-i*i)*e;return t[0]=Math.cos(r)*a,t[1]=Math.sin(r)*a,t[2]=i*e,t};y.transformMat4=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=r[3]*i+r[7]*a+r[11]*n+r[15];return o=o||1,t[0]=(r[0]*i+r[4]*a+r[8]*n+r[12])/o,t[1]=(r[1]*i+r[5]*a+r[9]*n+r[13])/o,t[2]=(r[2]*i+r[6]*a+r[10]*n+r[14])/o,t};y.transformMat3=function(t,e,r){var i=e[0],a=e[1],n=e[2];return t[0]=i*r[0]+a*r[3]+n*r[6],t[1]=i*r[1]+a*r[4]+n*r[7],t[2]=i*r[2]+a*r[5]+n*r[8],t};y.transformQuat=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=r[0],s=r[1],u=r[2],l=r[3],h=l*i+s*n-u*a,c=l*a+u*i-o*n,d=l*n+o*a-s*i,f=-o*i-s*a-u*n;return t[0]=h*l+f*-o+c*-u-d*-s,t[1]=c*l+f*-s+d*-o-h*-u,t[2]=d*l+f*-u+h*-s-c*-o,t};y.rotateX=function(t,e,r,i){var a=[],n=[];return a[0]=e[0]-r[0],a[1]=e[1]-r[1],a[2]=e[2]-r[2],n[0]=a[0],n[1]=a[1]*Math.cos(i)-a[2]*Math.sin(i),n[2]=a[1]*Math.sin(i)+a[2]*Math.cos(i),t[0]=n[0]+r[0],t[1]=n[1]+r[1],t[2]=n[2]+r[2],t};y.rotateY=function(t,e,r,i){var a=[],n=[];return a[0]=e[0]-r[0],a[1]=e[1]-r[1],a[2]=e[2]-r[2],n[0]=a[2]*Math.sin(i)+a[0]*Math.cos(i),n[1]=a[1],n[2]=a[2]*Math.cos(i)-a[0]*Math.sin(i),t[0]=n[0]+r[0],t[1]=n[1]+r[1],t[2]=n[2]+r[2],t};y.rotateZ=function(t,e,r,i){var a=[],n=[];return a[0]=e[0]-r[0],a[1]=e[1]-r[1],a[2]=e[2]-r[2],n[0]=a[0]*Math.cos(i)-a[1]*Math.sin(i),n[1]=a[0]*Math.sin(i)+a[1]*Math.cos(i),n[2]=a[2],t[0]=n[0]+r[0],t[1]=n[1]+r[1],t[2]=n[2]+r[2],t};y.forEach=(function(){var t=y.create();return function(e,r,i,a,n,o){var s,u;for(r||(r=3),i||(i=0),a?u=Math.min(a*r+i,e.length):u=e.length,s=i;s<u;s+=r)t[0]=e[s],t[1]=e[s+1],t[2]=e[s+2],n(t,t,o),e[s]=t[0],e[s+1]=t[1],e[s+2]=t[2];return e}})();y.angle=function(t,e){var r=y.fromValues(t[0],t[1],t[2]),i=y.fromValues(e[0],e[1],e[2]);y.normalize(r,r),y.normalize(i,i);var a=y.dot(r,i);return a>1?0:Math.acos(a)};var S=function(t,e,r){t=t||0,e=e||0,r=r||0,this.array=y.fromValues(t,e,r),this._dirty=!0};S.prototype={constructor:S,add:function(t){return y.add(this.array,this.array,t.array),this._dirty=!0,this},set:function(t,e,r){return this.array[0]=t,this.array[1]=e,this.array[2]=r,this._dirty=!0,this},setArray:function(t){return this.array[0]=t[0],this.array[1]=t[1],this.array[2]=t[2],this._dirty=!0,this},clone:function(){return new S(this.x,this.y,this.z)},copy:function(t){return y.copy(this.array,t.array),this._dirty=!0,this},cross:function(t,e){return y.cross(this.array,t.array,e.array),this._dirty=!0,this},dist:function(t){return y.dist(this.array,t.array)},distance:function(t){return y.distance(this.array,t.array)},div:function(t){return y.div(this.array,this.array,t.array),this._dirty=!0,this},divide:function(t){return y.divide(this.array,this.array,t.array),this._dirty=!0,this},dot:function(t){return y.dot(this.array,t.array)},len:function(){return y.len(this.array)},length:function(){return y.length(this.array)},lerp:function(t,e,r){return y.lerp(this.array,t.array,e.array,r),this._dirty=!0,this},min:function(t){return y.min(this.array,this.array,t.array),this._dirty=!0,this},max:function(t){return y.max(this.array,this.array,t.array),this._dirty=!0,this},mul:function(t){return y.mul(this.array,this.array,t.array),this._dirty=!0,this},multiply:function(t){return y.multiply(this.array,this.array,t.array),this._dirty=!0,this},negate:function(){return y.negate(this.array,this.array),this._dirty=!0,this},normalize:function(){return y.normalize(this.array,this.array),this._dirty=!0,this},random:function(t){return y.random(this.array,t),this._dirty=!0,this},scale:function(t){return y.scale(this.array,this.array,t),this._dirty=!0,this},scaleAndAdd:function(t,e){return y.scaleAndAdd(this.array,this.array,t.array,e),this._dirty=!0,this},sqrDist:function(t){return y.sqrDist(this.array,t.array)},squaredDistance:function(t){return y.squaredDistance(this.array,t.array)},sqrLen:function(){return y.sqrLen(this.array)},squaredLength:function(){return y.squaredLength(this.array)},sub:function(t){return y.sub(this.array,this.array,t.array),this._dirty=!0,this},subtract:function(t){return y.subtract(this.array,this.array,t.array),this._dirty=!0,this},transformMat3:function(t){return y.transformMat3(this.array,this.array,t.array),this._dirty=!0,this},transformMat4:function(t){return y.transformMat4(this.array,this.array,t.array),this._dirty=!0,this},transformQuat:function(t){return y.transformQuat(this.array,this.array,t.array),this._dirty=!0,this},applyProjection:function(t){var e=this.array;if(t=t.array,t[15]===0){var r=-1/e[2];e[0]=t[0]*e[0]*r,e[1]=t[5]*e[1]*r,e[2]=(t[10]*e[2]+t[14])*r}else e[0]=t[0]*e[0]+t[12],e[1]=t[5]*e[1]+t[13],e[2]=t[10]*e[2]+t[14];return this._dirty=!0,this},eulerFromQuat:function(t,e){S.eulerFromQuat(this,t,e)},eulerFromMat3:function(t,e){S.eulerFromMat3(this,t,e)},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};var br=Object.defineProperty;if(br){var si=S.prototype;br(si,"x",{get:function(){return this.array[0]},set:function(t){this.array[0]=t,this._dirty=!0}}),br(si,"y",{get:function(){return this.array[1]},set:function(t){this.array[1]=t,this._dirty=!0}}),br(si,"z",{get:function(){return this.array[2]},set:function(t){this.array[2]=t,this._dirty=!0}})}S.add=function(t,e,r){return y.add(t.array,e.array,r.array),t._dirty=!0,t};S.set=function(t,e,r,i){y.set(t.array,e,r,i),t._dirty=!0};S.copy=function(t,e){return y.copy(t.array,e.array),t._dirty=!0,t};S.cross=function(t,e,r){return y.cross(t.array,e.array,r.array),t._dirty=!0,t};S.dist=function(t,e){return y.distance(t.array,e.array)};S.distance=S.dist;S.div=function(t,e,r){return y.divide(t.array,e.array,r.array),t._dirty=!0,t};S.divide=S.div;S.dot=function(t,e){return y.dot(t.array,e.array)};S.len=function(t){return y.length(t.array)};S.lerp=function(t,e,r,i){return y.lerp(t.array,e.array,r.array,i),t._dirty=!0,t};S.min=function(t,e,r){return y.min(t.array,e.array,r.array),t._dirty=!0,t};S.max=function(t,e,r){return y.max(t.array,e.array,r.array),t._dirty=!0,t};S.mul=function(t,e,r){return y.multiply(t.array,e.array,r.array),t._dirty=!0,t};S.multiply=S.mul;S.negate=function(t,e){return y.negate(t.array,e.array),t._dirty=!0,t};S.normalize=function(t,e){return y.normalize(t.array,e.array),t._dirty=!0,t};S.random=function(t,e){return y.random(t.array,e),t._dirty=!0,t};S.scale=function(t,e,r){return y.scale(t.array,e.array,r),t._dirty=!0,t};S.scaleAndAdd=function(t,e,r,i){return y.scaleAndAdd(t.array,e.array,r.array,i),t._dirty=!0,t};S.sqrDist=function(t,e){return y.sqrDist(t.array,e.array)};S.squaredDistance=S.sqrDist;S.sqrLen=function(t){return y.sqrLen(t.array)};S.squaredLength=S.sqrLen;S.sub=function(t,e,r){return y.subtract(t.array,e.array,r.array),t._dirty=!0,t};S.subtract=S.sub;S.transformMat3=function(t,e,r){return y.transformMat3(t.array,e.array,r.array),t._dirty=!0,t};S.transformMat4=function(t,e,r){return y.transformMat4(t.array,e.array,r.array),t._dirty=!0,t};S.transformQuat=function(t,e,r){return y.transformQuat(t.array,e.array,r.array),t._dirty=!0,t};function zt(t,e,r){return t<e?e:t>r?r:t}var et=Math.atan2,Ht=Math.asin,Pe=Math.abs;S.eulerFromQuat=function(t,e,d){t._dirty=!0,e=e.array;var i=t.array,a=e[0],n=e[1],o=e[2],s=e[3],u=a*a,l=n*n,h=o*o,c=s*s,d=(d||"XYZ").toUpperCase();switch(d){case"XYZ":i[0]=et(2*(a*s-n*o),c-u-l+h),i[1]=Ht(zt(2*(a*o+n*s),-1,1)),i[2]=et(2*(o*s-a*n),c+u-l-h);break;case"YXZ":i[0]=Ht(zt(2*(a*s-n*o),-1,1)),i[1]=et(2*(a*o+n*s),c-u-l+h),i[2]=et(2*(a*n+o*s),c-u+l-h);break;case"ZXY":i[0]=Ht(zt(2*(a*s+n*o),-1,1)),i[1]=et(2*(n*s-o*a),c-u-l+h),i[2]=et(2*(o*s-a*n),c-u+l-h);break;case"ZYX":i[0]=et(2*(a*s+o*n),c-u-l+h),i[1]=Ht(zt(2*(n*s-a*o),-1,1)),i[2]=et(2*(a*n+o*s),c+u-l-h);break;case"YZX":i[0]=et(2*(a*s-o*n),c-u+l-h),i[1]=et(2*(n*s-a*o),c+u-l-h),i[2]=Ht(zt(2*(a*n+o*s),-1,1));break;case"XZY":i[0]=et(2*(a*s+n*o),c-u+l-h),i[1]=et(2*(a*o+n*s),c+u-l-h),i[2]=Ht(zt(2*(o*s-a*n),-1,1));break;default:console.warn("Unkown order: "+d)}return t};S.eulerFromMat3=function(t,e,p){var i=e.array,a=i[0],n=i[3],o=i[6],s=i[1],u=i[4],l=i[7],h=i[2],c=i[5],d=i[8],f=t.array,p=(p||"XYZ").toUpperCase();switch(p){case"XYZ":f[1]=Ht(zt(o,-1,1)),Pe(o)<.99999?(f[0]=et(-l,d),f[2]=et(-n,a)):(f[0]=et(c,u),f[2]=0);break;case"YXZ":f[0]=Ht(-zt(l,-1,1)),Pe(l)<.99999?(f[1]=et(o,d),f[2]=et(s,u)):(f[1]=et(-h,a),f[2]=0);break;case"ZXY":f[0]=Ht(zt(c,-1,1)),Pe(c)<.99999?(f[1]=et(-h,d),f[2]=et(-n,u)):(f[1]=0,f[2]=et(s,a));break;case"ZYX":f[1]=Ht(-zt(h,-1,1)),Pe(h)<.99999?(f[0]=et(c,d),f[2]=et(s,a)):(f[0]=0,f[2]=et(-n,u));break;case"YZX":f[2]=Ht(zt(s,-1,1)),Pe(s)<.99999?(f[0]=et(-l,u),f[1]=et(-h,a)):(f[0]=0,f[1]=et(o,d));break;case"XZY":f[2]=Ht(-zt(n,-1,1)),Pe(n)<.99999?(f[0]=et(c,u),f[1]=et(o,a)):(f[0]=et(-l,d),f[1]=0);break;default:console.warn("Unkown order: "+p)}return t._dirty=!0,t};Object.defineProperties(S,{POSITIVE_X:{get:function(){return new S(1,0,0)}},NEGATIVE_X:{get:function(){return new S(-1,0,0)}},POSITIVE_Y:{get:function(){return new S(0,1,0)}},NEGATIVE_Y:{get:function(){return new S(0,-1,0)}},POSITIVE_Z:{get:function(){return new S(0,0,1)}},NEGATIVE_Z:{get:function(){return new S(0,0,-1)}},UP:{get:function(){return new S(0,1,0)}},ZERO:{get:function(){return new S}}});var C={};C.create=function(){var t=new Et(4);return t[0]=0,t[1]=0,t[2]=0,t[3]=0,t};C.clone=function(t){var e=new Et(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e};C.fromValues=function(t,e,r,i){var a=new Et(4);return a[0]=t,a[1]=e,a[2]=r,a[3]=i,a};C.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t};C.set=function(t,e,r,i,a){return t[0]=e,t[1]=r,t[2]=i,t[3]=a,t};C.add=function(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t};C.subtract=function(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t};C.sub=C.subtract;C.multiply=function(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t[3]=e[3]*r[3],t};C.mul=C.multiply;C.divide=function(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t[3]=e[3]/r[3],t};C.div=C.divide;C.min=function(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t[3]=Math.min(e[3],r[3]),t};C.max=function(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t[3]=Math.max(e[3],r[3]),t};C.scale=function(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t};C.scaleAndAdd=function(t,e,r,i){return t[0]=e[0]+r[0]*i,t[1]=e[1]+r[1]*i,t[2]=e[2]+r[2]*i,t[3]=e[3]+r[3]*i,t};C.distance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1],a=e[2]-t[2],n=e[3]-t[3];return Math.sqrt(r*r+i*i+a*a+n*n)};C.dist=C.distance;C.squaredDistance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1],a=e[2]-t[2],n=e[3]-t[3];return r*r+i*i+a*a+n*n};C.sqrDist=C.squaredDistance;C.length=function(t){var e=t[0],r=t[1],i=t[2],a=t[3];return Math.sqrt(e*e+r*r+i*i+a*a)};C.len=C.length;C.squaredLength=function(t){var e=t[0],r=t[1],i=t[2],a=t[3];return e*e+r*r+i*i+a*a};C.sqrLen=C.squaredLength;C.negate=function(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=-e[3],t};C.inverse=function(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t[3]=1/e[3],t};C.normalize=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=r*r+i*i+a*a+n*n;return o>0&&(o=1/Math.sqrt(o),t[0]=e[0]*o,t[1]=e[1]*o,t[2]=e[2]*o,t[3]=e[3]*o),t};C.dot=function(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]};C.lerp=function(t,e,r,i){var a=e[0],n=e[1],o=e[2],s=e[3];return t[0]=a+i*(r[0]-a),t[1]=n+i*(r[1]-n),t[2]=o+i*(r[2]-o),t[3]=s+i*(r[3]-s),t};C.random=function(t,e){return e=e||1,t[0]=ke(),t[1]=ke(),t[2]=ke(),t[3]=ke(),C.normalize(t,t),C.scale(t,t,e),t};C.transformMat4=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3];return t[0]=r[0]*i+r[4]*a+r[8]*n+r[12]*o,t[1]=r[1]*i+r[5]*a+r[9]*n+r[13]*o,t[2]=r[2]*i+r[6]*a+r[10]*n+r[14]*o,t[3]=r[3]*i+r[7]*a+r[11]*n+r[15]*o,t};C.transformQuat=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=r[0],s=r[1],u=r[2],l=r[3],h=l*i+s*n-u*a,c=l*a+u*i-o*n,d=l*n+o*a-s*i,f=-o*i-s*a-u*n;return t[0]=h*l+f*-o+c*-u-d*-s,t[1]=c*l+f*-s+d*-o-h*-u,t[2]=d*l+f*-u+h*-s-c*-o,t};C.forEach=(function(){var t=C.create();return function(e,r,i,a,n,o){var s,u;for(r||(r=4),i||(i=0),a?u=Math.min(a*r+i,e.length):u=e.length,s=i;s<u;s+=r)t[0]=e[s],t[1]=e[s+1],t[2]=e[s+2],t[3]=e[s+3],n(t,t,o),e[s]=t[0],e[s+1]=t[1],e[s+2]=t[2],e[s+3]=t[3];return e}})();var V={};V.create=function(){var t=new Et(9);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t};V.fromMat4=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[4],t[4]=e[5],t[5]=e[6],t[6]=e[8],t[7]=e[9],t[8]=e[10],t};V.clone=function(t){var e=new Et(9);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e};V.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t};V.identity=function(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1,t};V.transpose=function(t,e){if(t===e){var r=e[1],i=e[2],a=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=i,t[7]=a}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t};V.invert=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=e[6],l=e[7],h=e[8],c=h*o-s*l,d=-h*n+s*u,f=l*n-o*u,p=r*c+i*d+a*f;return p?(p=1/p,t[0]=c*p,t[1]=(-h*i+a*l)*p,t[2]=(s*i-a*o)*p,t[3]=d*p,t[4]=(h*r-a*u)*p,t[5]=(-s*r+a*n)*p,t[6]=f*p,t[7]=(-l*r+i*u)*p,t[8]=(o*r-i*n)*p,t):null};V.adjoint=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=e[6],l=e[7],h=e[8];return t[0]=o*h-s*l,t[1]=a*l-i*h,t[2]=i*s-a*o,t[3]=s*u-n*h,t[4]=r*h-a*u,t[5]=a*n-r*s,t[6]=n*l-o*u,t[7]=i*u-r*l,t[8]=r*o-i*n,t};V.determinant=function(t){var e=t[0],r=t[1],i=t[2],a=t[3],n=t[4],o=t[5],s=t[6],u=t[7],l=t[8];return e*(l*n-o*u)+r*(-l*a+o*s)+i*(u*a-n*s)};V.multiply=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=e[6],h=e[7],c=e[8],d=r[0],f=r[1],p=r[2],m=r[3],_=r[4],g=r[5],x=r[6],T=r[7],v=r[8];return t[0]=d*i+f*o+p*l,t[1]=d*a+f*s+p*h,t[2]=d*n+f*u+p*c,t[3]=m*i+_*o+g*l,t[4]=m*a+_*s+g*h,t[5]=m*n+_*u+g*c,t[6]=x*i+T*o+v*l,t[7]=x*a+T*s+v*h,t[8]=x*n+T*u+v*c,t};V.mul=V.multiply;V.translate=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=e[6],h=e[7],c=e[8],d=r[0],f=r[1];return t[0]=i,t[1]=a,t[2]=n,t[3]=o,t[4]=s,t[5]=u,t[6]=d*i+f*o+l,t[7]=d*a+f*s+h,t[8]=d*n+f*u+c,t};V.rotate=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=e[6],h=e[7],c=e[8],d=Math.sin(r),f=Math.cos(r);return t[0]=f*i+d*o,t[1]=f*a+d*s,t[2]=f*n+d*u,t[3]=f*o-d*i,t[4]=f*s-d*a,t[5]=f*u-d*n,t[6]=l,t[7]=h,t[8]=c,t};V.scale=function(t,e,r){var i=r[0],a=r[1];return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=a*e[3],t[4]=a*e[4],t[5]=a*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t};V.fromMat2d=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=0,t[3]=e[2],t[4]=e[3],t[5]=0,t[6]=e[4],t[7]=e[5],t[8]=1,t};V.fromQuat=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=r+r,s=i+i,u=a+a,l=r*o,h=i*o,c=i*s,d=a*o,f=a*s,p=a*u,m=n*o,_=n*s,g=n*u;return t[0]=1-c-p,t[3]=h-g,t[6]=d+_,t[1]=h+g,t[4]=1-l-p,t[7]=f-m,t[2]=d-_,t[5]=f+m,t[8]=1-l-c,t};V.normalFromMat4=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=e[6],l=e[7],h=e[8],c=e[9],d=e[10],f=e[11],p=e[12],m=e[13],_=e[14],g=e[15],x=r*s-i*o,T=r*u-a*o,v=r*l-n*o,w=i*u-a*s,b=i*l-n*s,L=a*l-n*u,A=h*m-c*p,P=h*_-d*p,H=h*g-f*p,O=c*_-d*m,z=c*g-f*m,k=d*g-f*_,F=x*k-T*z+v*O+w*H-b*P+L*A;return F?(F=1/F,t[0]=(s*k-u*z+l*O)*F,t[1]=(u*H-o*k-l*P)*F,t[2]=(o*z-s*H+l*A)*F,t[3]=(a*z-i*k-n*O)*F,t[4]=(r*k-a*H+n*P)*F,t[5]=(i*H-r*z-n*A)*F,t[6]=(m*L-_*b+g*w)*F,t[7]=(_*v-p*L-g*T)*F,t[8]=(p*b-m*v+g*x)*F,t):null};V.frob=function(t){return Math.sqrt(Math.pow(t[0],2)+Math.pow(t[1],2)+Math.pow(t[2],2)+Math.pow(t[3],2)+Math.pow(t[4],2)+Math.pow(t[5],2)+Math.pow(t[6],2)+Math.pow(t[7],2)+Math.pow(t[8],2))};var B={};B.create=function(){var t=new Et(4);return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t};B.rotationTo=(function(){var t=y.create(),e=y.fromValues(1,0,0),r=y.fromValues(0,1,0);return function(i,a,n){var o=y.dot(a,n);return o<-.999999?(y.cross(t,e,a),y.length(t)<1e-6&&y.cross(t,r,a),y.normalize(t,t),B.setAxisAngle(i,t,Math.PI),i):o>.999999?(i[0]=0,i[1]=0,i[2]=0,i[3]=1,i):(y.cross(t,a,n),i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=1+o,B.normalize(i,i))}})();B.setAxes=(function(){var t=V.create();return function(e,r,i,a){return t[0]=i[0],t[3]=i[1],t[6]=i[2],t[1]=a[0],t[4]=a[1],t[7]=a[2],t[2]=-r[0],t[5]=-r[1],t[8]=-r[2],B.normalize(e,B.fromMat3(e,t))}})();B.clone=C.clone;B.fromValues=C.fromValues;B.copy=C.copy;B.set=C.set;B.identity=function(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t};B.setAxisAngle=function(t,e,r){r=r*.5;var i=Math.sin(r);return t[0]=i*e[0],t[1]=i*e[1],t[2]=i*e[2],t[3]=Math.cos(r),t};B.add=C.add;B.multiply=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=r[0],u=r[1],l=r[2],h=r[3];return t[0]=i*h+o*s+a*l-n*u,t[1]=a*h+o*u+n*s-i*l,t[2]=n*h+o*l+i*u-a*s,t[3]=o*h-i*s-a*u-n*l,t};B.mul=B.multiply;B.scale=C.scale;B.rotateX=function(t,e,r){r*=.5;var i=e[0],a=e[1],n=e[2],o=e[3],s=Math.sin(r),u=Math.cos(r);return t[0]=i*u+o*s,t[1]=a*u+n*s,t[2]=n*u-a*s,t[3]=o*u-i*s,t};B.rotateY=function(t,e,r){r*=.5;var i=e[0],a=e[1],n=e[2],o=e[3],s=Math.sin(r),u=Math.cos(r);return t[0]=i*u-n*s,t[1]=a*u+o*s,t[2]=n*u+i*s,t[3]=o*u-a*s,t};B.rotateZ=function(t,e,r){r*=.5;var i=e[0],a=e[1],n=e[2],o=e[3],s=Math.sin(r),u=Math.cos(r);return t[0]=i*u+a*s,t[1]=a*u-i*s,t[2]=n*u+o*s,t[3]=o*u-n*s,t};B.calculateW=function(t,e){var r=e[0],i=e[1],a=e[2];return t[0]=r,t[1]=i,t[2]=a,t[3]=Math.sqrt(Math.abs(1-r*r-i*i-a*a)),t};B.dot=C.dot;B.lerp=C.lerp;B.slerp=function(t,e,r,i){var a=e[0],n=e[1],o=e[2],s=e[3],u=r[0],l=r[1],h=r[2],c=r[3],d,f,p,m,_;return f=a*u+n*l+o*h+s*c,f<0&&(f=-f,u=-u,l=-l,h=-h,c=-c),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),m=Math.sin((1-i)*d)/p,_=Math.sin(i*d)/p):(m=1-i,_=i),t[0]=m*a+_*u,t[1]=m*n+_*l,t[2]=m*o+_*h,t[3]=m*s+_*c,t};B.invert=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=r*r+i*i+a*a+n*n,s=o?1/o:0;return t[0]=-r*s,t[1]=-i*s,t[2]=-a*s,t[3]=n*s,t};B.conjugate=function(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t};B.length=C.length;B.len=B.length;B.squaredLength=C.squaredLength;B.sqrLen=B.squaredLength;B.normalize=C.normalize;B.fromMat3=function(t,e){var r=e[0]+e[4]+e[8],i;if(r>0)i=Math.sqrt(r+1),t[3]=.5*i,i=.5/i,t[0]=(e[5]-e[7])*i,t[1]=(e[6]-e[2])*i,t[2]=(e[1]-e[3])*i;else{var a=0;e[4]>e[0]&&(a=1),e[8]>e[a*3+a]&&(a=2);var n=(a+1)%3,o=(a+2)%3;i=Math.sqrt(e[a*3+a]-e[n*3+n]-e[o*3+o]+1),t[a]=.5*i,i=.5/i,t[3]=(e[n*3+o]-e[o*3+n])*i,t[n]=(e[n*3+a]+e[a*3+n])*i,t[o]=(e[o*3+a]+e[a*3+o])*i}return t};var tt=function(t,e,r,i){t=t||0,e=e||0,r=r||0,i=i===void 0?1:i,this.array=B.fromValues(t,e,r,i),this._dirty=!0};tt.prototype={constructor:tt,add:function(t){return B.add(this.array,this.array,t.array),this._dirty=!0,this},calculateW:function(){return B.calculateW(this.array,this.array),this._dirty=!0,this},set:function(t,e,r,i){return this.array[0]=t,this.array[1]=e,this.array[2]=r,this.array[3]=i,this._dirty=!0,this},setArray:function(t){return this.array[0]=t[0],this.array[1]=t[1],this.array[2]=t[2],this.array[3]=t[3],this._dirty=!0,this},clone:function(){return new tt(this.x,this.y,this.z,this.w)},conjugate:function(){return B.conjugate(this.array,this.array),this._dirty=!0,this},copy:function(t){return B.copy(this.array,t.array),this._dirty=!0,this},dot:function(t){return B.dot(this.array,t.array)},fromMat3:function(t){return B.fromMat3(this.array,t.array),this._dirty=!0,this},fromMat4:(function(){var t=V.create();return function(e){return V.fromMat4(t,e.array),V.transpose(t,t),B.fromMat3(this.array,t),this._dirty=!0,this}})(),identity:function(){return B.identity(this.array),this._dirty=!0,this},invert:function(){return B.invert(this.array,this.array),this._dirty=!0,this},len:function(){return B.len(this.array)},length:function(){return B.length(this.array)},lerp:function(t,e,r){return B.lerp(this.array,t.array,e.array,r),this._dirty=!0,this},mul:function(t){return B.mul(this.array,this.array,t.array),this._dirty=!0,this},mulLeft:function(t){return B.multiply(this.array,t.array,this.array),this._dirty=!0,this},multiply:function(t){return B.multiply(this.array,this.array,t.array),this._dirty=!0,this},multiplyLeft:function(t){return B.multiply(this.array,t.array,this.array),this._dirty=!0,this},normalize:function(){return B.normalize(this.array,this.array),this._dirty=!0,this},rotateX:function(t){return B.rotateX(this.array,this.array,t),this._dirty=!0,this},rotateY:function(t){return B.rotateY(this.array,this.array,t),this._dirty=!0,this},rotateZ:function(t){return B.rotateZ(this.array,this.array,t),this._dirty=!0,this},rotationTo:function(t,e){return B.rotationTo(this.array,t.array,e.array),this._dirty=!0,this},setAxes:function(t,e,r){return B.setAxes(this.array,t.array,e.array,r.array),this._dirty=!0,this},setAxisAngle:function(t,e){return B.setAxisAngle(this.array,t.array,e),this._dirty=!0,this},slerp:function(t,e,r){return B.slerp(this.array,t.array,e.array,r),this._dirty=!0,this},sqrLen:function(){return B.sqrLen(this.array)},squaredLength:function(){return B.squaredLength(this.array)},fromEuler:function(t,e){return tt.fromEuler(this,t,e)},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};var tr=Object.defineProperty;if(tr){var wr=tt.prototype;tr(wr,"x",{get:function(){return this.array[0]},set:function(t){this.array[0]=t,this._dirty=!0}}),tr(wr,"y",{get:function(){return this.array[1]},set:function(t){this.array[1]=t,this._dirty=!0}}),tr(wr,"z",{get:function(){return this.array[2]},set:function(t){this.array[2]=t,this._dirty=!0}}),tr(wr,"w",{get:function(){return this.array[3]},set:function(t){this.array[3]=t,this._dirty=!0}})}tt.add=function(t,e,r){return B.add(t.array,e.array,r.array),t._dirty=!0,t};tt.set=function(t,e,r,i,a){B.set(t.array,e,r,i,a),t._dirty=!0};tt.copy=function(t,e){return B.copy(t.array,e.array),t._dirty=!0,t};tt.calculateW=function(t,e){return B.calculateW(t.array,e.array),t._dirty=!0,t};tt.conjugate=function(t,e){return B.conjugate(t.array,e.array),t._dirty=!0,t};tt.identity=function(t){return B.identity(t.array),t._dirty=!0,t};tt.invert=function(t,e){return B.invert(t.array,e.array),t._dirty=!0,t};tt.dot=function(t,e){return B.dot(t.array,e.array)};tt.len=function(t){return B.length(t.array)};tt.lerp=function(t,e,r,i){return B.lerp(t.array,e.array,r.array,i),t._dirty=!0,t};tt.slerp=function(t,e,r,i){return B.slerp(t.array,e.array,r.array,i),t._dirty=!0,t};tt.mul=function(t,e,r){return B.multiply(t.array,e.array,r.array),t._dirty=!0,t};tt.multiply=tt.mul;tt.rotateX=function(t,e,r){return B.rotateX(t.array,e.array,r),t._dirty=!0,t};tt.rotateY=function(t,e,r){return B.rotateY(t.array,e.array,r),t._dirty=!0,t};tt.rotateZ=function(t,e,r){return B.rotateZ(t.array,e.array,r),t._dirty=!0,t};tt.setAxisAngle=function(t,e,r){return B.setAxisAngle(t.array,e.array,r),t._dirty=!0,t};tt.normalize=function(t,e){return B.normalize(t.array,e.array),t._dirty=!0,t};tt.sqrLen=function(t){return B.sqrLen(t.array)};tt.squaredLength=tt.sqrLen;tt.fromMat3=function(t,e){return B.fromMat3(t.array,e.array),t._dirty=!0,t};tt.setAxes=function(t,e,r,i){return B.setAxes(t.array,e.array,r.array,i.array),t._dirty=!0,t};tt.rotationTo=function(t,e,r){return B.rotationTo(t.array,e.array,r.array),t._dirty=!0,t};tt.fromEuler=function(t,e,h){t._dirty=!0,e=e.array;var i=t.array,a=Math.cos(e[0]/2),n=Math.cos(e[1]/2),o=Math.cos(e[2]/2),s=Math.sin(e[0]/2),u=Math.sin(e[1]/2),l=Math.sin(e[2]/2),h=(h||"XYZ").toUpperCase();switch(h){case"XYZ":i[0]=s*n*o+a*u*l,i[1]=a*u*o-s*n*l,i[2]=a*n*l+s*u*o,i[3]=a*n*o-s*u*l;break;case"YXZ":i[0]=s*n*o+a*u*l,i[1]=a*u*o-s*n*l,i[2]=a*n*l-s*u*o,i[3]=a*n*o+s*u*l;break;case"ZXY":i[0]=s*n*o-a*u*l,i[1]=a*u*o+s*n*l,i[2]=a*n*l+s*u*o,i[3]=a*n*o-s*u*l;break;case"ZYX":i[0]=s*n*o-a*u*l,i[1]=a*u*o+s*n*l,i[2]=a*n*l-s*u*o,i[3]=a*n*o+s*u*l;break;case"YZX":i[0]=s*n*o+a*u*l,i[1]=a*u*o+s*n*l,i[2]=a*n*l-s*u*o,i[3]=a*n*o-s*u*l;break;case"XZY":i[0]=s*n*o-a*u*l,i[1]=a*u*o-s*n*l,i[2]=a*n*l+s*u*o,i[3]=a*n*o+s*u*l;break}};var D={};D.create=function(){var t=new Et(16);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t};D.clone=function(t){var e=new Et(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e};D.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t};D.identity=function(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t};D.transpose=function(t,e){if(t===e){var r=e[1],i=e[2],a=e[3],n=e[6],o=e[7],s=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=i,t[9]=n,t[11]=e[14],t[12]=a,t[13]=o,t[14]=s}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t};D.invert=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=e[6],l=e[7],h=e[8],c=e[9],d=e[10],f=e[11],p=e[12],m=e[13],_=e[14],g=e[15],x=r*s-i*o,T=r*u-a*o,v=r*l-n*o,w=i*u-a*s,b=i*l-n*s,L=a*l-n*u,A=h*m-c*p,P=h*_-d*p,H=h*g-f*p,O=c*_-d*m,z=c*g-f*m,k=d*g-f*_,F=x*k-T*z+v*O+w*H-b*P+L*A;return F?(F=1/F,t[0]=(s*k-u*z+l*O)*F,t[1]=(a*z-i*k-n*O)*F,t[2]=(m*L-_*b+g*w)*F,t[3]=(d*b-c*L-f*w)*F,t[4]=(u*H-o*k-l*P)*F,t[5]=(r*k-a*H+n*P)*F,t[6]=(_*v-p*L-g*T)*F,t[7]=(h*L-d*v+f*T)*F,t[8]=(o*z-s*H+l*A)*F,t[9]=(i*H-r*z-n*A)*F,t[10]=(p*b-m*v+g*x)*F,t[11]=(c*v-h*b-f*x)*F,t[12]=(s*P-o*O-u*A)*F,t[13]=(r*O-i*P+a*A)*F,t[14]=(m*T-p*w-_*x)*F,t[15]=(h*w-c*T+d*x)*F,t):null};D.adjoint=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=e[6],l=e[7],h=e[8],c=e[9],d=e[10],f=e[11],p=e[12],m=e[13],_=e[14],g=e[15];return t[0]=s*(d*g-f*_)-c*(u*g-l*_)+m*(u*f-l*d),t[1]=-(i*(d*g-f*_)-c*(a*g-n*_)+m*(a*f-n*d)),t[2]=i*(u*g-l*_)-s*(a*g-n*_)+m*(a*l-n*u),t[3]=-(i*(u*f-l*d)-s*(a*f-n*d)+c*(a*l-n*u)),t[4]=-(o*(d*g-f*_)-h*(u*g-l*_)+p*(u*f-l*d)),t[5]=r*(d*g-f*_)-h*(a*g-n*_)+p*(a*f-n*d),t[6]=-(r*(u*g-l*_)-o*(a*g-n*_)+p*(a*l-n*u)),t[7]=r*(u*f-l*d)-o*(a*f-n*d)+h*(a*l-n*u),t[8]=o*(c*g-f*m)-h*(s*g-l*m)+p*(s*f-l*c),t[9]=-(r*(c*g-f*m)-h*(i*g-n*m)+p*(i*f-n*c)),t[10]=r*(s*g-l*m)-o*(i*g-n*m)+p*(i*l-n*s),t[11]=-(r*(s*f-l*c)-o*(i*f-n*c)+h*(i*l-n*s)),t[12]=-(o*(c*_-d*m)-h*(s*_-u*m)+p*(s*d-u*c)),t[13]=r*(c*_-d*m)-h*(i*_-a*m)+p*(i*d-a*c),t[14]=-(r*(s*_-u*m)-o*(i*_-a*m)+p*(i*u-a*s)),t[15]=r*(s*d-u*c)-o*(i*d-a*c)+h*(i*u-a*s),t};D.determinant=function(t){var e=t[0],r=t[1],i=t[2],a=t[3],n=t[4],o=t[5],s=t[6],u=t[7],l=t[8],h=t[9],c=t[10],d=t[11],f=t[12],p=t[13],m=t[14],_=t[15],g=e*o-r*n,x=e*s-i*n,T=e*u-a*n,v=r*s-i*o,w=r*u-a*o,b=i*u-a*s,L=l*p-h*f,A=l*m-c*f,P=l*_-d*f,H=h*m-c*p,O=h*_-d*p,z=c*_-d*m;return g*z-x*O+T*H+v*P-w*A+b*L};D.multiply=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=e[6],h=e[7],c=e[8],d=e[9],f=e[10],p=e[11],m=e[12],_=e[13],g=e[14],x=e[15],T=r[0],v=r[1],w=r[2],b=r[3];return t[0]=T*i+v*s+w*c+b*m,t[1]=T*a+v*u+w*d+b*_,t[2]=T*n+v*l+w*f+b*g,t[3]=T*o+v*h+w*p+b*x,T=r[4],v=r[5],w=r[6],b=r[7],t[4]=T*i+v*s+w*c+b*m,t[5]=T*a+v*u+w*d+b*_,t[6]=T*n+v*l+w*f+b*g,t[7]=T*o+v*h+w*p+b*x,T=r[8],v=r[9],w=r[10],b=r[11],t[8]=T*i+v*s+w*c+b*m,t[9]=T*a+v*u+w*d+b*_,t[10]=T*n+v*l+w*f+b*g,t[11]=T*o+v*h+w*p+b*x,T=r[12],v=r[13],w=r[14],b=r[15],t[12]=T*i+v*s+w*c+b*m,t[13]=T*a+v*u+w*d+b*_,t[14]=T*n+v*l+w*f+b*g,t[15]=T*o+v*h+w*p+b*x,t};D.multiplyAffine=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[4],s=e[5],u=e[6],l=e[8],h=e[9],c=e[10],d=e[12],f=e[13],p=e[14],m=r[0],_=r[1],g=r[2];return t[0]=m*i+_*o+g*l,t[1]=m*a+_*s+g*h,t[2]=m*n+_*u+g*c,m=r[4],_=r[5],g=r[6],t[4]=m*i+_*o+g*l,t[5]=m*a+_*s+g*h,t[6]=m*n+_*u+g*c,m=r[8],_=r[9],g=r[10],t[8]=m*i+_*o+g*l,t[9]=m*a+_*s+g*h,t[10]=m*n+_*u+g*c,m=r[12],_=r[13],g=r[14],t[12]=m*i+_*o+g*l+d,t[13]=m*a+_*s+g*h+f,t[14]=m*n+_*u+g*c+p,t};D.mul=D.multiply;D.mulAffine=D.multiplyAffine;D.translate=function(t,e,r){var i=r[0],a=r[1],n=r[2],o,s,u,l,h,c,d,f,p,m,_,g;return e===t?(t[12]=e[0]*i+e[4]*a+e[8]*n+e[12],t[13]=e[1]*i+e[5]*a+e[9]*n+e[13],t[14]=e[2]*i+e[6]*a+e[10]*n+e[14],t[15]=e[3]*i+e[7]*a+e[11]*n+e[15]):(o=e[0],s=e[1],u=e[2],l=e[3],h=e[4],c=e[5],d=e[6],f=e[7],p=e[8],m=e[9],_=e[10],g=e[11],t[0]=o,t[1]=s,t[2]=u,t[3]=l,t[4]=h,t[5]=c,t[6]=d,t[7]=f,t[8]=p,t[9]=m,t[10]=_,t[11]=g,t[12]=o*i+h*a+p*n+e[12],t[13]=s*i+c*a+m*n+e[13],t[14]=u*i+d*a+_*n+e[14],t[15]=l*i+f*a+g*n+e[15]),t};D.scale=function(t,e,r){var i=r[0],a=r[1],n=r[2];return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=e[3]*i,t[4]=e[4]*a,t[5]=e[5]*a,t[6]=e[6]*a,t[7]=e[7]*a,t[8]=e[8]*n,t[9]=e[9]*n,t[10]=e[10]*n,t[11]=e[11]*n,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t};D.rotate=function(t,e,r,i){var a=i[0],n=i[1],o=i[2],s=Math.sqrt(a*a+n*n+o*o),u,l,h,c,d,f,p,m,_,g,x,T,v,w,b,L,A,P,H,O,z,k,F,W;return Math.abs(s)<Rr?null:(s=1/s,a*=s,n*=s,o*=s,u=Math.sin(r),l=Math.cos(r),h=1-l,c=e[0],d=e[1],f=e[2],p=e[3],m=e[4],_=e[5],g=e[6],x=e[7],T=e[8],v=e[9],w=e[10],b=e[11],L=a*a*h+l,A=n*a*h+o*u,P=o*a*h-n*u,H=a*n*h-o*u,O=n*n*h+l,z=o*n*h+a*u,k=a*o*h+n*u,F=n*o*h-a*u,W=o*o*h+l,t[0]=c*L+m*A+T*P,t[1]=d*L+_*A+v*P,t[2]=f*L+g*A+w*P,t[3]=p*L+x*A+b*P,t[4]=c*H+m*O+T*z,t[5]=d*H+_*O+v*z,t[6]=f*H+g*O+w*z,t[7]=p*H+x*O+b*z,t[8]=c*k+m*F+T*W,t[9]=d*k+_*F+v*W,t[10]=f*k+g*F+w*W,t[11]=p*k+x*F+b*W,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)};D.rotateX=function(t,e,r){var i=Math.sin(r),a=Math.cos(r),n=e[4],o=e[5],s=e[6],u=e[7],l=e[8],h=e[9],c=e[10],d=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=n*a+l*i,t[5]=o*a+h*i,t[6]=s*a+c*i,t[7]=u*a+d*i,t[8]=l*a-n*i,t[9]=h*a-o*i,t[10]=c*a-s*i,t[11]=d*a-u*i,t};D.rotateY=function(t,e,r){var i=Math.sin(r),a=Math.cos(r),n=e[0],o=e[1],s=e[2],u=e[3],l=e[8],h=e[9],c=e[10],d=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=n*a-l*i,t[1]=o*a-h*i,t[2]=s*a-c*i,t[3]=u*a-d*i,t[8]=n*i+l*a,t[9]=o*i+h*a,t[10]=s*i+c*a,t[11]=u*i+d*a,t};D.rotateZ=function(t,e,r){var i=Math.sin(r),a=Math.cos(r),n=e[0],o=e[1],s=e[2],u=e[3],l=e[4],h=e[5],c=e[6],d=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=n*a+l*i,t[1]=o*a+h*i,t[2]=s*a+c*i,t[3]=u*a+d*i,t[4]=l*a-n*i,t[5]=h*a-o*i,t[6]=c*a-s*i,t[7]=d*a-u*i,t};D.fromRotationTranslation=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=i+i,u=a+a,l=n+n,h=i*s,c=i*u,d=i*l,f=a*u,p=a*l,m=n*l,_=o*s,g=o*u,x=o*l;return t[0]=1-(f+m),t[1]=c+x,t[2]=d-g,t[3]=0,t[4]=c-x,t[5]=1-(h+m),t[6]=p+_,t[7]=0,t[8]=d+g,t[9]=p-_,t[10]=1-(h+f),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t};D.fromQuat=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=r+r,s=i+i,u=a+a,l=r*o,h=i*o,c=i*s,d=a*o,f=a*s,p=a*u,m=n*o,_=n*s,g=n*u;return t[0]=1-c-p,t[1]=h+g,t[2]=d-_,t[3]=0,t[4]=h-g,t[5]=1-l-p,t[6]=f+m,t[7]=0,t[8]=d+_,t[9]=f-m,t[10]=1-l-c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t};D.frustum=function(t,e,r,i,a,n,o){var s=1/(r-e),u=1/(a-i),l=1/(n-o);return t[0]=n*2*s,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n*2*u,t[6]=0,t[7]=0,t[8]=(r+e)*s,t[9]=(a+i)*u,t[10]=(o+n)*l,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*n*2*l,t[15]=0,t};D.perspective=function(t,e,r,i,a){var n=1/Math.tan(e/2),o=1/(i-a);return t[0]=n/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=(a+i)*o,t[11]=-1,t[12]=0,t[13]=0,t[14]=2*a*i*o,t[15]=0,t};D.ortho=function(t,e,r,i,a,n,o){var s=1/(e-r),u=1/(i-a),l=1/(n-o);return t[0]=-2*s,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*u,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*l,t[11]=0,t[12]=(e+r)*s,t[13]=(a+i)*u,t[14]=(o+n)*l,t[15]=1,t};D.lookAt=function(t,e,r,i){var a,n,o,s,u,l,h,c,d,f,p=e[0],m=e[1],_=e[2],g=i[0],x=i[1],T=i[2],v=r[0],w=r[1],b=r[2];return Math.abs(p-v)<Rr&&Math.abs(m-w)<Rr&&Math.abs(_-b)<Rr?D.identity(t):(h=p-v,c=m-w,d=_-b,f=1/Math.sqrt(h*h+c*c+d*d),h*=f,c*=f,d*=f,a=x*d-T*c,n=T*h-g*d,o=g*c-x*h,f=Math.sqrt(a*a+n*n+o*o),f?(f=1/f,a*=f,n*=f,o*=f):(a=0,n=0,o=0),s=c*o-d*n,u=d*a-h*o,l=h*n-c*a,f=Math.sqrt(s*s+u*u+l*l),f?(f=1/f,s*=f,u*=f,l*=f):(s=0,u=0,l=0),t[0]=a,t[1]=s,t[2]=h,t[3]=0,t[4]=n,t[5]=u,t[6]=c,t[7]=0,t[8]=o,t[9]=l,t[10]=d,t[11]=0,t[12]=-(a*p+n*m+o*_),t[13]=-(s*p+u*m+l*_),t[14]=-(h*p+c*m+d*_),t[15]=1,t)};D.frob=function(t){return Math.sqrt(Math.pow(t[0],2)+Math.pow(t[1],2)+Math.pow(t[2],2)+Math.pow(t[3],2)+Math.pow(t[4],2)+Math.pow(t[5],2)+Math.pow(t[6],2)+Math.pow(t[7],2)+Math.pow(t[8],2)+Math.pow(t[9],2)+Math.pow(t[10],2)+Math.pow(t[11],2)+Math.pow(t[12],2)+Math.pow(t[13],2)+Math.pow(t[14],2)+Math.pow(t[15],2))};var I=function(){this._axisX=new S,this._axisY=new S,this._axisZ=new S,this.array=D.create(),this._dirty=!0};I.prototype={constructor:I,setArray:function(t){for(var e=0;e<this.array.length;e++)this.array[e]=t[e];return this._dirty=!0,this},adjoint:function(){return D.adjoint(this.array,this.array),this._dirty=!0,this},clone:function(){return new I().copy(this)},copy:function(t){return D.copy(this.array,t.array),this._dirty=!0,this},determinant:function(){return D.determinant(this.array)},fromQuat:function(t){return D.fromQuat(this.array,t.array),this._dirty=!0,this},fromRotationTranslation:function(t,e){return D.fromRotationTranslation(this.array,t.array,e.array),this._dirty=!0,this},fromMat2d:function(t){return I.fromMat2d(this,t),this},frustum:function(t,e,r,i,a,n){return D.frustum(this.array,t,e,r,i,a,n),this._dirty=!0,this},identity:function(){return D.identity(this.array),this._dirty=!0,this},invert:function(){return D.invert(this.array,this.array),this._dirty=!0,this},lookAt:function(t,e,r){return D.lookAt(this.array,t.array,e.array,r.array),this._dirty=!0,this},mul:function(t){return D.mul(this.array,this.array,t.array),this._dirty=!0,this},mulLeft:function(t){return D.mul(this.array,t.array,this.array),this._dirty=!0,this},multiply:function(t){return D.multiply(this.array,this.array,t.array),this._dirty=!0,this},multiplyLeft:function(t){return D.multiply(this.array,t.array,this.array),this._dirty=!0,this},ortho:function(t,e,r,i,a,n){return D.ortho(this.array,t,e,r,i,a,n),this._dirty=!0,this},perspective:function(t,e,r,i){return D.perspective(this.array,t,e,r,i),this._dirty=!0,this},rotate:function(t,e){return D.rotate(this.array,this.array,t,e.array),this._dirty=!0,this},rotateX:function(t){return D.rotateX(this.array,this.array,t),this._dirty=!0,this},rotateY:function(t){return D.rotateY(this.array,this.array,t),this._dirty=!0,this},rotateZ:function(t){return D.rotateZ(this.array,this.array,t),this._dirty=!0,this},scale:function(t){return D.scale(this.array,this.array,t.array),this._dirty=!0,this},translate:function(t){return D.translate(this.array,this.array,t.array),this._dirty=!0,this},transpose:function(){return D.transpose(this.array,this.array),this._dirty=!0,this},decomposeMatrix:(function(){var t=y.create(),e=y.create(),r=y.create(),i=V.create();return function(a,n,o){var s=this.array;y.set(t,s[0],s[1],s[2]),y.set(e,s[4],s[5],s[6]),y.set(r,s[8],s[9],s[10]);var u=y.length(t),l=y.length(e),h=y.length(r),c=this.determinant();c<0&&(u=-u),a&&a.set(u,l,h),o.set(s[12],s[13],s[14]),V.fromMat4(i,s),i[0]/=u,i[1]/=u,i[2]/=u,i[3]/=l,i[4]/=l,i[5]/=l,i[6]/=h,i[7]/=h,i[8]/=h,B.fromMat3(n.array,i),B.normalize(n.array,n.array),n._dirty=!0,o._dirty=!0}})(),toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};var Er=Object.defineProperty;if(Er){var ui=I.prototype;Er(ui,"z",{get:function(){var t=this.array;return this._axisZ.set(t[8],t[9],t[10]),this._axisZ},set:function(t){var e=this.array;t=t.array,e[8]=t[0],e[9]=t[1],e[10]=t[2],this._dirty=!0}}),Er(ui,"y",{get:function(){var t=this.array;return this._axisY.set(t[4],t[5],t[6]),this._axisY},set:function(t){var e=this.array;t=t.array,e[4]=t[0],e[5]=t[1],e[6]=t[2],this._dirty=!0}}),Er(ui,"x",{get:function(){var t=this.array;return this._axisX.set(t[0],t[1],t[2]),this._axisX},set:function(t){var e=this.array;t=t.array,e[0]=t[0],e[1]=t[1],e[2]=t[2],this._dirty=!0}})}I.adjoint=function(t,e){return D.adjoint(t.array,e.array),t._dirty=!0,t};I.copy=function(t,e){return D.copy(t.array,e.array),t._dirty=!0,t};I.determinant=function(t){return D.determinant(t.array)};I.identity=function(t){return D.identity(t.array),t._dirty=!0,t};I.ortho=function(t,e,r,i,a,n,o){return D.ortho(t.array,e,r,i,a,n,o),t._dirty=!0,t};I.perspective=function(t,e,r,i,a){return D.perspective(t.array,e,r,i,a),t._dirty=!0,t};I.lookAt=function(t,e,r,i){return D.lookAt(t.array,e.array,r.array,i.array),t._dirty=!0,t};I.invert=function(t,e){return D.invert(t.array,e.array),t._dirty=!0,t};I.mul=function(t,e,r){return D.mul(t.array,e.array,r.array),t._dirty=!0,t};I.multiply=I.mul;I.fromQuat=function(t,e){return D.fromQuat(t.array,e.array),t._dirty=!0,t};I.fromRotationTranslation=function(t,e,r){return D.fromRotationTranslation(t.array,e.array,r.array),t._dirty=!0,t};I.fromMat2d=function(i,r){i._dirty=!0;var r=r.array,i=i.array;return i[0]=r[0],i[4]=r[2],i[12]=r[4],i[1]=r[1],i[5]=r[3],i[13]=r[5],i};I.rotate=function(t,e,r,i){return D.rotate(t.array,e.array,r,i.array),t._dirty=!0,t};I.rotateX=function(t,e,r){return D.rotateX(t.array,e.array,r),t._dirty=!0,t};I.rotateY=function(t,e,r){return D.rotateY(t.array,e.array,r),t._dirty=!0,t};I.rotateZ=function(t,e,r){return D.rotateZ(t.array,e.array,r),t._dirty=!0,t};I.scale=function(t,e,r){return D.scale(t.array,e.array,r.array),t._dirty=!0,t};I.transpose=function(t,e){return D.transpose(t.array,e.array),t._dirty=!0,t};I.translate=function(t,e,r){return D.translate(t.array,e.array,r.array),t._dirty=!0,t};var ce=y.set,Sr=y.copy,bt=function(t,e){this.min=t||new S(1/0,1/0,1/0),this.max=e||new S(-1/0,-1/0,-1/0),this.vertices=null};bt.prototype={constructor:bt,updateFromVertices:function(t){if(t.length>0){var e=this.min,r=this.max,i=e.array,a=r.array;Sr(i,t[0]),Sr(a,t[0]);for(var n=1;n<t.length;n++){var o=t[n];o[0]<i[0]&&(i[0]=o[0]),o[1]<i[1]&&(i[1]=o[1]),o[2]<i[2]&&(i[2]=o[2]),o[0]>a[0]&&(a[0]=o[0]),o[1]>a[1]&&(a[1]=o[1]),o[2]>a[2]&&(a[2]=o[2])}e._dirty=!0,r._dirty=!0}},union:function(t){var e=this.min,r=this.max;return y.min(e.array,e.array,t.min.array),y.max(r.array,r.array,t.max.array),e._dirty=!0,r._dirty=!0,this},intersection:function(t){var e=this.min,r=this.max;return y.max(e.array,e.array,t.min.array),y.min(r.array,r.array,t.max.array),e._dirty=!0,r._dirty=!0,this},intersectBoundingBox:function(t){var e=this.min.array,r=this.max.array,i=t.min.array,a=t.max.array;return!(e[0]>a[0]||e[1]>a[1]||e[2]>a[2]||r[0]<i[0]||r[1]<i[1]||r[2]<i[2])},containBoundingBox:function(t){var e=this.min.array,r=this.max.array,i=t.min.array,a=t.max.array;return e[0]<=i[0]&&e[1]<=i[1]&&e[2]<=i[2]&&r[0]>=a[0]&&r[1]>=a[1]&&r[2]>=a[2]},containPoint:function(t){var e=this.min.array,r=this.max.array,i=t.array;return e[0]<=i[0]&&e[1]<=i[1]&&e[2]<=i[2]&&r[0]>=i[0]&&r[1]>=i[1]&&r[2]>=i[2]},isFinite:function(){var t=this.min.array,e=this.max.array;return isFinite(t[0])&&isFinite(t[1])&&isFinite(t[2])&&isFinite(e[0])&&isFinite(e[1])&&isFinite(e[2])},applyTransform:function(t){this.transformFrom(this,t)},transformFrom:(function(){var t=y.create(),e=y.create(),r=y.create(),i=y.create(),a=y.create(),n=y.create();return function(o,s){var u=o.min.array,l=o.max.array,h=s.array;return t[0]=h[0]*u[0],t[1]=h[1]*u[0],t[2]=h[2]*u[0],e[0]=h[0]*l[0],e[1]=h[1]*l[0],e[2]=h[2]*l[0],r[0]=h[4]*u[1],r[1]=h[5]*u[1],r[2]=h[6]*u[1],i[0]=h[4]*l[1],i[1]=h[5]*l[1],i[2]=h[6]*l[1],a[0]=h[8]*u[2],a[1]=h[9]*u[2],a[2]=h[10]*u[2],n[0]=h[8]*l[2],n[1]=h[9]*l[2],n[2]=h[10]*l[2],u=this.min.array,l=this.max.array,u[0]=Math.min(t[0],e[0])+Math.min(r[0],i[0])+Math.min(a[0],n[0])+h[12],u[1]=Math.min(t[1],e[1])+Math.min(r[1],i[1])+Math.min(a[1],n[1])+h[13],u[2]=Math.min(t[2],e[2])+Math.min(r[2],i[2])+Math.min(a[2],n[2])+h[14],l[0]=Math.max(t[0],e[0])+Math.max(r[0],i[0])+Math.max(a[0],n[0])+h[12],l[1]=Math.max(t[1],e[1])+Math.max(r[1],i[1])+Math.max(a[1],n[1])+h[13],l[2]=Math.max(t[2],e[2])+Math.max(r[2],i[2])+Math.max(a[2],n[2])+h[14],this.min._dirty=!0,this.max._dirty=!0,this}})(),applyProjection:function(t){var e=this.min.array,r=this.max.array,i=t.array,a=e[0],n=e[1],o=e[2],s=r[0],u=r[1],l=e[2],h=r[0],c=r[1],d=r[2];if(i[15]===1)e[0]=i[0]*a+i[12],e[1]=i[5]*n+i[13],r[2]=i[10]*o+i[14],r[0]=i[0]*h+i[12],r[1]=i[5]*c+i[13],e[2]=i[10]*d+i[14];else{var f=-1/o;e[0]=i[0]*a*f,e[1]=i[5]*n*f,r[2]=(i[10]*o+i[14])*f,f=-1/l,r[0]=i[0]*s*f,r[1]=i[5]*u*f,f=-1/d,e[2]=(i[10]*d+i[14])*f}return this.min._dirty=!0,this.max._dirty=!0,this},updateVertices:function(){var t=this.vertices;if(!t){t=[];for(var e=0;e<8;e++)t[e]=y.fromValues(0,0,0);this.vertices=t}var r=this.min.array,i=this.max.array;return ce(t[0],r[0],r[1],r[2]),ce(t[1],r[0],i[1],r[2]),ce(t[2],i[0],r[1],r[2]),ce(t[3],i[0],i[1],r[2]),ce(t[4],r[0],r[1],i[2]),ce(t[5],r[0],i[1],i[2]),ce(t[6],i[0],r[1],i[2]),ce(t[7],i[0],i[1],i[2]),this},copy:function(t){var e=this.min,r=this.max;return Sr(e.array,t.min.array),Sr(r.array,t.max.array),e._dirty=!0,r._dirty=!0,this},clone:function(){var t=new bt;return t.copy(this),t}};var xu=0,Qt=At.extend({name:"",position:null,rotation:null,scale:null,worldTransform:null,localTransform:null,autoUpdateLocalTransform:!0,_parent:null,_scene:null,_needsUpdateWorldTransform:!0,_inIterating:!1,__depth:0},function(){this.name||(this.name=(this.type||"NODE")+"_"+xu++),this.position||(this.position=new S),this.rotation||(this.rotation=new tt),this.scale||(this.scale=new S(1,1,1)),this.worldTransform=new I,this.localTransform=new I,this._children=[]},{target:null,invisible:!1,isSkinnedMesh:function(){return!1},isRenderable:function(){return!1},setName:function(t){var e=this._scene;if(e){var r=e._nodeRepository;delete r[this.name],r[t]=this}this.name=t},add:function(t){var e=t._parent;if(e!==this){e&&e.remove(t),t._parent=this,this._children.push(t);var r=this._scene;r&&r!==t.scene&&t.traverse(this._addSelfToScene,this),t._needsUpdateWorldTransform=!0}},remove:function(t){var e=this._children,r=e.indexOf(t);r<0||(e.splice(r,1),t._parent=null,this._scene&&t.traverse(this._removeSelfFromScene,this))},removeAll:function(){for(var t=this._children,e=0;e<t.length;e++)t[e]._parent=null,this._scene&&t[e].traverse(this._removeSelfFromScene,this);this._children=[]},getScene:function(){return this._scene},getParent:function(){return this._parent},_removeSelfFromScene:function(t){t._scene.removeFromScene(t),t._scene=null},_addSelfToScene:function(t){this._scene.addToScene(t),t._scene=this._scene},isAncestor:function(t){for(var e=t._parent;e;){if(e===this)return!0;e=e._parent}return!1},children:function(){return this._children.slice()},childAt:function(t){return this._children[t]},getChildByName:function(t){for(var e=this._children,r=0;r<e.length;r++)if(e[r].name===t)return e[r]},getDescendantByName:function(t){for(var e=this._children,r=0;r<e.length;r++){var i=e[r];if(i.name===t)return i;var a=i.getDescendantByName(t);if(a)return a}},queryNode:function(t){if(t){for(var e=t.split("/"),r=this,i=0;i<e.length;i++){var a=e[i];if(a){for(var n=!1,o=r._children,s=0;s<o.length;s++){var u=o[s];if(u.name===a){r=u,n=!0;break}}if(!n)return}}return r}},getPath:function(t){if(!this._parent)return"/";for(var e=this._parent,r=this.name;e._parent&&(r=e.name+"/"+r,e._parent!=t);)e=e._parent;return!e._parent&&t?null:r},traverse:function(t,e){t.call(e,this);for(var r=this._children,i=0,a=r.length;i<a;i++)r[i].traverse(t,e)},eachChild:function(t,e){for(var r=this._children,i=0,a=r.length;i<a;i++){var n=r[i];t.call(e,n,i)}},setLocalTransform:function(t){D.copy(this.localTransform.array,t.array),this.decomposeLocalTransform()},decomposeLocalTransform:function(t){var e=t?null:this.scale;this.localTransform.decomposeMatrix(e,this.rotation,this.position)},setWorldTransform:function(t){D.copy(this.worldTransform.array,t.array),this.decomposeWorldTransform()},decomposeWorldTransform:(function(){var t=D.create();return function(e){var r=this.localTransform,i=this.worldTransform;this._parent?(D.invert(t,this._parent.worldTransform.array),D.multiply(r.array,t,i.array)):D.copy(r.array,i.array);var a=e?null:this.scale;r.decomposeMatrix(a,this.rotation,this.position)}})(),transformNeedsUpdate:function(){return this.position._dirty||this.rotation._dirty||this.scale._dirty},updateLocalTransform:function(){var t=this.position,e=this.rotation,r=this.scale;if(this.transformNeedsUpdate()){var i=this.localTransform.array;D.fromRotationTranslation(i,e.array,t.array),D.scale(i,i,r.array),e._dirty=!1,r._dirty=!1,t._dirty=!1,this._needsUpdateWorldTransform=!0}},_updateWorldTransformTopDown:function(){var t=this.localTransform.array,e=this.worldTransform.array;this._parent?D.multiplyAffine(e,this._parent.worldTransform.array,t):D.copy(e,t)},updateWorldTransform:function(){for(var t=this;t&&t.getParent()&&t.getParent().transformNeedsUpdate();)t=t.getParent();t.update()},update:function(t){this.autoUpdateLocalTransform?this.updateLocalTransform():t=!0,(t||this._needsUpdateWorldTransform)&&(this._updateWorldTransformTopDown(),t=!0,this._needsUpdateWorldTransform=!1);for(var e=this._children,r=0,i=e.length;r<i;r++)e[r].update(t)},getBoundingBox:(function(){function t(a){return!a.invisible&&a.geometry}var e=new bt,r=new I,i=new I;return function(a,n){return n=n||new bt,this._parent?I.invert(i,this._parent.worldTransform):I.identity(i),this.traverse(function(o){o.geometry&&o.geometry.boundingBox&&(e.copy(o.geometry.boundingBox),I.multiply(r,i,o.worldTransform),e.applyTransform(r),n.union(e))},this,t),n}})(),getWorldPosition:function(t){this.transformNeedsUpdate()&&this.updateWorldTransform();var e=this.worldTransform.array;if(t){var r=t.array;return r[0]=e[12],r[1]=e[13],r[2]=e[14],t}else return new S(e[12],e[13],e[14])},clone:function(){var t=new this.constructor,e=this._children;t.setName(this.name),t.position.copy(this.position),t.rotation.copy(this.rotation),t.scale.copy(this.scale);for(var r=0;r<e.length;r++)t.add(e[r].clone());return t},rotateAround:(function(){var t=new S,e=new I;return function(r,i,a){t.copy(this.position).subtract(r);var n=this.localTransform;n.identity(),n.translate(r),n.rotate(a,i),e.fromRotationTranslation(this.rotation,t),n.multiply(e),n.scale(this.scale),this.decomposeLocalTransform(),this._needsUpdateWorldTransform=!0}})(),lookAt:(function(){var t=new I;return function(e,r){t.lookAt(this.position,e,r||this.localTransform.y).invert(),this.setLocalTransform(t),this.target=e}})()});const M={DEPTH_BUFFER_BIT:256,STENCIL_BUFFER_BIT:1024,COLOR_BUFFER_BIT:16384,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,STREAM_DRAW:35040,STATIC_DRAW:35044,DYNAMIC_DRAW:35048,FRONT:1028,BACK:1029,FRONT_AND_BACK:1032,CW:2304,CCW:2305,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,DEPTH_COMPONENT:6402,ALPHA:6406,RGB:6407,RGBA:6408,LUMINANCE:6409,LUMINANCE_ALPHA:6410,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,TEXTURE_2D:3553,TEXTURE_CUBE_MAP:34067,REPEAT:10497,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,FRAMEBUFFER:36160,RENDERBUFFER:36161,DEPTH_STENCIL:34041,COLOR_ATTACHMENT0:36064,DEPTH_ATTACHMENT:36096,STENCIL_ATTACHMENT:36128,DEPTH_STENCIL_ATTACHMENT:33306};var Pt=Qt.extend({material:null,geometry:null,mode:M.TRIANGLES,_renderInfo:null},{__program:null,lightGroup:0,renderOrder:0,culling:!0,cullFace:M.BACK,frontFace:M.CCW,frustumCulling:!0,receiveShadow:!0,castShadow:!0,ignorePicking:!1,ignorePreZ:!1,ignoreGBuffer:!1,isRenderable:function(){return this.geometry&&this.material&&this.material.shader&&!this.invisible&&this.geometry.vertexCount>0},beforeRender:function(t){},afterRender:function(t,e){},getBoundingBox:function(t,e){return e=Qt.prototype.getBoundingBox.call(this,t,e),this.geometry&&this.geometry.boundingBox&&e.union(this.geometry.boundingBox),e},clone:(function(){var t=["castShadow","receiveShadow","mode","culling","cullFace","frontFace","frustumCulling","renderOrder","lineWidth","ignorePicking","ignorePreZ","ignoreGBuffer"];return function(){var e=Qt.prototype.clone.call(this);e.geometry=this.geometry,e.material=this.material;for(var r=0;r<t.length;r++){var i=t[r];e[i]!==this[i]&&(e[i]=this[i])}return e}})()});Pt.POINTS=M.POINTS;Pt.LINES=M.LINES;Pt.LINE_LOOP=M.LINE_LOOP;Pt.LINE_STRIP=M.LINE_STRIP;Pt.TRIANGLES=M.TRIANGLES;Pt.TRIANGLE_STRIP=M.TRIANGLE_STRIP;Pt.TRIANGLE_FAN=M.TRIANGLE_FAN;Pt.BACK=M.BACK;Pt.FRONT=M.FRONT;Pt.FRONT_AND_BACK=M.FRONT_AND_BACK;Pt.CW=M.CW;Pt.CCW=M.CCW;var Ot=Pt.extend({skeleton:null,joints:null},function(){this.joints||(this.joints=[])},{offsetMatrix:null,isInstancedMesh:function(){return!1},isSkinnedMesh:function(){return!!(this.skeleton&&this.joints&&this.joints.length>0)},clone:function(){var t=Pt.prototype.clone.call(this);return t.skeleton=this.skeleton,this.joints&&(t.joints=this.joints.slice()),t}});Ot.POINTS=M.POINTS;Ot.LINES=M.LINES;Ot.LINE_LOOP=M.LINE_LOOP;Ot.LINE_STRIP=M.LINE_STRIP;Ot.TRIANGLES=M.TRIANGLES;Ot.TRIANGLE_STRIP=M.TRIANGLE_STRIP;Ot.TRIANGLE_FAN=M.TRIANGLE_FAN;Ot.BACK=M.BACK;Ot.FRONT=M.FRONT;Ot.FRONT_AND_BACK=M.FRONT_AND_BACK;Ot.CW=M.CW;Ot.CCW=M.CCW;var Ca=["OES_texture_float","OES_texture_half_float","OES_texture_float_linear","OES_texture_half_float_linear","OES_standard_derivatives","OES_vertex_array_object","OES_element_index_uint","WEBGL_compressed_texture_s3tc","WEBGL_depth_texture","EXT_texture_filter_anisotropic","EXT_shader_texture_lod","WEBGL_draw_buffers","EXT_frag_depth","EXT_sRGB","ANGLE_instanced_arrays"],La=["MAX_TEXTURE_SIZE","MAX_CUBE_MAP_TEXTURE_SIZE"];function Tu(t){for(var e={},r={},i=0;i<Ca.length;i++){var a=Ca[i];o(a)}for(var i=0;i<La.length;i++){var n=La[i];r[n]=t.getParameter(t[n])}this.getExtension=function(s){return s in e||o(s),e[s]},this.getParameter=function(s){return r[s]};function o(s){if(t.getExtension){var u=t.getExtension(s);u||(u=t.getExtension("MOZ_"+s)),u||(u=t.getExtension("WEBKIT_"+s)),e[s]=u}}}function bu(t){var e=new XMLHttpRequest;e.open("get",t.url),e.responseType=t.responseType||"text",t.onprogress&&(e.onprogress=function(r){if(r.lengthComputable){var i=r.loaded/r.total;t.onprogress(i,r.loaded,r.total)}else t.onprogress(null)}),e.onload=function(r){e.status>=400?t.onerror&&t.onerror():t.onload&&t.onload(e.response)},t.onerror&&(e.onerror=t.onerror),e.send(null)}const wu={get:bu};var li,Q={};Q.supportWebGL=function(){if(li==null)try{var t=document.createElement("canvas"),e=t.getContext("webgl")||t.getContext("experimental-webgl");if(!e)throw new Error}catch{li=!1}return li};Q.Int8Array=typeof Int8Array>"u"?Array:Int8Array;Q.Uint8Array=typeof Uint8Array>"u"?Array:Uint8Array;Q.Uint16Array=typeof Uint16Array>"u"?Array:Uint16Array;Q.Uint32Array=typeof Uint32Array>"u"?Array:Uint32Array;Q.Int16Array=typeof Int16Array>"u"?Array:Int16Array;Q.Float32Array=typeof Float32Array>"u"?Array:Float32Array;Q.Float64Array=typeof Float64Array>"u"?Array:Float64Array;var Me={};typeof window<"u"?Me=window:typeof global<"u"&&(Me=global);Q.requestAnimationFrame=Me.requestAnimationFrame||Me.msRequestAnimationFrame||Me.mozRequestAnimationFrame||Me.webkitRequestAnimationFrame||function(t){setTimeout(t,16)};Q.createCanvas=function(){return document.createElement("canvas")};Q.createImage=function(){return new Me.Image};Q.request={get:wu.get};Q.addEventListener=function(t,e,r,i){t.addEventListener(e,r,i)};Q.removeEventListener=function(t,e,r){t.removeEventListener(e,r)};var vt=function(){this.head=null,this.tail=null,this._length=0};vt.prototype.insert=function(t){var e=new vt.Entry(t);return this.insertEntry(e),e};vt.prototype.insertAt=function(t,e){if(!(t<0)){for(var r=this.head,i=0;r&&i!=t;)r=r.next,i++;if(r){var a=new vt.Entry(e),n=r.prev;n?(n.next=a,a.prev=n):this.head=a,a.next=r,r.prev=a}else this.insert(e)}};vt.prototype.insertBeforeEntry=function(t,e){var r=new vt.Entry(t),i=e.prev;i?(i.next=r,r.prev=i):this.head=r,r.next=e,e.prev=r,this._length++};vt.prototype.insertEntry=function(t){this.head?(this.tail.next=t,t.prev=this.tail,this.tail=t):this.head=this.tail=t,this._length++};vt.prototype.remove=function(t){var e=t.prev,r=t.next;e?e.next=r:this.head=r,r?r.prev=e:this.tail=e,t.next=t.prev=null,this._length--};vt.prototype.removeAt=function(t){if(!(t<0)){for(var e=this.head,r=0;e&&r!=t;)e=e.next,r++;if(e)return this.remove(e),e.value}};vt.prototype.getHead=function(){if(this.head)return this.head.value};vt.prototype.getTail=function(){if(this.tail)return this.tail.value};vt.prototype.getAt=function(t){if(!(t<0)){for(var e=this.head,r=0;e&&r!=t;)e=e.next,r++;return e.value}};vt.prototype.indexOf=function(t){for(var e=this.head,r=0;e;){if(e.value===t)return r;e=e.next,r++}};vt.prototype.length=function(){return this._length};vt.prototype.isEmpty=function(){return this._length===0};vt.prototype.forEach=function(t,e){for(var r=this.head,i=0,a=typeof e<"u";r;)a?t.call(e,r.value,i):t(r.value,i),r=r.next,i++};vt.prototype.clear=function(){this.tail=this.head=null,this._length=0};vt.Entry=function(t){this.value=t,this.next=null,this.prev=null};var Ne=function(t){this._list=new vt,this._map={},this._maxSize=t||10};Ne.prototype.setMaxSize=function(t){this._maxSize=t};Ne.prototype.put=function(t,e){if(!this._map.hasOwnProperty(t)){var r=this._list.length();if(r>=this._maxSize&&r>0){var i=this._list.head;this._list.remove(i),delete this._map[i.key]}var a=this._list.insert(e);a.key=t,this._map[t]=a}};Ne.prototype.get=function(t){var e=this._map[t];if(this._map.hasOwnProperty(t))return e!==this._list.tail&&(this._list.remove(e),this._list.insertEntry(e)),e.value};Ne.prototype.remove=function(t){var e=this._map[t];typeof e<"u"&&(delete this._map[t],this._list.remove(e))};Ne.prototype.clear=function(){this._list.clear(),this._map={}};var ot={},Da={transparent:[0,0,0,0],aliceblue:[240,248,255,1],antiquewhite:[250,235,215,1],aqua:[0,255,255,1],aquamarine:[127,255,212,1],azure:[240,255,255,1],beige:[245,245,220,1],bisque:[255,228,196,1],black:[0,0,0,1],blanchedalmond:[255,235,205,1],blue:[0,0,255,1],blueviolet:[138,43,226,1],brown:[165,42,42,1],burlywood:[222,184,135,1],cadetblue:[95,158,160,1],chartreuse:[127,255,0,1],chocolate:[210,105,30,1],coral:[255,127,80,1],cornflowerblue:[100,149,237,1],cornsilk:[255,248,220,1],crimson:[220,20,60,1],cyan:[0,255,255,1],darkblue:[0,0,139,1],darkcyan:[0,139,139,1],darkgoldenrod:[184,134,11,1],darkgray:[169,169,169,1],darkgreen:[0,100,0,1],darkgrey:[169,169,169,1],darkkhaki:[189,183,107,1],darkmagenta:[139,0,139,1],darkolivegreen:[85,107,47,1],darkorange:[255,140,0,1],darkorchid:[153,50,204,1],darkred:[139,0,0,1],darksalmon:[233,150,122,1],darkseagreen:[143,188,143,1],darkslateblue:[72,61,139,1],darkslategray:[47,79,79,1],darkslategrey:[47,79,79,1],darkturquoise:[0,206,209,1],darkviolet:[148,0,211,1],deeppink:[255,20,147,1],deepskyblue:[0,191,255,1],dimgray:[105,105,105,1],dimgrey:[105,105,105,1],dodgerblue:[30,144,255,1],firebrick:[178,34,34,1],floralwhite:[255,250,240,1],forestgreen:[34,139,34,1],fuchsia:[255,0,255,1],gainsboro:[220,220,220,1],ghostwhite:[248,248,255,1],gold:[255,215,0,1],goldenrod:[218,165,32,1],gray:[128,128,128,1],green:[0,128,0,1],greenyellow:[173,255,47,1],grey:[128,128,128,1],honeydew:[240,255,240,1],hotpink:[255,105,180,1],indianred:[205,92,92,1],indigo:[75,0,130,1],ivory:[255,255,240,1],khaki:[240,230,140,1],lavender:[230,230,250,1],lavenderblush:[255,240,245,1],lawngreen:[124,252,0,1],lemonchiffon:[255,250,205,1],lightblue:[173,216,230,1],lightcoral:[240,128,128,1],lightcyan:[224,255,255,1],lightgoldenrodyellow:[250,250,210,1],lightgray:[211,211,211,1],lightgreen:[144,238,144,1],lightgrey:[211,211,211,1],lightpink:[255,182,193,1],lightsalmon:[255,160,122,1],lightseagreen:[32,178,170,1],lightskyblue:[135,206,250,1],lightslategray:[119,136,153,1],lightslategrey:[119,136,153,1],lightsteelblue:[176,196,222,1],lightyellow:[255,255,224,1],lime:[0,255,0,1],limegreen:[50,205,50,1],linen:[250,240,230,1],magenta:[255,0,255,1],maroon:[128,0,0,1],mediumaquamarine:[102,205,170,1],mediumblue:[0,0,205,1],mediumorchid:[186,85,211,1],mediumpurple:[147,112,219,1],mediumseagreen:[60,179,113,1],mediumslateblue:[123,104,238,1],mediumspringgreen:[0,250,154,1],mediumturquoise:[72,209,204,1],mediumvioletred:[199,21,133,1],midnightblue:[25,25,112,1],mintcream:[245,255,250,1],mistyrose:[255,228,225,1],moccasin:[255,228,181,1],navajowhite:[255,222,173,1],navy:[0,0,128,1],oldlace:[253,245,230,1],olive:[128,128,0,1],olivedrab:[107,142,35,1],orange:[255,165,0,1],orangered:[255,69,0,1],orchid:[218,112,214,1],palegoldenrod:[238,232,170,1],palegreen:[152,251,152,1],paleturquoise:[175,238,238,1],palevioletred:[219,112,147,1],papayawhip:[255,239,213,1],peachpuff:[255,218,185,1],peru:[205,133,63,1],pink:[255,192,203,1],plum:[221,160,221,1],powderblue:[176,224,230,1],purple:[128,0,128,1],red:[255,0,0,1],rosybrown:[188,143,143,1],royalblue:[65,105,225,1],saddlebrown:[139,69,19,1],salmon:[250,128,114,1],sandybrown:[244,164,96,1],seagreen:[46,139,87,1],seashell:[255,245,238,1],sienna:[160,82,45,1],silver:[192,192,192,1],skyblue:[135,206,235,1],slateblue:[106,90,205,1],slategray:[112,128,144,1],slategrey:[112,128,144,1],snow:[255,250,250,1],springgreen:[0,255,127,1],steelblue:[70,130,180,1],tan:[210,180,140,1],teal:[0,128,128,1],thistle:[216,191,216,1],tomato:[255,99,71,1],turquoise:[64,224,208,1],violet:[238,130,238,1],wheat:[245,222,179,1],white:[255,255,255,1],whitesmoke:[245,245,245,1],yellow:[255,255,0,1],yellowgreen:[154,205,50,1]};function jt(t){return t=Math.round(t),t<0?0:t>255?255:t}function Eu(t){return t=Math.round(t),t<0?0:t>360?360:t}function hr(t){return t<0?0:t>1?1:t}function hi(t){return t.length&&t.charAt(t.length-1)==="%"?jt(parseFloat(t)/100*255):jt(parseInt(t,10))}function Ge(t){return t.length&&t.charAt(t.length-1)==="%"?hr(parseFloat(t)/100):hr(parseFloat(t))}function ci(t,e,r){return r<0?r+=1:r>1&&(r-=1),r*6<1?t+(e-t)*r*6:r*2<1?e:r*3<2?t+(e-t)*(2/3-r)*6:t}function de(t,e,r){return t+(e-t)*r}function Gt(t,e,r,i,a){return t[0]=e,t[1]=r,t[2]=i,t[3]=a,t}function Bi(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}var Fn=new Ne(20),Ar=null;function Re(t,e){Ar&&Bi(Ar,e),Ar=Fn.put(t,Ar||e.slice())}ot.parse=function(t,e){if(t){e=e||[];var r=Fn.get(t);if(r)return Bi(e,r);t=t+"";var i=t.replace(/ /g,"").toLowerCase();if(i in Da)return Bi(e,Da[i]),Re(t,e),e;if(i.charAt(0)==="#"){if(i.length===4){var a=parseInt(i.substr(1),16);if(!(a>=0&&a<=4095)){Gt(e,0,0,0,1);return}return Gt(e,(a&3840)>>4|(a&3840)>>8,a&240|(a&240)>>4,a&15|(a&15)<<4,1),Re(t,e),e}else if(i.length===7){var a=parseInt(i.substr(1),16);if(!(a>=0&&a<=16777215)){Gt(e,0,0,0,1);return}return Gt(e,(a&16711680)>>16,(a&65280)>>8,a&255,1),Re(t,e),e}return}var n=i.indexOf("("),o=i.indexOf(")");if(n!==-1&&o+1===i.length){var s=i.substr(0,n),u=i.substr(n+1,o-(n+1)).split(","),l=1;switch(s){case"rgba":if(u.length!==4){Gt(e,0,0,0,1);return}l=Ge(u.pop());case"rgb":if(u.length!==3){Gt(e,0,0,0,1);return}return Gt(e,hi(u[0]),hi(u[1]),hi(u[2]),l),Re(t,e),e;case"hsla":if(u.length!==4){Gt(e,0,0,0,1);return}return u[3]=Ge(u[3]),Fi(u,e),Re(t,e),e;case"hsl":if(u.length!==3){Gt(e,0,0,0,1);return}return Fi(u,e),Re(t,e),e;default:return}}Gt(e,0,0,0,1)}};ot.parseToFloat=function(t,e){if(e=ot.parse(t,e),!!e)return e[0]/=255,e[1]/=255,e[2]/=255,e};function Fi(t,e){var r=(parseFloat(t[0])%360+360)%360/360,i=Ge(t[1]),a=Ge(t[2]),n=a<=.5?a*(i+1):a+i-a*i,o=a*2-n;return e=e||[],Gt(e,jt(ci(o,n,r+1/3)*255),jt(ci(o,n,r)*255),jt(ci(o,n,r-1/3)*255),1),t.length===4&&(e[3]=t[3]),e}function Su(t){if(t){var e=t[0]/255,r=t[1]/255,i=t[2]/255,a=Math.min(e,r,i),n=Math.max(e,r,i),o=n-a,s=(n+a)/2,u,l;if(o===0)u=0,l=0;else{s<.5?l=o/(n+a):l=o/(2-n-a);var h=((n-e)/6+o/2)/o,c=((n-r)/6+o/2)/o,d=((n-i)/6+o/2)/o;e===n?u=d-c:r===n?u=1/3+h-d:i===n&&(u=2/3+c-h),u<0&&(u+=1),u>1&&(u-=1)}var f=[u*360,l,s];return t[3]!=null&&f.push(t[3]),f}}ot.lift=function(t,e){var r=ot.parse(t);if(r){for(var i=0;i<3;i++)e<0?r[i]=r[i]*(1-e)|0:r[i]=(255-r[i])*e+r[i]|0;return ot.stringify(r,r.length===4?"rgba":"rgb")}};ot.toHex=function(t){var e=ot.parse(t);if(e)return((1<<24)+(e[0]<<16)+(e[1]<<8)+ +e[2]).toString(16).slice(1)};ot.fastLerp=function(t,e,r){if(!(!(e&&e.length)||!(t>=0&&t<=1))){r=r||[];var i=t*(e.length-1),a=Math.floor(i),n=Math.ceil(i),o=e[a],s=e[n],u=i-a;return r[0]=jt(de(o[0],s[0],u)),r[1]=jt(de(o[1],s[1],u)),r[2]=jt(de(o[2],s[2],u)),r[3]=hr(de(o[3],s[3],u)),r}};ot.fastMapToColor=ot.fastLerp;ot.lerp=function(t,e,r){if(!(!(e&&e.length)||!(t>=0&&t<=1))){var i=t*(e.length-1),a=Math.floor(i),n=Math.ceil(i),o=ot.parse(e[a]),s=ot.parse(e[n]),u=i-a,l=ot.stringify([jt(de(o[0],s[0],u)),jt(de(o[1],s[1],u)),jt(de(o[2],s[2],u)),hr(de(o[3],s[3],u))],"rgba");return r?{color:l,leftIndex:a,rightIndex:n,value:i}:l}};ot.mapToColor=ot.lerp;ot.modifyHSL=function(t,e,r,i){if(t=ot.parse(t),t)return t=Su(t),e!=null&&(t[0]=Eu(e)),r!=null&&(t[1]=Ge(r)),i!=null&&(t[2]=Ge(i)),ot.stringify(Fi(t),"rgba")};ot.modifyAlpha=function(t,e){if(t=ot.parse(t),t&&e!=null)return t[3]=hr(e),ot.stringify(t,"rgba")};ot.stringify=function(t,e){if(!(!t||!t.length)){var r=t[0]+","+t[1]+","+t[2];return(e==="rgba"||e==="hsva"||e==="hsla")&&(r+=","+t[3]),e+"("+r+")"}};var Au=ot.parseToFloat,fi={};function Na(t){var e=Object.keys(t);e.sort();for(var r=[],i=0;i<e.length;i++){var a=e[i],n=t[a];n===null?r.push(a):r.push(a+" "+n.toString())}return r.join(`
`)}function Mu(t,e,r){r.sort();for(var i=[],a=0;a<r.length;a++){var n=r[a];i.push(n)}var o=Na(t)+`
`+Na(e)+`
`+i.join(`
`);if(fi[o])return fi[o];var s=ct.genGUID();return fi[o]=s,s}var ue=At.extend(function(){return{name:"",depthTest:!0,depthMask:!0,transparent:!1,blend:null,autoUpdateTextureStatus:!0,uniforms:{},vertexDefines:{},fragmentDefines:{},_textureStatus:{},_enabledUniforms:null}},function(){this.name||(this.name="MATERIAL_"+this.__uid__),this.shader&&this.attachShader(this.shader,!0)},{precision:"highp",setUniform:function(t,e){e===void 0&&console.warn('Uniform value "'+t+'" is undefined');var r=this.uniforms[t];r&&(typeof e=="string"&&(e=Au(e)||e),r.value=e,this.autoUpdateTextureStatus&&r.type==="t"&&(e?this.enableTexture(t):this.disableTexture(t)))},setUniforms:function(t){for(var e in t){var r=t[e];this.setUniform(e,r)}},isUniformEnabled:function(t){return this._enabledUniforms.indexOf(t)>=0},getEnabledUniforms:function(){return this._enabledUniforms},getTextureUniforms:function(){return this._textureUniforms},set:function(t,e){if(typeof t=="object")for(var r in t){var i=t[r];this.setUniform(r,i)}else this.setUniform(t,e)},get:function(t){var e=this.uniforms[t];if(e)return e.value},attachShader:function(t,e){var r=this.uniforms;this.uniforms=t.createUniforms(),this.shader=t;var i=this.uniforms;this._enabledUniforms=Object.keys(i),this._enabledUniforms.sort(),this._textureUniforms=this._enabledUniforms.filter(function(l){var h=this.uniforms[l].type;return h==="t"||h==="tv"},this);var a=this.vertexDefines,n=this.fragmentDefines;if(this.vertexDefines=ct.clone(t.vertexDefines),this.fragmentDefines=ct.clone(t.fragmentDefines),e){for(var o in r)i[o]&&(i[o].value=r[o].value);ct.defaults(this.vertexDefines,a),ct.defaults(this.fragmentDefines,n)}var s={};for(var u in t.textures)s[u]={shaderType:t.textures[u].shaderType,type:t.textures[u].type,enabled:e&&this._textureStatus[u]?this._textureStatus[u].enabled:!1};this._textureStatus=s,this._programKey=""},clone:function(){var t=new this.constructor({name:this.name,shader:this.shader});for(var e in this.uniforms)t.uniforms[e].value=this.uniforms[e].value;return t.depthTest=this.depthTest,t.depthMask=this.depthMask,t.transparent=this.transparent,t.blend=this.blend,t.vertexDefines=ct.clone(this.vertexDefines),t.fragmentDefines=ct.clone(this.fragmentDefines),t.enableTexture(this.getEnabledTextures()),t.precision=this.precision,t},define:function(t,e,r){var i=this.vertexDefines,a=this.fragmentDefines;t!=="vertex"&&t!=="fragment"&&t!=="both"&&arguments.length<3&&(r=e,e=t,t="both"),r=r??null,(t==="vertex"||t==="both")&&i[e]!==r&&(i[e]=r,this._programKey=""),(t==="fragment"||t==="both")&&a[e]!==r&&(a[e]=r,t!=="both"&&(this._programKey=""))},undefine:function(t,e){t!=="vertex"&&t!=="fragment"&&t!=="both"&&arguments.length<2&&(e=t,t="both"),(t==="vertex"||t==="both")&&this.isDefined("vertex",e)&&(delete this.vertexDefines[e],this._programKey=""),(t==="fragment"||t==="both")&&this.isDefined("fragment",e)&&(delete this.fragmentDefines[e],t!=="both"&&(this._programKey=""))},isDefined:function(t,e){switch(t){case"vertex":return this.vertexDefines[e]!==void 0;case"fragment":return this.fragmentDefines[e]!==void 0}},getDefine:function(t,e){switch(t){case"vertex":return this.vertexDefines[e];case"fragment":return this.fragmentDefines[e]}},enableTexture:function(t){if(Array.isArray(t)){for(var e=0;e<t.length;e++)this.enableTexture(t[e]);return}var r=this._textureStatus[t];if(r){var i=r.enabled;i||(r.enabled=!0,this._programKey="")}},enableTexturesAll:function(){var t=this._textureStatus;for(var e in t)t[e].enabled=!0;this._programKey=""},disableTexture:function(t){if(Array.isArray(t)){for(var e=0;e<t.length;e++)this.disableTexture(t[e]);return}var r=this._textureStatus[t];if(r){var i=!r.enabled;i||(r.enabled=!1,this._programKey="")}},disableTexturesAll:function(){var t=this._textureStatus;for(var e in t)t[e].enabled=!1;this._programKey=""},isTextureEnabled:function(t){var e=this._textureStatus;return!!e[t]&&e[t].enabled},getEnabledTextures:function(){var t=[],e=this._textureStatus;for(var r in e)e[r].enabled&&t.push(r);return t},dirtyDefines:function(){this._programKey=""},getProgramKey:function(){return this._programKey||(this._programKey=Mu(this.vertexDefines,this.fragmentDefines,this.getEnabledTextures())),this._programKey}}),N={};N.create=function(){var t=new Et(2);return t[0]=0,t[1]=0,t};N.clone=function(t){var e=new Et(2);return e[0]=t[0],e[1]=t[1],e};N.fromValues=function(t,e){var r=new Et(2);return r[0]=t,r[1]=e,r};N.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t};N.set=function(t,e,r){return t[0]=e,t[1]=r,t};N.add=function(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t};N.subtract=function(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t};N.sub=N.subtract;N.multiply=function(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t};N.mul=N.multiply;N.divide=function(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t};N.div=N.divide;N.min=function(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t};N.max=function(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t};N.scale=function(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t};N.scaleAndAdd=function(t,e,r,i){return t[0]=e[0]+r[0]*i,t[1]=e[1]+r[1]*i,t};N.distance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1];return Math.sqrt(r*r+i*i)};N.dist=N.distance;N.squaredDistance=function(t,e){var r=e[0]-t[0],i=e[1]-t[1];return r*r+i*i};N.sqrDist=N.squaredDistance;N.length=function(t){var e=t[0],r=t[1];return Math.sqrt(e*e+r*r)};N.len=N.length;N.squaredLength=function(t){var e=t[0],r=t[1];return e*e+r*r};N.sqrLen=N.squaredLength;N.negate=function(t,e){return t[0]=-e[0],t[1]=-e[1],t};N.inverse=function(t,e){return t[0]=1/e[0],t[1]=1/e[1],t};N.normalize=function(t,e){var r=e[0],i=e[1],a=r*r+i*i;return a>0&&(a=1/Math.sqrt(a),t[0]=e[0]*a,t[1]=e[1]*a),t};N.dot=function(t,e){return t[0]*e[0]+t[1]*e[1]};N.cross=function(t,e,r){var i=e[0]*r[1]-e[1]*r[0];return t[0]=t[1]=0,t[2]=i,t};N.lerp=function(t,e,r,i){var a=e[0],n=e[1];return t[0]=a+i*(r[0]-a),t[1]=n+i*(r[1]-n),t};N.random=function(t,e){e=e||1;var r=GLMAT_RANDOM()*2*Math.PI;return t[0]=Math.cos(r)*e,t[1]=Math.sin(r)*e,t};N.transformMat2=function(t,e,r){var i=e[0],a=e[1];return t[0]=r[0]*i+r[2]*a,t[1]=r[1]*i+r[3]*a,t};N.transformMat2d=function(t,e,r){var i=e[0],a=e[1];return t[0]=r[0]*i+r[2]*a+r[4],t[1]=r[1]*i+r[3]*a+r[5],t};N.transformMat3=function(t,e,r){var i=e[0],a=e[1];return t[0]=r[0]*i+r[3]*a+r[6],t[1]=r[1]*i+r[4]*a+r[7],t};N.transformMat4=function(t,e,r){var i=e[0],a=e[1];return t[0]=r[0]*i+r[4]*a+r[12],t[1]=r[1]*i+r[5]*a+r[13],t};N.forEach=(function(){var t=N.create();return function(e,r,i,a,n,o){var s,u;for(r||(r=2),i||(i=0),a?u=Math.min(a*r+i,e.length):u=e.length,s=i;s<u;s+=r)t[0]=e[s],t[1]=e[s+1],n(t,t,o),e[s]=t[0],e[s+1]=t[1];return e}})();var G=function(t,e){t=t||0,e=e||0,this.array=N.fromValues(t,e),this._dirty=!0};G.prototype={constructor:G,add:function(t){return N.add(this.array,this.array,t.array),this._dirty=!0,this},set:function(t,e){return this.array[0]=t,this.array[1]=e,this._dirty=!0,this},setArray:function(t){return this.array[0]=t[0],this.array[1]=t[1],this._dirty=!0,this},clone:function(){return new G(this.x,this.y)},copy:function(t){return N.copy(this.array,t.array),this._dirty=!0,this},cross:function(t,e){return N.cross(t.array,this.array,e.array),t._dirty=!0,this},dist:function(t){return N.dist(this.array,t.array)},distance:function(t){return N.distance(this.array,t.array)},div:function(t){return N.div(this.array,this.array,t.array),this._dirty=!0,this},divide:function(t){return N.divide(this.array,this.array,t.array),this._dirty=!0,this},dot:function(t){return N.dot(this.array,t.array)},len:function(){return N.len(this.array)},length:function(){return N.length(this.array)},lerp:function(t,e,r){return N.lerp(this.array,t.array,e.array,r),this._dirty=!0,this},min:function(t){return N.min(this.array,this.array,t.array),this._dirty=!0,this},max:function(t){return N.max(this.array,this.array,t.array),this._dirty=!0,this},mul:function(t){return N.mul(this.array,this.array,t.array),this._dirty=!0,this},multiply:function(t){return N.multiply(this.array,this.array,t.array),this._dirty=!0,this},negate:function(){return N.negate(this.array,this.array),this._dirty=!0,this},normalize:function(){return N.normalize(this.array,this.array),this._dirty=!0,this},random:function(t){return N.random(this.array,t),this._dirty=!0,this},scale:function(t){return N.scale(this.array,this.array,t),this._dirty=!0,this},scaleAndAdd:function(t,e){return N.scaleAndAdd(this.array,this.array,t.array,e),this._dirty=!0,this},sqrDist:function(t){return N.sqrDist(this.array,t.array)},squaredDistance:function(t){return N.squaredDistance(this.array,t.array)},sqrLen:function(){return N.sqrLen(this.array)},squaredLength:function(){return N.squaredLength(this.array)},sub:function(t){return N.sub(this.array,this.array,t.array),this._dirty=!0,this},subtract:function(t){return N.subtract(this.array,this.array,t.array),this._dirty=!0,this},transformMat2:function(t){return N.transformMat2(this.array,this.array,t.array),this._dirty=!0,this},transformMat2d:function(t){return N.transformMat2d(this.array,this.array,t.array),this._dirty=!0,this},transformMat3:function(t){return N.transformMat3(this.array,this.array,t.array),this._dirty=!0,this},transformMat4:function(t){return N.transformMat4(this.array,this.array,t.array),this._dirty=!0,this},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};if(Object.defineProperty){var Pa=G.prototype;Object.defineProperty(Pa,"x",{get:function(){return this.array[0]},set:function(t){this.array[0]=t,this._dirty=!0}}),Object.defineProperty(Pa,"y",{get:function(){return this.array[1]},set:function(t){this.array[1]=t,this._dirty=!0}})}G.add=function(t,e,r){return N.add(t.array,e.array,r.array),t._dirty=!0,t};G.set=function(t,e,r){return N.set(t.array,e,r),t._dirty=!0,t};G.copy=function(t,e){return N.copy(t.array,e.array),t._dirty=!0,t};G.cross=function(t,e,r){return N.cross(t.array,e.array,r.array),t._dirty=!0,t};G.dist=function(t,e){return N.distance(t.array,e.array)};G.distance=G.dist;G.div=function(t,e,r){return N.divide(t.array,e.array,r.array),t._dirty=!0,t};G.divide=G.div;G.dot=function(t,e){return N.dot(t.array,e.array)};G.len=function(t){return N.length(t.array)};G.lerp=function(t,e,r,i){return N.lerp(t.array,e.array,r.array,i),t._dirty=!0,t};G.min=function(t,e,r){return N.min(t.array,e.array,r.array),t._dirty=!0,t};G.max=function(t,e,r){return N.max(t.array,e.array,r.array),t._dirty=!0,t};G.mul=function(t,e,r){return N.multiply(t.array,e.array,r.array),t._dirty=!0,t};G.multiply=G.mul;G.negate=function(t,e){return N.negate(t.array,e.array),t._dirty=!0,t};G.normalize=function(t,e){return N.normalize(t.array,e.array),t._dirty=!0,t};G.random=function(t,e){return N.random(t.array,e),t._dirty=!0,t};G.scale=function(t,e,r){return N.scale(t.array,e.array,r),t._dirty=!0,t};G.scaleAndAdd=function(t,e,r,i){return N.scaleAndAdd(t.array,e.array,r.array,i),t._dirty=!0,t};G.sqrDist=function(t,e){return N.sqrDist(t.array,e.array)};G.squaredDistance=G.sqrDist;G.sqrLen=function(t){return N.sqrLen(t.array)};G.squaredLength=G.sqrLen;G.sub=function(t,e,r){return N.subtract(t.array,e.array,r.array),t._dirty=!0,t};G.subtract=G.sub;G.transformMat2=function(t,e,r){return N.transformMat2(t.array,e.array,r.array),t._dirty=!0,t};G.transformMat2d=function(t,e,r){return N.transformMat2d(t.array,e.array,r.array),t._dirty=!0,t};G.transformMat3=function(t,e,r){return N.transformMat3(t.array,e.array,r.array),t._dirty=!0,t};G.transformMat4=function(t,e,r){return N.transformMat4(t.array,e.array,r.array),t._dirty=!0,t};var Ra=1,Oa=2,di=3,Ia={};function Cu(t){for(var e=t.split(`
`),r=0,i=e.length;r<i;r++)e[r]=r+1+": "+e[r];return e.join(`
`)}function Ba(t,e,r){if(!t.getShaderParameter(e,t.COMPILE_STATUS))return[t.getShaderInfoLog(e),Cu(r)].join(`
`)}var Fa=new Q.Float32Array(16),Lu=At.extend({uniformSemantics:{},attributes:{}},function(){this._locations={},this._textureSlot=0,this._program=null},{bind:function(t){this._textureSlot=0,t.gl.useProgram(this._program)},hasUniform:function(t){var e=this._locations[t];return e!=null},useTextureSlot:function(t,e,r){e&&(t.gl.activeTexture(t.gl.TEXTURE0+r),e.isRenderable()?e.bind(t):e.unbind(t))},currentTextureSlot:function(){return this._textureSlot},resetTextureSlot:function(t){this._textureSlot=t||0},takeCurrentTextureSlot:function(t,e){var r=this._textureSlot;return this.useTextureSlot(t,e,r),this._textureSlot++,r},setUniform:function(t,e,r,i){var a=this._locations,n=a[r];if(n==null)return!1;switch(e){case"m4":if(!(i instanceof Float32Array)){for(var o=0;o<i.length;o++)Fa[o]=i[o];i=Fa}t.uniformMatrix4fv(n,!1,i);break;case"2i":t.uniform2i(n,i[0],i[1]);break;case"2f":t.uniform2f(n,i[0],i[1]);break;case"3i":t.uniform3i(n,i[0],i[1],i[2]);break;case"3f":t.uniform3f(n,i[0],i[1],i[2]);break;case"4i":t.uniform4i(n,i[0],i[1],i[2],i[3]);break;case"4f":t.uniform4f(n,i[0],i[1],i[2],i[3]);break;case"1i":t.uniform1i(n,i);break;case"1f":t.uniform1f(n,i);break;case"1fv":t.uniform1fv(n,i);break;case"1iv":t.uniform1iv(n,i);break;case"2iv":t.uniform2iv(n,i);break;case"2fv":t.uniform2fv(n,i);break;case"3iv":t.uniform3iv(n,i);break;case"3fv":t.uniform3fv(n,i);break;case"4iv":t.uniform4iv(n,i);break;case"4fv":t.uniform4fv(n,i);break;case"m2":case"m2v":t.uniformMatrix2fv(n,!1,i);break;case"m3":case"m3v":t.uniformMatrix3fv(n,!1,i);break;case"m4v":if(Array.isArray(i)&&Array.isArray(i[0])){for(var s=new Q.Float32Array(i.length*16),u=0,o=0;o<i.length;o++)for(var l=i[o],h=0;h<16;h++)s[u++]=l[h];t.uniformMatrix4fv(n,!1,s)}else t.uniformMatrix4fv(n,!1,i);break}return!0},setUniformOfSemantic:function(t,e,r){var i=this.uniformSemantics[e];return i?this.setUniform(t,i.type,i.symbol,r):!1},enableAttributes:function(t,e,r){var i=t.gl,a=this._program,n=this._locations,o;r?o=r.__enabledAttributeList:o=Ia[t.__uid__],o||(r?o=r.__enabledAttributeList=[]:o=Ia[t.__uid__]=[]);for(var s=[],u=0;u<e.length;u++){var l=e[u];if(!this.attributes[l]){s[u]=-1;continue}var h=n[l];if(h==null){if(h=i.getAttribLocation(a,l),h===-1){s[u]=-1;continue}n[l]=h}s[u]=h,o[h]?o[h]=Oa:o[h]=Ra}for(var u=0;u<o.length;u++)switch(o[u]){case Ra:i.enableVertexAttribArray(u),o[u]=di;break;case Oa:o[u]=di;break;case di:i.disableVertexAttribArray(u),o[u]=0;break}return s},getAttribLocation:function(t,e){var r=this._locations,i=r[e];return i==null&&(i=t.getAttribLocation(this._program,e),r[e]=i),i},buildProgram:function(t,e,r,i){var a=t.createShader(t.VERTEX_SHADER),n=t.createProgram();t.shaderSource(a,r),t.compileShader(a);var o=t.createShader(t.FRAGMENT_SHADER);t.shaderSource(o,i),t.compileShader(o);var s=Ba(t,a,r);if(s||(s=Ba(t,o,i),s))return s;if(t.attachShader(n,a),t.attachShader(n,o),e.attributeSemantics.POSITION)t.bindAttribLocation(n,0,e.attributeSemantics.POSITION.symbol);else{var u=Object.keys(this.attributes);t.bindAttribLocation(n,0,u[0])}if(t.linkProgram(n),t.deleteShader(a),t.deleteShader(o),this._program=n,this.vertexCode=r,this.fragmentCode=i,!t.getProgramParameter(n,t.LINK_STATUS))return`Could not link program
`+t.getProgramInfoLog(n);for(var l=0;l<e.uniforms.length;l++){var h=e.uniforms[l];this._locations[h]=t.getUniformLocation(n,h)}}}),Du=/for\s*?\(int\s*?_idx_\s*\=\s*([\w-]+)\;\s*_idx_\s*<\s*([\w-]+);\s*_idx_\s*\+\+\s*\)\s*\{\{([\s\S]+?)(?=\}\})\}\}/g;function Ua(t,e,r){function i(o,s,u,l){var h="";isNaN(s)&&(s in e?s=e[s]:s=a[s]),isNaN(u)&&(u in e?u=e[u]:u=a[u]);for(var c=parseInt(s);c<parseInt(u);c++)h+="{"+l.replace(/float\s*\(\s*_idx_\s*\)/g,c.toFixed(1)).replace(/_idx_/g,c)+"}";return h}var a={};for(var n in r)a[n+"_COUNT"]=r[n];return t.replace(Du,i)}function pi(t,e,r){var i=[];if(e)for(var a in e){var n=e[a];n>0&&i.push("#define "+a.toUpperCase()+"_COUNT "+n)}if(r)for(var o=0;o<r.length;o++){var s=r[o];i.push("#define "+s.toUpperCase()+"_ENABLED")}for(var s in t){var u=t[s];u===null?i.push("#define "+s):i.push("#define "+s+" "+u.toString())}return i.join(`
`)}function Nu(t){for(var e=[],r=0;r<t.length;r++)e.push("#extension GL_"+t[r]+" : enable");return e.join(`
`)}function Pu(t){return["precision",t,"float"].join(" ")+`;
`+["precision",t,"int"].join(" ")+`;
`+["precision",t,"sampler2D"].join(" ")+`;
`}function Un(t){this._renderer=t,this._cache={}}Un.prototype.getProgram=function(t,e,r){var i=this._cache,a=t.isSkinnedMesh&&t.isSkinnedMesh(),n=t.isInstancedMesh&&t.isInstancedMesh(),o="s"+e.shader.shaderID+"m"+e.getProgramKey();r&&(o+="se"+r.getProgramKey(t.lightGroup)),a&&(o+=",sk"+t.joints.length),n&&(o+=",is");var v=i[o];if(v)return v;var s=r?r.getLightsNumbers(t.lightGroup):{},u=this._renderer,l=u.gl,h=e.getEnabledTextures(),c="";if(a){var d={SKINNING:null,JOINT_COUNT:t.joints.length};t.joints.length>u.getMaxJointNumber()&&(d.USE_SKIN_MATRICES_TEXTURE=null),c+=`
`+pi(d)+`
`}n&&(c+=`
#define INSTANCING
`);var f=c+pi(e.vertexDefines,s,h),p=c+pi(e.fragmentDefines,s,h),m=f+`
`+e.shader.vertex,_=["OES_standard_derivatives","EXT_shader_texture_lod"].filter(function(b){return u.getGLExtension(b)!=null});_.indexOf("EXT_shader_texture_lod")>=0&&(p+=`
#define SUPPORT_TEXTURE_LOD`),_.indexOf("OES_standard_derivatives")>=0&&(p+=`
#define SUPPORT_STANDARD_DERIVATIVES`);var g=Nu(_)+`
`+Pu(e.precision)+`
`+p+`
`+e.shader.fragment,x=Ua(m,e.vertexDefines,s),T=Ua(g,e.fragmentDefines,s),v=new Lu;v.uniformSemantics=e.shader.uniformSemantics,v.attributes=e.shader.attributes;var w=v.buildProgram(l,e.shader,x,T);return v.__error=w,i[o]=v,v};var za=/uniform\s+(bool|float|int|vec2|vec3|vec4|ivec2|ivec3|ivec4|mat2|mat3|mat4|sampler2D|samplerCube)\s+([\s\S]*?);/g,Ru=/attribute\s+(float|int|vec2|vec3|vec4)\s+([\s\S]*?);/g,Ha=/#define\s+(\w+)?(\s+[\d-.]+)?\s*;?\s*\n/g,Ou={bool:"1i",int:"1i",sampler2D:"t",samplerCube:"t",float:"1f",vec2:"2f",vec3:"3f",vec4:"4f",ivec2:"2i",ivec3:"3i",ivec4:"4i",mat2:"m2",mat3:"m3",mat4:"m4"};function ae(t){for(var e=[],r=0;r<t;r++)e[r]=0;return e}var ka={bool:function(){return!0},int:function(){return 0},float:function(){return 0},sampler2D:function(){return null},samplerCube:function(){return null},vec2:function(){return ae(2)},vec3:function(){return ae(3)},vec4:function(){return ae(4)},ivec2:function(){return ae(2)},ivec3:function(){return ae(3)},ivec4:function(){return ae(4)},mat2:function(){return ae(4)},mat3:function(){return ae(9)},mat4:function(){return ae(16)},array:function(){return[]}},Ui=["POSITION","NORMAL","BINORMAL","TANGENT","TEXCOORD","TEXCOORD_0","TEXCOORD_1","COLOR","JOINT","WEIGHT"],zn=["SKIN_MATRIX","VIEWPORT_SIZE","VIEWPORT","DEVICEPIXELRATIO","WINDOW_SIZE","NEAR","FAR","TIME"],Hn=["WORLD","VIEW","PROJECTION","WORLDVIEW","VIEWPROJECTION","WORLDVIEWPROJECTION","WORLDINVERSE","VIEWINVERSE","PROJECTIONINVERSE","WORLDVIEWINVERSE","VIEWPROJECTIONINVERSE","WORLDVIEWPROJECTIONINVERSE","WORLDTRANSPOSE","VIEWTRANSPOSE","PROJECTIONTRANSPOSE","WORLDVIEWTRANSPOSE","VIEWPROJECTIONTRANSPOSE","WORLDVIEWPROJECTIONTRANSPOSE","WORLDINVERSETRANSPOSE","VIEWINVERSETRANSPOSE","PROJECTIONINVERSETRANSPOSE","WORLDVIEWINVERSETRANSPOSE","VIEWPROJECTIONINVERSETRANSPOSE","WORLDVIEWPROJECTIONINVERSETRANSPOSE"],Iu={vec4:4,vec3:3,vec2:2,float:1},mi={},kn={};function Bu(t,e){var r="vertex:"+t+"fragment:"+e;if(mi[r])return mi[r];var i=ct.genGUID();return mi[r]=i,kn[i]={vertex:t,fragment:e},i}function Va(t){return t.replace(/[ \t]*\/\/.*\n/g,"").replace(/[ \t]*\/\*[\s\S]*?\*\//g,"")}function Oe(){console.error("Wrong uniform/attributes syntax")}function Ga(t,e){for(var r=/[,=\(\):]/,i=e.replace(/:\s*\[\s*(.*)\s*\]/g,"="+t+"($1)").replace(/\s+/g,"").split(/(?=[,=\(\):])/g),a=[],n=0;n<i.length;n++)i[n].match(r)?a.push(i[n].charAt(0),i[n].slice(1)):a.push(i[n]);i=a;var o=0,s=1,u=2,l=3,h=4,c=5,d=o,f={},p=null,m;_(i[0]);function _(T){T||Oe();var v=T.match(/\[(.*?)\]/);m=T.replace(/\[(.*?)\]/,""),f[m]={},v&&(f[m].isArray=!0,f[m].arraySize=v[1])}for(var n=1;n<i.length;n++){var g=i[n];if(g){if(g==="="){if(d!==o&&d!==l){Oe();break}d=s;continue}else if(g===":"){d=h;continue}else if(g===","){if(d===u){if(!(p instanceof Array)){Oe();break}p.push(+i[++n])}else d=c;continue}else if(g===")"){f[m].value=new Q.Float32Array(p),p=null,d=c;continue}else if(g==="("){if(d!==u){Oe();break}if(!(p instanceof Array)){Oe();break}p.push(+i[++n]);continue}else if(g.indexOf("vec")>=0){if(d!==s&&d!==h){Oe();break}d=u,p=[];continue}else if(d===s){t==="bool"?f[m].value=g==="true":f[m].value=parseFloat(g),p=null;continue}else if(d===h){var x=g;Ui.indexOf(x)>=0||zn.indexOf(x)>=0||Hn.indexOf(x)>=0?f[m].semantic=x:x==="ignore"||x==="unconfigurable"?f[m].ignore=!0:t==="bool"?f[m].value=x==="true":f[m].value=parseFloat(x);continue}_(g),d=o}}return f}function U(t,e){typeof t=="object"&&(e=t.fragment,t=t.vertex),t=Va(t),e=Va(e),this._shaderID=Bu(t,e),this._vertexCode=U.parseImport(t),this._fragmentCode=U.parseImport(e),this.attributeSemantics={},this.matrixSemantics={},this.uniformSemantics={},this.matrixSemanticKeys=[],this.uniformTemplates={},this.attributes={},this.textures={},this.vertexDefines={},this.fragmentDefines={},this._parseAttributes(),this._parseUniforms(),this._parseDefines()}U.prototype={constructor:U,createUniforms:function(){var t={};for(var e in this.uniformTemplates){var r=this.uniformTemplates[e];t[e]={type:r.type,value:r.value()}}return t},_parseImport:function(){this._vertexCode=U.parseImport(this.vertex),this._fragmentCode=U.parseImport(this.fragment)},_addSemanticUniform:function(t,e,r){if(Ui.indexOf(r)>=0)this.attributeSemantics[r]={symbol:t,type:e};else if(Hn.indexOf(r)>=0){var i=!1,a=r;r.match(/TRANSPOSE$/)&&(i=!0,a=r.slice(0,-9)),this.matrixSemantics[r]={symbol:t,type:e,isTranspose:i,semanticNoTranspose:a}}else zn.indexOf(r)>=0&&(this.uniformSemantics[r]={symbol:t,type:e})},_addMaterialUniform:function(t,e,r,i,a,n){n[t]={type:r,value:a?ka.array:i||ka[e],semantic:null}},_parseUniforms:function(){var t={},e=this,r="vertex";this._uniformList=[],this._vertexCode=this._vertexCode.replace(za,a),r="fragment",this._fragmentCode=this._fragmentCode.replace(za,a),e.matrixSemanticKeys=Object.keys(this.matrixSemantics);function i(n){return n!=null?function(){return n}:null}function a(n,o,s){var u=Ga(o,s),l=[];for(var h in u){var c=u[h],d=c.semantic,f=h,p=Ou[o],m=i(u[h].value);u[h].isArray&&(f+="["+u[h].arraySize+"]",p+="v"),l.push(f),e._uniformList.push(h),c.ignore||((o==="sampler2D"||o==="samplerCube")&&(e.textures[h]={shaderType:r,type:o}),d?e._addSemanticUniform(h,p,d):e._addMaterialUniform(h,o,p,m,u[h].isArray,t))}return l.length>0?"uniform "+o+" "+l.join(",")+`;
`:""}this.uniformTemplates=t},_parseAttributes:function(){var t={},e=this;this._vertexCode=this._vertexCode.replace(Ru,r);function r(i,a,n){var o=Ga(a,n),s=Iu[a]||1,u=[];for(var l in o){var h=o[l].semantic;if(t[l]={type:"float",size:s,semantic:h||null},h){if(Ui.indexOf(h)<0)throw new Error('Unkown semantic "'+h+'"');e.attributeSemantics[h]={symbol:l,type:a}}u.push(l)}return"attribute "+a+" "+u.join(",")+`;
`}this.attributes=t},_parseDefines:function(){var t=this,e="vertex";this._vertexCode=this._vertexCode.replace(Ha,r),e="fragment",this._fragmentCode=this._fragmentCode.replace(Ha,r);function r(i,a,n){var o=e==="vertex"?t.vertexDefines:t.fragmentDefines;return o[a]||(n==="false"?o[a]=!1:n==="true"?o[a]=!0:o[a]=n?isNaN(parseFloat(n))?n.trim():parseFloat(n):null),""}},clone:function(){var t=kn[this._shaderID],e=new U(t.vertex,t.fragment);return e}};Object.defineProperty&&(Object.defineProperty(U.prototype,"shaderID",{get:function(){return this._shaderID}}),Object.defineProperty(U.prototype,"vertex",{get:function(){return this._vertexCode}}),Object.defineProperty(U.prototype,"fragment",{get:function(){return this._fragmentCode}}),Object.defineProperty(U.prototype,"uniforms",{get:function(){return this._uniformList}}));var Fu=/(@import)\s*([0-9a-zA-Z_\-\.]*)/g;U.parseImport=function(t){return t=t.replace(Fu,function(a,r,i){var a=U.source(i);return a?U.parseImport(a):(console.error('Shader chunk "'+i+'" not existed in library'),"")}),t};var Uu=/(@export)\s*([0-9a-zA-Z_\-\.]*)\s*\n([\s\S]*?)@end/g;U.import=function(t){t.replace(Uu,function(e,r,i,n){var n=n.replace(/(^[\s\t\xa0\u3000]+)|([\u3000\xa0\s\t]+\x24)/g,"");if(n){for(var o=i.split("."),s=U.codes,u=0,l;u<o.length-1;)l=o[u++],s[l]||(s[l]={}),s=s[l];l=o[u],s[l]=n}return n})};U.codes={};U.source=function(t){for(var e=t.split("."),r=U.codes,i=0;r&&i<e.length;){var a=e[i++];r=r[a]}return typeof r!="string"?(console.error('Shader "'+t+'" not existed in library'),""):r};const Vn=`@export clay.prez.vertex
uniform mat4 WVP : WORLDVIEWPROJECTION;
attribute vec3 pos : POSITION;
attribute vec2 uv : TEXCOORD_0;
uniform vec2 uvRepeat : [1.0, 1.0];
uniform vec2 uvOffset : [0.0, 0.0];
@import clay.chunk.skinning_header
@import clay.chunk.instancing_header
varying vec2 v_Texcoord;
void main()
{
 vec4 P = vec4(pos, 1.0);
#ifdef SKINNING
 @import clay.chunk.skin_matrix
 P = skinMatrixWS * P;
#endif
#ifdef INSTANCING
 @import clay.chunk.instancing_matrix
 P = instanceMat * P;
#endif
 gl_Position = WVP * P;
 v_Texcoord = uv * uvRepeat + uvOffset;
}
@end
@export clay.prez.fragment
uniform sampler2D alphaMap;
uniform float alphaCutoff: 0.0;
varying vec2 v_Texcoord;
void main()
{
 if (alphaCutoff > 0.0) {
 if (texture2D(alphaMap, v_Texcoord).a <= alphaCutoff) {
 discard;
 }
 }
 gl_FragColor = vec4(0.0,0.0,0.0,1.0);
}
@end`;U.import(Vn);var nt=D.create,Wa={};function Xa(t){return t.material}function zu(t,e,r){return e.uniforms[r].value}function Hu(t,e,r,i){return r!==i}function ku(t){return!0}function ja(){}var qa={float:M.FLOAT,byte:M.BYTE,ubyte:M.UNSIGNED_BYTE,short:M.SHORT,ushort:M.UNSIGNED_SHORT};function Vu(t,e,r){this.availableAttributes=t,this.availableAttributeSymbols=e,this.indicesBuffer=r,this.vao=null}function Gu(t){var e,r;this.bind=function(i){e||(e=Q.createCanvas(),e.width=e.height=1,e.getContext("2d"));var a=i.gl,n=!r;n&&(r=a.createTexture()),a.bindTexture(a.TEXTURE_2D,r),n&&a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e)},this.unbind=function(i){i.gl.bindTexture(i.gl.TEXTURE_2D,null)},this.isRenderable=function(){return!0}}var kt=At.extend(function(){return{canvas:null,_width:100,_height:100,devicePixelRatio:typeof window<"u"&&window.devicePixelRatio||1,clearColor:[0,0,0,0],clearBit:17664,alpha:!0,depth:!0,stencil:!1,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,throwError:!0,gl:null,viewport:{},maxJointNumber:20,__currentFrameBuffer:null,_viewportStack:[],_clearStack:[],_sceneRendering:null}},function(){this.canvas||(this.canvas=Q.createCanvas());var t=this.canvas;try{var e={alpha:this.alpha,depth:this.depth,stencil:this.stencil,antialias:this.antialias,premultipliedAlpha:this.premultipliedAlpha,preserveDrawingBuffer:this.preserveDrawingBuffer};if(this.gl=t.getContext("webgl",e)||t.getContext("experimental-webgl",e),!this.gl)throw new Error;this._glinfo=new Tu(this.gl),this.gl.targetRenderer&&console.error("Already created a renderer"),this.gl.targetRenderer=this,this.resize()}catch(r){throw"Error creating WebGL Context "+r}this._programMgr=new Un(this),this._placeholderTexture=new Gu},{resize:function(t,e){var r=this.canvas,i=this.devicePixelRatio;t!=null?(r.style&&(r.style.width=t+"px",r.style.height=e+"px"),r.width=t*i,r.height=e*i,this._width=t,this._height=e):(this._width=r.width/i,this._height=r.height/i),this.setViewport(0,0,this._width,this._height)},getWidth:function(){return this._width},getHeight:function(){return this._height},getViewportAspect:function(){var t=this.viewport;return t.width/t.height},setDevicePixelRatio:function(t){this.devicePixelRatio=t,this.resize(this._width,this._height)},getDevicePixelRatio:function(){return this.devicePixelRatio},getGLExtension:function(t){return this._glinfo.getExtension(t)},getGLParameter:function(t){return this._glinfo.getParameter(t)},setViewport:function(t,e,r,i,a){if(typeof t=="object"){var n=t;t=n.x,e=n.y,r=n.width,i=n.height,a=n.devicePixelRatio}a=a||this.devicePixelRatio,this.gl.viewport(t*a,e*a,r*a,i*a),this.viewport={x:t,y:e,width:r,height:i,devicePixelRatio:a}},saveViewport:function(){this._viewportStack.push(this.viewport)},restoreViewport:function(){this._viewportStack.length>0&&this.setViewport(this._viewportStack.pop())},saveClear:function(){this._clearStack.push({clearBit:this.clearBit,clearColor:this.clearColor})},restoreClear:function(){if(this._clearStack.length>0){var t=this._clearStack.pop();this.clearColor=t.clearColor,this.clearBit=t.clearBit}},bindSceneRendering:function(t){this._sceneRendering=t},render:function(t,e,r,i){var a=this.gl,n=this.clearColor;if(this.clearBit){a.colorMask(!0,!0,!0,!0),a.depthMask(!0);var o=this.viewport,s=!1,u=o.devicePixelRatio;(o.width!==this._width||o.height!==this._height||u&&u!==this.devicePixelRatio||o.x||o.y)&&(s=!0,a.enable(a.SCISSOR_TEST),a.scissor(o.x*u,o.y*u,o.width*u,o.height*u)),a.clearColor(n[0],n[1],n[2],n[3]),a.clear(this.clearBit),s&&a.disable(a.SCISSOR_TEST)}if(r||t.update(!1),t.updateLights(),e=e||t.getMainCamera(),!e){console.error("Can't find camera in the scene.");return}e.update();var l=t.updateRenderList(e,!0);this._sceneRendering=t;var h=l.opaque,c=l.transparent,d=t.material;t.trigger("beforerender",this,t,e,l),i?(this.renderPreZ(h,t,e),a.depthFunc(a.LEQUAL)):a.depthFunc(a.LESS);for(var f=nt(),p=y.create(),m=0;m<c.length;m++){var _=c[m];D.multiplyAffine(f,e.viewMatrix.array,_.worldTransform.array),y.transformMat4(p,_.position.array,f),_.__depth=p[2]}this.renderPass(h,e,{getMaterial:function(g){return d||g.material},sortCompare:this.opaqueSortCompare}),this.renderPass(c,e,{getMaterial:function(g){return d||g.material},sortCompare:this.transparentSortCompare}),t.trigger("afterrender",this,t,e,l),this._sceneRendering=null},getProgram:function(t,e,r){return e=e||t.material,this._programMgr.getProgram(t,e,r)},validateProgram:function(t){if(t.__error){var e=t.__error;if(Wa[t.__uid__])return;if(Wa[t.__uid__]=!0,this.throwError)throw new Error(e);this.trigger("error",e)}},updatePrograms:function(t,e,r){var i=r&&r.getMaterial||Xa;e=e||null;for(var a=0;a<t.length;a++){var n=t[a],o=i.call(this,n);if(a>0){var s=t[a-1],u=s.joints?s.joints.length:0,l=n.joints?n.joints.length:0;if(l===u&&n.material===s.material&&n.lightGroup===s.lightGroup){n.__program=s.__program;continue}}var h=this._programMgr.getProgram(n,o,e);this.validateProgram(h),n.__program=h}},renderPass:function(t,e,r){this.trigger("beforerenderpass",this,t,e,r),r=r||{},r.getMaterial=r.getMaterial||Xa,r.getUniform=r.getUniform||zu,r.isMaterialChanged=r.isMaterialChanged||Hu,r.beforeRender=r.beforeRender||ja,r.afterRender=r.afterRender||ja;var i=r.ifRender||ku;this.updatePrograms(t,this._sceneRendering,r),r.sortCompare&&t.sort(r.sortCompare);var a=this.viewport,n=a.devicePixelRatio,o=[a.x*n,a.y*n,a.width*n,a.height*n],s=this.devicePixelRatio,u=this.__currentFrameBuffer?[this.__currentFrameBuffer.getTextureWidth(),this.__currentFrameBuffer.getTextureHeight()]:[this._width*s,this._height*s],l=[o[2],o[3]],h=Date.now();e?(D.copy(at.VIEW,e.viewMatrix.array),D.copy(at.PROJECTION,e.projectionMatrix.array),D.copy(at.VIEWINVERSE,e.worldTransform.array)):(D.identity(at.VIEW),D.identity(at.PROJECTION),D.identity(at.VIEWINVERSE)),D.multiply(at.VIEWPROJECTION,at.PROJECTION,at.VIEW),D.invert(at.PROJECTIONINVERSE,at.PROJECTION),D.invert(at.VIEWPROJECTIONINVERSE,at.VIEWPROJECTION);for(var c=this.gl,d=this._sceneRendering,f,p,m,_,g,x,T,v,w,b,L,A,P=null,H=0;H<t.length;H++){var O=t[H],z=O.worldTransform!=null,k;if(i(O)){z&&(k=O.isSkinnedMesh&&O.isSkinnedMesh()?O.offsetMatrix?O.offsetMatrix.array:at.IDENTITY:O.worldTransform.array);var F=O.geometry,W=r.getMaterial.call(this,O),X=O.__program,j=W.shader,it=F.__uid__+"-"+X.__uid__,_t=it!==b;b=it,z&&(D.copy(at.WORLD,k),D.multiply(at.WORLDVIEWPROJECTION,at.VIEWPROJECTION,k),D.multiplyAffine(at.WORLDVIEW,at.VIEW,k),(j.matrixSemantics.WORLDINVERSE||j.matrixSemantics.WORLDINVERSETRANSPOSE)&&D.invert(at.WORLDINVERSE,k),(j.matrixSemantics.WORLDVIEWINVERSE||j.matrixSemantics.WORLDVIEWINVERSETRANSPOSE)&&D.invert(at.WORLDVIEWINVERSE,at.WORLDVIEW),(j.matrixSemantics.WORLDVIEWPROJECTIONINVERSE||j.matrixSemantics.WORLDVIEWPROJECTIONINVERSETRANSPOSE)&&D.invert(at.WORLDVIEWPROJECTIONINVERSE,at.WORLDVIEWPROJECTION)),O.beforeRender&&O.beforeRender(this),r.beforeRender.call(this,O,W,f);var St=X!==p;St?(X.bind(this),X.setUniformOfSemantic(c,"VIEWPORT",o),X.setUniformOfSemantic(c,"WINDOW_SIZE",u),e&&(X.setUniformOfSemantic(c,"NEAR",e.near),X.setUniformOfSemantic(c,"FAR",e.far)),X.setUniformOfSemantic(c,"DEVICEPIXELRATIO",n),X.setUniformOfSemantic(c,"TIME",h),X.setUniformOfSemantic(c,"VIEWPORT_SIZE",l),d&&d.setLightUniforms(X,O.lightGroup,this)):X=p,(St||r.isMaterialChanged(O,m,W,f))&&(W.depthTest!==_&&(W.depthTest?c.enable(c.DEPTH_TEST):c.disable(c.DEPTH_TEST),_=W.depthTest),W.depthMask!==g&&(c.depthMask(W.depthMask),g=W.depthMask),W.transparent!==w&&(W.transparent?c.enable(c.BLEND):c.disable(c.BLEND),w=W.transparent),W.transparent&&(W.blend?W.blend(c):(c.blendEquationSeparate(c.FUNC_ADD,c.FUNC_ADD),c.blendFuncSeparate(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA,c.ONE,c.ONE_MINUS_SRC_ALPHA))),A=this._bindMaterial(O,W,X,m||null,f||null,p||null,r.getUniform),f=W);var ft=j.matrixSemanticKeys;if(z)for(var yt=0;yt<ft.length;yt++){var dt=ft[yt],Mt=j.matrixSemantics[dt],Ft=at[dt];if(Mt.isTranspose){var It=at[Mt.semanticNoTranspose];D.transpose(Ft,It)}X.setUniform(c,Mt.type,Mt.symbol,Ft)}O.cullFace!==T&&(T=O.cullFace,c.cullFace(T)),O.frontFace!==v&&(v=O.frontFace,c.frontFace(v)),O.culling!==x&&(x=O.culling,x?c.enable(c.CULL_FACE):c.disable(c.CULL_FACE)),this._updateSkeleton(O,X,A),_t&&(L=this._bindVAO(P,j,F,X)),this._renderObject(O,L,X),r.afterRender(this,O),O.afterRender&&O.afterRender(this),p=X,m=O}}this.trigger("afterrenderpass",this,t,e,r)},getMaxJointNumber:function(){return this.maxJointNumber},_updateSkeleton:function(t,e,r){var i=this.gl,a=t.skeleton;if(a)if(a.update(),t.joints.length>this.getMaxJointNumber()){var n=a.getSubSkinMatricesTexture(t.__uid__,t.joints);e.useTextureSlot(this,n,r),e.setUniform(i,"1i","skinMatricesTexture",r),e.setUniform(i,"1f","skinMatricesTextureSize",n.width)}else{var o=a.getSubSkinMatrices(t.__uid__,t.joints);e.setUniformOfSemantic(i,"SKIN_MATRIX",o)}},_renderObject:function(t,e,r){var i=this.gl,a=t.geometry,n=t.mode;n==null&&(n=4);var o=null,s=t.isInstancedMesh&&t.isInstancedMesh();if(s&&(o=this.getGLExtension("ANGLE_instanced_arrays"),!o)){console.warn("Device not support ANGLE_instanced_arrays extension");return}var u;if(s&&(u=this._bindInstancedAttributes(t,r,o)),e.indicesBuffer){var l=this.getGLExtension("OES_element_index_uint"),h=l&&a.indices instanceof Uint32Array,c=h?i.UNSIGNED_INT:i.UNSIGNED_SHORT;s?o.drawElementsInstancedANGLE(n,e.indicesBuffer.count,c,0,t.getInstanceCount()):i.drawElements(n,e.indicesBuffer.count,c,0)}else s?o.drawArraysInstancedANGLE(n,0,a.vertexCount,t.getInstanceCount()):i.drawArrays(n,0,a.vertexCount);if(s)for(var d=0;d<u.length;d++)i.disableVertexAttribArray(u[d])},_bindInstancedAttributes:function(t,e,r){for(var i=this.gl,a=t.getInstancedAttributesBuffers(this),n=[],o=0;o<a.length;o++){var s=a[o],u=e.getAttribLocation(i,s.symbol);if(!(u<0)){var l=qa[s.type]||i.FLOAT;i.enableVertexAttribArray(u),i.bindBuffer(i.ARRAY_BUFFER,s.buffer),i.vertexAttribPointer(u,s.size,l,!1,0,0),r.vertexAttribDivisorANGLE(u,s.divisor),n.push(u)}}return n},_bindMaterial:function(t,e,r,i,a,n,o){for(var s=this.gl,u=n===r,l=r.currentTextureSlot(),h=e.getEnabledUniforms(),c=e.getTextureUniforms(),d=this._placeholderTexture,f=0;f<c.length;f++){var p=c[f],m=o(t,e,p),_=e.uniforms[p].type;if(_==="t"&&m)m.__slot=-1;else if(_==="tv")for(var g=0;g<m.length;g++)m[g]&&(m[g].__slot=-1)}d.__slot=-1;for(var f=0;f<h.length;f++){var p=h[f],x=e.uniforms[p],m=o(t,e,p),_=x.type,T=_==="t";if(T&&(!m||!m.isRenderable())&&(m=d),a&&u){var v=o(i,a,p);if(T&&(!v||!v.isRenderable())&&(v=d),v===m){if(T)r.takeCurrentTextureSlot(this,null);else if(_==="tv"&&m)for(var g=0;g<m.length;g++)r.takeCurrentTextureSlot(this,null);continue}}if(m!=null)if(T)if(m.__slot<0){var w=r.currentTextureSlot(),b=r.setUniform(s,"1i",p,w);b&&(r.takeCurrentTextureSlot(this,m),m.__slot=w)}else r.setUniform(s,"1i",p,m.__slot);else if(Array.isArray(m)){if(m.length===0)continue;if(_==="tv"){if(!r.hasUniform(p))continue;for(var L=[],g=0;g<m.length;g++){var A=m[g];if(A.__slot<0){var w=r.currentTextureSlot();L.push(w),r.takeCurrentTextureSlot(this,A),A.__slot=w}else L.push(A.__slot)}r.setUniform(s,"1iv",p,L)}else r.setUniform(s,x.type,p,m)}else r.setUniform(s,x.type,p,m)}var P=r.currentTextureSlot();return r.resetTextureSlot(l),P},_bindVAO:function(t,e,r,i){var a=!r.dynamic,n=this.gl,o=this.__uid__+"-"+i.__uid__,s=r.__vaoCache[o];if(!s){var u=r.getBufferChunks(this);if(!u||!u.length)return;for(var l=u[0],h=l.attributeBuffers,v=l.indicesBuffer,T=[],c=[],d=0;d<h.length;d++){var f=h[d],p=f.name,m=f.semantic,_;if(m){var g=e.attributeSemantics[m];_=g&&g.symbol}else _=p;_&&i.attributes[_]&&(T.push(f),c.push(_))}s=new Vu(T,c,v),a&&(r.__vaoCache[o]=s)}var x=!0;t&&a&&(s.vao==null?s.vao=t.createVertexArrayOES():x=!1,t.bindVertexArrayOES(s.vao));var T=s.availableAttributes,v=s.indicesBuffer;if(x){for(var w=i.enableAttributes(this,s.availableAttributeSymbols,t&&a&&s),d=0;d<T.length;d++){var b=w[d];if(b!==-1){var f=T[d],L=f.buffer,A=f.size,P=qa[f.type]||n.FLOAT;n.bindBuffer(n.ARRAY_BUFFER,L),n.vertexAttribPointer(b,A,P,!1,0,0)}}r.isUseIndices()&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,v.buffer)}return s},renderPreZ:function(t,e,r){var i=this.gl,a=this._prezMaterial||new ue({shader:new U(U.source("clay.prez.vertex"),U.source("clay.prez.fragment"))});this._prezMaterial=a,i.colorMask(!1,!1,!1,!1),i.depthMask(!0),this.renderPass(t,r,{ifRender:function(n){return!n.ignorePreZ},isMaterialChanged:function(n,o){var s=n.material,u=o.material;return s.get("diffuseMap")!==u.get("diffuseMap")||(s.get("alphaCutoff")||0)!==(u.get("alphaCutoff")||0)},getUniform:function(n,o,s){if(s==="alphaMap")return n.material.get("diffuseMap");if(s==="alphaCutoff"){if(n.material.isDefined("fragment","ALPHA_TEST")&&n.material.get("diffuseMap")){var u=n.material.get("alphaCutoff");return u||0}return 0}else return s==="uvRepeat"?n.material.get("uvRepeat"):s==="uvOffset"?n.material.get("uvOffset"):o.get(s)},getMaterial:function(){return a},sort:this.opaqueSortCompare}),i.colorMask(!0,!0,!0,!0),i.depthMask(!0)},disposeScene:function(t){this.disposeNode(t,!0,!0),t.dispose()},disposeNode:function(t,e,r){t.getParent()&&t.getParent().remove(t);var i={};t.traverse(function(a){var n=a.material;if(a.geometry&&e&&a.geometry.dispose(this),r&&n&&!i[n.__uid__]){for(var o=n.getTextureUniforms(),s=0;s<o.length;s++){var u=o[s],l=n.uniforms[u].value,h=n.uniforms[u].type;if(l){if(h==="t")l.dispose&&l.dispose(this);else if(h==="tv")for(var c=0;c<l.length;c++)l[c]&&l[c].dispose&&l[c].dispose(this)}}i[n.__uid__]=!0}a.dispose&&a.dispose(this)},this)},disposeGeometry:function(t){t.dispose(this)},disposeTexture:function(t){t.dispose(this)},disposeFrameBuffer:function(t){t.dispose(this)},dispose:function(){},screenToNDC:function(t,e,r){r||(r=new G),e=this._height-e;var i=this.viewport,a=r.array;return a[0]=(t-i.x)/i.width,a[0]=a[0]*2-1,a[1]=(e-i.y)/i.height,a[1]=a[1]*2-1,r}});kt.opaqueSortCompare=kt.prototype.opaqueSortCompare=function(t,e){return t.renderOrder===e.renderOrder?t.__program===e.__program?t.material===e.material?t.geometry.__uid__-e.geometry.__uid__:t.material.__uid__-e.material.__uid__:t.__program&&e.__program?t.__program.__uid__-e.__program.__uid__:0:t.renderOrder-e.renderOrder};kt.transparentSortCompare=kt.prototype.transparentSortCompare=function(t,e){return t.renderOrder===e.renderOrder?t.__depth===e.__depth?t.__program===e.__program?t.material===e.material?t.geometry.__uid__-e.geometry.__uid__:t.material.__uid__-e.material.__uid__:t.__program&&e.__program?t.__program.__uid__-e.__program.__uid__:0:t.__depth-e.__depth:t.renderOrder-e.renderOrder};var at={IDENTITY:nt(),WORLD:nt(),VIEW:nt(),PROJECTION:nt(),WORLDVIEW:nt(),VIEWPROJECTION:nt(),WORLDVIEWPROJECTION:nt(),WORLDINVERSE:nt(),VIEWINVERSE:nt(),PROJECTIONINVERSE:nt(),WORLDVIEWINVERSE:nt(),VIEWPROJECTIONINVERSE:nt(),WORLDVIEWPROJECTIONINVERSE:nt(),WORLDTRANSPOSE:nt(),VIEWTRANSPOSE:nt(),PROJECTIONTRANSPOSE:nt(),WORLDVIEWTRANSPOSE:nt(),VIEWPROJECTIONTRANSPOSE:nt(),WORLDVIEWPROJECTIONTRANSPOSE:nt(),WORLDINVERSETRANSPOSE:nt(),VIEWINVERSETRANSPOSE:nt(),PROJECTIONINVERSETRANSPOSE:nt(),WORLDVIEWINVERSETRANSPOSE:nt(),VIEWPROJECTIONINVERSETRANSPOSE:nt(),WORLDVIEWPROJECTIONINVERSETRANSPOSE:nt()};kt.COLOR_BUFFER_BIT=M.COLOR_BUFFER_BIT;kt.DEPTH_BUFFER_BIT=M.DEPTH_BUFFER_BIT;kt.STENCIL_BUFFER_BIT=M.STENCIL_BUFFER_BIT;var er="__dt__",We=function(){this._contextId=0,this._caches=[],this._context={}};We.prototype={use:function(t,e){var r=this._caches;r[t]||(r[t]={},e&&(r[t]=e())),this._contextId=t,this._context=r[t]},put:function(t,e){this._context[t]=e},get:function(t){return this._context[t]},dirty:function(t){t=t||"";var e=er+t;this.put(e,!0)},dirtyAll:function(t){t=t||"";for(var e=er+t,r=this._caches,i=0;i<r.length;i++)r[i]&&(r[i][e]=!0)},fresh:function(t){t=t||"";var e=er+t;this.put(e,!1)},freshAll:function(t){t=t||"";for(var e=er+t,r=this._caches,i=0;i<r.length;i++)r[i]&&(r[i][e]=!1)},isDirty:function(t){t=t||"";var e=er+t,r=this._context;return!r.hasOwnProperty(e)||r[e]===!0},deleteContext:function(t){delete this._caches[t],this._context={}},delete:function(t){delete this._context[t]},clearAll:function(){this._caches={}},getContext:function(){return this._context},eachContext:function(t,e){var r=Object.keys(this._caches);r.forEach(function(i){t&&t.call(e,i)})},miss:function(t){return!this._context.hasOwnProperty(t)}};We.prototype.constructor=We;var R=At.extend({width:512,height:512,type:M.UNSIGNED_BYTE,format:M.RGBA,wrapS:M.REPEAT,wrapT:M.REPEAT,minFilter:M.LINEAR_MIPMAP_LINEAR,magFilter:M.LINEAR,useMipmap:!0,anisotropic:1,flipY:!0,sRGB:!0,unpackAlignment:4,premultiplyAlpha:!1,dynamic:!1,NPOT:!1,__used:0},function(){this._cache=new We},{getWebGLTexture:function(t){var e=t.gl,r=this._cache;return r.use(t.__uid__),r.miss("webgl_texture")&&r.put("webgl_texture",e.createTexture()),this.dynamic?this.update(t):r.isDirty()&&(this.update(t),r.fresh()),r.get("webgl_texture")},bind:function(){},unbind:function(){},dirty:function(){this._cache&&this._cache.dirtyAll()},update:function(t){},updateCommon:function(t){var e=t.gl;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,this.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,this.unpackAlignment),this.format===M.DEPTH_COMPONENT&&(this.useMipmap=!1);var r=t.getGLExtension("EXT_sRGB");this.format===R.SRGB&&!r&&(this.format=R.RGB),this.format===R.SRGB_ALPHA&&!r&&(this.format=R.RGBA),this.NPOT=!this.isPowerOfTwo()},getAvailableWrapS:function(){return this.NPOT?M.CLAMP_TO_EDGE:this.wrapS},getAvailableWrapT:function(){return this.NPOT?M.CLAMP_TO_EDGE:this.wrapT},getAvailableMinFilter:function(){var t=this.minFilter;return this.NPOT||!this.useMipmap?t===M.NEAREST_MIPMAP_NEAREST||t===M.NEAREST_MIPMAP_LINEAR?M.NEAREST:t===M.LINEAR_MIPMAP_LINEAR||t===M.LINEAR_MIPMAP_NEAREST?M.LINEAR:t:t},getAvailableMagFilter:function(){return this.magFilter},nextHighestPowerOfTwo:function(t){--t;for(var e=1;e<32;e<<=1)t=t|t>>e;return t+1},dispose:function(t){var e=this._cache;e.use(t.__uid__);var r=e.get("webgl_texture");r&&t.gl.deleteTexture(r),e.deleteContext(t.__uid__)},isRenderable:function(){},isPowerOfTwo:function(){}});Object.defineProperty(R.prototype,"width",{get:function(){return this._width},set:function(t){this._width=t}});Object.defineProperty(R.prototype,"height",{get:function(){return this._height},set:function(t){this._height=t}});R.BYTE=M.BYTE;R.UNSIGNED_BYTE=M.UNSIGNED_BYTE;R.SHORT=M.SHORT;R.UNSIGNED_SHORT=M.UNSIGNED_SHORT;R.INT=M.INT;R.UNSIGNED_INT=M.UNSIGNED_INT;R.FLOAT=M.FLOAT;R.HALF_FLOAT=36193;R.UNSIGNED_INT_24_8_WEBGL=34042;R.DEPTH_COMPONENT=M.DEPTH_COMPONENT;R.DEPTH_STENCIL=M.DEPTH_STENCIL;R.ALPHA=M.ALPHA;R.RGB=M.RGB;R.RGBA=M.RGBA;R.LUMINANCE=M.LUMINANCE;R.LUMINANCE_ALPHA=M.LUMINANCE_ALPHA;R.SRGB=35904;R.SRGB_ALPHA=35906;R.COMPRESSED_RGB_S3TC_DXT1_EXT=33776;R.COMPRESSED_RGBA_S3TC_DXT1_EXT=33777;R.COMPRESSED_RGBA_S3TC_DXT3_EXT=33778;R.COMPRESSED_RGBA_S3TC_DXT5_EXT=33779;R.NEAREST=M.NEAREST;R.LINEAR=M.LINEAR;R.NEAREST_MIPMAP_NEAREST=M.NEAREST_MIPMAP_NEAREST;R.LINEAR_MIPMAP_NEAREST=M.LINEAR_MIPMAP_NEAREST;R.NEAREST_MIPMAP_LINEAR=M.NEAREST_MIPMAP_LINEAR;R.LINEAR_MIPMAP_LINEAR=M.LINEAR_MIPMAP_LINEAR;R.REPEAT=M.REPEAT;R.CLAMP_TO_EDGE=M.CLAMP_TO_EDGE;R.MIRRORED_REPEAT=M.MIRRORED_REPEAT;var mr={};mr.isPowerOfTwo=function(t){return(t&t-1)===0};mr.nextPowerOfTwo=function(t){return t--,t|=t>>1,t|=t>>2,t|=t>>4,t|=t>>8,t|=t>>16,t++,t};mr.nearestPowerOfTwo=function(t){return Math.pow(2,Math.round(Math.log(t)/Math.LN2))};var Za=mr.isPowerOfTwo;function Ya(t){return Math.pow(2,Math.round(Math.log(t)/Math.LN2))}function Wu(t,e){var r=Ya(t.width),i=Ya(t.height);e=e||document.createElement("canvas"),e.width=r,e.height=i;var a=e.getContext("2d");return a.drawImage(t.image,0,0,r,i),e}var K=R.extend(function(){return{image:null,pixels:null,mipmaps:[],convertToPOT:!1}},{textureType:"texture2D",update:function(t){var e=t.gl;e.bindTexture(e.TEXTURE_2D,this._cache.get("webgl_texture")),this.updateCommon(t);var r=this.format,i=this.type,a=!!(this.convertToPOT&&!this.mipmaps.length&&this.image&&(this.wrapS===R.REPEAT||this.wrapT===R.REPEAT)&&this.NPOT);e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,a?this.wrapS:this.getAvailableWrapS()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,a?this.wrapT:this.getAvailableWrapT()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a?this.magFilter:this.getAvailableMagFilter()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a?this.minFilter:this.getAvailableMinFilter());var n=t.getGLExtension("EXT_texture_filter_anisotropic");if(n&&this.anisotropic>1&&e.texParameterf(e.TEXTURE_2D,n.TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropic),i===36193){var o=t.getGLExtension("OES_texture_half_float");o||(i=M.FLOAT)}if(this.mipmaps.length)for(var s=this.width,u=this.height,l=0;l<this.mipmaps.length;l++){var h=this.mipmaps[l];this._updateTextureData(e,h,l,s,u,r,i,!1),s/=2,u/=2}else this._updateTextureData(e,this,0,this.width,this.height,r,i,a),this.useMipmap&&(!this.NPOT||a)&&e.generateMipmap(e.TEXTURE_2D);e.bindTexture(e.TEXTURE_2D,null)},_updateTextureData:function(t,e,r,i,a,n,o,s){if(e.image){var u=e.image;s&&(this._potCanvas=Wu(this,this._potCanvas),u=this._potCanvas),t.texImage2D(t.TEXTURE_2D,r,n,n,o,u)}else n<=R.COMPRESSED_RGBA_S3TC_DXT5_EXT&&n>=R.COMPRESSED_RGB_S3TC_DXT1_EXT?t.compressedTexImage2D(t.TEXTURE_2D,r,n,i,a,0,e.pixels):t.texImage2D(t.TEXTURE_2D,r,n,i,a,0,n,o,e.pixels)},generateMipmap:function(t){var e=t.gl;this.useMipmap&&!this.NPOT&&(e.bindTexture(e.TEXTURE_2D,this._cache.get("webgl_texture")),e.generateMipmap(e.TEXTURE_2D))},isPowerOfTwo:function(){return Za(this.width)&&Za(this.height)},isRenderable:function(){return this.image?this.image.width>0&&this.image.height>0:!!(this.width&&this.height)},bind:function(t){t.gl.bindTexture(t.gl.TEXTURE_2D,this.getWebGLTexture(t))},unbind:function(t){t.gl.bindTexture(t.gl.TEXTURE_2D,null)},load:function(t,e){var r=Q.createImage();e&&(r.crossOrigin=e);var i=this;return r.onload=function(){i.dirty(),i.trigger("success",i)},r.onerror=function(){i.trigger("error",i)},r.src=t,this.image=r,this}});Object.defineProperty(K.prototype,"width",{get:function(){return this.image?this.image.width:this._width},set:function(t){this.image?console.warn("Texture from image can't set width"):(this._width!==t&&this.dirty(),this._width=t)}});Object.defineProperty(K.prototype,"height",{get:function(){return this.image?this.image.height:this._height},set:function(t){this.image?console.warn("Texture from image can't set height"):(this._height!==t&&this.dirty(),this._height=t)}});function Gn(t){return{byte:Q.Int8Array,ubyte:Q.Uint8Array,short:Q.Int16Array,ushort:Q.Uint16Array}[t]||Q.Float32Array}function _i(t){return"attr_"+t}function Xe(t,e,r,i){switch(this.name=t,this.type=e,this.size=r,this.semantic=i||"",this.value=null,r){case 1:this.get=function(a){return this.value[a]},this.set=function(a,n){this.value[a]=n},this.copy=function(a,n){this.value[a]=this.value[a]};break;case 2:this.get=function(a,n){var o=this.value;return n[0]=o[a*2],n[1]=o[a*2+1],n},this.set=function(a,n){var o=this.value;o[a*2]=n[0],o[a*2+1]=n[1]},this.copy=function(a,n){var o=this.value;n*=2,a*=2,o[a]=o[n],o[a+1]=o[n+1]};break;case 3:this.get=function(a,n){var o=a*3,s=this.value;return n[0]=s[o],n[1]=s[o+1],n[2]=s[o+2],n},this.set=function(a,n){var o=a*3,s=this.value;s[o]=n[0],s[o+1]=n[1],s[o+2]=n[2]},this.copy=function(a,n){var o=this.value;n*=3,a*=3,o[a]=o[n],o[a+1]=o[n+1],o[a+2]=o[n+2]};break;case 4:this.get=function(a,n){var o=this.value,s=a*4;return n[0]=o[s],n[1]=o[s+1],n[2]=o[s+2],n[3]=o[s+3],n},this.set=function(a,n){var o=this.value,s=a*4;o[s]=n[0],o[s+1]=n[1],o[s+2]=n[2],o[s+3]=n[3]},this.copy=function(a,n){var o=this.value;n*=4,a*=4,o[a]=o[n],o[a+1]=o[n+1],o[a+2]=o[n+2],o[a+3]=o[n+3]}}}Xe.prototype.init=function(t){if(!this.value||this.value.length!==t*this.size){var e=Gn(this.type);this.value=new e(t*this.size)}};Xe.prototype.fromArray=function(t){var e=Gn(this.type),r;if(t[0]&&t[0].length){var i=0,a=this.size;r=new e(t.length*a);for(var n=0;n<t.length;n++)for(var o=0;o<a;o++)r[i++]=t[n][o]}else r=new e(t);this.value=r};Xe.prototype.clone=function(t){var e=new Xe(this.name,this.type,this.size,this.semantic);return t&&console.warn("todo"),e};function Wn(t,e,r,i,a){this.name=t,this.type=e,this.buffer=r,this.size=i,this.semantic=a,this.symbol="",this.needsRemove=!1}function Xn(t){this.buffer=t,this.count=0}var Rt=At.extend(function(){return{attributes:{},indices:null,dynamic:!0,_enabledAttributes:null,__used:0}},function(){this._cache=new We,this._attributeList=Object.keys(this.attributes),this.__vaoCache={}},{mainAttribute:"",pick:null,pickByRay:null,dirty:function(){for(var t=this.getEnabledAttributes(),e=0;e<t.length;e++)this.dirtyAttribute(t[e]);this.dirtyIndices(),this._enabledAttributes=null,this._cache.dirty("any")},dirtyIndices:function(){this._cache.dirtyAll("indices")},dirtyAttribute:function(t){this._cache.dirtyAll(_i(t)),this._cache.dirtyAll("attributes")},getTriangleIndices:function(t,e){if(t<this.triangleCount&&t>=0){e||(e=[]);var r=this.indices;return e[0]=r[t*3],e[1]=r[t*3+1],e[2]=r[t*3+2],e}},setTriangleIndices:function(t,e){var r=this.indices;r[t*3]=e[0],r[t*3+1]=e[1],r[t*3+2]=e[2]},isUseIndices:function(){return!!this.indices},initIndicesFromArray:function(t){var e,r=this.vertexCount>65535?Q.Uint32Array:Q.Uint16Array;if(t[0]&&t[0].length){var i=0,a=3;e=new r(t.length*a);for(var n=0;n<t.length;n++)for(var o=0;o<a;o++)e[i++]=t[n][o]}else e=new r(t);this.indices=e},createAttribute:function(t,e,r,i){var a=new Xe(t,e,r,i);return this.attributes[t]&&this.removeAttribute(t),this.attributes[t]=a,this._attributeList.push(t),a},removeAttribute:function(t){var e=this._attributeList,r=e.indexOf(t);return r>=0?(e.splice(r,1),delete this.attributes[t],!0):!1},getAttribute:function(t){return this.attributes[t]},getEnabledAttributes:function(){var t=this._enabledAttributes,e=this._attributeList;if(t)return t;for(var r=[],i=this.vertexCount,a=0;a<e.length;a++){var n=e[a],o=this.attributes[n];o.value&&o.value.length===i*o.size&&r.push(n)}return this._enabledAttributes=r,r},getBufferChunks:function(t){var e=this._cache;e.use(t.__uid__);var r=e.isDirty("attributes"),i=e.isDirty("indices");if(r||i){this._updateBuffer(t.gl,r,i);for(var a=this.getEnabledAttributes(),n=0;n<a.length;n++)e.fresh(_i(a[n]));e.fresh("attributes"),e.fresh("indices")}return e.fresh("any"),e.get("chunks")},_updateBuffer:function(t,e,r){var i=this._cache,a=i.get("chunks"),n=!1;a||(a=[],a[0]={attributeBuffers:[],indicesBuffer:null},i.put("chunks",a),n=!0);var o=a[0],s=o.attributeBuffers,u=o.indicesBuffer;if(e||n){var l=this.getEnabledAttributes(),h={};if(!n)for(var c=0;c<s.length;c++)h[s[c].name]=s[c];for(var d=0;d<l.length;d++){var f=l[d],p=this.attributes[f],m;n||(m=h[f]);var _;m?_=m.buffer:_=t.createBuffer(),i.isDirty(_i(f))&&(t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,p.value,this.dynamic?t.DYNAMIC_DRAW:t.STATIC_DRAW)),s[d]=new Wn(f,p.type,_,p.size,p.semantic)}for(var c=d;c<s.length;c++)t.deleteBuffer(s[c].buffer);s.length=d}this.isUseIndices()&&(r||n)&&(u||(u=new Xn(t.createBuffer()),o.indicesBuffer=u),u.count=this.indices.length,t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,u.buffer),t.bufferData(t.ELEMENT_ARRAY_BUFFER,this.indices,this.dynamic?t.DYNAMIC_DRAW:t.STATIC_DRAW))},dispose:function(t){var e=this._cache;e.use(t.__uid__);var r=e.get("chunks");if(r)for(var i=0;i<r.length;i++){for(var a=r[i],n=0;n<a.attributeBuffers.length;n++){var o=a.attributeBuffers[n];t.gl.deleteBuffer(o.buffer)}a.indicesBuffer&&t.gl.deleteBuffer(a.indicesBuffer.buffer)}if(this.__vaoCache){var s=t.getGLExtension("OES_vertex_array_object");for(var u in this.__vaoCache){var l=this.__vaoCache[u].vao;l&&s.deleteVertexArrayOES(l)}}this.__vaoCache={},e.deleteContext(t.__uid__)}});Object.defineProperty&&(Object.defineProperty(Rt.prototype,"vertexCount",{enumerable:!1,get:function(){var t=this.attributes[this.mainAttribute];return t||(t=this.attributes[this._attributeList[0]]),!t||!t.value?0:t.value.length/t.size}}),Object.defineProperty(Rt.prototype,"triangleCount",{enumerable:!1,get:function(){var t=this.indices;return t?t.length/3:0}}));Rt.STATIC_DRAW=M.STATIC_DRAW;Rt.DYNAMIC_DRAW=M.DYNAMIC_DRAW;Rt.STREAM_DRAW=M.STREAM_DRAW;Rt.AttributeBuffer=Wn;Rt.IndicesBuffer=Xn;Rt.Attribute=Xe;var Lt=y.create,Ie=y.add,xe=y.set,Yt=Rt.Attribute,J=Rt.extend(function(){return{attributes:{position:new Yt("position","float",3,"POSITION"),texcoord0:new Yt("texcoord0","float",2,"TEXCOORD_0"),texcoord1:new Yt("texcoord1","float",2,"TEXCOORD_1"),normal:new Yt("normal","float",3,"NORMAL"),tangent:new Yt("tangent","float",4,"TANGENT"),color:new Yt("color","float",4,"COLOR"),weight:new Yt("weight","float",3,"WEIGHT"),joint:new Yt("joint","float",4,"JOINT"),barycentric:new Yt("barycentric","float",3,null)},boundingBox:null}},{mainAttribute:"position",updateBoundingBox:function(){var t=this.boundingBox;t||(t=this.boundingBox=new bt);var e=this.attributes.position.value;if(e&&e.length){var r=t.min,i=t.max,a=r.array,n=i.array;y.set(a,e[0],e[1],e[2]),y.set(n,e[0],e[1],e[2]);for(var o=3;o<e.length;){var s=e[o++],u=e[o++],l=e[o++];s<a[0]&&(a[0]=s),u<a[1]&&(a[1]=u),l<a[2]&&(a[2]=l),s>n[0]&&(n[0]=s),u>n[1]&&(n[1]=u),l>n[2]&&(n[2]=l)}r._dirty=!0,i._dirty=!0}},generateVertexNormals:function(){if(this.vertexCount){var t=this.indices,e=this.attributes,r=e.position.value,i=e.normal.value;if(!i||i.length!==r.length)i=e.normal.value=new Q.Float32Array(r.length);else for(var a=0;a<i.length;a++)i[a]=0;for(var n=Lt(),o=Lt(),s=Lt(),u=Lt(),l=Lt(),h=Lt(),c=t?t.length:this.vertexCount,d,f,p,m=0;m<c;){t?(d=t[m++],f=t[m++],p=t[m++]):(d=m++,f=m++,p=m++),xe(n,r[d*3],r[d*3+1],r[d*3+2]),xe(o,r[f*3],r[f*3+1],r[f*3+2]),xe(s,r[p*3],r[p*3+1],r[p*3+2]),y.sub(u,n,o),y.sub(l,o,s),y.cross(h,u,l);for(var a=0;a<3;a++)i[d*3+a]=i[d*3+a]+h[a],i[f*3+a]=i[f*3+a]+h[a],i[p*3+a]=i[p*3+a]+h[a]}for(var a=0;a<i.length;)xe(h,i[a],i[a+1],i[a+2]),y.normalize(h,h),i[a++]=h[0],i[a++]=h[1],i[a++]=h[2];this.dirty()}},generateFaceNormals:function(){if(this.vertexCount){this.isUniqueVertex()||this.generateUniqueVertex();var t=this.indices,e=this.attributes,r=e.position.value,i=e.normal.value,a=Lt(),n=Lt(),o=Lt(),s=Lt(),u=Lt(),l=Lt();i||(i=e.normal.value=new Float32Array(r.length));for(var h=t?t.length:this.vertexCount,c,d,f,p=0;p<h;){t?(c=t[p++],d=t[p++],f=t[p++]):(c=p++,d=p++,f=p++),xe(a,r[c*3],r[c*3+1],r[c*3+2]),xe(n,r[d*3],r[d*3+1],r[d*3+2]),xe(o,r[f*3],r[f*3+1],r[f*3+2]),y.sub(s,a,n),y.sub(u,n,o),y.cross(l,s,u),y.normalize(l,l);for(var m=0;m<3;m++)i[c*3+m]=l[m],i[d*3+m]=l[m],i[f*3+m]=l[m]}this.dirty()}},generateTangents:function(){if(this.vertexCount){var t=this.vertexCount,e=this.attributes;e.tangent.value||(e.tangent.value=new Float32Array(t*4));var r=e.texcoord0.value,i=e.position.value,a=e.tangent.value,n=e.normal.value;if(!r){console.warn("Geometry without texcoords can't generate tangents.");return}for(var o=[],s=[],u=0;u<t;u++)o[u]=[0,0,0],s[u]=[0,0,0];for(var l=[0,0,0],h=[0,0,0],c=this.indices,d=c?c.length:this.vertexCount,f,p,m,u=0;u<d;){c?(f=c[u++],p=c[u++],m=c[u++]):(f=u++,p=u++,m=u++);var _=r[f*2],g=r[p*2],x=r[m*2],T=r[f*2+1],v=r[p*2+1],w=r[m*2+1],b=i[f*3],L=i[p*3],A=i[m*3],P=i[f*3+1],H=i[p*3+1],O=i[m*3+1],z=i[f*3+2],k=i[p*3+2],F=i[m*3+2],W=L-b,X=A-b,j=H-P,it=O-P,_t=k-z,St=F-z,ft=g-_,yt=x-_,dt=v-T,Mt=w-T,Ft=1/(ft*Mt-dt*yt);l[0]=(Mt*W-dt*X)*Ft,l[1]=(Mt*j-dt*it)*Ft,l[2]=(Mt*_t-dt*St)*Ft,h[0]=(ft*X-yt*W)*Ft,h[1]=(ft*it-yt*j)*Ft,h[2]=(ft*St-yt*_t)*Ft,Ie(o[f],o[f],l),Ie(o[p],o[p],l),Ie(o[m],o[m],l),Ie(s[f],s[f],h),Ie(s[p],s[p],h),Ie(s[m],s[m],h)}for(var It=Lt(),Qe=Lt(),re=Lt(),u=0;u<t;u++){re[0]=n[u*3],re[1]=n[u*3+1],re[2]=n[u*3+2];var ie=o[u];y.scale(It,re,y.dot(re,ie)),y.sub(It,ie,It),y.normalize(It,It),y.cross(Qe,re,ie),a[u*4]=It[0],a[u*4+1]=It[1],a[u*4+2]=It[2],a[u*4+3]=y.dot(Qe,s[u])<0?-1:1}this.dirty()}},isUniqueVertex:function(){return this.isUseIndices()?this.vertexCount===this.indices.length:!0},generateUniqueVertex:function(){if(!(!this.vertexCount||!this.indices)){this.indices.length>65535&&(this.indices=new Q.Uint32Array(this.indices));for(var t=this.attributes,e=this.indices,r=this.getEnabledAttributes(),i={},a=0;a<r.length;a++){var n=r[a];i[n]=t[n].value,t[n].init(this.indices.length)}for(var o=0,s=0;s<e.length;s++){for(var u=e[s],a=0;a<r.length;a++)for(var n=r[a],l=t[n].value,h=t[n].size,c=0;c<h;c++)l[o*h+c]=i[n][u*h+c];e[s]=o,o++}this.dirty()}},generateBarycentric:function(){if(this.vertexCount){this.isUniqueVertex()||this.generateUniqueVertex();var t=this.attributes,e=t.barycentric.value,r=this.indices;if(!(e&&e.length===r.length*3)){e=t.barycentric.value=new Float32Array(r.length*3);for(var i=0;i<(r?r.length:this.vertexCount/3);)for(var a=0;a<3;a++){var n=r?r[i++]:i*3+a;e[n*3+a]=1}this.dirty()}}},applyTransform:function(t){var e=this.attributes,r=e.position.value,i=e.normal.value,a=e.tangent.value;t=t.array;var n=D.create();D.invert(n,t),D.transpose(n,n);var o=y.transformMat4,s=y.forEach;s(r,3,0,null,o,t),i&&s(i,3,0,null,o,n),a&&s(a,4,0,null,o,n),this.boundingBox&&this.updateBoundingBox()},dispose:function(t){var e=this._cache;e.use(t.__uid__);var r=e.get("chunks");if(r)for(var i=0;i<r.length;i++){for(var a=r[i],n=0;n<a.attributeBuffers.length;n++){var o=a.attributeBuffers[n];t.gl.deleteBuffer(o.buffer)}a.indicesBuffer&&t.gl.deleteBuffer(a.indicesBuffer.buffer)}if(this.__vaoCache){var s=t.getGLExtension("OES_vertex_array_object");for(var u in this.__vaoCache){var l=this.__vaoCache[u].vao;l&&s.deleteVertexArrayOES(l)}}this.__vaoCache={},e.deleteContext(t.__uid__)}});J.STATIC_DRAW=Rt.STATIC_DRAW;J.DYNAMIC_DRAW=Rt.DYNAMIC_DRAW;J.STREAM_DRAW=Rt.STREAM_DRAW;J.AttributeBuffer=Rt.AttributeBuffer;J.IndicesBuffer=Rt.IndicesBuffer;J.Attribute=Yt;const Xu=`vec3 calcAmbientSHLight(int idx, vec3 N) {
 int offset = 9 * idx;
 return ambientSHLightCoefficients[0]
 + ambientSHLightCoefficients[1] * N.x
 + ambientSHLightCoefficients[2] * N.y
 + ambientSHLightCoefficients[3] * N.z
 + ambientSHLightCoefficients[4] * N.x * N.z
 + ambientSHLightCoefficients[5] * N.z * N.y
 + ambientSHLightCoefficients[6] * N.y * N.x
 + ambientSHLightCoefficients[7] * (3.0 * N.z * N.z - 1.0)
 + ambientSHLightCoefficients[8] * (N.x * N.x - N.y * N.y);
}`;var Vt="uniform vec3 ",rr="uniform float ",Be="@export clay.header.",Fe="@end",xt=":unconfigurable;";const ju=[Be+"directional_light",Vt+"directionalLightDirection[DIRECTIONAL_LIGHT_COUNT]"+xt,Vt+"directionalLightColor[DIRECTIONAL_LIGHT_COUNT]"+xt,Fe,Be+"ambient_light",Vt+"ambientLightColor[AMBIENT_LIGHT_COUNT]"+xt,Fe,Be+"ambient_sh_light",Vt+"ambientSHLightColor[AMBIENT_SH_LIGHT_COUNT]"+xt,Vt+"ambientSHLightCoefficients[AMBIENT_SH_LIGHT_COUNT * 9]"+xt,Xu,Fe,Be+"ambient_cubemap_light",Vt+"ambientCubemapLightColor[AMBIENT_CUBEMAP_LIGHT_COUNT]"+xt,"uniform samplerCube ambientCubemapLightCubemap[AMBIENT_CUBEMAP_LIGHT_COUNT]"+xt,"uniform sampler2D ambientCubemapLightBRDFLookup[AMBIENT_CUBEMAP_LIGHT_COUNT]"+xt,Fe,Be+"point_light",Vt+"pointLightPosition[POINT_LIGHT_COUNT]"+xt,rr+"pointLightRange[POINT_LIGHT_COUNT]"+xt,Vt+"pointLightColor[POINT_LIGHT_COUNT]"+xt,Fe,Be+"spot_light",Vt+"spotLightPosition[SPOT_LIGHT_COUNT]"+xt,Vt+"spotLightDirection[SPOT_LIGHT_COUNT]"+xt,rr+"spotLightRange[SPOT_LIGHT_COUNT]"+xt,rr+"spotLightUmbraAngleCosine[SPOT_LIGHT_COUNT]"+xt,rr+"spotLightPenumbraAngleCosine[SPOT_LIGHT_COUNT]"+xt,rr+"spotLightFalloffFactor[SPOT_LIGHT_COUNT]"+xt,Vt+"spotLightColor[SPOT_LIGHT_COUNT]"+xt,Fe].join(`
`);U.import(ju);var qt=Qt.extend(function(){return{color:[1,1,1],intensity:1,castShadow:!0,shadowResolution:512,group:0}},{type:"",clone:function(){var t=Qt.prototype.clone.call(this);return t.color=Array.prototype.slice.call(this.color),t.intensity=this.intensity,t.castShadow=this.castShadow,t.shadowResolution=this.shadowResolution,t}}),lr=function(t,e){this.normal=t||new S(0,1,0),this.distance=e||0};lr.prototype={constructor:lr,distanceToPoint:function(t){return y.dot(t.array,this.normal.array)-this.distance},projectPoint:function(t,e){e||(e=new S);var r=this.distanceToPoint(t);return y.scaleAndAdd(e.array,t.array,this.normal.array,-r),e._dirty=!0,e},normalize:function(){var t=1/y.len(this.normal.array);y.scale(this.normal.array,t),this.distance*=t},intersectFrustum:function(t){for(var e=t.vertices,r=this.normal.array,i=y.dot(e[0].array,r)>this.distance,a=1;a<8;a++)if(y.dot(e[a].array,r)>this.distance!=i)return!0},intersectLine:(function(){var t=y.create();return function(e,r,i){var a=this.distanceToPoint(e),n=this.distanceToPoint(r);if(a>0&&n>0||a<0&&n<0)return null;var o=this.normal.array,s=this.distance,u=e.array;y.sub(t,r.array,e.array),y.normalize(t,t);var l=y.dot(o,t);if(l===0)return null;i||(i=new S);var h=(y.dot(o,u)-s)/l;return y.scaleAndAdd(i.array,u,t,-h),i._dirty=!0,i}})(),applyTransform:(function(){var t=D.create(),e=C.create(),r=C.create();return r[3]=1,function(i){i=i.array,y.scale(r,this.normal.array,this.distance),C.transformMat4(r,r,i),this.distance=y.dot(r,this.normal.array),D.invert(t,i),D.transpose(t,t),e[3]=0,y.copy(e,this.normal.array),C.transformMat4(e,e,t),y.copy(this.normal.array,e)}})(),copy:function(t){y.copy(this.normal.array,t.normal.array),this.normal._dirty=!0,this.distance=t.distance},clone:function(){var t=new lr;return t.copy(this),t}};var ht=y.set,Ka=y.copy,Qa=y.transformMat4,gi=Math.min,vi=Math.max,Yr=function(){this.planes=[];for(var t=0;t<6;t++)this.planes.push(new lr);this.boundingBox=new bt,this.vertices=[];for(var t=0;t<8;t++)this.vertices[t]=y.fromValues(0,0,0)};Yr.prototype={setFromProjection:function(t){var e=this.planes,r=t.array,i=r[0],a=r[1],n=r[2],o=r[3],s=r[4],u=r[5],l=r[6],h=r[7],c=r[8],d=r[9],f=r[10],p=r[11],m=r[12],_=r[13],g=r[14],x=r[15];ht(e[0].normal.array,o-i,h-s,p-c),e[0].distance=-(x-m),e[0].normalize(),ht(e[1].normal.array,o+i,h+s,p+c),e[1].distance=-(x+m),e[1].normalize(),ht(e[2].normal.array,o+a,h+u,p+d),e[2].distance=-(x+_),e[2].normalize(),ht(e[3].normal.array,o-a,h-u,p-d),e[3].distance=-(x-_),e[3].normalize(),ht(e[4].normal.array,o-n,h-l,p-f),e[4].distance=-(x-g),e[4].normalize(),ht(e[5].normal.array,o+n,h+l,p+f),e[5].distance=-(x+g),e[5].normalize();var T=this.boundingBox,v=this.vertices;if(x===0){var w=u/i,b=-g/(f-1),L=-g/(f+1),A=-L/u,P=-b/u;T.min.set(-A*w,-A,L),T.max.set(A*w,A,b),ht(v[0],-A*w,-A,L),ht(v[1],-A*w,A,L),ht(v[2],A*w,-A,L),ht(v[3],A*w,A,L),ht(v[4],-P*w,-P,b),ht(v[5],-P*w,P,b),ht(v[6],P*w,-P,b),ht(v[7],P*w,P,b)}else{var H=(-1-m)/i,O=(1-m)/i,z=(1-_)/u,k=(-1-_)/u,F=(-1-g)/f,W=(1-g)/f;T.min.set(Math.min(H,O),Math.min(k,z),Math.min(W,F)),T.max.set(Math.max(O,H),Math.max(z,k),Math.max(F,W));var X=T.min.array,j=T.max.array;ht(v[0],X[0],X[1],X[2]),ht(v[1],X[0],j[1],X[2]),ht(v[2],j[0],X[1],X[2]),ht(v[3],j[0],j[1],X[2]),ht(v[4],X[0],X[1],j[2]),ht(v[5],X[0],j[1],j[2]),ht(v[6],j[0],X[1],j[2]),ht(v[7],j[0],j[1],j[2])}},getTransformedBoundingBox:(function(){var t=y.create();return function(e,r){var i=this.vertices,a=r.array,n=e.min,o=e.max,s=n.array,u=o.array,l=i[0];Qa(t,l,a),Ka(s,t),Ka(u,t);for(var h=1;h<8;h++)l=i[h],Qa(t,l,a),s[0]=gi(t[0],s[0]),s[1]=gi(t[1],s[1]),s[2]=gi(t[2],s[2]),u[0]=vi(t[0],u[0]),u[1]=vi(t[1],u[1]),u[2]=vi(t[2],u[2]);return n._dirty=!0,o._dirty=!0,e}})()};var yi=1e-5,Le=function(t,e){this.origin=t||new S,this.direction=e||new S};Le.prototype={constructor:Le,intersectPlane:function(t,e){var r=t.normal.array,i=t.distance,a=this.origin.array,n=this.direction.array,o=y.dot(r,n);if(o===0)return null;e||(e=new S);var s=(y.dot(r,a)-i)/o;return y.scaleAndAdd(e.array,a,n,-s),e._dirty=!0,e},mirrorAgainstPlane:function(t){var e=y.dot(t.normal.array,this.direction.array);y.scaleAndAdd(this.direction.array,this.direction.array,t.normal.array,-e*2),this.direction._dirty=!0},distanceToPoint:(function(){var t=y.create();return function(e){y.sub(t,e,this.origin.array);var r=y.dot(t,this.direction.array);if(r<0)return y.distance(this.origin.array,e);var i=y.lenSquared(t);return Math.sqrt(i-r*r)}})(),intersectSphere:(function(){var t=y.create();return function(e,r,i){var a=this.origin.array,n=this.direction.array;e=e.array,y.sub(t,e,a);var o=y.dot(t,n),s=y.squaredLength(t),u=s-o*o,l=r*r;if(!(u>l)){var h=Math.sqrt(l-u),c=o-h,d=o+h;return i||(i=new S),c<0?d<0?null:(y.scaleAndAdd(i.array,a,n,d),i):(y.scaleAndAdd(i.array,a,n,c),i)}}})(),intersectBoundingBox:function(t,e){var r=this.direction.array,i=this.origin.array,a=t.min.array,n=t.max.array,o=1/r[0],s=1/r[1],u=1/r[2],l,h,c,d,f,p;if(o>=0?(l=(a[0]-i[0])*o,h=(n[0]-i[0])*o):(h=(a[0]-i[0])*o,l=(n[0]-i[0])*o),s>=0?(c=(a[1]-i[1])*s,d=(n[1]-i[1])*s):(d=(a[1]-i[1])*s,c=(n[1]-i[1])*s),l>d||c>h||((c>l||l!==l)&&(l=c),(d<h||h!==h)&&(h=d),u>=0?(f=(a[2]-i[2])*u,p=(n[2]-i[2])*u):(p=(a[2]-i[2])*u,f=(n[2]-i[2])*u),l>p||f>h)||((f>l||l!==l)&&(l=f),(p<h||h!==h)&&(h=p),h<0))return null;var m=l>=0?l:h;return e||(e=new S),y.scaleAndAdd(e.array,i,r,m),e},intersectTriangle:(function(){var t=y.create(),e=y.create(),r=y.create(),i=y.create();return function(a,n,o,s,u,l){var h=this.direction.array,c=this.origin.array;a=a.array,n=n.array,o=o.array,y.sub(t,n,a),y.sub(e,o,a),y.cross(i,e,h);var d=y.dot(t,i);if(s){if(d>-yi)return null}else if(d>-yi&&d<yi)return null;y.sub(r,c,a);var f=y.dot(i,r)/d;if(f<0||f>1)return null;y.cross(i,t,r);var p=y.dot(h,i)/d;if(p<0||p>1||f+p>1)return null;y.cross(i,t,e);var m=-y.dot(r,i)/d;return m<0?null:(u||(u=new S),l&&S.set(l,1-f-p,f,p),y.scaleAndAdd(u.array,c,h,m),u)}})(),applyTransform:function(t){S.add(this.direction,this.direction,this.origin),S.transformMat4(this.origin,this.origin,t),S.transformMat4(this.direction,this.direction,t),S.sub(this.direction,this.direction,this.origin),S.normalize(this.direction,this.direction)},copy:function(t){S.copy(this.origin,t.origin),S.copy(this.direction,t.direction)},clone:function(){var t=new Le;return t.copy(this),t}};var je=Qt.extend(function(){return{projectionMatrix:new I,invProjectionMatrix:new I,viewMatrix:new I,frustum:new Yr}},function(){this.update(!0)},{update:function(t){Qt.prototype.update.call(this,t),I.invert(this.viewMatrix,this.worldTransform),this.updateProjectionMatrix(),I.invert(this.invProjectionMatrix,this.projectionMatrix),this.frustum.setFromProjection(this.projectionMatrix)},setViewMatrix:function(t){I.copy(this.viewMatrix,t),I.invert(this.worldTransform,t),this.decomposeWorldTransform()},decomposeProjectionMatrix:function(){},setProjectionMatrix:function(t){I.copy(this.projectionMatrix,t),I.invert(this.invProjectionMatrix,t),this.decomposeProjectionMatrix()},updateProjectionMatrix:function(){},castRay:(function(){var t=C.create();return function(e,r){var i=r!==void 0?r:new Le,a=e.array[0],n=e.array[1];return C.set(t,a,n,-1,1),C.transformMat4(t,t,this.invProjectionMatrix.array),C.transformMat4(t,t,this.worldTransform.array),y.scale(i.origin.array,t,1/t[3]),C.set(t,a,n,1,1),C.transformMat4(t,t,this.invProjectionMatrix.array),C.transformMat4(t,t,this.worldTransform.array),y.scale(t,t,1/t[3]),y.sub(i.direction.array,t,i.origin.array),y.normalize(i.direction.array,i.direction.array),i.direction._dirty=!0,i.origin._dirty=!0,i}})()}),qu=D.create(),Ja=D.create(),xi={};function Zu(t){var e=[],r=Object.keys(t);r.sort();for(var i=0;i<r.length;i++){var a=r[i];e.push(a+" "+t[a])}var n=e.join(`
`);if(xi[n])return xi[n];var o=ct.genGUID();return xi[n]=o,o}function Kr(){this.opaque=[],this.transparent=[],this._opaqueCount=0,this._transparentCount=0}Kr.prototype.startCount=function(){this._opaqueCount=0,this._transparentCount=0};Kr.prototype.add=function(t,e){e?this.transparent[this._transparentCount++]=t:this.opaque[this._opaqueCount++]=t};Kr.prototype.endCount=function(){this.transparent.length=this._transparentCount,this.opaque.length=this._opaqueCount};var _e=Qt.extend(function(){return{material:null,lights:[],viewBoundingBoxLastFrame:new bt,shadowUniforms:{},_cameraList:[],_lightUniforms:{},_previousLightNumber:{},_lightNumber:{},_lightProgramKeys:{},_nodeRepository:{},_renderLists:new Ne(20)}},function(){this._scene=this},{addToScene:function(t){t instanceof je?(this._cameraList.length>0&&console.warn("Found multiple camera in one scene. Use the fist one."),this._cameraList.push(t)):t instanceof qt&&this.lights.push(t),t.name&&(this._nodeRepository[t.name]=t)},removeFromScene:function(t){var e;t instanceof je?(e=this._cameraList.indexOf(t),e>=0&&this._cameraList.splice(e,1)):t instanceof qt&&(e=this.lights.indexOf(t),e>=0&&this.lights.splice(e,1)),t.name&&delete this._nodeRepository[t.name]},getNode:function(t){return this._nodeRepository[t]},setMainCamera:function(t){var e=this._cameraList.indexOf(t);e>=0&&this._cameraList.splice(e,1),this._cameraList.unshift(t)},getMainCamera:function(){return this._cameraList[0]},getLights:function(){return this.lights},updateLights:function(){var t=this.lights;this._previousLightNumber=this._lightNumber;for(var e={},r=0;r<t.length;r++){var i=t[r];if(!i.invisible){var a=i.group;e[a]||(e[a]={}),e[a][i.type]=e[a][i.type]||0,e[a][i.type]++}}this._lightNumber=e;for(var n in e)this._lightProgramKeys[n]=Zu(e[n]);this._updateLightUniforms()},cloneNode:function(t){var e=t.clone(),r={};function i(a,n){r[a.__uid__]=n;for(var o=0;o<a._children.length;o++){var s=a._children[o],u=n._children[o];i(s,u)}}return i(t,e),e.traverse(function(a){a.skeleton&&(a.skeleton=a.skeleton.clone(r)),a.material&&(a.material=a.material.clone())}),e},updateRenderList:function(t,e){var r=t.__uid__,i=this._renderLists.get(r);i||(i=new Kr,this._renderLists.put(r,i)),i.startCount(),e&&(this.viewBoundingBoxLastFrame.min.set(1/0,1/0,1/0),this.viewBoundingBoxLastFrame.max.set(-1/0,-1/0,-1/0));var a=this.material&&this.material.transparent||!1;return this._doUpdateRenderList(this,t,a,i,e),i.endCount(),i},getRenderList:function(t){return this._renderLists.get(t.__uid__)},_doUpdateRenderList:function(t,e,r,i,a){if(!t.invisible)for(var n=0;n<t._children.length;n++){var o=t._children[n];if(o.isRenderable()){var s=o.isSkinnedMesh()?qu:o.worldTransform.array,u=o.geometry;D.multiplyAffine(Ja,e.viewMatrix.array,s),(a&&!u.boundingBox||!this.isFrustumCulled(o,e,Ja))&&i.add(o,o.material.transparent||r)}o._children.length>0&&this._doUpdateRenderList(o,e,r,i,a)}},isFrustumCulled:(function(){var t=new bt,e=new I;return function(r,i,a){var n=r.boundingBox;if(n||(r.skeleton&&r.skeleton.boundingBox?n=r.skeleton.boundingBox:n=r.geometry.boundingBox),!n)return!1;if(e.array=a,t.transformFrom(n,e),r.castShadow&&this.viewBoundingBoxLastFrame.union(t),r.frustumCulling){if(!t.intersectBoundingBox(i.frustum.boundingBox))return!0;e.array=i.projectionMatrix.array,t.max.array[2]>0&&t.min.array[2]<0&&(t.max.array[2]=-1e-20),t.applyProjection(e);var o=t.min.array,s=t.max.array;if(s[0]<-1||o[0]>1||s[1]<-1||o[1]>1||s[2]<-1||o[2]>1)return!0}return!1}})(),_updateLightUniforms:function(){var t=this.lights;t.sort(Yu);var e=this._lightUniforms;for(var r in e)for(var i in e[r])e[r][i].value.length=0;for(var a=0;a<t.length;a++){var n=t[a];if(!n.invisible){var r=n.group;for(var i in n.uniformTemplates){var o=n.uniformTemplates[i],s=o.value(n);if(s!=null){e[r]||(e[r]={}),e[r][i]||(e[r][i]={type:"",value:[]});var u=e[r][i];switch(u.type=o.type+"v",o.type){case"1i":case"1f":case"t":u.value.push(s);break;case"2f":case"3f":case"4f":for(var l=0;l<s.length;l++)u.value.push(s[l]);break;default:console.error("Unkown light uniform type "+o.type)}}}}}},getLightGroups:function(){var t=[];for(var e in this._lightNumber)t.push(e);return t},getNumberChangedLightGroups:function(){var t=[];for(var e in this._lightNumber)this.isLightNumberChanged(e)&&t.push(e);return t},isLightNumberChanged:function(t){var e=this._previousLightNumber,r=this._lightNumber;for(var i in r[t])if(!e[t]||r[t][i]!==e[t][i])return!0;for(var i in e[t])if(!r[t]||r[t][i]!==e[t][i])return!0;return!1},getLightsNumbers:function(t){return this._lightNumber[t]},getProgramKey:function(t){return this._lightProgramKeys[t]},setLightUniforms:(function(){function t(e,r,i){for(var a in e){var n=e[a];if(n.type==="tv"){if(!r.hasUniform(a))continue;for(var o=[],s=0;s<n.value.length;s++){var u=n.value[s],l=r.takeCurrentTextureSlot(i,u);o.push(l)}r.setUniform(i.gl,"1iv",a,o)}else r.setUniform(i.gl,n.type,a,n.value)}}return function(e,r,i){t(this._lightUniforms[r],e,i),t(this.shadowUniforms,e,i)}})(),dispose:function(){this.material=null,this._opaqueList=[],this._transparentList=[],this.lights=[],this._lightUniforms={},this._lightNumber={},this._nodeRepository={}}});function Yu(t,e){if(e.castShadow&&!t.castShadow)return!0}var Mr=mr.isPowerOfTwo,Ku=["px","nx","py","ny","pz","nz"],De=R.extend(function(){return{image:{px:null,nx:null,py:null,ny:null,pz:null,nz:null},pixels:{px:null,nx:null,py:null,ny:null,pz:null,nz:null},mipmaps:[]}},{textureType:"textureCube",update:function(t){var e=t.gl;e.bindTexture(e.TEXTURE_CUBE_MAP,this._cache.get("webgl_texture")),this.updateCommon(t);var r=this.format,i=this.type;e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_S,this.getAvailableWrapS()),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_WRAP_T,this.getAvailableWrapT()),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAG_FILTER,this.getAvailableMagFilter()),e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MIN_FILTER,this.getAvailableMinFilter());var a=t.getGLExtension("EXT_texture_filter_anisotropic");if(a&&this.anisotropic>1&&e.texParameterf(e.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropic),i===36193){var n=t.getGLExtension("OES_texture_half_float");n||(i=M.FLOAT)}if(this.mipmaps.length)for(var o=this.width,s=this.height,u=0;u<this.mipmaps.length;u++){var l=this.mipmaps[u];this._updateTextureData(e,l,u,o,s,r,i),o/=2,s/=2}else this._updateTextureData(e,this,0,this.width,this.height,r,i),!this.NPOT&&this.useMipmap&&e.generateMipmap(e.TEXTURE_CUBE_MAP);e.bindTexture(e.TEXTURE_CUBE_MAP,null)},_updateTextureData:function(t,e,r,i,a,n,o){for(var s=0;s<6;s++){var u=Ku[s],l=e.image&&e.image[u];l?t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+s,r,n,n,o,l):t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+s,r,n,i,a,0,n,o,e.pixels&&e.pixels[u])}},generateMipmap:function(t){var e=t.gl;this.useMipmap&&!this.NPOT&&(e.bindTexture(e.TEXTURE_CUBE_MAP,this._cache.get("webgl_texture")),e.generateMipmap(e.TEXTURE_CUBE_MAP))},bind:function(t){t.gl.bindTexture(t.gl.TEXTURE_CUBE_MAP,this.getWebGLTexture(t))},unbind:function(t){t.gl.bindTexture(t.gl.TEXTURE_CUBE_MAP,null)},isPowerOfTwo:function(){return this.image.px?Mr(this.image.px.width)&&Mr(this.image.px.height):Mr(this.width)&&Mr(this.height)},isRenderable:function(){return this.image.px?Ue(this.image.px)&&Ue(this.image.nx)&&Ue(this.image.py)&&Ue(this.image.ny)&&Ue(this.image.pz)&&Ue(this.image.nz):!!(this.width&&this.height)},load:function(t,e){var r=0,i=this;return ct.each(t,function(a,n){var o=Q.createImage();e&&(o.crossOrigin=e),o.onload=function(){r--,r===0&&(i.dirty(),i.trigger("success",i))},o.onerror=function(){r--},r++,o.src=a,i.image[n]=o}),this}});Object.defineProperty(De.prototype,"width",{get:function(){return this.image&&this.image.px?this.image.px.width:this._width},set:function(t){this.image&&this.image.px?console.warn("Texture from image can't set width"):(this._width!==t&&this.dirty(),this._width=t)}});Object.defineProperty(De.prototype,"height",{get:function(){return this.image&&this.image.px?this.image.px.height:this._height},set:function(t){this.image&&this.image.px?console.warn("Texture from image can't set height"):(this._height!==t&&this.dirty(),this._height=t)}});function Ue(t){return t.width>0&&t.height>0}var gt=je.extend({fov:50,aspect:1,near:.1,far:2e3},{updateProjectionMatrix:function(){var t=this.fov/180*Math.PI;this.projectionMatrix.perspective(t,this.aspect,this.near,this.far)},decomposeProjectionMatrix:function(){var t=this.projectionMatrix.array,e=Math.atan(1/t[5])*2;this.fov=e/Math.PI*180,this.aspect=t[5]/t[0],this.near=t[14]/(t[10]-1),this.far=t[14]/(t[10]+1)},clone:function(){var t=je.prototype.clone.call(this);return t.fov=this.fov,t.aspect=this.aspect,t.near=this.near,t.far=this.far,t}}),Cr="framebuffer",ne="renderbuffer",$a=ne+"_width",tn=ne+"_height",Ti=ne+"_attached",bi="depthtexture_attached",Te=M.FRAMEBUFFER,ir=M.RENDERBUFFER,sr=M.DEPTH_ATTACHMENT,jn=M.COLOR_ATTACHMENT0,mt=At.extend({depthBuffer:!0,viewport:null,_width:0,_height:0,_textures:null,_boundRenderer:null},function(){this._cache=new We,this._textures={}},{getTextureWidth:function(){return this._width},getTextureHeight:function(){return this._height},bind:function(t){if(t.__currentFrameBuffer){if(t.__currentFrameBuffer===this)return;console.warn("Renderer already bound with another framebuffer. Unbind it first")}t.__currentFrameBuffer=this;var e=t.gl;e.bindFramebuffer(Te,this._getFrameBufferGL(t)),this._boundRenderer=t;var r=this._cache;r.put("viewport",t.viewport);var i=!1,a,n;for(var o in this._textures){i=!0;var s=this._textures[o];s&&(a=s.texture.width,n=s.texture.height,this._doAttach(t,s.texture,o,s.target))}this._width=a,this._height=n,!i&&this.depthBuffer&&console.error("Must attach texture before bind, or renderbuffer may have incorrect width and height."),this.viewport?t.setViewport(this.viewport):t.setViewport(0,0,a,n,1);var u=r.get("attached_textures");if(u){for(var o in u)if(!this._textures[o]){var l=u[o];this._doDetach(e,o,l)}}if(!r.get(bi)&&this.depthBuffer){r.miss(ne)&&r.put(ne,e.createRenderbuffer());var h=r.get(ne);(a!==r.get($a)||n!==r.get(tn))&&(e.bindRenderbuffer(ir,h),e.renderbufferStorage(ir,e.DEPTH_COMPONENT16,a,n),r.put($a,a),r.put(tn,n),e.bindRenderbuffer(ir,null)),r.get(Ti)||(e.framebufferRenderbuffer(Te,sr,ir,h),r.put(Ti,!0))}},unbind:function(t){t.__currentFrameBuffer=null;var e=t.gl;e.bindFramebuffer(Te,null),this._boundRenderer=null,this._cache.use(t.__uid__);var r=this._cache.get("viewport");r&&t.setViewport(r),this.updateMipmap(t)},updateMipmap:function(t){var e=t.gl;for(var r in this._textures){var i=this._textures[r];if(i){var a=i.texture;if(!a.NPOT&&a.useMipmap&&a.minFilter===R.LINEAR_MIPMAP_LINEAR){var n=a.textureType==="textureCube"?M.TEXTURE_CUBE_MAP:M.TEXTURE_2D;e.bindTexture(n,a.getWebGLTexture(t)),e.generateMipmap(n),e.bindTexture(n,null)}}}},checkStatus:function(t){return t.checkFramebufferStatus(Te)},_getFrameBufferGL:function(t){var e=this._cache;return e.use(t.__uid__),e.miss(Cr)&&e.put(Cr,t.gl.createFramebuffer()),e.get(Cr)},attach:function(t,e,r){if(!t.width)throw new Error("The texture attached to color buffer is not a valid.");e=e||jn,r=r||M.TEXTURE_2D;var i=this._boundRenderer,a=i&&i.gl,n;if(a){var o=this._cache;o.use(i.__uid__),n=o.get("attached_textures")}var s=this._textures[e];if(!(s&&s.target===r&&s.texture===t&&n&&n[e]!=null)){var u=!0;i&&(u=this._doAttach(i,t,e,r),this.viewport||i.setViewport(0,0,t.width,t.height,1)),u&&(this._textures[e]=this._textures[e]||{},this._textures[e].texture=t,this._textures[e].target=r)}},_doAttach:function(t,e,r,i){var a=t.gl,n=e.getWebGLTexture(t),o=this._cache.get("attached_textures");if(o&&o[r]){var s=o[r];if(s.texture===e&&s.target===i)return}r=+r;var u=!0;if(r===sr||r===M.DEPTH_STENCIL_ATTACHMENT){var l=t.getGLExtension("WEBGL_depth_texture");if(l||(console.error("Depth texture is not supported by the browser"),u=!1),e.format!==M.DEPTH_COMPONENT&&e.format!==M.DEPTH_STENCIL&&(console.error("The texture attached to depth buffer is not a valid."),u=!1),u){var h=this._cache.get(ne);h&&(a.framebufferRenderbuffer(Te,sr,ir,null),a.deleteRenderbuffer(h),this._cache.put(ne,!1)),this._cache.put(Ti,!1),this._cache.put(bi,!0)}}return a.framebufferTexture2D(Te,r,i,n,0),o||(o={},this._cache.put("attached_textures",o)),o[r]=o[r]||{},o[r].texture=e,o[r].target=i,u},_doDetach:function(t,e,r){t.framebufferTexture2D(Te,e,r,null,0);var i=this._cache.get("attached_textures");i&&i[e]&&(i[e]=null),(e===sr||e===M.DEPTH_STENCIL_ATTACHMENT)&&this._cache.put(bi,!1)},detach:function(t,e){if(this._textures[t]=null,this._boundRenderer){var r=this._cache;r.use(this._boundRenderer.__uid__),this._doDetach(this._boundRenderer.gl,t,e)}},dispose:function(t){var e=t.gl,r=this._cache;r.use(t.__uid__);var i=r.get(ne);i&&e.deleteRenderbuffer(i);var a=r.get(Cr);a&&e.deleteFramebuffer(a),r.deleteContext(t.__uid__),this._textures={}}});mt.DEPTH_ATTACHMENT=sr;mt.COLOR_ATTACHMENT0=jn;mt.STENCIL_ATTACHMENT=M.STENCIL_ATTACHMENT;mt.DEPTH_STENCIL_ATTACHMENT=M.DEPTH_STENCIL_ATTACHMENT;var Qu=["px","nx","py","ny","pz","nz"],Qi=At.extend(function(){var t={position:new S,far:1e3,near:.1,texture:null,shadowMapPass:null},e=t._cameras={px:new gt({fov:90}),nx:new gt({fov:90}),py:new gt({fov:90}),ny:new gt({fov:90}),pz:new gt({fov:90}),nz:new gt({fov:90})};return e.px.lookAt(S.POSITIVE_X,S.NEGATIVE_Y),e.nx.lookAt(S.NEGATIVE_X,S.NEGATIVE_Y),e.py.lookAt(S.POSITIVE_Y,S.POSITIVE_Z),e.ny.lookAt(S.NEGATIVE_Y,S.NEGATIVE_Z),e.pz.lookAt(S.POSITIVE_Z,S.NEGATIVE_Y),e.nz.lookAt(S.NEGATIVE_Z,S.NEGATIVE_Y),t._frameBuffer=new mt,t},{getCamera:function(t){return this._cameras[t]},render:function(t,e,r){var i=t.gl;r||e.update();for(var a=this.texture.width,n=2*Math.atan(a/(a-.5))/Math.PI*180,o=0;o<6;o++){var s=Qu[o],u=this._cameras[s];if(S.copy(u.position,this.position),u.far=this.far,u.near=this.near,u.fov=n,this.shadowMapPass){u.update();var l=e.getBoundingBox();l.applyTransform(u.viewMatrix),e.viewBoundingBoxLastFrame.copy(l),this.shadowMapPass.render(t,e,u,!0)}this._frameBuffer.attach(this.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+o),this._frameBuffer.bind(t),t.render(e,u,!0),this._frameBuffer.unbind(t)}},dispose:function(t){this._frameBuffer.dispose(t)}}),Ji=J.extend({dynamic:!1,widthSegments:1,heightSegments:1},function(){this.build()},{build:function(){for(var t=this.heightSegments,e=this.widthSegments,r=this.attributes,i=[],a=[],n=[],o=[],s=0;s<=t;s++)for(var u=s/t,l=0;l<=e;l++){var h=l/e;if(i.push([2*h-1,2*u-1,0]),a&&a.push([h,u]),n&&n.push([0,0,1]),l<e&&s<t){var c=l+s*(e+1);o.push([c,c+1,c+e+1]),o.push([c+e+1,c+1,c+e+2])}}r.position.fromArray(i),r.texcoord0.fromArray(a),r.normal.fromArray(n),this.initIndicesFromArray(o),this.boundingBox=new bt,this.boundingBox.min.set(-1,-1,0),this.boundingBox.max.set(1,1,0)}}),ut=new I,qn=J.extend({dynamic:!1,widthSegments:1,heightSegments:1,depthSegments:1,inside:!1},function(){this.build()},{build:function(){var t={px:ze("px",this.depthSegments,this.heightSegments),nx:ze("nx",this.depthSegments,this.heightSegments),py:ze("py",this.widthSegments,this.depthSegments),ny:ze("ny",this.widthSegments,this.depthSegments),pz:ze("pz",this.widthSegments,this.heightSegments),nz:ze("nz",this.widthSegments,this.heightSegments)},e=["position","texcoord0","normal"],r=0,i=0;for(var a in t)r+=t[a].vertexCount,i+=t[a].indices.length;for(var n=0;n<e.length;n++)this.attributes[e[n]].init(r);this.indices=new Q.Uint16Array(i);var o=0,s=0;for(var a in t){for(var u=t[a],n=0;n<e.length;n++)for(var l=e[n],h=u.attributes[l].value,c=u.attributes[l].size,d=l==="normal",f=0;f<h.length;f++){var p=h[f];this.inside&&d&&(p=-p),this.attributes[l].value[f+c*s]=p}for(var m=u.indices.length,f=0;f<u.indices.length;f++)this.indices[f+o]=s+u.indices[this.inside?m-f-1:f];o+=u.indices.length,s+=u.vertexCount}this.boundingBox=new bt,this.boundingBox.max.set(1,1,1),this.boundingBox.min.set(-1,-1,-1)}});function ze(t,e,r){ut.identity();var i=new Ji({widthSegments:e,heightSegments:r});switch(t){case"px":I.translate(ut,ut,S.POSITIVE_X),I.rotateY(ut,ut,Math.PI/2);break;case"nx":I.translate(ut,ut,S.NEGATIVE_X),I.rotateY(ut,ut,-Math.PI/2);break;case"py":I.translate(ut,ut,S.POSITIVE_Y),I.rotateX(ut,ut,-Math.PI/2);break;case"ny":I.translate(ut,ut,S.NEGATIVE_Y),I.rotateX(ut,ut,Math.PI/2);break;case"pz":I.translate(ut,ut,S.POSITIVE_Z);break;case"nz":I.translate(ut,ut,S.NEGATIVE_Z),I.rotateY(ut,ut,Math.PI);break}return i.applyTransform(ut),i}const Ju=`@export clay.skybox.vertex
#define SHADER_NAME skybox
uniform mat4 world : WORLD;
uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
attribute vec3 position : POSITION;
varying vec3 v_WorldPosition;
void main()
{
 v_WorldPosition = (world * vec4(position, 1.0)).xyz;
 gl_Position = worldViewProjection * vec4(position, 1.0);
}
@end
@export clay.skybox.fragment
#define PI 3.1415926
uniform mat4 viewInverse : VIEWINVERSE;
#ifdef EQUIRECTANGULAR
uniform sampler2D environmentMap;
#else
uniform samplerCube environmentMap;
#endif
uniform float lod: 0.0;
varying vec3 v_WorldPosition;
@import clay.util.rgbm
@import clay.util.srgb
@import clay.util.ACES
void main()
{
 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(v_WorldPosition - eyePos);
#ifdef EQUIRECTANGULAR
 float phi = acos(V.y);
 float theta = atan(-V.x, V.z) + PI * 0.5;
 vec2 uv = vec2(theta / 2.0 / PI, phi / PI);
 vec4 texel = decodeHDR(texture2D(environmentMap, fract(uv)));
#else
 #if defined(LOD) || defined(SUPPORT_TEXTURE_LOD)
 vec4 texel = decodeHDR(textureCubeLodEXT(environmentMap, V, lod));
 #else
 vec4 texel = decodeHDR(textureCube(environmentMap, V));
 #endif
#endif
#ifdef SRGB_DECODE
 texel = sRGBToLinear(texel);
#endif
#ifdef TONEMAPPING
 texel.rgb = ACESToneMapping(texel.rgb);
#endif
#ifdef SRGB_ENCODE
 texel = linearTosRGB(texel);
#endif
 gl_FragColor = encodeHDR(vec4(texel.rgb, 1.0));
}
@end`;U.import(Ju);var cr=Ot.extend(function(){var t=new U({vertex:U.source("clay.skybox.vertex"),fragment:U.source("clay.skybox.fragment")}),e=new ue({shader:t,depthMask:!1});return{scene:null,geometry:new qn,material:e,environmentMap:null,culling:!1,_dummyCamera:new gt}},function(){var t=this.scene;t&&this.attachScene(t),this.environmentMap&&this.setEnvironmentMap(this.environmentMap)},{attachScene:function(t){this.scene&&this.detachScene(),t.skybox=this,this.scene=t,t.on("beforerender",this._beforeRenderScene,this)},detachScene:function(){this.scene&&(this.scene.off("beforerender",this._beforeRenderScene),this.scene.skybox=null),this.scene=null},dispose:function(t){this.detachScene(),this.geometry.dispose(t)},setEnvironmentMap:function(t){t.textureType==="texture2D"?(this.material.define("EQUIRECTANGULAR"),t.minFilter=R.LINEAR):this.material.undefine("EQUIRECTANGULAR"),this.material.set("environmentMap",t)},getEnvironmentMap:function(){return this.material.get("environmentMap")},_beforeRenderScene:function(t,e,r){this.renderSkybox(t,r)},renderSkybox:function(t,e){var r=this._dummyCamera;r.aspect=t.getViewportAspect(),r.fov=e.fov||50,r.updateProjectionMatrix(),I.invert(r.invProjectionMatrix,r.projectionMatrix),r.worldTransform.copy(e.worldTransform),r.viewMatrix.copy(e.viewMatrix),this.position.copy(e.getWorldPosition()),this.update(),t.gl.disable(t.gl.BLEND),this.material.get("lod")>0?this.material.define("fragment","LOD"):this.material.undefine("fragment","LOD"),t.renderPass([this],r)}}),$u=542327876,tl=131072,el=512,rl=4;function $i(t){return t.charCodeAt(0)+(t.charCodeAt(1)<<8)+(t.charCodeAt(2)<<16)+(t.charCodeAt(3)<<24)}var il=31,al=$i("DXT1"),nl=$i("DXT3"),ol=$i("DXT5"),sl=0,ul=1,ll=2,hl=3,cl=4,fl=7,dl=20,pl=21,ml=28,_l={parse:function(t,e){var r=new Int32Array(t,0,il);if(r[sl]!==$u||!r(dl)&rl)return null;var i=r(pl),a=r[cl],n=r[hl],o=r[ml]&el,s=r[ll]&tl,u,l;switch(i){case al:u=8,l=R.COMPRESSED_RGB_S3TC_DXT1_EXT;break;case nl:u=16,l=R.COMPRESSED_RGBA_S3TC_DXT3_EXT;break;case ol:u=16,l=R.COMPRESSED_RGBA_S3TC_DXT5_EXT;break;default:return null}var h=r[ul]+4,c=o?6:1,d=1;s&&(d=Math.max(1,r[fl]));for(var f=[],p=0;p<c;p++){var m=a,_=n;f[p]=new K({width:m,height:_,format:l});for(var g=[],x=0;x<d;x++){var T=Math.max(4,m)/4*Math.max(4,_)/4*u,v=new Uint8Array(t,h,T);h+=T,m*=.5,_*=.5,g[x]=v}f[p].pixels=g[0],s&&(f[p].mipmaps=g)}if(e)e.width=f[0].width,e.height=f[0].height,e.format=f[0].format,e.pixels=f[0].pixels,e.mipmaps=f[0].mipmaps;else return f[0]}},Or=String.fromCharCode,gl=8,vl=32767;function yl(t,e,r,i){if(t[3]>0){var a=Math.pow(2,t[3]-128-8+i);e[r+0]=t[0]*a,e[r+1]=t[1]*a,e[r+2]=t[2]*a}else e[r+0]=0,e[r+1]=0,e[r+2]=0;return e[r+3]=1,e}function xl(t,e,r){for(var i="",a=e;a<r;a++)i+=Or(t[a]);return i}function Tl(t,e){e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3]}function en(t,e,r,i){for(var a=0,n=0,o=i;o>0;)if(t[n][0]=e[r++],t[n][1]=e[r++],t[n][2]=e[r++],t[n][3]=e[r++],t[n][0]===1&&t[n][1]===1&&t[n][2]===1){for(var s=t[n][3]<<a>>>0;s>0;s--)Tl(t[n-1],t[n]),n++,o--;a+=8}else n++,o--,a=0;return r}function bl(t,e,r,i){if(i<gl|i>vl)return en(t,e,r,i);var a=e[r++];if(a!=2)return en(t,e,r-1,i);if(t[0][1]=e[r++],t[0][2]=e[r++],a=e[r++],(t[0][2]<<8>>>0|a)>>>0!==i)return null;for(var a=0;a<4;a++)for(var n=0;n<i;){var o=e[r++];if(o>128){o=(o&127)>>>0;for(var s=e[r++];o--;)t[n++][a]=s}else for(;o--;)t[n++][a]=e[r++]}return r}var wl={parseRGBE:function(t,e,r){r==null&&(r=0);var i=new Uint8Array(t),a=i.length;if(xl(i,0,2)==="#?"){for(var n=2;n<a&&!(Or(i[n])===`
`&&Or(i[n+1])===`
`);n++);if(!(n>=a)){n+=2;for(var o="";n<a;n++){var s=Or(i[n]);if(s===`
`)break;o+=s}var u=o.split(" "),l=parseInt(u[1]),h=parseInt(u[3]);if(!(!h||!l)){for(var c=n+1,d=[],f=0;f<h;f++){d[f]=[];for(var p=0;p<4;p++)d[f][p]=0}for(var m=new Float32Array(h*l*4),_=0,g=0;g<l;g++){var c=bl(d,i,c,h);if(!c)return null;for(var f=0;f<h;f++)yl(d[f],m,_,r),_+=4}return e||(e=new K),e.width=h,e.height=l,e.pixels=m,e.type=R.FLOAT,e}}}},parseRGBEFromPNG:function(t){}},Jt={loadTexture:function(t,e,r,i){var a;if(typeof e=="function"?(r=e,i=r,e={}):e=e||{},typeof t=="string"){if(t.match(/.hdr$/)||e.fileType==="hdr")return a=new K({width:0,height:0,sRGB:!1}),Jt._fetchTexture(t,function(n){wl.parseRGBE(n,a,e.exposure),a.dirty(),r&&r(a)},i),a;t.match(/.dds$/)||e.fileType==="dds"?(a=new K({width:0,height:0}),Jt._fetchTexture(t,function(n){_l.parse(n,a),a.dirty(),r&&r(a)},i)):(a=new K,a.load(t),a.success(r),a.error(i))}else typeof t=="object"&&typeof t.px<"u"&&(a=new De,a.load(t),a.success(r),a.error(i));return a},loadPanorama:function(t,e,r,i,a,n){var o=this;typeof i=="function"?(a=i,n=a,i={}):i=i||{},Jt.loadTexture(e,i,function(s){s.flipY=i.flipY||!1,o.panoramaToCubeMap(t,s,r,i),s.dispose(t),a&&a(r)},n)},panoramaToCubeMap:function(t,e,r,i){var a=new Qi,n=new cr({scene:new _e});return n.setEnvironmentMap(e),i=i||{},i.encodeRGBM&&n.material.define("fragment","RGBM_ENCODE"),r.sRGB=e.sRGB,a.texture=r,a.render(t,n.scene),a.texture=null,a.dispose(t),r},heightToNormal:function(t,e){var r=document.createElement("canvas"),i=r.width=t.width,a=r.height=t.height,n=r.getContext("2d");n.drawImage(t,0,0,i,a),e=e||!1;for(var o=n.getImageData(0,0,i,a),s=n.createImageData(i,a),u=0;u<o.data.length;u+=4){if(e){var l=o.data[u],h=o.data[u+1],c=o.data[u+2],d=Math.abs(l-h)+Math.abs(h-c);if(d>20)return console.warn("Given image is not a height map"),t}var f,p,m,_;u%(i*4)===0?(f=o.data[u],m=o.data[u+4]):u%(i*4)===(i-1)*4?(f=o.data[u-4],m=o.data[u]):(f=o.data[u-4],m=o.data[u+4]),u<i*4?(p=o.data[u],_=o.data[u+i*4]):u>i*(a-1)*4?(p=o.data[u-i*4],_=o.data[u]):(p=o.data[u-i*4],_=o.data[u+i*4]),s.data[u]=f-m+127,s.data[u+1]=p-_+127,s.data[u+2]=255,s.data[u+3]=255}return n.putImageData(s,0,0),r},isHeightImage:function(t,e,r){if(!t||!t.width||!t.height)return!1;var i=document.createElement("canvas"),a=i.getContext("2d"),n=e||32;r=r||20,i.width=i.height=n,a.drawImage(t,0,0,n,n);for(var o=a.getImageData(0,0,n,n),s=0;s<o.data.length;s+=4){var u=o.data[s],l=o.data[s+1],h=o.data[s+2],c=Math.abs(u-l)+Math.abs(l-h);if(c>r)return!1}return!0},_fetchTexture:function(t,e,r){Q.request.get({url:t,responseType:"arraybuffer",onload:e,onerror:r})},createChessboard:function(t,e,r,i){t=t||512,e=e||64,r=r||"black",i=i||"white";var a=Math.ceil(t/e),n=document.createElement("canvas");n.width=t,n.height=t;var o=n.getContext("2d");o.fillStyle=i,o.fillRect(0,0,t,t),o.fillStyle=r;for(var s=0;s<a;s++)for(var u=0;u<a;u++){var l=u%2?s%2:s%2-1;l&&o.fillRect(s*e,u*e,e,e)}var h=new K({image:n,anisotropic:8});return h},createBlank:function(t){var e=document.createElement("canvas");e.width=1,e.height=1;var r=e.getContext("2d");r.fillStyle=t,r.fillRect(0,0,1,1);var i=new K({image:e});return i}};function Zn(t,e){if(!t.__ECGLOnRefresh){t.__ECGLOnRefresh=!0;var r=t._refresh?"_refresh":"refreshImmediately",i=t[r];t[r]=function(){i.apply(this,arguments),e()}}}var zi=["mousedown","mouseup","mousemove","mouseover","mouseout","click","dblclick","contextmenu"];function Hi(t){return"_on"+t}var ki=function(t){var e=this;this._texture=new K({anisotropic:32,flipY:!1,surface:this,dispose:function(r){e.dispose(),K.prototype.dispose.call(this,r)}}),zi.forEach(function(r){this[Hi(r)]=function(i){i.triangle&&this._meshes.forEach(function(a){this.dispatchEvent(r,a,i.triangle,i.point)},this)}},this),this._meshes=[],t&&this.setECharts(t),this.onupdate=null};ki.prototype={constructor:ki,getTexture:function(){return this._texture},setECharts:function(t){this._chart=t;var e=t.getDom();if(!(e instanceof HTMLCanvasElement))console.error("ECharts must init on canvas if it is used as texture."),e=document.createElement("canvas");else{var r=this;Zn(t.getZr(),function(){r._texture.dirty(),r.onupdate&&r.onupdate()})}this._texture.image=e,this._texture.dirty(),this.onupdate&&this.onupdate()},dispatchEvent:(function(){var t=new S,e=new S,r=new S,i=new G,a=new G,n=new G,o=new G,s=new S;return function(u,l,h,c){var d=l.geometry,f=d.attributes.position,p=d.attributes.texcoord0,m=S.dot,_=S.cross;f.get(h[0],t.array),f.get(h[1],e.array),f.get(h[2],r.array),p.get(h[0],i.array),p.get(h[1],a.array),p.get(h[2],n.array),_(s,e,r);var g=m(t,s),x=m(c,s)/g;_(s,r,t);var T=m(c,s)/g;_(s,t,e);var v=m(c,s)/g;G.scale(o,i,x),G.scaleAndAdd(o,o,a,T),G.scaleAndAdd(o,o,n,v);var w=o.x*this._chart.getWidth(),b=o.y*this._chart.getHeight();this._chart.getZr().handler.dispatch(u,{zrX:w,zrY:b})}})(),attachToMesh:function(t){this._meshes.indexOf(t)>=0||(zi.forEach(function(e){t.on(e,this[Hi(e)],this)},this),this._meshes.push(t))},detachFromMesh:function(t){var e=this._meshes.indexOf(t);e>=0&&this._meshes.splice(e,1),zi.forEach(function(r){t.off(r,this[Hi(r)])},this)},dispose:function(){this._meshes.forEach(function(t){this.detachFromMesh(t)},this)}};var fr=je.extend({left:-1,right:1,near:-1,far:1,top:1,bottom:-1},{updateProjectionMatrix:function(){this.projectionMatrix.ortho(this.left,this.right,this.bottom,this.top,this.near,this.far)},decomposeProjectionMatrix:function(){var t=this.projectionMatrix.array;this.left=(-1-t[12])/t[0],this.right=(1-t[12])/t[0],this.top=(1-t[13])/t[5],this.bottom=(-1-t[13])/t[5],this.near=-(-1-t[14])/t[10],this.far=-(1-t[14])/t[10]},clone:function(){var t=je.prototype.clone.call(this);return t.left=this.left,t.right=this.right,t.near=this.near,t.far=this.far,t.top=this.top,t.bottom=this.bottom,t}});const El=`
@export clay.compositor.vertex
uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
attribute vec3 position : POSITION;
attribute vec2 texcoord : TEXCOORD_0;
varying vec2 v_Texcoord;
void main()
{
 v_Texcoord = texcoord;
 gl_Position = worldViewProjection * vec4(position, 1.0);
}
@end`;U.import(El);var Sl=new Ji,rn=new Ot({geometry:Sl,frustumCulling:!1}),Al=new fr,Dt=At.extend(function(){return{fragment:"",outputs:null,material:null,blendWithPrevious:!1,clearColor:!1,clearDepth:!0}},function(){var t=new U(U.source("clay.compositor.vertex"),this.fragment),e=new ue({shader:t});e.enableTexturesAll(),this.material=e},{setUniform:function(t,e){this.material.setUniform(t,e)},getUniform:function(t){var e=this.material.uniforms[t];if(e)return e.value},attachOutput:function(t,e){this.outputs||(this.outputs={}),e=e||M.COLOR_ATTACHMENT0,this.outputs[e]=t},detachOutput:function(t){for(var e in this.outputs)this.outputs[e]===t&&(this.outputs[e]=null)},bind:function(t,e){if(this.outputs)for(var r in this.outputs){var i=this.outputs[r];i&&e.attach(i,r)}e&&e.bind(t)},unbind:function(t,e){e.unbind(t)},render:function(t,e){var r=t.gl;if(e){this.bind(t,e);var i=t.getGLExtension("EXT_draw_buffers");if(i&&this.outputs){var a=[];for(var n in this.outputs)n=+n,n>=r.COLOR_ATTACHMENT0&&n<=r.COLOR_ATTACHMENT0+8&&a.push(n);i.drawBuffersEXT(a)}}this.trigger("beforerender",this,t);var o=this.clearDepth?r.DEPTH_BUFFER_BIT:0;if(r.depthMask(!0),this.clearColor){o=o|r.COLOR_BUFFER_BIT,r.colorMask(!0,!0,!0,!0);var s=this.clearColor;Array.isArray(s)&&r.clearColor(s[0],s[1],s[2],s[3])}r.clear(o),this.blendWithPrevious?(r.enable(r.BLEND),this.material.transparent=!0):(r.disable(r.BLEND),this.material.transparent=!1),this.renderQuad(t),this.trigger("afterrender",this,t),e&&this.unbind(t,e)},renderQuad:function(t){rn.material=this.material,t.renderPass([rn],Al)},dispose:function(t){}});const Ml=`#define SAMPLE_NUMBER 1024
#define PI 3.14159265358979
uniform sampler2D normalDistribution;
uniform vec2 viewportSize : [512, 256];
const vec3 N = vec3(0.0, 0.0, 1.0);
const float fSampleNumber = float(SAMPLE_NUMBER);
vec3 importanceSampleNormal(float i, float roughness, vec3 N) {
 vec3 H = texture2D(normalDistribution, vec2(roughness, i)).rgb;
 vec3 upVector = abs(N.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
 vec3 tangentX = normalize(cross(N, upVector));
 vec3 tangentZ = cross(N, tangentX);
 return normalize(tangentX * H.x + N * H.y + tangentZ * H.z);
}
float G_Smith(float roughness, float NoV, float NoL) {
 float k = roughness * roughness / 2.0;
 float G1V = NoV / (NoV * (1.0 - k) + k);
 float G1L = NoL / (NoL * (1.0 - k) + k);
 return G1L * G1V;
}
void main() {
 vec2 uv = gl_FragCoord.xy / viewportSize;
 float NoV = uv.x;
 float roughness = uv.y;
 vec3 V;
 V.x = sqrt(1.0 - NoV * NoV);
 V.y = 0.0;
 V.z = NoV;
 float A = 0.0;
 float B = 0.0;
 for (int i = 0; i < SAMPLE_NUMBER; i++) {
 vec3 H = importanceSampleNormal(float(i) / fSampleNumber, roughness, N);
 vec3 L = reflect(-V, H);
 float NoL = clamp(L.z, 0.0, 1.0);
 float NoH = clamp(H.z, 0.0, 1.0);
 float VoH = clamp(dot(V, H), 0.0, 1.0);
 if (NoL > 0.0) {
 float G = G_Smith(roughness, NoV, NoL);
 float G_Vis = G * VoH / (NoH * NoV);
 float Fc = pow(1.0 - VoH, 5.0);
 A += (1.0 - Fc) * G_Vis;
 B += Fc * G_Vis;
 }
 }
 gl_FragColor = vec4(vec2(A, B) / fSampleNumber, 0.0, 1.0);
}
`,Cl=`#define SHADER_NAME prefilter
#define SAMPLE_NUMBER 1024
#define PI 3.14159265358979
uniform mat4 viewInverse : VIEWINVERSE;
uniform samplerCube environmentMap;
uniform sampler2D normalDistribution;
uniform float roughness : 0.5;
varying vec2 v_Texcoord;
varying vec3 v_WorldPosition;
@import clay.util.rgbm
vec3 importanceSampleNormal(float i, float roughness, vec3 N) {
 vec3 H = texture2D(normalDistribution, vec2(roughness, i)).rgb;
 vec3 upVector = abs(N.y) > 0.999 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
 vec3 tangentX = normalize(cross(N, upVector));
 vec3 tangentZ = cross(N, tangentX);
 return normalize(tangentX * H.x + N * H.y + tangentZ * H.z);
}
void main() {
 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(v_WorldPosition - eyePos);
 vec3 N = V;
 vec3 prefilteredColor = vec3(0.0);
 float totalWeight = 0.0;
 float fMaxSampleNumber = float(SAMPLE_NUMBER);
 for (int i = 0; i < SAMPLE_NUMBER; i++) {
 vec3 H = importanceSampleNormal(float(i) / fMaxSampleNumber, roughness, N);
 vec3 L = reflect(-V, H);
 float NoL = clamp(dot(N, L), 0.0, 1.0);
 if (NoL > 0.0) {
 prefilteredColor += decodeHDR(textureCube(environmentMap, L)).rgb * NoL;
 totalWeight += NoL;
 }
 }
 gl_FragColor = encodeHDR(vec4(prefilteredColor / totalWeight, 1.0));
}
`;var $t={},wi=["px","nx","py","ny","pz","nz"];$t.prefilterEnvironmentMap=function(t,e,r,i,a){(!a||!i)&&(i=$t.generateNormalDistribution(),a=$t.integrateBRDF(t,i)),r=r||{};var n=r.width||64,o=r.height||64,s=r.type||e.type,u=new De({width:n,height:o,type:s,flipY:!1,mipmaps:[]});u.isPowerOfTwo()||console.warn("Width and height must be power of two to enable mipmap.");var l=Math.min(n,o),h=Math.log(l)/Math.log(2)+1,c=new ue({shader:new U({vertex:U.source("clay.skybox.vertex"),fragment:Cl})});c.set("normalDistribution",i),r.encodeRGBM&&c.define("fragment","RGBM_ENCODE"),r.decodeRGBM&&c.define("fragment","RGBM_DECODE");var d=new _e,f;if(e.textureType==="texture2D"){var p=new De({width:n,height:o,type:s===R.FLOAT?R.HALF_FLOAT:s});Jt.panoramaToCubeMap(t,e,p,{encodeRGBM:r.decodeRGBM}),e=p}f=new cr({scene:d,material:c}),f.material.set("environmentMap",e);var m=new Qi({texture:u});r.encodeRGBM&&(s=u.type=R.UNSIGNED_BYTE);for(var _=new K({width:n,height:o,type:s}),g=new mt({depthBuffer:!1}),x=Q[s===R.UNSIGNED_BYTE?"Uint8Array":"Float32Array"],T=0;T<h;T++){u.mipmaps[T]={pixels:{}},f.material.set("roughness",T/(h-1));for(var v=_.width,w=2*Math.atan(v/(v-.5))/Math.PI*180,b=0;b<wi.length;b++){var L=new x(_.width*_.height*4);g.attach(_),g.bind(t);var A=m.getCamera(wi[b]);A.fov=w,t.render(d,A),t.gl.readPixels(0,0,_.width,_.height,R.RGBA,s,L),g.unbind(t),u.mipmaps[T].pixels[wi[b]]=L}_.width/=2,_.height/=2,_.dirty()}return g.dispose(t),_.dispose(t),f.dispose(t),i.dispose(t),{environmentMap:u,brdfLookup:a,normalDistribution:i,maxMipmapLevel:h}};$t.integrateBRDF=function(t,e){e=e||$t.generateNormalDistribution();var r=new mt({depthBuffer:!1}),i=new Dt({fragment:Ml}),a=new K({width:512,height:256,type:R.HALF_FLOAT,wrapS:R.CLAMP_TO_EDGE,wrapT:R.CLAMP_TO_EDGE,minFilter:R.NEAREST,magFilter:R.NEAREST,useMipmap:!1});return i.setUniform("normalDistribution",e),i.setUniform("viewportSize",[512,256]),i.attachOutput(a),i.render(t,r),r.dispose(t),a};$t.generateNormalDistribution=function(t,e){for(var t=t||256,e=e||1024,r=new K({width:t,height:e,type:R.FLOAT,minFilter:R.NEAREST,magFilter:R.NEAREST,wrapS:R.CLAMP_TO_EDGE,wrapT:R.CLAMP_TO_EDGE,useMipmap:!1}),i=new Float32Array(e*t*4),a=[],n=0;n<t;n++){for(var o=n/t,s=o*o,u=0;u<e;u++){var l=(u<<16|u>>>16)>>>0;l=((l&1431655765)<<1|(l&2863311530)>>>1)>>>0,l=((l&858993459)<<2|(l&3435973836)>>>2)>>>0,l=((l&252645135)<<4|(l&4042322160)>>>4)>>>0,l=(((l&16711935)<<8|(l&4278255360)>>>8)>>>0)/4294967296;var h=Math.sqrt((1-l)/(1+(s*s-1)*l));a[u]=h}for(var u=0;u<e;u++){var c=(u*t+n)*4,h=a[u],d=Math.sqrt(1-h*h),f=u/e,p=2*Math.PI*f;i[c]=d*Math.cos(p),i[c+1]=h,i[c+2]=d*Math.sin(p),i[c+3]=1}}return r.pixels=i,r};var Ll=qt.extend({cubemap:null,castShadow:!1,_normalDistribution:null,_brdfLookup:null},{type:"AMBIENT_CUBEMAP_LIGHT",prefilter:function(t,e){if(!t.getGLExtension("EXT_shader_texture_lod")){console.warn("Device not support textureCubeLodEXT");return}this._brdfLookup||(this._normalDistribution=$t.generateNormalDistribution(),this._brdfLookup=$t.integrateBRDF(t,this._normalDistribution));var r=this.cubemap;if(!r.__prefiltered){var i=$t.prefilterEnvironmentMap(t,r,{encodeRGBM:!0,width:e,height:e},this._normalDistribution,this._brdfLookup);this.cubemap=i.environmentMap,this.cubemap.__prefiltered=!0,r.dispose(t)}},getBRDFLookup:function(){return this._brdfLookup},uniformTemplates:{ambientCubemapLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}},ambientCubemapLightCubemap:{type:"t",value:function(t){return t.cubemap}},ambientCubemapLightBRDFLookup:{type:"t",value:function(t){return t._brdfLookup}}}}),Dl=qt.extend({castShadow:!1,coefficients:[]},function(){this._coefficientsTmpArr=new Q.Float32Array(27)},{type:"AMBIENT_SH_LIGHT",uniformTemplates:{ambientSHLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}},ambientSHLightCoefficients:{type:"3f",value:function(t){for(var e=t._coefficientsTmpArr,r=0;r<t.coefficients.length;r++)e[r]=t.coefficients[r];return e}}}}),Yn={},Ce=["px","nx","py","ny","pz","nz"];function Nl(t,e){var r=t[0],i=t[1],a=t[2];return e===0?1:e===1?r:e===2?i:e===3?a:e===4?r*a:e===5?i*a:e===6?r*i:e===7?3*a*a-1:r*r-i*i}var Pl={px:[2,1,0,-1,-1,1],nx:[2,1,0,1,-1,-1],py:[0,2,1,1,-1,-1],ny:[0,2,1,1,1,1],pz:[0,1,2,-1,-1,-1],nz:[0,1,2,1,-1,1]};function Rl(t,e,r,i){for(var a=new Q.Float32Array(27),n=y.create(),o=y.create(),s=y.create(),u=0;u<9;u++){for(var l=y.create(),h=0;h<Ce.length;h++){for(var c=e[Ce[h]],d=y.create(),f=0,p=0,m=Pl[Ce[h]],_=0;_<i;_++)for(var g=0;g<r;g++){n[0]=g/(r-1)*2-1,n[1]=_/(i-1)*2-1,n[2]=-1,y.normalize(n,n),s[0]=n[m[0]]*m[3],s[1]=n[m[1]]*m[4],s[2]=n[m[2]]*m[5],o[0]=c[p++]/255,o[1]=c[p++]/255,o[2]=c[p++]/255;var x=c[p++]/255*8.12;o[0]*=x,o[1]*=x,o[2]*=x,y.scaleAndAdd(d,d,o,Nl(s,u)*-n[2]),f+=-n[2]}y.scaleAndAdd(l,l,d,1/f)}a[u*3]=l[0]/6,a[u*3+1]=l[1]/6,a[u*3+2]=l[2]/6}return a}Yn.projectEnvironmentMap=function(t,e,r){r=r||{},r.lod=r.lod||0;var i,a=new _e,n=64;e.textureType==="texture2D"?i=new cr({scene:a,environmentMap:e}):(n=e.image&&e.image.px?e.image.px.width:e.width,i=new cr({scene:a,environmentMap:e}));var o=Math.ceil(n/Math.pow(2,r.lod)),s=Math.ceil(n/Math.pow(2,r.lod)),u=new K({width:o,height:s}),l=new mt;i.material.define("fragment","RGBM_ENCODE"),r.decodeRGBM&&i.material.define("fragment","RGBM_DECODE"),i.material.set("lod",r.lod);for(var h=new Qi({texture:u}),c={},d=0;d<Ce.length;d++){c[Ce[d]]=new Uint8Array(o*s*4);var f=h.getCamera(Ce[d]);f.fov=90,l.attach(u),l.bind(t),t.render(a,f),t.gl.readPixels(0,0,o,s,R.RGBA,R.UNSIGNED_BYTE,c[Ce[d]]),l.unbind(t)}return i.dispose(t),l.dispose(t),u.dispose(t),Rl(t,c,o,s)};var wt={firstNotNull:function(){for(var t=0,e=arguments.length;t<e;t++)if(arguments[t]!=null)return arguments[t]},queryDataIndex:function(t,e){if(e.dataIndexInside!=null)return e.dataIndexInside;if(e.dataIndex!=null)return ee(e.dataIndex)?ca(e.dataIndex,function(r){return t.indexOfRawIndex(r)}):t.indexOfRawIndex(e.dataIndex);if(e.name!=null)return ee(e.name)?ca(e.name,function(r){return t.indexOfName(r)}):t.indexOfName(e.name)}},Ol=J.extend({dynamic:!1,widthSegments:40,heightSegments:20,phiStart:0,phiLength:Math.PI*2,thetaStart:0,thetaLength:Math.PI,radius:1},function(){this.build()},{build:function(){var t=this.heightSegments,e=this.widthSegments,r=this.attributes.position,i=this.attributes.texcoord0,a=this.attributes.normal,n=(e+1)*(t+1);r.init(n),i.init(n),a.init(n);var o=n>65535?Uint32Array:Uint16Array,s=this.indices=new o(e*t*6),u,l,h,c,d,f,p,T=this.radius,m=this.phiStart,_=this.phiLength,g=this.thetaStart,x=this.thetaLength,T=this.radius,v=[],w=[],b=0,L=1/T;for(p=0;p<=t;p++)for(f=0;f<=e;f++)c=f/e,d=p/t,u=-T*Math.cos(m+c*_)*Math.sin(g+d*x),l=T*Math.cos(g+d*x),h=T*Math.sin(m+c*_)*Math.sin(g+d*x),v[0]=u,v[1]=l,v[2]=h,w[0]=c,w[1]=d,r.set(b,v),i.set(b,w),v[0]*=L,v[1]*=L,v[2]*=L,a.set(b,v),b++;var A,P,H,O,z=e+1,k=0;for(p=0;p<t;p++)for(f=0;f<e;f++)P=p*z+f,A=p*z+f+1,O=(p+1)*z+f+1,H=(p+1)*z+f,s[k++]=A,s[k++]=P,s[k++]=O,s[k++]=P,s[k++]=H,s[k++]=O;this.boundingBox=new bt,this.boundingBox.max.set(T,T,T),this.boundingBox.min.set(-T,-T,-T)}}),Il=qt.extend({castShadow:!1},{type:"AMBIENT_LIGHT",uniformTemplates:{ambientLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}}}}),Bl=qt.extend({shadowBias:.001,shadowSlopeScale:2,shadowCascade:1,cascadeSplitLogFactor:.2},{type:"DIRECTIONAL_LIGHT",uniformTemplates:{directionalLightDirection:{type:"3f",value:function(t){return t.__dir=t.__dir||new S,t.__dir.copy(t.worldTransform.z).normalize().negate().array}},directionalLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}}},clone:function(){var t=qt.prototype.clone.call(this);return t.shadowBias=this.shadowBias,t.shadowSlopeScale=this.shadowSlopeScale,t}}),Fl=qt.extend({range:100,castShadow:!1},{type:"POINT_LIGHT",uniformTemplates:{pointLightPosition:{type:"3f",value:function(t){return t.getWorldPosition().array}},pointLightRange:{type:"1f",value:function(t){return t.range}},pointLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}}},clone:function(){var t=qt.prototype.clone.call(this);return t.range=this.range,t}}),Ul=qt.extend({range:20,umbraAngle:30,penumbraAngle:45,falloffFactor:2,shadowBias:.001,shadowSlopeScale:2},{type:"SPOT_LIGHT",uniformTemplates:{spotLightPosition:{type:"3f",value:function(t){return t.getWorldPosition().array}},spotLightRange:{type:"1f",value:function(t){return t.range}},spotLightUmbraAngleCosine:{type:"1f",value:function(t){return Math.cos(t.umbraAngle*Math.PI/180)}},spotLightPenumbraAngleCosine:{type:"1f",value:function(t){return Math.cos(t.penumbraAngle*Math.PI/180)}},spotLightFalloffFactor:{type:"1f",value:function(t){return t.falloffFactor}},spotLightDirection:{type:"3f",value:function(t){return t.__dir=t.__dir||new S,t.__dir.copy(t.worldTransform.z).negate().array}},spotLightColor:{type:"3f",value:function(t){var e=t.color,r=t.intensity;return[e[0]*r,e[1]*r,e[2]*r]}}},clone:function(){var t=qt.prototype.clone.call(this);return t.range=this.range,t.umbraAngle=this.umbraAngle,t.penumbraAngle=this.penumbraAngle,t.falloffFactor=this.falloffFactor,t.shadowBias=this.shadowBias,t.shadowSlopeScale=this.shadowSlopeScale,t}}),Z=function(t,e,r,i){t=t||0,e=e||0,r=r||0,i=i||0,this.array=C.fromValues(t,e,r,i),this._dirty=!0};Z.prototype={constructor:Z,add:function(t){return C.add(this.array,this.array,t.array),this._dirty=!0,this},set:function(t,e,r,i){return this.array[0]=t,this.array[1]=e,this.array[2]=r,this.array[3]=i,this._dirty=!0,this},setArray:function(t){return this.array[0]=t[0],this.array[1]=t[1],this.array[2]=t[2],this.array[3]=t[3],this._dirty=!0,this},clone:function(){return new Z(this.x,this.y,this.z,this.w)},copy:function(t){return C.copy(this.array,t.array),this._dirty=!0,this},dist:function(t){return C.dist(this.array,t.array)},distance:function(t){return C.distance(this.array,t.array)},div:function(t){return C.div(this.array,this.array,t.array),this._dirty=!0,this},divide:function(t){return C.divide(this.array,this.array,t.array),this._dirty=!0,this},dot:function(t){return C.dot(this.array,t.array)},len:function(){return C.len(this.array)},length:function(){return C.length(this.array)},lerp:function(t,e,r){return C.lerp(this.array,t.array,e.array,r),this._dirty=!0,this},min:function(t){return C.min(this.array,this.array,t.array),this._dirty=!0,this},max:function(t){return C.max(this.array,this.array,t.array),this._dirty=!0,this},mul:function(t){return C.mul(this.array,this.array,t.array),this._dirty=!0,this},multiply:function(t){return C.multiply(this.array,this.array,t.array),this._dirty=!0,this},negate:function(){return C.negate(this.array,this.array),this._dirty=!0,this},normalize:function(){return C.normalize(this.array,this.array),this._dirty=!0,this},random:function(t){return C.random(this.array,t),this._dirty=!0,this},scale:function(t){return C.scale(this.array,this.array,t),this._dirty=!0,this},scaleAndAdd:function(t,e){return C.scaleAndAdd(this.array,this.array,t.array,e),this._dirty=!0,this},sqrDist:function(t){return C.sqrDist(this.array,t.array)},squaredDistance:function(t){return C.squaredDistance(this.array,t.array)},sqrLen:function(){return C.sqrLen(this.array)},squaredLength:function(){return C.squaredLength(this.array)},sub:function(t){return C.sub(this.array,this.array,t.array),this._dirty=!0,this},subtract:function(t){return C.subtract(this.array,this.array,t.array),this._dirty=!0,this},transformMat4:function(t){return C.transformMat4(this.array,this.array,t.array),this._dirty=!0,this},transformQuat:function(t){return C.transformQuat(this.array,this.array,t.array),this._dirty=!0,this},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};var ar=Object.defineProperty;if(ar){var Lr=Z.prototype;ar(Lr,"x",{get:function(){return this.array[0]},set:function(t){this.array[0]=t,this._dirty=!0}}),ar(Lr,"y",{get:function(){return this.array[1]},set:function(t){this.array[1]=t,this._dirty=!0}}),ar(Lr,"z",{get:function(){return this.array[2]},set:function(t){this.array[2]=t,this._dirty=!0}}),ar(Lr,"w",{get:function(){return this.array[3]},set:function(t){this.array[3]=t,this._dirty=!0}})}Z.add=function(t,e,r){return C.add(t.array,e.array,r.array),t._dirty=!0,t};Z.set=function(t,e,r,i,a){C.set(t.array,e,r,i,a),t._dirty=!0};Z.copy=function(t,e){return C.copy(t.array,e.array),t._dirty=!0,t};Z.dist=function(t,e){return C.distance(t.array,e.array)};Z.distance=Z.dist;Z.div=function(t,e,r){return C.divide(t.array,e.array,r.array),t._dirty=!0,t};Z.divide=Z.div;Z.dot=function(t,e){return C.dot(t.array,e.array)};Z.len=function(t){return C.length(t.array)};Z.lerp=function(t,e,r,i){return C.lerp(t.array,e.array,r.array,i),t._dirty=!0,t};Z.min=function(t,e,r){return C.min(t.array,e.array,r.array),t._dirty=!0,t};Z.max=function(t,e,r){return C.max(t.array,e.array,r.array),t._dirty=!0,t};Z.mul=function(t,e,r){return C.multiply(t.array,e.array,r.array),t._dirty=!0,t};Z.multiply=Z.mul;Z.negate=function(t,e){return C.negate(t.array,e.array),t._dirty=!0,t};Z.normalize=function(t,e){return C.normalize(t.array,e.array),t._dirty=!0,t};Z.random=function(t,e){return C.random(t.array,e),t._dirty=!0,t};Z.scale=function(t,e,r){return C.scale(t.array,e.array,r),t._dirty=!0,t};Z.scaleAndAdd=function(t,e,r,i){return C.scaleAndAdd(t.array,e.array,r.array,i),t._dirty=!0,t};Z.sqrDist=function(t,e){return C.sqrDist(t.array,e.array)};Z.squaredDistance=Z.sqrDist;Z.sqrLen=function(t){return C.sqrLen(t.array)};Z.squaredLength=Z.sqrLen;Z.sub=function(t,e,r){return C.subtract(t.array,e.array,r.array),t._dirty=!0,t};Z.subtract=Z.sub;Z.transformMat4=function(t,e,r){return C.transformMat4(t.array,e.array,r.array),t._dirty=!0,t};Z.transformQuat=function(t,e,r){return C.transformQuat(t.array,e.array,r.array),t._dirty=!0,t};var Y={};Y.create=function(){var t=new Et(4);return t[0]=1,t[1]=0,t[2]=0,t[3]=1,t};Y.clone=function(t){var e=new Et(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e};Y.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t};Y.identity=function(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=1,t};Y.transpose=function(t,e){if(t===e){var r=e[1];t[1]=e[2],t[2]=r}else t[0]=e[0],t[1]=e[2],t[2]=e[1],t[3]=e[3];return t};Y.invert=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=r*n-a*i;return o?(o=1/o,t[0]=n*o,t[1]=-i*o,t[2]=-a*o,t[3]=r*o,t):null};Y.adjoint=function(t,e){var r=e[0];return t[0]=e[3],t[1]=-e[1],t[2]=-e[2],t[3]=r,t};Y.determinant=function(t){return t[0]*t[3]-t[2]*t[1]};Y.multiply=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=r[0],u=r[1],l=r[2],h=r[3];return t[0]=i*s+n*u,t[1]=a*s+o*u,t[2]=i*l+n*h,t[3]=a*l+o*h,t};Y.mul=Y.multiply;Y.rotate=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=Math.sin(r),u=Math.cos(r);return t[0]=i*u+n*s,t[1]=a*u+o*s,t[2]=i*-s+n*u,t[3]=a*-s+o*u,t};Y.scale=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=r[0],u=r[1];return t[0]=i*s,t[1]=a*s,t[2]=n*u,t[3]=o*u,t};Y.frob=function(t){return Math.sqrt(Math.pow(t[0],2)+Math.pow(t[1],2)+Math.pow(t[2],2)+Math.pow(t[3],2))};Y.LDU=function(t,e,r,i){return t[2]=i[2]/i[0],r[0]=i[0],r[1]=i[1],r[3]=i[3]-t[2]*r[1],[t,e,r]};var Nt=function(){this.array=Y.create(),this._dirty=!0};Nt.prototype={constructor:Nt,setArray:function(t){for(var e=0;e<this.array.length;e++)this.array[e]=t[e];return this._dirty=!0,this},clone:function(){return new Nt().copy(this)},copy:function(t){return Y.copy(this.array,t.array),this._dirty=!0,this},adjoint:function(){return Y.adjoint(this.array,this.array),this._dirty=!0,this},determinant:function(){return Y.determinant(this.array)},identity:function(){return Y.identity(this.array),this._dirty=!0,this},invert:function(){return Y.invert(this.array,this.array),this._dirty=!0,this},mul:function(t){return Y.mul(this.array,this.array,t.array),this._dirty=!0,this},mulLeft:function(t){return Y.mul(this.array,t.array,this.array),this._dirty=!0,this},multiply:function(t){return Y.multiply(this.array,this.array,t.array),this._dirty=!0,this},multiplyLeft:function(t){return Y.multiply(this.array,t.array,this.array),this._dirty=!0,this},rotate:function(t){return Y.rotate(this.array,this.array,t),this._dirty=!0,this},scale:function(t){return Y.scale(this.array,this.array,t.array),this._dirty=!0,this},transpose:function(){return Y.transpose(this.array,this.array),this._dirty=!0,this},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};Nt.adjoint=function(t,e){return Y.adjoint(t.array,e.array),t._dirty=!0,t};Nt.copy=function(t,e){return Y.copy(t.array,e.array),t._dirty=!0,t};Nt.determinant=function(t){return Y.determinant(t.array)};Nt.identity=function(t){return Y.identity(t.array),t._dirty=!0,t};Nt.invert=function(t,e){return Y.invert(t.array,e.array),t._dirty=!0,t};Nt.mul=function(t,e,r){return Y.mul(t.array,e.array,r.array),t._dirty=!0,t};Nt.multiply=Nt.mul;Nt.rotate=function(t,e,r){return Y.rotate(t.array,e.array,r),t._dirty=!0,t};Nt.scale=function(t,e,r){return Y.scale(t.array,e.array,r.array),t._dirty=!0,t};Nt.transpose=function(t,e){return Y.transpose(t.array,e.array),t._dirty=!0,t};var $={};$.create=function(){var t=new Et(6);return t[0]=1,t[1]=0,t[2]=0,t[3]=1,t[4]=0,t[5]=0,t};$.clone=function(t){var e=new Et(6);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e};$.copy=function(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t};$.identity=function(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=1,t[4]=0,t[5]=0,t};$.invert=function(t,e){var r=e[0],i=e[1],a=e[2],n=e[3],o=e[4],s=e[5],u=r*n-i*a;return u?(u=1/u,t[0]=n*u,t[1]=-i*u,t[2]=-a*u,t[3]=r*u,t[4]=(a*s-n*o)*u,t[5]=(i*o-r*s)*u,t):null};$.determinant=function(t){return t[0]*t[3]-t[1]*t[2]};$.multiply=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=r[0],h=r[1],c=r[2],d=r[3],f=r[4],p=r[5];return t[0]=i*l+n*h,t[1]=a*l+o*h,t[2]=i*c+n*d,t[3]=a*c+o*d,t[4]=i*f+n*p+s,t[5]=a*f+o*p+u,t};$.mul=$.multiply;$.rotate=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=Math.sin(r),h=Math.cos(r);return t[0]=i*h+n*l,t[1]=a*h+o*l,t[2]=i*-l+n*h,t[3]=a*-l+o*h,t[4]=s,t[5]=u,t};$.scale=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=r[0],h=r[1];return t[0]=i*l,t[1]=a*l,t[2]=n*h,t[3]=o*h,t[4]=s,t[5]=u,t};$.translate=function(t,e,r){var i=e[0],a=e[1],n=e[2],o=e[3],s=e[4],u=e[5],l=r[0],h=r[1];return t[0]=i,t[1]=a,t[2]=n,t[3]=o,t[4]=i*l+n*h+s,t[5]=a*l+o*h+u,t};$.frob=function(t){return Math.sqrt(Math.pow(t[0],2)+Math.pow(t[1],2)+Math.pow(t[2],2)+Math.pow(t[3],2)+Math.pow(t[4],2)+Math.pow(t[5],2)+1)};var Bt=function(){this.array=$.create(),this._dirty=!0};Bt.prototype={constructor:Bt,setArray:function(t){for(var e=0;e<this.array.length;e++)this.array[e]=t[e];return this._dirty=!0,this},clone:function(){return new Bt().copy(this)},copy:function(t){return $.copy(this.array,t.array),this._dirty=!0,this},determinant:function(){return $.determinant(this.array)},identity:function(){return $.identity(this.array),this._dirty=!0,this},invert:function(){return $.invert(this.array,this.array),this._dirty=!0,this},mul:function(t){return $.mul(this.array,this.array,t.array),this._dirty=!0,this},mulLeft:function(t){return $.mul(this.array,t.array,this.array),this._dirty=!0,this},multiply:function(t){return $.multiply(this.array,this.array,t.array),this._dirty=!0,this},multiplyLeft:function(t){return $.multiply(this.array,t.array,this.array),this._dirty=!0,this},rotate:function(t){return $.rotate(this.array,this.array,t),this._dirty=!0,this},scale:function(t){return $.scale(this.array,this.array,t.array),this._dirty=!0,this},translate:function(t){return $.translate(this.array,this.array,t.array),this._dirty=!0,this},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};Bt.copy=function(t,e){return $.copy(t.array,e.array),t._dirty=!0,t};Bt.determinant=function(t){return $.determinant(t.array)};Bt.identity=function(t){return $.identity(t.array),t._dirty=!0,t};Bt.invert=function(t,e){return $.invert(t.array,e.array),t._dirty=!0,t};Bt.mul=function(t,e,r){return $.mul(t.array,e.array,r.array),t._dirty=!0,t};Bt.multiply=Bt.mul;Bt.rotate=function(t,e,r){return $.rotate(t.array,e.array,r),t._dirty=!0,t};Bt.scale=function(t,e,r){return $.scale(t.array,e.array,r.array),t._dirty=!0,t};Bt.translate=function(t,e,r){return $.translate(t.array,e.array,r.array),t._dirty=!0,t};var pt=function(){this.array=V.create(),this._dirty=!0};pt.prototype={constructor:pt,setArray:function(t){for(var e=0;e<this.array.length;e++)this.array[e]=t[e];return this._dirty=!0,this},adjoint:function(){return V.adjoint(this.array,this.array),this._dirty=!0,this},clone:function(){return new pt().copy(this)},copy:function(t){return V.copy(this.array,t.array),this._dirty=!0,this},determinant:function(){return V.determinant(this.array)},fromMat2d:function(t){return V.fromMat2d(this.array,t.array),this._dirty=!0,this},fromMat4:function(t){return V.fromMat4(this.array,t.array),this._dirty=!0,this},fromQuat:function(t){return V.fromQuat(this.array,t.array),this._dirty=!0,this},identity:function(){return V.identity(this.array),this._dirty=!0,this},invert:function(){return V.invert(this.array,this.array),this._dirty=!0,this},mul:function(t){return V.mul(this.array,this.array,t.array),this._dirty=!0,this},mulLeft:function(t){return V.mul(this.array,t.array,this.array),this._dirty=!0,this},multiply:function(t){return V.multiply(this.array,this.array,t.array),this._dirty=!0,this},multiplyLeft:function(t){return V.multiply(this.array,t.array,this.array),this._dirty=!0,this},rotate:function(t){return V.rotate(this.array,this.array,t),this._dirty=!0,this},scale:function(t){return V.scale(this.array,this.array,t.array),this._dirty=!0,this},translate:function(t){return V.translate(this.array,this.array,t.array),this._dirty=!0,this},normalFromMat4:function(t){return V.normalFromMat4(this.array,t.array),this._dirty=!0,this},transpose:function(){return V.transpose(this.array,this.array),this._dirty=!0,this},toString:function(){return"["+Array.prototype.join.call(this.array,",")+"]"},toArray:function(){return Array.prototype.slice.call(this.array)}};pt.adjoint=function(t,e){return V.adjoint(t.array,e.array),t._dirty=!0,t};pt.copy=function(t,e){return V.copy(t.array,e.array),t._dirty=!0,t};pt.determinant=function(t){return V.determinant(t.array)};pt.identity=function(t){return V.identity(t.array),t._dirty=!0,t};pt.invert=function(t,e){return V.invert(t.array,e.array),t};pt.mul=function(t,e,r){return V.mul(t.array,e.array,r.array),t._dirty=!0,t};pt.multiply=pt.mul;pt.fromMat2d=function(t,e){return V.fromMat2d(t.array,e.array),t._dirty=!0,t};pt.fromMat4=function(t,e){return V.fromMat4(t.array,e.array),t._dirty=!0,t};pt.fromQuat=function(t,e){return V.fromQuat(t.array,e.array),t._dirty=!0,t};pt.normalFromMat4=function(t,e){return V.normalFromMat4(t.array,e.array),t._dirty=!0,t};pt.rotate=function(t,e,r){return V.rotate(t.array,e.array,r),t._dirty=!0,t};pt.scale=function(t,e,r){return V.scale(t.array,e.array,r.array),t._dirty=!0,t};pt.transpose=function(t,e){return V.transpose(t.array,e.array),t._dirty=!0,t};pt.translate=function(t,e,r){return V.translate(t.array,e.array,r.array),t._dirty=!0,t};var zl={_animators:null,getAnimators:function(){return this._animators=this._animators||[],this._animators},animate:function(t,e){this._animators=this._animators||[];var r=this,i;if(t){for(var a=t.split("."),n=r,o=0,s=a.length;o<s;o++)n&&(n=n[a[o]]);n&&(i=n)}else i=r;if(i==null)throw new Error("Target "+t+" not exists");var u=this._animators,l=new Oo(i,e),h=this;return l.during(function(){h.__zr&&h.__zr.refresh()}).done(function(){var c=u.indexOf(l);c>=0&&u.splice(c,1)}),u.push(l),this.__zr&&this.__zr.animation.addAnimator(l),l},stopAnimation:function(t){this._animators=this._animators||[];for(var e=this._animators,r=e.length,i=0;i<r;i++)e[i].stop(t);return e.length=0,this},addAnimatorsToZr:function(t){if(this._animators)for(var e=0;e<this._animators.length;e++)t.animation.addAnimator(this._animators[e])},removeAnimatorsFromZr:function(t){if(this._animators)for(var e=0;e<this._animators.length;e++)t.animation.removeAnimator(this._animators[e])}};const Hl=`
@export clay.util.rand
highp float rand(vec2 uv) {
 const highp float a = 12.9898, b = 78.233, c = 43758.5453;
 highp float dt = dot(uv.xy, vec2(a,b)), sn = mod(dt, 3.141592653589793);
 return fract(sin(sn) * c);
}
@end
@export clay.util.calculate_attenuation
uniform float attenuationFactor : 5.0;
float lightAttenuation(float dist, float range)
{
 float attenuation = 1.0;
 attenuation = dist*dist/(range*range+1.0);
 float att_s = attenuationFactor;
 attenuation = 1.0/(attenuation*att_s+1.0);
 att_s = 1.0/(att_s+1.0);
 attenuation = attenuation - att_s;
 attenuation /= 1.0 - att_s;
 return clamp(attenuation, 0.0, 1.0);
}
@end
@export clay.util.edge_factor
#ifdef SUPPORT_STANDARD_DERIVATIVES
float edgeFactor(float width)
{
 vec3 d = fwidth(v_Barycentric);
 vec3 a3 = smoothstep(vec3(0.0), d * width, v_Barycentric);
 return min(min(a3.x, a3.y), a3.z);
}
#else
float edgeFactor(float width)
{
 return 1.0;
}
#endif
@end
@export clay.util.encode_float
vec4 encodeFloat(const in float depth)
{
 const vec4 bitShifts = vec4(256.0*256.0*256.0, 256.0*256.0, 256.0, 1.0);
 const vec4 bit_mask = vec4(0.0, 1.0/256.0, 1.0/256.0, 1.0/256.0);
 vec4 res = fract(depth * bitShifts);
 res -= res.xxyz * bit_mask;
 return res;
}
@end
@export clay.util.decode_float
float decodeFloat(const in vec4 color)
{
 const vec4 bitShifts = vec4(1.0/(256.0*256.0*256.0), 1.0/(256.0*256.0), 1.0/256.0, 1.0);
 return dot(color, bitShifts);
}
@end
@export clay.util.float
@import clay.util.encode_float
@import clay.util.decode_float
@end
@export clay.util.rgbm_decode
vec3 RGBMDecode(vec4 rgbm, float range) {
 return range * rgbm.rgb * rgbm.a;
}
@end
@export clay.util.rgbm_encode
vec4 RGBMEncode(vec3 color, float range) {
 if (dot(color, color) == 0.0) {
 return vec4(0.0);
 }
 vec4 rgbm;
 color /= range;
 rgbm.a = clamp(max(max(color.r, color.g), max(color.b, 1e-6)), 0.0, 1.0);
 rgbm.a = ceil(rgbm.a * 255.0) / 255.0;
 rgbm.rgb = color / rgbm.a;
 return rgbm;
}
@end
@export clay.util.rgbm
@import clay.util.rgbm_decode
@import clay.util.rgbm_encode
vec4 decodeHDR(vec4 color)
{
#if defined(RGBM_DECODE) || defined(RGBM)
 return vec4(RGBMDecode(color, 8.12), 1.0);
#else
 return color;
#endif
}
vec4 encodeHDR(vec4 color)
{
#if defined(RGBM_ENCODE) || defined(RGBM)
 return RGBMEncode(color.xyz, 8.12);
#else
 return color;
#endif
}
@end
@export clay.util.srgb
vec4 sRGBToLinear(in vec4 value) {
 return vec4(mix(pow(value.rgb * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), value.rgb * 0.0773993808, vec3(lessThanEqual(value.rgb, vec3(0.04045)))), value.w);
}
vec4 linearTosRGB(in vec4 value) {
 return vec4(mix(pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055), value.rgb * 12.92, vec3(lessThanEqual(value.rgb, vec3(0.0031308)))), value.w);
}
@end
@export clay.chunk.skinning_header
#ifdef SKINNING
attribute vec3 weight : WEIGHT;
attribute vec4 joint : JOINT;
#ifdef USE_SKIN_MATRICES_TEXTURE
uniform sampler2D skinMatricesTexture : ignore;
uniform float skinMatricesTextureSize: ignore;
mat4 getSkinMatrix(sampler2D tex, float idx) {
 float j = idx * 4.0;
 float x = mod(j, skinMatricesTextureSize);
 float y = floor(j / skinMatricesTextureSize) + 0.5;
 vec2 scale = vec2(skinMatricesTextureSize);
 return mat4(
 texture2D(tex, vec2(x + 0.5, y) / scale),
 texture2D(tex, vec2(x + 1.5, y) / scale),
 texture2D(tex, vec2(x + 2.5, y) / scale),
 texture2D(tex, vec2(x + 3.5, y) / scale)
 );
}
mat4 getSkinMatrix(float idx) {
 return getSkinMatrix(skinMatricesTexture, idx);
}
#else
uniform mat4 skinMatrix[JOINT_COUNT] : SKIN_MATRIX;
mat4 getSkinMatrix(float idx) {
 return skinMatrix[int(idx)];
}
#endif
#endif
@end
@export clay.chunk.skin_matrix
mat4 skinMatrixWS = getSkinMatrix(joint.x) * weight.x;
if (weight.y > 1e-4)
{
 skinMatrixWS += getSkinMatrix(joint.y) * weight.y;
}
if (weight.z > 1e-4)
{
 skinMatrixWS += getSkinMatrix(joint.z) * weight.z;
}
float weightW = 1.0-weight.x-weight.y-weight.z;
if (weightW > 1e-4)
{
 skinMatrixWS += getSkinMatrix(joint.w) * weightW;
}
@end
@export clay.chunk.instancing_header
#ifdef INSTANCING
attribute vec4 instanceMat1;
attribute vec4 instanceMat2;
attribute vec4 instanceMat3;
#endif
@end
@export clay.chunk.instancing_matrix
mat4 instanceMat = mat4(
 vec4(instanceMat1.xyz, 0.0),
 vec4(instanceMat2.xyz, 0.0),
 vec4(instanceMat3.xyz, 0.0),
 vec4(instanceMat1.w, instanceMat2.w, instanceMat3.w, 1.0)
);
@end
@export clay.util.parallax_correct
vec3 parallaxCorrect(in vec3 dir, in vec3 pos, in vec3 boxMin, in vec3 boxMax) {
 vec3 first = (boxMax - pos) / dir;
 vec3 second = (boxMin - pos) / dir;
 vec3 further = max(first, second);
 float dist = min(further.x, min(further.y, further.z));
 vec3 fixedPos = pos + dir * dist;
 vec3 boxCenter = (boxMax + boxMin) * 0.5;
 return normalize(fixedPos - boxCenter);
}
@end
@export clay.util.clamp_sample
vec4 clampSample(const in sampler2D texture, const in vec2 coord)
{
#ifdef STEREO
 float eye = step(0.5, coord.x) * 0.5;
 vec2 coordClamped = clamp(coord, vec2(eye, 0.0), vec2(0.5 + eye, 1.0));
#else
 vec2 coordClamped = clamp(coord, vec2(0.0), vec2(1.0));
#endif
 return texture2D(texture, coordClamped);
}
@end
@export clay.util.ACES
vec3 ACESToneMapping(vec3 color)
{
 const float A = 2.51;
 const float B = 0.03;
 const float C = 2.43;
 const float D = 0.59;
 const float E = 0.14;
 return (color * (A * color + B)) / (color * (C * color + D) + E);
}
@end`,kl=`
@export ecgl.common.transformUniforms
uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
uniform mat4 worldInverseTranspose : WORLDINVERSETRANSPOSE;
uniform mat4 world : WORLD;
@end

@export ecgl.common.attributes
attribute vec3 position : POSITION;
attribute vec2 texcoord : TEXCOORD_0;
attribute vec3 normal : NORMAL;
@end

@export ecgl.common.uv.header
uniform vec2 uvRepeat : [1.0, 1.0];
uniform vec2 uvOffset : [0.0, 0.0];
uniform vec2 detailUvRepeat : [1.0, 1.0];
uniform vec2 detailUvOffset : [0.0, 0.0];

varying vec2 v_Texcoord;
varying vec2 v_DetailTexcoord;
@end

@export ecgl.common.uv.main
v_Texcoord = texcoord * uvRepeat + uvOffset;
v_DetailTexcoord = texcoord * detailUvRepeat + detailUvOffset;
@end

@export ecgl.common.uv.fragmentHeader
varying vec2 v_Texcoord;
varying vec2 v_DetailTexcoord;
@end


@export ecgl.common.albedo.main

 vec4 albedoTexel = vec4(1.0);
#ifdef DIFFUSEMAP_ENABLED
 albedoTexel = texture2D(diffuseMap, v_Texcoord);
 #ifdef SRGB_DECODE
 albedoTexel = sRGBToLinear(albedoTexel);
 #endif
#endif

#ifdef DETAILMAP_ENABLED
 vec4 detailTexel = texture2D(detailMap, v_DetailTexcoord);
 #ifdef SRGB_DECODE
 detailTexel = sRGBToLinear(detailTexel);
 #endif
 albedoTexel.rgb = mix(albedoTexel.rgb, detailTexel.rgb, detailTexel.a);
 albedoTexel.a = detailTexel.a + (1.0 - detailTexel.a) * albedoTexel.a;
#endif

@end

@export ecgl.common.wireframe.vertexHeader

#ifdef WIREFRAME_QUAD
attribute vec4 barycentric;
varying vec4 v_Barycentric;
#elif defined(WIREFRAME_TRIANGLE)
attribute vec3 barycentric;
varying vec3 v_Barycentric;
#endif

@end

@export ecgl.common.wireframe.vertexMain

#if defined(WIREFRAME_QUAD) || defined(WIREFRAME_TRIANGLE)
 v_Barycentric = barycentric;
#endif

@end


@export ecgl.common.wireframe.fragmentHeader

uniform float wireframeLineWidth : 1;
uniform vec4 wireframeLineColor: [0, 0, 0, 0.5];

#ifdef WIREFRAME_QUAD
varying vec4 v_Barycentric;
float edgeFactor () {
 vec4 d = fwidth(v_Barycentric);
 vec4 a4 = smoothstep(vec4(0.0), d * wireframeLineWidth, v_Barycentric);
 return min(min(min(a4.x, a4.y), a4.z), a4.w);
}
#elif defined(WIREFRAME_TRIANGLE)
varying vec3 v_Barycentric;
float edgeFactor () {
 vec3 d = fwidth(v_Barycentric);
 vec3 a3 = smoothstep(vec3(0.0), d * wireframeLineWidth, v_Barycentric);
 return min(min(a3.x, a3.y), a3.z);
}
#endif

@end


@export ecgl.common.wireframe.fragmentMain

#if defined(WIREFRAME_QUAD) || defined(WIREFRAME_TRIANGLE)
 if (wireframeLineWidth > 0.) {
 vec4 lineColor = wireframeLineColor;
#ifdef SRGB_DECODE
 lineColor = sRGBToLinear(lineColor);
#endif

 gl_FragColor.rgb = mix(gl_FragColor.rgb, lineColor.rgb, (1.0 - edgeFactor()) * lineColor.a);
 }
#endif
@end




@export ecgl.common.bumpMap.header

#ifdef BUMPMAP_ENABLED
uniform sampler2D bumpMap;
uniform float bumpScale : 1.0;


vec3 bumpNormal(vec3 surfPos, vec3 surfNormal, vec3 baseNormal)
{
 vec2 dSTdx = dFdx(v_Texcoord);
 vec2 dSTdy = dFdy(v_Texcoord);

 float Hll = bumpScale * texture2D(bumpMap, v_Texcoord).x;
 float dHx = bumpScale * texture2D(bumpMap, v_Texcoord + dSTdx).x - Hll;
 float dHy = bumpScale * texture2D(bumpMap, v_Texcoord + dSTdy).x - Hll;

 vec3 vSigmaX = dFdx(surfPos);
 vec3 vSigmaY = dFdy(surfPos);
 vec3 vN = surfNormal;

 vec3 R1 = cross(vSigmaY, vN);
 vec3 R2 = cross(vN, vSigmaX);

 float fDet = dot(vSigmaX, R1);

 vec3 vGrad = sign(fDet) * (dHx * R1 + dHy * R2);
 return normalize(abs(fDet) * baseNormal - vGrad);

}
#endif

@end

@export ecgl.common.normalMap.vertexHeader

#ifdef NORMALMAP_ENABLED
attribute vec4 tangent : TANGENT;
varying vec3 v_Tangent;
varying vec3 v_Bitangent;
#endif

@end

@export ecgl.common.normalMap.vertexMain

#ifdef NORMALMAP_ENABLED
 if (dot(tangent, tangent) > 0.0) {
 v_Tangent = normalize((worldInverseTranspose * vec4(tangent.xyz, 0.0)).xyz);
 v_Bitangent = normalize(cross(v_Normal, v_Tangent) * tangent.w);
 }
#endif

@end


@export ecgl.common.normalMap.fragmentHeader

#ifdef NORMALMAP_ENABLED
uniform sampler2D normalMap;
varying vec3 v_Tangent;
varying vec3 v_Bitangent;
#endif

@end

@export ecgl.common.normalMap.fragmentMain
#ifdef NORMALMAP_ENABLED
 if (dot(v_Tangent, v_Tangent) > 0.0) {
 vec3 normalTexel = texture2D(normalMap, v_DetailTexcoord).xyz;
 if (dot(normalTexel, normalTexel) > 0.0) { N = normalTexel * 2.0 - 1.0;
 mat3 tbn = mat3(v_Tangent, v_Bitangent, v_Normal);
 N = normalize(tbn * N);
 }
 }
#endif
@end



@export ecgl.common.vertexAnimation.header

#ifdef VERTEX_ANIMATION
attribute vec3 prevPosition;
attribute vec3 prevNormal;
uniform float percent;
#endif

@end

@export ecgl.common.vertexAnimation.main

#ifdef VERTEX_ANIMATION
 vec3 pos = mix(prevPosition, position, percent);
 vec3 norm = mix(prevNormal, normal, percent);
#else
 vec3 pos = position;
 vec3 norm = normal;
#endif

@end


@export ecgl.common.ssaoMap.header
#ifdef SSAOMAP_ENABLED
uniform sampler2D ssaoMap;
uniform vec4 viewport : VIEWPORT;
#endif
@end

@export ecgl.common.ssaoMap.main
 float ao = 1.0;
#ifdef SSAOMAP_ENABLED
 ao = texture2D(ssaoMap, (gl_FragCoord.xy - viewport.xy) / viewport.zw).r;
#endif
@end




@export ecgl.common.diffuseLayer.header

#if (LAYER_DIFFUSEMAP_COUNT > 0)
uniform float layerDiffuseIntensity[LAYER_DIFFUSEMAP_COUNT];
uniform sampler2D layerDiffuseMap[LAYER_DIFFUSEMAP_COUNT];
#endif

@end

@export ecgl.common.emissiveLayer.header

#if (LAYER_EMISSIVEMAP_COUNT > 0)
uniform float layerEmissionIntensity[LAYER_EMISSIVEMAP_COUNT];
uniform sampler2D layerEmissiveMap[LAYER_EMISSIVEMAP_COUNT];
#endif

@end

@export ecgl.common.layers.header
@import ecgl.common.diffuseLayer.header
@import ecgl.common.emissiveLayer.header
@end

@export ecgl.common.diffuseLayer.main

#if (LAYER_DIFFUSEMAP_COUNT > 0)
 for (int _idx_ = 0; _idx_ < LAYER_DIFFUSEMAP_COUNT; _idx_++) {{
 float intensity = layerDiffuseIntensity[_idx_];
 vec4 texel2 = texture2D(layerDiffuseMap[_idx_], v_Texcoord);
 #ifdef SRGB_DECODE
 texel2 = sRGBToLinear(texel2);
 #endif
 albedoTexel.rgb = mix(albedoTexel.rgb, texel2.rgb * intensity, texel2.a);
 albedoTexel.a = texel2.a + (1.0 - texel2.a) * albedoTexel.a;
 }}
#endif

@end

@export ecgl.common.emissiveLayer.main

#if (LAYER_EMISSIVEMAP_COUNT > 0)
 for (int _idx_ = 0; _idx_ < LAYER_EMISSIVEMAP_COUNT; _idx_++)
 {{
 vec4 texel2 = texture2D(layerEmissiveMap[_idx_], v_Texcoord) * layerEmissionIntensity[_idx_];
 #ifdef SRGB_DECODE
 texel2 = sRGBToLinear(texel2);
 #endif
 float intensity = layerEmissionIntensity[_idx_];
 gl_FragColor.rgb += texel2.rgb * texel2.a * intensity;
 }}
#endif

@end
`,Vl=`@export ecgl.color.vertex

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;

@import ecgl.common.uv.header

attribute vec2 texcoord : TEXCOORD_0;
attribute vec3 position: POSITION;

@import ecgl.common.wireframe.vertexHeader

#ifdef VERTEX_COLOR
attribute vec4 a_Color : COLOR;
varying vec4 v_Color;
#endif

#ifdef VERTEX_ANIMATION
attribute vec3 prevPosition;
uniform float percent : 1.0;
#endif

#ifdef ATMOSPHERE_ENABLED
attribute vec3 normal: NORMAL;
uniform mat4 worldInverseTranspose : WORLDINVERSETRANSPOSE;
varying vec3 v_Normal;
#endif

void main()
{
#ifdef VERTEX_ANIMATION
 vec3 pos = mix(prevPosition, position, percent);
#else
 vec3 pos = position;
#endif

 gl_Position = worldViewProjection * vec4(pos, 1.0);

 @import ecgl.common.uv.main

#ifdef VERTEX_COLOR
 v_Color = a_Color;
#endif

#ifdef ATMOSPHERE_ENABLED
 v_Normal = normalize((worldInverseTranspose * vec4(normal, 0.0)).xyz);
#endif

 @import ecgl.common.wireframe.vertexMain

}

@end

@export ecgl.color.fragment

#define LAYER_DIFFUSEMAP_COUNT 0
#define LAYER_EMISSIVEMAP_COUNT 0

uniform sampler2D diffuseMap;
uniform sampler2D detailMap;

uniform vec4 color : [1.0, 1.0, 1.0, 1.0];

#ifdef ATMOSPHERE_ENABLED
uniform mat4 viewTranspose: VIEWTRANSPOSE;
uniform vec3 glowColor;
uniform float glowPower;
varying vec3 v_Normal;
#endif

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif

@import ecgl.common.layers.header

@import ecgl.common.uv.fragmentHeader

@import ecgl.common.wireframe.fragmentHeader

@import clay.util.srgb

void main()
{
#ifdef SRGB_DECODE
 gl_FragColor = sRGBToLinear(color);
#else
 gl_FragColor = color;
#endif

#ifdef VERTEX_COLOR
 gl_FragColor *= v_Color;
#endif

 @import ecgl.common.albedo.main

 @import ecgl.common.diffuseLayer.main

 gl_FragColor *= albedoTexel;

#ifdef ATMOSPHERE_ENABLED
 float atmoIntensity = pow(1.0 - dot(v_Normal, (viewTranspose * vec4(0.0, 0.0, 1.0, 0.0)).xyz), glowPower);
 gl_FragColor.rgb += glowColor * atmoIntensity;
#endif

 @import ecgl.common.emissiveLayer.main

 @import ecgl.common.wireframe.fragmentMain

}
@end`,Gl=`/**
 * http: */

@export ecgl.lambert.vertex

@import ecgl.common.transformUniforms

@import ecgl.common.uv.header


@import ecgl.common.attributes

@import ecgl.common.wireframe.vertexHeader

#ifdef VERTEX_COLOR
attribute vec4 a_Color : COLOR;
varying vec4 v_Color;
#endif


@import ecgl.common.vertexAnimation.header


varying vec3 v_Normal;
varying vec3 v_WorldPosition;

void main()
{
 @import ecgl.common.uv.main

 @import ecgl.common.vertexAnimation.main


 gl_Position = worldViewProjection * vec4(pos, 1.0);

 v_Normal = normalize((worldInverseTranspose * vec4(norm, 0.0)).xyz);
 v_WorldPosition = (world * vec4(pos, 1.0)).xyz;

#ifdef VERTEX_COLOR
 v_Color = a_Color;
#endif

 @import ecgl.common.wireframe.vertexMain
}

@end


@export ecgl.lambert.fragment

#define LAYER_DIFFUSEMAP_COUNT 0
#define LAYER_EMISSIVEMAP_COUNT 0

#define NORMAL_UP_AXIS 1
#define NORMAL_FRONT_AXIS 2

@import ecgl.common.uv.fragmentHeader

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

uniform sampler2D diffuseMap;
uniform sampler2D detailMap;

@import ecgl.common.layers.header

uniform float emissionIntensity: 1.0;

uniform vec4 color : [1.0, 1.0, 1.0, 1.0];

uniform mat4 viewInverse : VIEWINVERSE;

#ifdef ATMOSPHERE_ENABLED
uniform mat4 viewTranspose: VIEWTRANSPOSE;
uniform vec3 glowColor;
uniform float glowPower;
#endif

#ifdef AMBIENT_LIGHT_COUNT
@import clay.header.ambient_light
#endif
#ifdef AMBIENT_SH_LIGHT_COUNT
@import clay.header.ambient_sh_light
#endif

#ifdef DIRECTIONAL_LIGHT_COUNT
@import clay.header.directional_light
#endif

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif


@import ecgl.common.ssaoMap.header

@import ecgl.common.bumpMap.header

@import clay.util.srgb

@import ecgl.common.wireframe.fragmentHeader

@import clay.plugin.compute_shadow_map

void main()
{
#ifdef SRGB_DECODE
 gl_FragColor = sRGBToLinear(color);
#else
 gl_FragColor = color;
#endif

#ifdef VERTEX_COLOR
 #ifdef SRGB_DECODE
 gl_FragColor *= sRGBToLinear(v_Color);
 #else
 gl_FragColor *= v_Color;
 #endif
#endif

 @import ecgl.common.albedo.main

 @import ecgl.common.diffuseLayer.main

 gl_FragColor *= albedoTexel;

 vec3 N = v_Normal;
#ifdef DOUBLE_SIDED
 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(eyePos - v_WorldPosition);

 if (dot(N, V) < 0.0) {
 N = -N;
 }
#endif

 float ambientFactor = 1.0;

#ifdef BUMPMAP_ENABLED
 N = bumpNormal(v_WorldPosition, v_Normal, N);
 ambientFactor = dot(v_Normal, N);
#endif

 vec3 N2 = vec3(N.x, N[NORMAL_UP_AXIS], N[NORMAL_FRONT_AXIS]);

 vec3 diffuseColor = vec3(0.0, 0.0, 0.0);

 @import ecgl.common.ssaoMap.main

#ifdef AMBIENT_LIGHT_COUNT
 for(int i = 0; i < AMBIENT_LIGHT_COUNT; i++)
 {
 diffuseColor += ambientLightColor[i] * ambientFactor * ao;
 }
#endif
#ifdef AMBIENT_SH_LIGHT_COUNT
 for(int _idx_ = 0; _idx_ < AMBIENT_SH_LIGHT_COUNT; _idx_++)
 {{
 diffuseColor += calcAmbientSHLight(_idx_, N2) * ambientSHLightColor[_idx_] * ao;
 }}
#endif
#ifdef DIRECTIONAL_LIGHT_COUNT
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 float shadowContribsDir[DIRECTIONAL_LIGHT_COUNT];
 if(shadowEnabled)
 {
 computeShadowOfDirectionalLights(v_WorldPosition, shadowContribsDir);
 }
#endif
 for(int i = 0; i < DIRECTIONAL_LIGHT_COUNT; i++)
 {
 vec3 lightDirection = -directionalLightDirection[i];
 vec3 lightColor = directionalLightColor[i];

 float shadowContrib = 1.0;
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 if (shadowEnabled)
 {
 shadowContrib = shadowContribsDir[i];
 }
#endif

 float ndl = dot(N, normalize(lightDirection)) * shadowContrib;

 diffuseColor += lightColor * clamp(ndl, 0.0, 1.0);
 }
#endif

 gl_FragColor.rgb *= diffuseColor;

#ifdef ATMOSPHERE_ENABLED
 float atmoIntensity = pow(1.0 - dot(v_Normal, (viewTranspose * vec4(0.0, 0.0, 1.0, 0.0)).xyz), glowPower);
 gl_FragColor.rgb += glowColor * atmoIntensity;
#endif

 @import ecgl.common.emissiveLayer.main

 @import ecgl.common.wireframe.fragmentMain
}

@end`,Wl=`@export ecgl.realistic.vertex

@import ecgl.common.transformUniforms

@import ecgl.common.uv.header

@import ecgl.common.attributes


@import ecgl.common.wireframe.vertexHeader

#ifdef VERTEX_COLOR
attribute vec4 a_Color : COLOR;
varying vec4 v_Color;
#endif

#ifdef NORMALMAP_ENABLED
attribute vec4 tangent : TANGENT;
varying vec3 v_Tangent;
varying vec3 v_Bitangent;
#endif

@import ecgl.common.vertexAnimation.header

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

void main()
{

 @import ecgl.common.uv.main

 @import ecgl.common.vertexAnimation.main

 gl_Position = worldViewProjection * vec4(pos, 1.0);

 v_Normal = normalize((worldInverseTranspose * vec4(norm, 0.0)).xyz);
 v_WorldPosition = (world * vec4(pos, 1.0)).xyz;

#ifdef VERTEX_COLOR
 v_Color = a_Color;
#endif

#ifdef NORMALMAP_ENABLED
 v_Tangent = normalize((worldInverseTranspose * vec4(tangent.xyz, 0.0)).xyz);
 v_Bitangent = normalize(cross(v_Normal, v_Tangent) * tangent.w);
#endif

 @import ecgl.common.wireframe.vertexMain

}

@end



@export ecgl.realistic.fragment

#define LAYER_DIFFUSEMAP_COUNT 0
#define LAYER_EMISSIVEMAP_COUNT 0
#define PI 3.14159265358979
#define ROUGHNESS_CHANEL 0
#define METALNESS_CHANEL 1

#define NORMAL_UP_AXIS 1
#define NORMAL_FRONT_AXIS 2

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif

@import ecgl.common.uv.fragmentHeader

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

uniform sampler2D diffuseMap;

uniform sampler2D detailMap;
uniform sampler2D metalnessMap;
uniform sampler2D roughnessMap;

@import ecgl.common.layers.header

uniform float emissionIntensity: 1.0;

uniform vec4 color : [1.0, 1.0, 1.0, 1.0];

uniform float metalness : 0.0;
uniform float roughness : 0.5;

uniform mat4 viewInverse : VIEWINVERSE;

#ifdef ATMOSPHERE_ENABLED
uniform mat4 viewTranspose: VIEWTRANSPOSE;
uniform vec3 glowColor;
uniform float glowPower;
#endif

#ifdef AMBIENT_LIGHT_COUNT
@import clay.header.ambient_light
#endif

#ifdef AMBIENT_SH_LIGHT_COUNT
@import clay.header.ambient_sh_light
#endif

#ifdef AMBIENT_CUBEMAP_LIGHT_COUNT
@import clay.header.ambient_cubemap_light
#endif

#ifdef DIRECTIONAL_LIGHT_COUNT
@import clay.header.directional_light
#endif

@import ecgl.common.normalMap.fragmentHeader

@import ecgl.common.ssaoMap.header

@import ecgl.common.bumpMap.header

@import clay.util.srgb

@import clay.util.rgbm

@import ecgl.common.wireframe.fragmentHeader

@import clay.plugin.compute_shadow_map

vec3 F_Schlick(float ndv, vec3 spec) {
 return spec + (1.0 - spec) * pow(1.0 - ndv, 5.0);
}

float D_Phong(float g, float ndh) {
 float a = pow(8192.0, g);
 return (a + 2.0) / 8.0 * pow(ndh, a);
}

void main()
{
 vec4 albedoColor = color;

 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(eyePos - v_WorldPosition);
#ifdef VERTEX_COLOR
 #ifdef SRGB_DECODE
 albedoColor *= sRGBToLinear(v_Color);
 #else
 albedoColor *= v_Color;
 #endif
#endif

 @import ecgl.common.albedo.main

 @import ecgl.common.diffuseLayer.main

 albedoColor *= albedoTexel;

 float m = metalness;

#ifdef METALNESSMAP_ENABLED
 float m2 = texture2D(metalnessMap, v_DetailTexcoord)[METALNESS_CHANEL];
 m = clamp(m2 + (m - 0.5) * 2.0, 0.0, 1.0);
#endif

 vec3 baseColor = albedoColor.rgb;
 albedoColor.rgb = baseColor * (1.0 - m);
 vec3 specFactor = mix(vec3(0.04), baseColor, m);

 float g = 1.0 - roughness;

#ifdef ROUGHNESSMAP_ENABLED
 float g2 = 1.0 - texture2D(roughnessMap, v_DetailTexcoord)[ROUGHNESS_CHANEL];
 g = clamp(g2 + (g - 0.5) * 2.0, 0.0, 1.0);
#endif

 vec3 N = v_Normal;

#ifdef DOUBLE_SIDED
 if (dot(N, V) < 0.0) {
 N = -N;
 }
#endif

 float ambientFactor = 1.0;

#ifdef BUMPMAP_ENABLED
 N = bumpNormal(v_WorldPosition, v_Normal, N);
 ambientFactor = dot(v_Normal, N);
#endif

@import ecgl.common.normalMap.fragmentMain

 vec3 N2 = vec3(N.x, N[NORMAL_UP_AXIS], N[NORMAL_FRONT_AXIS]);

 vec3 diffuseTerm = vec3(0.0);
 vec3 specularTerm = vec3(0.0);

 float ndv = clamp(dot(N, V), 0.0, 1.0);
 vec3 fresnelTerm = F_Schlick(ndv, specFactor);

 @import ecgl.common.ssaoMap.main

#ifdef AMBIENT_LIGHT_COUNT
 for(int _idx_ = 0; _idx_ < AMBIENT_LIGHT_COUNT; _idx_++)
 {{
 diffuseTerm += ambientLightColor[_idx_] * ambientFactor * ao;
 }}
#endif

#ifdef AMBIENT_SH_LIGHT_COUNT
 for(int _idx_ = 0; _idx_ < AMBIENT_SH_LIGHT_COUNT; _idx_++)
 {{
 diffuseTerm += calcAmbientSHLight(_idx_, N2) * ambientSHLightColor[_idx_] * ao;
 }}
#endif

#ifdef DIRECTIONAL_LIGHT_COUNT
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 float shadowContribsDir[DIRECTIONAL_LIGHT_COUNT];
 if(shadowEnabled)
 {
 computeShadowOfDirectionalLights(v_WorldPosition, shadowContribsDir);
 }
#endif
 for(int _idx_ = 0; _idx_ < DIRECTIONAL_LIGHT_COUNT; _idx_++)
 {{
 vec3 L = -directionalLightDirection[_idx_];
 vec3 lc = directionalLightColor[_idx_];

 vec3 H = normalize(L + V);
 float ndl = clamp(dot(N, normalize(L)), 0.0, 1.0);
 float ndh = clamp(dot(N, H), 0.0, 1.0);

 float shadowContrib = 1.0;
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 if (shadowEnabled)
 {
 shadowContrib = shadowContribsDir[_idx_];
 }
#endif

 vec3 li = lc * ndl * shadowContrib;

 diffuseTerm += li;
 specularTerm += li * fresnelTerm * D_Phong(g, ndh);
 }}
#endif


#ifdef AMBIENT_CUBEMAP_LIGHT_COUNT
 vec3 L = reflect(-V, N);
 L = vec3(L.x, L[NORMAL_UP_AXIS], L[NORMAL_FRONT_AXIS]);
 float rough2 = clamp(1.0 - g, 0.0, 1.0);
 float bias2 = rough2 * 5.0;
 vec2 brdfParam2 = texture2D(ambientCubemapLightBRDFLookup[0], vec2(rough2, ndv)).xy;
 vec3 envWeight2 = specFactor * brdfParam2.x + brdfParam2.y;
 vec3 envTexel2;
 for(int _idx_ = 0; _idx_ < AMBIENT_CUBEMAP_LIGHT_COUNT; _idx_++)
 {{
 envTexel2 = RGBMDecode(textureCubeLodEXT(ambientCubemapLightCubemap[_idx_], L, bias2), 8.12);
 specularTerm += ambientCubemapLightColor[_idx_] * envTexel2 * envWeight2 * ao;
 }}
#endif

 gl_FragColor.rgb = albedoColor.rgb * diffuseTerm + specularTerm;
 gl_FragColor.a = albedoColor.a;

#ifdef ATMOSPHERE_ENABLED
 float atmoIntensity = pow(1.0 - dot(v_Normal, (viewTranspose * vec4(0.0, 0.0, 1.0, 0.0)).xyz), glowPower);
 gl_FragColor.rgb += glowColor * atmoIntensity;
#endif

#ifdef SRGB_ENCODE
 gl_FragColor = linearTosRGB(gl_FragColor);
#endif

 @import ecgl.common.emissiveLayer.main

 @import ecgl.common.wireframe.fragmentMain
}

@end`,Xl=`@export ecgl.hatching.vertex

@import ecgl.realistic.vertex

@end


@export ecgl.hatching.fragment

#define NORMAL_UP_AXIS 1
#define NORMAL_FRONT_AXIS 2

@import ecgl.common.uv.fragmentHeader

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

uniform vec4 color : [0.0, 0.0, 0.0, 1.0];
uniform vec4 paperColor : [1.0, 1.0, 1.0, 1.0];

uniform mat4 viewInverse : VIEWINVERSE;

#ifdef AMBIENT_LIGHT_COUNT
@import clay.header.ambient_light
#endif
#ifdef AMBIENT_SH_LIGHT_COUNT
@import clay.header.ambient_sh_light
#endif

#ifdef DIRECTIONAL_LIGHT_COUNT
@import clay.header.directional_light
#endif

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif


@import ecgl.common.ssaoMap.header

@import ecgl.common.bumpMap.header

@import clay.util.srgb

@import ecgl.common.wireframe.fragmentHeader

@import clay.plugin.compute_shadow_map

uniform sampler2D hatch1;
uniform sampler2D hatch2;
uniform sampler2D hatch3;
uniform sampler2D hatch4;
uniform sampler2D hatch5;
uniform sampler2D hatch6;

float shade(in float tone) {
 vec4 c = vec4(1. ,1., 1., 1.);
 float step = 1. / 6.;
 vec2 uv = v_DetailTexcoord;
 if (tone <= step / 2.0) {
 c = mix(vec4(0.), texture2D(hatch6, uv), 12. * tone);
 }
 else if (tone <= step) {
 c = mix(texture2D(hatch6, uv), texture2D(hatch5, uv), 6. * tone);
 }
 if(tone > step && tone <= 2. * step){
 c = mix(texture2D(hatch5, uv), texture2D(hatch4, uv) , 6. * (tone - step));
 }
 if(tone > 2. * step && tone <= 3. * step){
 c = mix(texture2D(hatch4, uv), texture2D(hatch3, uv), 6. * (tone - 2. * step));
 }
 if(tone > 3. * step && tone <= 4. * step){
 c = mix(texture2D(hatch3, uv), texture2D(hatch2, uv), 6. * (tone - 3. * step));
 }
 if(tone > 4. * step && tone <= 5. * step){
 c = mix(texture2D(hatch2, uv), texture2D(hatch1, uv), 6. * (tone - 4. * step));
 }
 if(tone > 5. * step){
 c = mix(texture2D(hatch1, uv), vec4(1.), 6. * (tone - 5. * step));
 }

 return c.r;
}

const vec3 w = vec3(0.2125, 0.7154, 0.0721);

void main()
{
#ifdef SRGB_DECODE
 vec4 inkColor = sRGBToLinear(color);
#else
 vec4 inkColor = color;
#endif

#ifdef VERTEX_COLOR
 #ifdef SRGB_DECODE
 inkColor *= sRGBToLinear(v_Color);
 #else
 inkColor *= v_Color;
 #endif
#endif

 vec3 N = v_Normal;
#ifdef DOUBLE_SIDED
 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(eyePos - v_WorldPosition);

 if (dot(N, V) < 0.0) {
 N = -N;
 }
#endif

 float tone = 0.0;

 float ambientFactor = 1.0;

#ifdef BUMPMAP_ENABLED
 N = bumpNormal(v_WorldPosition, v_Normal, N);
 ambientFactor = dot(v_Normal, N);
#endif

 vec3 N2 = vec3(N.x, N[NORMAL_UP_AXIS], N[NORMAL_FRONT_AXIS]);

 @import ecgl.common.ssaoMap.main

#ifdef AMBIENT_LIGHT_COUNT
 for(int i = 0; i < AMBIENT_LIGHT_COUNT; i++)
 {
 tone += dot(ambientLightColor[i], w) * ambientFactor * ao;
 }
#endif
#ifdef AMBIENT_SH_LIGHT_COUNT
 for(int _idx_ = 0; _idx_ < AMBIENT_SH_LIGHT_COUNT; _idx_++)
 {{
 tone += dot(calcAmbientSHLight(_idx_, N2) * ambientSHLightColor[_idx_], w) * ao;
 }}
#endif
#ifdef DIRECTIONAL_LIGHT_COUNT
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 float shadowContribsDir[DIRECTIONAL_LIGHT_COUNT];
 if(shadowEnabled)
 {
 computeShadowOfDirectionalLights(v_WorldPosition, shadowContribsDir);
 }
#endif
 for(int i = 0; i < DIRECTIONAL_LIGHT_COUNT; i++)
 {
 vec3 lightDirection = -directionalLightDirection[i];
 float lightTone = dot(directionalLightColor[i], w);

 float shadowContrib = 1.0;
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
 if (shadowEnabled)
 {
 shadowContrib = shadowContribsDir[i];
 }
#endif

 float ndl = dot(N, normalize(lightDirection)) * shadowContrib;

 tone += lightTone * clamp(ndl, 0.0, 1.0);
 }
#endif

 gl_FragColor = mix(inkColor, paperColor, shade(clamp(tone, 0.0, 1.0)));
 }
@end
`,jl=`@export ecgl.sm.depth.vertex

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;

attribute vec3 position : POSITION;
attribute vec2 texcoord : TEXCOORD_0;

#ifdef VERTEX_ANIMATION
attribute vec3 prevPosition;
uniform float percent : 1.0;
#endif

varying vec4 v_ViewPosition;
varying vec2 v_Texcoord;

void main(){

#ifdef VERTEX_ANIMATION
 vec3 pos = mix(prevPosition, position, percent);
#else
 vec3 pos = position;
#endif

 v_ViewPosition = worldViewProjection * vec4(pos, 1.0);
 gl_Position = v_ViewPosition;

 v_Texcoord = texcoord;

}
@end



@export ecgl.sm.depth.fragment

@import clay.sm.depth.fragment

@end`;Object.assign(Qt.prototype,zl);U.import(Hl);U.import(Vn);U.import(kl);U.import(Vl);U.import(Gl);U.import(Wl);U.import(Xl);U.import(jl);function ql(t){return!t||t==="none"}function Kn(t){return t instanceof HTMLCanvasElement||t instanceof HTMLImageElement||t instanceof Image}function Zl(t){return t.getZr&&t.setOption}var Yl=_e.prototype.addToScene,Kl=_e.prototype.removeFromScene;_e.prototype.addToScene=function(t){if(Yl.call(this,t),this.__zr){var e=this.__zr;t.traverse(function(r){r.__zr=e,r.addAnimatorsToZr&&r.addAnimatorsToZr(e)})}};_e.prototype.removeFromScene=function(t){Kl.call(this,t),t.traverse(function(e){var r=e.__zr;e.__zr=null,r&&e.removeAnimatorsFromZr&&e.removeAnimatorsFromZr(r)})};ue.prototype.setTextureImage=function(t,e,r,i){if(this.shader){var a=r.getZr(),n=this,o;return n.autoUpdateTextureStatus=!1,n.disableTexture(t),ql(e)||(o=E.loadTexture(e,r,i,function(s){n.enableTexture(t),a&&a.refresh()}),n.set(t,o)),o}};var E={};E.Renderer=kt;E.Node=Qt;E.Mesh=Ot;E.Shader=U;E.Material=ue;E.Texture=R;E.Texture2D=K;E.Geometry=J;E.SphereGeometry=Ol;E.PlaneGeometry=Ji;E.CubeGeometry=qn;E.AmbientLight=Il;E.DirectionalLight=Bl;E.PointLight=Fl;E.SpotLight=Ul;E.PerspectiveCamera=gt;E.OrthographicCamera=fr;E.Vector2=G;E.Vector3=S;E.Vector4=Z;E.Quaternion=tt;E.Matrix2=Nt;E.Matrix2d=Bt;E.Matrix3=pt;E.Matrix4=I;E.Plane=lr;E.Ray=Le;E.BoundingBox=bt;E.Frustum=Yr;var Ei=null;function Ql(){return Ei!==null||(Ei=Jt.createBlank("rgba(255,255,255,0)").image),Ei}function an(t){return Math.pow(2,Math.round(Math.log(t)/Math.LN2))}function nn(t){if((t.wrapS===R.REPEAT||t.wrapT===R.REPEAT)&&t.image){var e=an(t.width),r=an(t.height);if(e!==t.width||r!==t.height){var i=document.createElement("canvas");i.width=e,i.height=r;var a=i.getContext("2d");a.drawImage(t.image,0,0,e,r),t.image=i}}}E.loadTexture=function(t,e,r,i){typeof r=="function"&&(i=r,r={}),r=r||{};for(var a=Object.keys(r).sort(),n="",o=0;o<a.length;o++)n+=a[o]+"_"+r[a[o]]+"_";var s=e.__textureCache=e.__textureCache||new Co(20);if(Zl(t)){var u=t.__textureid__,l=s.get(n+u);if(l)l.texture.surface.setECharts(t),i&&i(l.texture);else{var h=new ki(t);h.onupdate=function(){e.getZr().refresh()},l={texture:h.getTexture()};for(var o=0;o<a.length;o++)l.texture[a[o]]=r[a[o]];u=t.__textureid__||"__ecgl_ec__"+l.texture.__uid__,t.__textureid__=u,s.put(n+u,l),i&&i(l.texture)}return l.texture}else if(Kn(t)){var u=t.__textureid__,l=s.get(n+u);if(!l){l={texture:new E.Texture2D({image:t})};for(var o=0;o<a.length;o++)l.texture[a[o]]=r[a[o]];u=t.__textureid__||"__ecgl_image__"+l.texture.__uid__,t.__textureid__=u,s.put(n+u,l),nn(l.texture),i&&i(l.texture)}return l.texture}else{var l=s.get(n+t);if(l)l.callbacks?l.callbacks.push(i):i&&i(l.texture);else if(t.match(/.hdr$|^data:application\/octet-stream/)){l={callbacks:[i]};var c=Jt.loadTexture(t,{exposure:r.exposure,fileType:"hdr"},function(){c.dirty(),l.callbacks.forEach(function(p){p&&p(c)}),l.callbacks=null});l.texture=c,s.put(n+t,l)}else{for(var c=new E.Texture2D({image:new Image}),o=0;o<a.length;o++)c[a[o]]=r[a[o]];l={texture:c,callbacks:[i]};var d=c.image;d.onload=function(){c.image=d,nn(c),c.dirty(),l.callbacks.forEach(function(p){p&&p(c)}),l.callbacks=null},d.crossOrigin="Anonymous",d.src=t,c.image=Ql(),s.put(n+t,l)}return l.texture}};E.createAmbientCubemap=function(t,e,r,i){t=t||{};var a=t.texture,n=wt.firstNotNull(t.exposure,1),o=new Ll({intensity:wt.firstNotNull(t.specularIntensity,1)}),s=new Dl({intensity:wt.firstNotNull(t.diffuseIntensity,1),coefficients:[.844,.712,.691,-.037,.083,.167,.343,.288,.299,-.041,-.021,-.009,-.003,-.041,-.064,-.011,-.007,-.004,-.031,.034,.081,-.06,-.049,-.06,.046,.056,.05]});return o.cubemap=E.loadTexture(a,r,{exposure:n},function(){o.cubemap.flipY=!1,o.prefilter(e,32),s.coefficients=Yn.projectEnvironmentMap(e,o.cubemap,{lod:1}),i&&i()}),{specular:o,diffuse:s}};E.createBlankTexture=Jt.createBlank;E.isImage=Kn;E.additiveBlend=function(t){t.blendEquation(t.FUNC_ADD),t.blendFunc(t.SRC_ALPHA,t.ONE)};E.parseColor=function(t,e){return t instanceof Array?(e||(e=[]),e[0]=t[0],e[1]=t[1],e[2]=t[2],t.length>3?e[3]=t[3]:e[3]=1,e):(e=Sn(t||"#000",e)||[0,0,0,0],e[0]/=255,e[1]/=255,e[2]/=255,e)};E.directionFromAlphaBeta=function(t,e){var r=t/180*Math.PI+Math.PI/2,i=-e/180*Math.PI+Math.PI/2,a=[],n=Math.sin(r);return a[0]=n*Math.cos(i),a[1]=-Math.cos(r),a[2]=n*Math.sin(i),a};E.getShadowResolution=function(t){var e=1024;switch(t){case"low":e=512;break;case"medium":break;case"high":e=2048;break;case"ultra":e=4096;break}return e};E.COMMON_SHADERS=["lambert","color","realistic","hatching","shadow"];E.createShader=function(t){t==="ecgl.shadow"&&(t="ecgl.displayShadow");var e=U.source(t+".vertex"),r=U.source(t+".fragment");e||console.error("Vertex shader of '%s' not exits",t),r||console.error("Fragment shader of '%s' not exits",t);var i=new U(e,r);return i.name=t,i};E.createMaterial=function(t,e){e instanceof Array||(e=[e]);var r=E.createShader(t),i=new ue({shader:r});return e.forEach(function(a){typeof a=="string"&&i.define(a)}),i};E.setMaterialFromModel=function(t,e,r,i){e.autoUpdateTextureStatus=!1;var a=r.getModel(t+"Material"),n=a.get("detailTexture"),o=wt.firstNotNull(a.get("textureTiling"),1),s=wt.firstNotNull(a.get("textureOffset"),0);typeof o=="number"&&(o=[o,o]),typeof s=="number"&&(s=[s,s]);var u=o[0]>1||o[1]>1?E.Texture.REPEAT:E.Texture.CLAMP_TO_EDGE,l={anisotropic:8,wrapS:u,wrapT:u};if(t==="realistic"){var h=a.get("roughness"),c=a.get("metalness");c!=null?isNaN(c)&&(e.setTextureImage("metalnessMap",c,i,l),c=wt.firstNotNull(a.get("metalnessAdjust"),.5)):c=0,h!=null?isNaN(h)&&(e.setTextureImage("roughnessMap",h,i,l),h=wt.firstNotNull(a.get("roughnessAdjust"),.5)):h=.5;var d=a.get("normalTexture");e.setTextureImage("detailMap",n,i,l),e.setTextureImage("normalMap",d,i,l),e.set({roughness:h,metalness:c,detailUvRepeat:o,detailUvOffset:s})}else if(t==="lambert")e.setTextureImage("detailMap",n,i,l),e.set({detailUvRepeat:o,detailUvOffset:s});else if(t==="color")e.setTextureImage("detailMap",n,i,l),e.set({detailUvRepeat:o,detailUvOffset:s});else if(t==="hatching"){var f=a.get("hatchingTextures")||[];f.length<6;for(var p=0;p<6;p++)e.setTextureImage("hatch"+(p+1),f[p],i,{anisotropic:8,wrapS:E.Texture.REPEAT,wrapT:E.Texture.REPEAT});e.set({detailUvRepeat:o,detailUvOffset:s})}};E.updateVertexAnimation=function(t,e,r,i){var a=i.get("animation"),n=i.get("animationDurationUpdate"),o=i.get("animationEasingUpdate"),s=r.shadowDepthMaterial;if(a&&e&&n>0&&e.geometry.vertexCount===r.geometry.vertexCount){r.material.define("vertex","VERTEX_ANIMATION"),r.ignorePreZ=!0,s&&s.define("vertex","VERTEX_ANIMATION");for(var u=0;u<t.length;u++)r.geometry.attributes[t[u][0]].value=e.geometry.attributes[t[u][1]].value;r.geometry.dirty(),r.__percent=0,r.material.set("percent",0),r.stopAnimation(),r.animate().when(n,{__percent:1}).during(function(){r.material.set("percent",r.__percent),s&&s.set("percent",r.__percent)}).done(function(){r.ignorePreZ=!1,r.material.undefine("vertex","VERTEX_ANIMATION"),s&&s.undefine("vertex","VERTEX_ANIMATION")}).start(o)}else r.material.undefine("vertex","VERTEX_ANIMATION"),s&&s.undefine("vertex","VERTEX_ANIMATION")};var ta=At.extend({scene:null,camera:null,renderer:null},function(){this._ray=new Le,this._ndc=new G},{pick:function(t,e,r){var i=this.pickAll(t,e,[],r);return i[0]||null},pickAll:function(t,e,r,i){return this.renderer.screenToNDC(t,e,this._ndc),this.camera.castRay(this._ndc,this._ray),r=r||[],this._intersectNode(this.scene,r,i||!1),r.sort(this._intersectionCompareFunc),r},_intersectNode:function(t,e,r){t instanceof Pt&&t.isRenderable()&&(!t.ignorePicking||r)&&(t.mode===M.TRIANGLES&&t.geometry.isUseIndices()||t.geometry.pickByRay||t.geometry.pick)&&this._intersectRenderable(t,e);for(var i=0;i<t._children.length;i++)this._intersectNode(t._children[i],e,r)},_intersectRenderable:(function(){var t=new S,e=new S,r=new S,i=new Le,a=new I;return function(n,o){var s=n.isSkinnedMesh();i.copy(this._ray),I.invert(a,n.worldTransform),s||i.applyTransform(a);var u=n.geometry,l=s?n.skeleton.boundingBox:u.boundingBox;if(!(l&&!i.intersectBoundingBox(l))){if(u.pick){u.pick(this._ndc.x,this._ndc.y,this.renderer,this.camera,n,o);return}else if(u.pickByRay){u.pickByRay(i,n,o);return}var h=n.cullFace===M.BACK&&n.frontFace===M.CCW||n.cullFace===M.FRONT&&n.frontFace===M.CW,c,d=u.indices,f=u.attributes.position,p=u.attributes.weight,m=u.attributes.joint,_,g=[];if(!(!f||!f.value||!d)){if(s){_=n.skeleton.getSubSkinMatrices(n.__uid__,n.joints);for(var x=0;x<n.joints.length;x++){g[x]=g[x]||[];for(var T=0;T<16;T++)g[x][T]=_[x*16+T]}var v=[],w=[],b=[],L=[],A=[],P=u.attributes.skinnedPosition;(!P||!P.value)&&(u.createAttribute("skinnedPosition","f",3),P=u.attributes.skinnedPosition,P.init(u.vertexCount));for(var x=0;x<u.vertexCount;x++){f.get(x,v),p.get(x,w),m.get(x,b),w[3]=1-w[0]-w[1]-w[2],y.set(L,0,0,0);for(var T=0;T<4;T++)b[T]>=0&&w[T]>1e-4&&(y.transformMat4(A,v,g[b[T]]),y.scaleAndAdd(L,L,A,w[T]));P.set(x,L)}}for(var x=0;x<d.length;x+=3){var H=d[x],O=d[x+1],z=d[x+2],k=s?u.attributes.skinnedPosition:f;if(k.get(H,t.array),k.get(O,e.array),k.get(z,r.array),h?c=i.intersectTriangle(t,e,r,n.culling):c=i.intersectTriangle(t,r,e,n.culling),c){var F=new S;s?S.copy(F,c):S.transformMat4(F,c,n.worldTransform),o.push(new ta.Intersection(c,F,n,[H,O,z],x/3,S.dist(F,this._ray.origin)))}}}}}})(),_intersectionCompareFunc:function(t,e){return t.distance-e.distance}});ta.Intersection=function(t,e,r,i,a,n){this.point=t,this.pointWorld=e,this.target=r,this.triangle=i,this.triangleIndex=a,this.distance=n};var rt=function(t,e){this.id=t,this.zr=e;try{this.renderer=new kt({clearBit:0,devicePixelRatio:e.painter.dpr,preserveDrawingBuffer:!0,premultipliedAlpha:!0}),this.renderer.resize(e.painter.getWidth(),e.painter.getHeight())}catch(i){this.renderer=null,this.dom=document.createElement("div"),this.dom.style.cssText="position:absolute; left: 0; top: 0; right: 0; bottom: 0;",this.dom.className="ecgl-nowebgl",this.dom.innerHTML="Sorry, your browser does not support WebGL",console.error(i);return}this.onglobalout=this.onglobalout.bind(this),e.on("globalout",this.onglobalout),this.dom=this.renderer.canvas;var r=this.dom.style;r.position="absolute",r.left="0",r.top="0",this.views=[],this._picking=new ta({renderer:this.renderer}),this._viewsToDispose=[],this._accumulatingId=0,this._zrEventProxy=new Mn({shape:{x:-1,y:-1,width:2,height:2},__isGLToZRProxy:!0}),this._backgroundColor=null,this._disposed=!1};rt.prototype.setUnpainted=function(){};rt.prototype.addView=function(t){if(t.layer!==this){var e=this._viewsToDispose.indexOf(t);e>=0&&this._viewsToDispose.splice(e,1),this.views.push(t),t.layer=this;var r=this.zr;t.scene.traverse(function(i){i.__zr=r,i.addAnimatorsToZr&&i.addAnimatorsToZr(r)})}};function Qn(t){var e=t.__zr;t.__zr=null,e&&t.removeAnimatorsFromZr&&t.removeAnimatorsFromZr(e)}rt.prototype.removeView=function(t){if(t.layer===this){var e=this.views.indexOf(t);e>=0&&(this.views.splice(e,1),t.scene.traverse(Qn,this),t.layer=null,this._viewsToDispose.push(t))}};rt.prototype.removeViewsAll=function(){this.views.forEach(function(t){t.scene.traverse(Qn,this),t.layer=null,this._viewsToDispose.push(t)},this),this.views.length=0};rt.prototype.resize=function(t,e){var r=this.renderer;r.resize(t,e)};rt.prototype.clear=function(){var t=this.renderer.gl,e=this._backgroundColor||[0,0,0,0];t.clearColor(e[0],e[1],e[2],e[3]),t.depthMask(!0),t.colorMask(!0,!0,!0,!0),t.clear(t.DEPTH_BUFFER_BIT|t.COLOR_BUFFER_BIT)};rt.prototype.clearDepth=function(){var t=this.renderer.gl;t.clear(t.DEPTH_BUFFER_BIT)};rt.prototype.clearColor=function(){var t=this.renderer.gl;t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)};rt.prototype.needsRefresh=function(){this.zr.refresh()};rt.prototype.refresh=function(t){this._backgroundColor=t?E.parseColor(t):[0,0,0,0],this.renderer.clearColor=this._backgroundColor;for(var e=0;e<this.views.length;e++)this.views[e].prepareRender(this.renderer);this._doRender(!1),this._trackAndClean();for(var e=0;e<this._viewsToDispose.length;e++)this._viewsToDispose[e].dispose(this.renderer);this._viewsToDispose.length=0,this._startAccumulating()};rt.prototype.renderToCanvas=function(t){this._startAccumulating(!0),t.drawImage(this.dom,0,0,t.canvas.width,t.canvas.height)};rt.prototype._doRender=function(t){this.clear(),this.renderer.saveViewport();for(var e=0;e<this.views.length;e++)this.views[e].render(this.renderer,t);this.renderer.restoreViewport()};rt.prototype._stopAccumulating=function(){this._accumulatingId=0,clearTimeout(this._accumulatingTimeout)};var Jl=1;rt.prototype._startAccumulating=function(t){var e=this;this._stopAccumulating();for(var r=!1,i=0;i<this.views.length;i++)r=this.views[i].needsAccumulate()||r;if(!r)return;function a(n){if(!(!e._accumulatingId||n!==e._accumulatingId)){for(var o=!0,s=0;s<e.views.length;s++)o=e.views[s].isAccumulateFinished()&&r;o||(e._doRender(!0),t?a(n):Qs(function(){a(n)}))}}this._accumulatingId=Jl++,t?a(e._accumulatingId):this._accumulatingTimeout=setTimeout(function(){a(e._accumulatingId)},50)};rt.prototype._trackAndClean=function(){var t=[],e=[];this._textureList&&(Fr(this._textureList),Fr(this._geometriesList));for(var r=0;r<this.views.length;r++)$l(this.views[r].scene,t,e);this._textureList&&(Ur(this.renderer,this._textureList),Ur(this.renderer,this._geometriesList)),this._textureList=t,this._geometriesList=e};function Fr(t){for(var e=0;e<t.length;e++)t[e].__used__=0}function Ur(t,e){for(var r=0;r<e.length;r++)e[r].__used__||e[r].dispose(t)}function Dr(t,e){t.__used__=t.__used__||0,t.__used__++,t.__used__===1&&e.push(t)}function $l(t,e,r){var i,a;t.traverse(function(o){if(o.isRenderable()){var s=o.geometry,u=o.material;if(u!==i)for(var l=u.getTextureUniforms(),h=0;h<l.length;h++){var c=l[h],d=u.uniforms[c].value;if(d){if(d instanceof R)Dr(d,e);else if(d instanceof Array)for(var f=0;f<d.length;f++)d[f]instanceof R&&Dr(d[f],e)}}s!==a&&Dr(s,r),i=u,a=s}});for(var n=0;n<t.lights.length;n++)t.lights[n].cubemap&&Dr(t.lights[n].cubemap,e)}rt.prototype.dispose=function(){this._disposed||(this._stopAccumulating(),this._textureList&&(Fr(this._textureList),Fr(this._geometriesList),Ur(this.renderer,this._textureList),Ur(this.renderer,this._geometriesList)),this.zr.off("globalout",this.onglobalout),this._disposed=!0)};rt.prototype.onmousedown=function(t){if(!(t.target&&t.target.__isGLToZRProxy)){t=t.event;var e=this.pickObject(t.offsetX,t.offsetY);e&&(this._dispatchEvent("mousedown",t,e),this._dispatchDataEvent("mousedown",t,e)),this._downX=t.offsetX,this._downY=t.offsetY}};rt.prototype.onmousemove=function(t){if(!(t.target&&t.target.__isGLToZRProxy)){t=t.event;var e=this.pickObject(t.offsetX,t.offsetY),r=e&&e.target,i=this._hovered;this._hovered=e,i&&r!==i.target&&(i.relatedTarget=r,this._dispatchEvent("mouseout",t,i),this.zr.setCursorStyle("default")),this._dispatchEvent("mousemove",t,e),e&&(this.zr.setCursorStyle("pointer"),(!i||r!==i.target)&&this._dispatchEvent("mouseover",t,e)),this._dispatchDataEvent("mousemove",t,e)}};rt.prototype.onmouseup=function(t){if(!(t.target&&t.target.__isGLToZRProxy)){t=t.event;var e=this.pickObject(t.offsetX,t.offsetY);e&&(this._dispatchEvent("mouseup",t,e),this._dispatchDataEvent("mouseup",t,e)),this._upX=t.offsetX,this._upY=t.offsetY}};rt.prototype.onclick=rt.prototype.dblclick=function(t){if(!(t.target&&t.target.__isGLToZRProxy)){var e=this._upX-this._downX,r=this._upY-this._downY;if(!(Math.sqrt(e*e+r*r)>20)){t=t.event;var i=this.pickObject(t.offsetX,t.offsetY);i&&(this._dispatchEvent(t.type,t,i),this._dispatchDataEvent(t.type,t,i));var a=this._clickToSetFocusPoint(t);if(a){var n=a.view.setDOFFocusOnPoint(a.distance);n&&this.zr.refresh()}}}};rt.prototype._clickToSetFocusPoint=function(t){for(var e=this.renderer,r=e.viewport,i=this.views.length-1;i>=0;i--){var a=this.views[i];if(a.hasDOF()&&a.containPoint(t.offsetX,t.offsetY)){this._picking.scene=a.scene,this._picking.camera=a.camera,e.viewport=a.viewport;var n=this._picking.pick(t.offsetX,t.offsetY,!0);if(n)return n.view=a,n}}e.viewport=r};rt.prototype.onglobalout=function(t){var e=this._hovered;e&&this._dispatchEvent("mouseout",t,{target:e.target})};rt.prototype.pickObject=function(t,e){for(var r=[],i=this.renderer,a=i.viewport,n=0;n<this.views.length;n++){var o=this.views[n];o.containPoint(t,e)&&(this._picking.scene=o.scene,this._picking.camera=o.camera,i.viewport=o.viewport,this._picking.pickAll(t,e,r))}return i.viewport=a,r.sort(function(s,u){return s.distance-u.distance}),r[0]};rt.prototype._dispatchEvent=function(t,e,r){r||(r={});var i=r.target;for(r.cancelBubble=!1,r.event=e,r.type=t,r.offsetX=e.offsetX,r.offsetY=e.offsetY;i&&(i.trigger(t,r),i=i.getParent(),!r.cancelBubble););this._dispatchToView(t,r)};rt.prototype._dispatchDataEvent=function(t,e,r){var i=r&&r.target,a=i&&i.dataIndex,n=i&&i.seriesIndex,o=i&&i.eventData,s=!1,u=this._zrEventProxy;u.x=e.offsetX,u.y=e.offsetY,u.update();var l={target:u};const h=Pr(u);t==="mousemove"&&(a!=null?a!==this._lastDataIndex&&(parseInt(this._lastDataIndex,10)>=0&&(h.dataIndex=this._lastDataIndex,h.seriesIndex=this._lastSeriesIndex,this.zr.handler.dispatchToElement(l,"mouseout",e)),s=!0):o!=null&&o!==this._lastEventData&&(this._lastEventData!=null&&(h.eventData=this._lastEventData,this.zr.handler.dispatchToElement(l,"mouseout",e)),s=!0),this._lastEventData=o,this._lastDataIndex=a,this._lastSeriesIndex=n),h.eventData=o,h.dataIndex=a,h.seriesIndex=n,(o!=null||parseInt(a,10)>=0&&parseInt(n,10)>=0)&&(this.zr.handler.dispatchToElement(l,t,e),s&&this.zr.handler.dispatchToElement(l,"mouseover",e))};rt.prototype._dispatchToView=function(t,e){for(var r=0;r<this.views.length;r++)this.views[r].containPoint(e.offsetX,e.offsetY)&&this.views[r].trigger(t,e)};Object.assign(rt.prototype,Ki);var th=["bar3D","line3D","map3D","scatter3D","surface","lines3D","scatterGL","scatter3D"];function ur(t,e){if(t&&t[e]&&(t[e].normal||t[e].emphasis)){var r=t[e].normal,i=t[e].emphasis;r&&(t[e]=r),i&&(t.emphasis=t.emphasis||{},t.emphasis[e]=i)}}function eh(t){ur(t,"itemStyle"),ur(t,"lineStyle"),ur(t,"areaStyle"),ur(t,"label")}function Nr(t){t&&(t instanceof Array||(t=[t]),te(t,function(e){if(e.axisLabel){var r=e.axisLabel;Object.assign(r,r.textStyle),r.textStyle=null}}))}function rh(t){te(t.series,function(e){Ri(th,e.type)>=0&&(eh(e),e.coordinateSystem==="mapbox"&&(e.coordinateSystem="mapbox3D",t.mapbox3D=t.mapbox))}),Nr(t.xAxis3D),Nr(t.yAxis3D),Nr(t.zAxis3D),Nr(t.grid3D),ur(t.geo3D)}function ih(t,e,r){try{return Object.defineProperty(t,e,{value:r,configurable:!0,writable:!0}),!0}catch{}try{return Reflect.set(t,e,r)}catch{}return!1}var _r=du;ih(_r,"graphicGL",E);function Jn(t){this._layers={},this._zr=t}Jn.prototype.update=function(t,e){var r=this,i=e.getZr();if(!i.getWidth()||!i.getHeight()){console.warn("Dom has no width or height");return}function a(s){i.setSleepAfterStill(0);var u;s.coordinateSystem&&s.coordinateSystem.model,u=s.get("zlevel");var l=r._layers,h=l[u];if(!h){if(h=l[u]=new rt("gl-"+u,i),i.painter.isSingleCanvas()){h.virtual=!0;var c=new _r.graphic.Image({z:1e4,style:{image:h.renderer.canvas},silent:!0});h.__hostImage=c,i.add(c)}i.painter.insertLayer(u,h)}return h.__hostImage&&h.__hostImage.setStyle({width:h.renderer.getWidth(),height:h.renderer.getHeight()}),h}function n(s,u){s&&s.traverse(function(l){l.isRenderable&&l.isRenderable()&&(l.ignorePicking=l.$ignorePicking!=null?l.$ignorePicking:u)})}for(var o in this._layers)this._layers[o].removeViewsAll();t.eachComponent(function(s,u){if(s!=="series"){var l=e.getViewOfComponentModel(u),h=u.coordinateSystem;if(l.__ecgl__){var c;if(h){if(!h.viewGL){console.error("Can't find viewGL in coordinateSystem of component "+u.id);return}c=h.viewGL}else{if(!u.viewGL){console.error("Can't find viewGL of component "+u.id);return}c=h.viewGL}var c=h.viewGL,d=a(u);d.addView(c),l.afterRender&&l.afterRender(u,t,e,d),n(l.groupGL,u.get("silent"))}}}),t.eachSeries(function(s){var u=e.getViewOfSeriesModel(s),l=s.coordinateSystem;if(u.__ecgl__){if(l&&!l.viewGL&&!u.viewGL){console.error("Can't find viewGL of series "+u.id);return}var h=l&&l.viewGL||u.viewGL,c=a(s);c.addView(h),u.afterRender&&u.afterRender(s,t,e,c),n(u.groupGL,s.get("silent"))}})};_r.registerPostInit(function(t){var e=t.getZr(),r=e.painter.dispose;e.painter.dispose=function(){typeof this.eachOtherLayer=="function"&&this.eachOtherLayer(function(i){i instanceof rt&&i.dispose()}),r.call(this)}});_r.registerPostUpdate(function(t,e){var r=e.getZr(),i=r.__egl=r.__egl||new Jn(r);i.update(t,e)});_r.registerPreprocessor(rh);const Zt={vec3:y,vec4:C,mat3:V};var ah=Zt.vec3,nh=ji.isDimensionStacked;function oh(t){var e=t[0],r=t[1];return!(e>0&&r>0||e<0&&r<0)}function sh(t,e){var r=t.getData(),i=t.get("barSize");if(i==null){var a=e.size,n,o,s=e.getAxis("x"),u=e.getAxis("y");s.type==="category"?n=s.getBandWidth()*.7:n=Math.round(a[0]/Math.sqrt(r.count()))*.6,u.type==="category"?o=u.getBandWidth()*.7:o=Math.round(a[1]/Math.sqrt(r.count()))*.6,i=[n,o]}else ee(i)||(i=[i,i]);var l=e.getAxis("z").scale.getExtent(),h=oh(l),c=["x","y","z"].map(function(p){return t.coordDimToDataDim(p)[0]}),d=nh(r,c[2]),f=d?r.getCalculationInfo("stackResultDimension"):c[2];r.each(c,function(p,m,_,g){var x=r.get(f,g),T=d?x-_:h?0:l[0],v=e.dataToPoint([p,m,T]),w=e.dataToPoint([p,m,x]),b=ah.dist(v,w),L=[0,w[1]<v[1]?-1:1,0];Math.abs(b)===0&&(b=.1);var A=[i[0],b,i[1]];r.setItemLayout(g,[v,L,A])}),r.setLayout("orient",[1,0,0])}function ea(t,e,r){for(var i=t.getDataExtent(e),a=t.getDataExtent(r),n=i[1]-i[0]||i[0],o=a[1]-a[0]||a[0],s=50,u=new Uint8Array(s*s),l=0;l<t.count();l++){var h=t.get(e,l),c=t.get(r,l),d=Math.floor((h-i[0])/n*(s-1)),f=Math.floor((c-a[0])/o*(s-1)),p=f*s+d;u[p]=u[p]||1}for(var m=0,l=0;l<u.length;l++)u[l]&&m++;return m/u.length}var on=Zt.vec3,uh=ji.isDimensionStacked;function lh(t,e){var r=t.getData(),i=t.get("minHeight")||0,a=t.get("barSize"),n=["lng","lat","alt"].map(function(l){return t.coordDimToDataDim(l)[0]});if(a==null){var o=e.radius*Math.PI,s=ea(r,n[0],n[1]);a=[o/Math.sqrt(r.count()/s),o/Math.sqrt(r.count()/s)]}else ee(a)||(a=[a,a]);var u=ra(r,n);r.each(n,function(l,h,c,d){var f=r.get(u.dimension,d),p=u.isStacked?f-c:e.altitudeAxis.scale.getExtent()[0],m=Math.max(e.altitudeAxis.dataToCoord(c),i),_=e.dataToPoint([l,h,p]),g=e.dataToPoint([l,h,f]),x=on.sub([],g,_);on.normalize(x,x);var T=[a[0],m,a[1]];r.setItemLayout(d,[_,x,T])}),r.setLayout("orient",S.UP.array)}function hh(t,e){var r=t.getData(),i=t.get("barSize"),a=t.get("minHeight")||0,n=["lng","lat","alt"].map(function(h){return t.coordDimToDataDim(h)[0]});if(i==null){var o=Math.min(e.size[0],e.size[2]),s=ea(r,n[0],n[1]);i=[o/Math.sqrt(r.count()/s),o/Math.sqrt(r.count()/s)]}else ee(i)||(i=[i,i]);var u=[0,1,0],l=ra(r,n);r.each(n,function(h,c,d,f){var p=r.get(l.dimension,f),m=l.isStacked?p-d:e.altitudeAxis.scale.getExtent()[0],_=Math.max(e.altitudeAxis.dataToCoord(d),a),g=e.dataToPoint([h,c,m]),x=[i[0],_,i[1]];r.setItemLayout(f,[g,u,x])}),r.setLayout("orient",[1,0,0])}function ch(t,e){var r=t.getData(),i=t.coordDimToDataDim("lng")[0],a=t.coordDimToDataDim("lat")[0],n=t.coordDimToDataDim("alt")[0],o=t.get("barSize"),s=t.get("minHeight")||0;if(o==null){var u=r.getDataExtent(i),l=r.getDataExtent(a),h=e.dataToPoint([u[0],l[0]]),c=e.dataToPoint([u[1],l[1]]),d=Math.min(Math.abs(h[0]-c[0]),Math.abs(h[1]-c[1]))||1,f=ea(r,i,a);o=[d/Math.sqrt(r.count()/f),d/Math.sqrt(r.count()/f)]}else ee(o)||(o=[o,o]),o[0]/=e.getScale()/16,o[1]/=e.getScale()/16;var p=[0,0,1],m=[i,a,n],_=ra(r,m);r.each(m,function(g,x,T,v){var w=r.get(_.dimension,v),b=_.isStacked?w-T:0,L=e.dataToPoint([g,x,b]),A=e.dataToPoint([g,x,w]),P=Math.max(A[2]-L[2],s),H=[o[0],P,o[1]];r.setItemLayout(v,[L,p,H])}),r.setLayout("orient",[1,0,0])}function ra(t,e){var r=uh(t,e[2]);return{dimension:r?t.getCalculationInfo("stackResultDimension"):e[2],isStacked:r}}function fh(t){t.registerLayout(function(e,r){e.eachSeriesByType("bar3D",function(i){var a=i.coordinateSystem,n=a&&a.type;n==="globe"?lh(i,a):n==="cartesian3D"?sh(i,a):n==="geo3D"?hh(i,a):(n==="mapbox3D"||n==="maptalks3D")&&ch(i,a)})})}const dh={defaultOption:{shading:null,realisticMaterial:{textureTiling:1,textureOffset:0,detailTexture:null},lambertMaterial:{textureTiling:1,textureOffset:0,detailTexture:null},colorMaterial:{textureTiling:1,textureOffset:0,detailTexture:null},hatchingMaterial:{textureTiling:1,textureOffset:0,paperColor:"#fff"}}};var Ye={};Ye.getFormattedLabel=function(t,e,r,i,a){r=r||"normal";var n=t.getData(i),o=n.getItemModel(e),s=t.getDataParams(e,i);a!=null&&s.value instanceof Array&&(s.value=s.value[a]);var u=o.get(r==="normal"?["label","formatter"]:["emphasis","label","formatter"]);u==null&&(u=o.get(["label","formatter"]));var l;return typeof u=="function"?(s.status=r,l=u(s)):typeof u=="string"&&(l=Ks(u,s)),l};Ye.normalizeToArray=function(t){return t instanceof Array?t:t==null?[]:[t]};function ph(t){const e=t.getVisual("style");if(e){const r=t.getVisual("drawType");return e[r]}}function mh(t){return t.getVisual("style").opacity}function se(t,e){const r=t.getItemVisual(e,"style");if(r){const i=t.getVisual("drawType");return r[i]}}function pe(t,e){const r=t.getItemVisual(e,"style");return r&&r.opacity}function _h(t,e){var r=[];return te(t.dimensions,function(i){var a=t.getDimensionInfo(i),n=a.otherDims,o=n[e];o!=null&&o!==!1&&(r[o]=a.name)}),r}function ia(t,e,r){function i(c){var d=[],f=_h(a,"tooltip");f.length?te(f,function(m){p(a.get(m,e),m)}):te(c,p);function p(m,_){var g=a.getDimensionInfo(_);if(!(!g||g.otherDims.tooltip===!1)){var x=g.type,T="- "+(g.tooltipName||g.name)+": "+(x==="ordinal"?m+"":x==="time"?Fs("yyyy/MM/dd hh:mm:ss",m):da(m));T&&d.push(yr(T))}}return"<br/>"+d.join("<br/>")}var a=t.getData(),n=t.getRawValue(e),o=ee(n)?i(n):yr(da(n)),s=a.getName(e),u=se(a,e);In(u)&&u.colorStops&&(u=(u.colorStops[0]||{}).color),u=u||"transparent";var l=As(u),h=t.name;return h==="\0-"&&(h=""),h=h?yr(h)+"<br/>":"",h+l+(s?yr(s)+": "+o:o)}function aa(t,e,r){r=r||t.getSource();var i=Pn(t.get("coordinateSystem"))||["x","y","z"],a=Ms(r,{dimensionsDefine:r.dimensionsDefine||t.get("dimensions"),encodeDefine:r.encodeDefine||t.get("encode"),coordDimensions:i.map(function(s){var u=t.getReferringComponents(s+"Axis3D").models[0];return{type:u&&u.get("type")==="category"?"ordinal":"float",name:s}})});t.get("coordinateSystem")==="cartesian3D"&&a.forEach(function(s){if(i.indexOf(s.coordDim)>=0){var u=t.getReferringComponents(s.coordDim+"Axis3D").models[0];u&&u.get("type")==="category"&&(s.ordinalMeta=u.getOrdinalMeta())}});var n=ji.enableDataStack(t,a,{byIndex:!0,stackedCoordDimension:"z"}),o=new On(a,t);return o.setCalculationInfo(n),o.initData(r),o}var $n=qr.extend({type:"series.bar3D",dependencies:["globe"],visualStyleAccessPathvisu:"itemStyle",getInitialData:function(t,e){return aa(this)},getFormattedLabel:function(t,e,r,i){var a=Ye.getFormattedLabel(this,t,e,r,i);return a==null&&(a=this.getData().get("z",t)),a},formatTooltip:function(t){return ia(this,t)},defaultOption:{coordinateSystem:"cartesian3D",globeIndex:0,grid3DIndex:0,zlevel:-10,bevelSize:0,bevelSmoothness:2,onGridPlane:"xy",shading:"color",minHeight:0,itemStyle:{opacity:1},label:{show:!1,distance:2,textStyle:{fontSize:14,color:"#000",backgroundColor:"rgba(255,255,255,0.7)",padding:3,borderRadius:3}},emphasis:{label:{show:!0}},animationDurationUpdate:500}});oe($n.prototype,dh);const Qr={convertToDynamicArray:function(t){t&&this.resetOffset();var e=this.attributes;for(var r in e)t||!e[r].value?e[r].value=[]:e[r].value=Array.prototype.slice.call(e[r].value);t||!this.indices?this.indices=[]:this.indices=Array.prototype.slice.call(this.indices)},convertToTypedArray:function(){var t=this.attributes;for(var e in t)t[e].value&&t[e].value.length>0?t[e].value=new Float32Array(t[e].value):t[e].value=null;this.indices&&this.indices.length>0&&(this.indices=this.vertexCount>65535?new Uint32Array(this.indices):new Uint16Array(this.indices)),this.dirty()}};function Si(t,e,r){var i=t[e];t[e]=t[r],t[r]=i}function to(t,e,r,i,a){var n=r,o=t[e];Si(t,e,i);for(var s=r;s<i;s++)a(t[s],o)<0&&(Si(t,s,n),n++);return Si(t,i,n),n}function zr(t,e,r,i){if(r<i){var a=Math.floor((r+i)/2),n=to(t,a,r,i,e);zr(t,e,r,n-1),zr(t,e,n+1,i)}}function qe(){this._parts=[]}qe.prototype.step=function(t,e,r){var i=t.length;if(r===0){this._parts=[],this._sorted=!1;var a=Math.floor(i/2);this._parts.push({pivot:a,left:0,right:i-1}),this._currentSortPartIdx=0}if(!this._sorted){var n=this._parts;if(n.length===0)return this._sorted=!0,!0;if(n.length<512){for(var o=0;o<n.length;o++)n[o].pivot=to(t,n[o].pivot,n[o].left,n[o].right,e);for(var s=[],o=0;o<n.length;o++){var u=n[o].left,l=n[o].pivot-1;l>u&&s.push({pivot:Math.floor((l+u)/2),left:u,right:l});var u=n[o].pivot+1,l=n[o].right;l>u&&s.push({pivot:Math.floor((l+u)/2),left:u,right:l})}n=this._parts=s}else for(var o=0;o<Math.floor(n.length/10);o++){var h=n.length-1-this._currentSortPartIdx;if(zr(t,e,n[h].left,n[h].right),this._currentSortPartIdx++,this._currentSortPartIdx===n.length)return this._sorted=!0,!0}return!1}};qe.sort=zr;var Ve=Zt.vec3,sn=Ve.create(),un=Ve.create(),ln=Ve.create();const gh={needsSortTriangles:function(){return this.indices&&this.sortTriangles},needsSortTrianglesProgressively:function(){return this.needsSortTriangles()&&this.triangleCount>=2e4},doSortTriangles:function(t,e){var r=this.indices;if(e===0){var i=this.attributes.position,t=t.array;(!this._triangleZList||this._triangleZList.length!==this.triangleCount)&&(this._triangleZList=new Float32Array(this.triangleCount),this._sortedTriangleIndices=new Uint32Array(this.triangleCount),this._indicesTmp=new r.constructor(r.length),this._triangleZListTmp=new Float32Array(this.triangleCount));for(var a=0,n,o=0;o<r.length;){i.get(r[o++],sn),i.get(r[o++],un),i.get(r[o++],ln);var s=Ve.sqrDist(sn,t),u=Ve.sqrDist(un,t),l=Ve.sqrDist(ln,t),h=Math.min(s,u);h=Math.min(h,l),o===3?(n=h,h=0):h=h-n,this._triangleZList[a++]=h}}for(var c=this._sortedTriangleIndices,o=0;o<c.length;o++)c[o]=o;if(this.triangleCount<2e4)e===0&&this._simpleSort(!0);else for(var o=0;o<3;o++)this._progressiveQuickSort(e*3+o);for(var d=this._indicesTmp,f=this._triangleZListTmp,p=this._triangleZList,o=0;o<this.triangleCount;o++){var m=c[o]*3,_=o*3;d[_++]=r[m++],d[_++]=r[m++],d[_]=r[m],f[o]=p[c[o]]}var g=this._indicesTmp;this._indicesTmp=this.indices,this.indices=g;var g=this._triangleZListTmp;this._triangleZListTmp=this._triangleZList,this._triangleZList=g,this.dirtyIndices()},_simpleSort:function(t){var e=this._triangleZList,r=this._sortedTriangleIndices;function i(a,n){return e[n]-e[a]}t?Array.prototype.sort.call(r,i):qe.sort(r,i,0,r.length-1)},_progressiveQuickSort:function(t){var e=this._triangleZList,r=this._sortedTriangleIndices;this._quickSort=this._quickSort||new qe,this._quickSort.step(r,function(i,a){return e[a]-e[i]},t)}};var lt=Zt.vec3,vh=Zt.mat3,na=J.extend(function(){return{attributes:{position:new J.Attribute("position","float",3,"POSITION"),normal:new J.Attribute("normal","float",3,"NORMAL"),color:new J.Attribute("color","float",4,"COLOR"),prevPosition:new J.Attribute("prevPosition","float",3),prevNormal:new J.Attribute("prevNormal","float",3)},dynamic:!0,enableNormal:!1,bevelSize:1,bevelSegments:0,_dataIndices:null,_vertexOffset:0,_triangleOffset:0}},{resetOffset:function(){this._vertexOffset=0,this._triangleOffset=0},setBarCount:function(t){var e=this.enableNormal,r=this.getBarVertexCount()*t,i=this.getBarTriangleCount()*t;this.vertexCount!==r&&(this.attributes.position.init(r),e?this.attributes.normal.init(r):this.attributes.normal.value=null,this.attributes.color.init(r)),this.triangleCount!==i&&(this.indices=r>65535?new Uint32Array(i*3):new Uint16Array(i*3),this._dataIndices=new Uint32Array(r))},getBarVertexCount:function(){var t=this.bevelSize>0?this.bevelSegments:0;return t>0?this._getBevelBarVertexCount(t):this.enableNormal?24:8},getBarTriangleCount:function(){var t=this.bevelSize>0?this.bevelSegments:0;return t>0?this._getBevelBarTriangleCount(t):12},_getBevelBarVertexCount:function(t){return(t+1)*4*(t+1)*2},_getBevelBarTriangleCount:function(t){var e=t*4+3,r=t*2+1;return(e+1)*r*2+4},setColor:function(t,e){for(var r=this.getBarVertexCount(),i=r*t,a=r*(t+1),n=i;n<a;n++)this.attributes.color.set(n,e);this.dirtyAttribute("color")},getDataIndexOfVertex:function(t){return this._dataIndices?this._dataIndices[t]:null},addBar:(function(){for(var t=lt.create,e=lt.scaleAndAdd,r=t(),i=t(),a=t(),n=t(),o=t(),s=t(),u=t(),l=[],h=[],c=0;c<8;c++)l[c]=t();for(var d=[[0,1,5,4],[2,3,7,6],[4,5,6,7],[3,2,1,0],[0,4,7,3],[1,2,6,5]],f=[0,1,2,0,2,3],p=[],c=0;c<d.length;c++)for(var m=d[c],_=0;_<2;_++){for(var g=[],x=0;x<3;x++)g.push(m[f[_*3+x]]);p.push(g)}return function(T,v,w,b,L,A){var P=this._vertexOffset;if(this.bevelSize>0&&this.bevelSegments>0)this._addBevelBar(T,v,w,b,this.bevelSize,this.bevelSegments,L);else{lt.copy(a,v),lt.normalize(a,a),lt.cross(n,w,a),lt.normalize(n,n),lt.cross(i,a,n),lt.normalize(n,n),lt.negate(o,i),lt.negate(s,a),lt.negate(u,n),e(l[0],T,i,b[0]/2),e(l[0],l[0],n,b[2]/2),e(l[1],T,i,b[0]/2),e(l[1],l[1],u,b[2]/2),e(l[2],T,o,b[0]/2),e(l[2],l[2],u,b[2]/2),e(l[3],T,o,b[0]/2),e(l[3],l[3],n,b[2]/2),e(r,T,a,b[1]),e(l[4],r,i,b[0]/2),e(l[4],l[4],n,b[2]/2),e(l[5],r,i,b[0]/2),e(l[5],l[5],u,b[2]/2),e(l[6],r,o,b[0]/2),e(l[6],l[6],u,b[2]/2),e(l[7],r,o,b[0]/2),e(l[7],l[7],n,b[2]/2);var H=this.attributes;if(this.enableNormal){h[0]=i,h[1]=o,h[2]=a,h[3]=s,h[4]=n,h[5]=u;for(var O=this._vertexOffset,z=0;z<d.length;z++){for(var k=this._triangleOffset*3,F=0;F<6;F++)this.indices[k++]=O+f[F];O+=4,this._triangleOffset+=2}for(var z=0;z<d.length;z++)for(var W=h[z],F=0;F<4;F++){var X=d[z][F];H.position.set(this._vertexOffset,l[X]),H.normal.set(this._vertexOffset,W),H.color.set(this._vertexOffset++,L)}}else{for(var z=0;z<p.length;z++){for(var k=this._triangleOffset*3,F=0;F<3;F++)this.indices[k+F]=p[z][F]+this._vertexOffset;this._triangleOffset++}for(var z=0;z<l.length;z++)H.position.set(this._vertexOffset,l[z]),H.color.set(this._vertexOffset++,L)}}for(var j=this._vertexOffset,z=P;z<j;z++)this._dataIndices[z]=A}})(),_addBevelBar:(function(){var t=lt.create(),e=lt.create(),r=lt.create(),i=vh.create(),a=[],n=[1,-1,-1,1],o=[1,1,-1,-1],s=[2,0];return function(u,l,h,c,d,f,p){lt.copy(e,l),lt.normalize(e,e),lt.cross(r,h,e),lt.normalize(r,r),lt.cross(t,e,r),lt.normalize(r,r),i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=e[0],i[4]=e[1],i[5]=e[2],i[6]=r[0],i[7]=r[1],i[8]=r[2],d=Math.min(c[0],c[2])/2*d;for(var m=0;m<3;m++)a[m]=Math.max(c[m]-d*2,0);for(var _=(c[0]-a[0])/2,g=(c[1]-a[1])/2,x=(c[2]-a[2])/2,T=[],v=[],w=this._vertexOffset,b=[],m=0;m<2;m++){b[m]=b[m]=[];for(var L=0;L<=f;L++)for(var A=0;A<4;A++){(L===0&&m===0||m===1&&L===f)&&b[m].push(w);for(var P=0;P<=f;P++){var H=P/f*Math.PI/2+Math.PI/2*A,O=L/f*Math.PI/2+Math.PI/2*m;v[0]=_*Math.cos(H)*Math.sin(O),v[1]=g*Math.cos(O),v[2]=x*Math.sin(H)*Math.sin(O),T[0]=v[0]+n[A]*a[0]/2,T[1]=v[1]+g+s[m]*a[1]/2,T[2]=v[2]+o[A]*a[2]/2,Math.abs(_-g)<1e-6&&Math.abs(g-x)<1e-6||(v[0]/=_*_,v[1]/=g*g,v[2]/=x*x),lt.normalize(v,v),lt.transformMat3(T,T,i),lt.transformMat3(v,v,i),lt.add(T,T,u),this.attributes.position.set(w,T),this.enableNormal&&this.attributes.normal.set(w,v),this.attributes.color.set(w,p),w++}}}for(var z=f*4+3,k=f*2+1,F=z+1,A=0;A<k;A++)for(var m=0;m<=z;m++){var W=A*F+m+this._vertexOffset,X=A*F+(m+1)%F+this._vertexOffset,j=(A+1)*F+(m+1)%F+this._vertexOffset,it=(A+1)*F+m+this._vertexOffset;this.setTriangleIndices(this._triangleOffset++,[j,W,X]),this.setTriangleIndices(this._triangleOffset++,[j,it,W])}this.setTriangleIndices(this._triangleOffset++,[b[0][0],b[0][2],b[0][1]]),this.setTriangleIndices(this._triangleOffset++,[b[0][0],b[0][3],b[0][2]]),this.setTriangleIndices(this._triangleOffset++,[b[1][0],b[1][1],b[1][2]]),this.setTriangleIndices(this._triangleOffset++,[b[1][0],b[1][2],b[1][3]]),this._vertexOffset=w}})()});me(na.prototype,Qr);me(na.prototype,gh);function Hr(t,e,r,i,a,n,o){this._zr=t,this._x=0,this._y=0,this._rowHeight=0,this.width=i,this.height=a,this.offsetX=e,this.offsetY=r,this.dpr=o,this.gap=n}Hr.prototype={constructor:Hr,clear:function(){this._x=0,this._y=0,this._rowHeight=0},add:function(t,e,r){var i=t.getBoundingRect();e==null&&(e=i.width),r==null&&(r=i.height),e*=this.dpr,r*=this.dpr,this._fitElement(t,e,r);var a=this._x,n=this._y,o=this.width*this.dpr,s=this.height*this.dpr,u=this.gap;if(a+e+u>o&&(a=this._x=0,n+=this._rowHeight+u,this._y=n,this._rowHeight=0),this._x+=e+u,this._rowHeight=Math.max(this._rowHeight,r),n+r+u>s)return null;t.x+=this.offsetX*this.dpr+a,t.y+=this.offsetY*this.dpr+n,this._zr.add(t);var l=[this.offsetX/this.width,this.offsetY/this.height],h=[[a/o+l[0],n/s+l[1]],[(a+e)/o+l[0],(n+r)/s+l[1]]];return h},_fitElement:function(t,e,r){var i=t.getBoundingRect(),a=e/i.width,n=r/i.height;t.x=-i.x*a,t.y=-i.y*n,t.scaleX=a,t.scaleY=n,t.update()}};function kr(t){t=t||{},t.width=t.width||512,t.height=t.height||512,t.devicePixelRatio=t.devicePixelRatio||1,t.gap=t.gap==null?2:t.gap;var e=document.createElement("canvas");e.width=t.width*t.devicePixelRatio,e.height=t.height*t.devicePixelRatio,this._canvas=e,this._texture=new K({image:e,flipY:!1});var r=this;this._zr=Cs(e),Zn(this._zr,function(){r._texture.dirty(),r.onupdate&&r.onupdate()}),this._dpr=t.devicePixelRatio,this._coords={},this.onupdate=t.onupdate,this._gap=t.gap,this._textureAtlasNodes=[new Hr(this._zr,0,0,t.width,t.height,this._gap,this._dpr)],this._nodeWidth=t.width,this._nodeHeight=t.height,this._currentNodeIdx=0}kr.prototype={clear:function(){for(var t=0;t<this._textureAtlasNodes.length;t++)this._textureAtlasNodes[t].clear();this._currentNodeIdx=0,this._zr.clear(),this._coords={}},getWidth:function(){return this._width},getHeight:function(){return this._height},getTexture:function(){return this._texture},getDevicePixelRatio:function(){return this._dpr},getZr:function(){return this._zr},_getCurrentNode:function(){return this._textureAtlasNodes[this._currentNodeIdx]},_expand:function(){if(this._currentNodeIdx++,this._textureAtlasNodes[this._currentNodeIdx])return this._textureAtlasNodes[this._currentNodeIdx];var t=4096/this._dpr,e=this._textureAtlasNodes,r=e.length,i=r*this._nodeWidth%t,a=Math.floor(r*this._nodeWidth/t)*this._nodeHeight;if(!(a>=t)){var n=(i+this._nodeWidth)*this._dpr,o=(a+this._nodeHeight)*this._dpr;try{this._zr.resize({width:n,height:o})}catch{this._canvas.width=n,this._canvas.height=o}var s=new Hr(this._zr,i,a,this._nodeWidth,this._nodeHeight,this._gap,this._dpr);return this._textureAtlasNodes.push(s),s}},add:function(t,e,r){if(this._coords[t.id])return this._coords[t.id];var i=this._getCurrentNode().add(t,e,r);if(!i){var a=this._expand();if(!a)return;i=a.add(t,e,r)}return this._coords[t.id]=i,i},getCoordsScale:function(){var t=this._dpr;return[this._nodeWidth/this._canvas.width*t,this._nodeHeight/this._canvas.height*t]},getCoords:function(t){return this._coords[t]},dispose:function(){this._zr.dispose()}};var hn=[0,1,2,0,2,3],eo=J.extend(function(){return{attributes:{position:new J.Attribute("position","float",3,"POSITION"),texcoord:new J.Attribute("texcoord","float",2,"TEXCOORD_0"),offset:new J.Attribute("offset","float",2),color:new J.Attribute("color","float",4,"COLOR")}}},{resetOffset:function(){this._vertexOffset=0,this._faceOffset=0},setSpriteCount:function(t){this._spriteCount=t;var e=t*4,r=t*2;this.vertexCount!==e&&(this.attributes.position.init(e),this.attributes.offset.init(e),this.attributes.color.init(e)),this.triangleCount!==r&&(this.indices=e>65535?new Uint32Array(r*3):new Uint16Array(r*3))},setSpriteAlign:function(t,e,r,i,a){r==null&&(r="left"),i==null&&(i="top");var n,o,s,u;switch(a=a||0,r){case"left":n=a,s=e[0]+a;break;case"center":case"middle":n=-e[0]/2,s=e[0]/2;break;case"right":n=-e[0]-a,s=-a;break}switch(i){case"bottom":o=a,u=e[1]+a;break;case"middle":o=-e[1]/2,u=e[1]/2;break;case"top":o=-e[1]-a,u=-a;break}var l=t*4,h=this.attributes.offset;h.set(l,[n,u]),h.set(l+1,[s,u]),h.set(l+2,[s,o]),h.set(l+3,[n,o])},addSprite:function(t,e,r,i,a,n){var o=this._vertexOffset;this.setSprite(this._vertexOffset/4,t,e,r,i,a,n);for(var s=0;s<hn.length;s++)this.indices[this._faceOffset*3+s]=hn[s]+o;return this._faceOffset+=2,this._vertexOffset+=4,o/4},setSprite:function(t,e,r,i,a,n,o){for(var s=t*4,u=this.attributes,l=0;l<4;l++)u.position.set(s+l,e);var h=u.texcoord;h.set(s,[i[0][0],i[0][1]]),h.set(s+1,[i[1][0],i[0][1]]),h.set(s+2,[i[1][0],i[1][1]]),h.set(s+3,[i[0][0],i[1][1]]),this.setSpriteAlign(t,r,a,n,o)}});me(eo.prototype,Qr);const yh=`@export ecgl.labels.vertex

attribute vec3 position: POSITION;
attribute vec2 texcoord: TEXCOORD_0;
attribute vec2 offset;
#ifdef VERTEX_COLOR
attribute vec4 a_Color : COLOR;
varying vec4 v_Color;
#endif

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
uniform vec4 viewport : VIEWPORT;

varying vec2 v_Texcoord;

void main()
{
 vec4 proj = worldViewProjection * vec4(position, 1.0);

 vec2 screen = (proj.xy / abs(proj.w) + 1.0) * 0.5 * viewport.zw;

 screen += offset;

 proj.xy = (screen / viewport.zw - 0.5) * 2.0 * abs(proj.w);
 gl_Position = proj;
#ifdef VERTEX_COLOR
 v_Color = a_Color;
#endif
 v_Texcoord = texcoord;
}
@end


@export ecgl.labels.fragment

uniform vec3 color : [1.0, 1.0, 1.0];
uniform float alpha : 1.0;
uniform sampler2D textureAtlas;
uniform vec2 uvScale: [1.0, 1.0];

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif
varying float v_Miter;

varying vec2 v_Texcoord;

void main()
{
 gl_FragColor = vec4(color, alpha) * texture2D(textureAtlas, v_Texcoord * uvScale);
#ifdef VERTEX_COLOR
 gl_FragColor *= v_Color;
#endif
}

@end`;E.Shader.import(yh);const oa=E.Mesh.extend(function(){var t=new eo({dynamic:!0}),e=new E.Material({shader:E.createShader("ecgl.labels"),transparent:!0,depthMask:!1});return{geometry:t,material:e,culling:!1,castShadow:!1,ignorePicking:!0}});var ro=1,io=2;function ge(t,e,r){this._labelsMesh=new oa,this._labelTextureSurface=new kr({width:512,height:512,devicePixelRatio:r.getDevicePixelRatio(),onupdate:function(){r.getZr().refresh()}}),this._api=r,this._labelsMesh.material.set("textureAtlas",this._labelTextureSurface.getTexture())}ge.prototype.getLabelPosition=function(t,e,r){return[0,0,0]};ge.prototype.getLabelDistance=function(t,e,r){return 0};ge.prototype.getMesh=function(){return this._labelsMesh};ge.prototype.updateData=function(t,e,r){e==null&&(e=0),r==null&&(r=t.count()),(!this._labelsVisibilitiesBits||this._labelsVisibilitiesBits.length!==r-e)&&(this._labelsVisibilitiesBits=new Uint8Array(r-e));for(var i=["label","show"],a=["emphasis","label","show"],n=e;n<r;n++){var o=t.getItemModel(n),s=o.get(i),u=o.get(a);u==null&&(u=s);var l=(s?ro:0)|(u?io:0);this._labelsVisibilitiesBits[n-e]=l}this._start=e,this._end=r,this._data=t};ge.prototype.updateLabels=function(t){if(this._data){t=t||[];for(var e=t.length>0,r={},i=0;i<t.length;i++)r[t[i]]=!0;this._labelsMesh.geometry.convertToDynamicArray(!0),this._labelTextureSurface.clear();for(var a=["label"],n=["emphasis","label"],o=this._data.hostModel,s=this._data,u=o.getModel(a),l=o.getModel(n,u),h={left:"right",right:"left",top:"center",bottom:"center"},c={left:"middle",right:"middle",top:"bottom",bottom:"top"},d=this._start;d<this._end;d++){var f=!1;e&&r[d]&&(f=!0);var p=this._labelsVisibilitiesBits[d-this._start]&(f?io:ro);if(p){var m=s.getItemModel(d),_=m.getModel(f?n:a,f?l:u),g=_.get("distance")||0,x=_.get("position"),T=this._api.getDevicePixelRatio(),v=o.getFormattedLabel(d,f?"emphasis":"normal");if(v==null||v==="")return;var w=new Ir({style:Br(_,{text:v,fill:_.get("color")||se(s,d)||"#000",align:"left",verticalAlign:"top",opacity:wt.firstNotNull(_.get("opacity"),pe(s,d),1)})}),b=w.getBoundingRect(),L=1.2;b.height*=L;var A=this._labelTextureSurface.add(w),P=h[x]||"center",H=c[x]||"bottom";this._labelsMesh.geometry.addSprite(this.getLabelPosition(d,x,g),[b.width*T,b.height*T],A,P,H,this.getLabelDistance(d,x,g)*T)}}this._labelsMesh.material.set("uvScale",this._labelTextureSurface.getCoordsScale()),this._labelTextureSurface.getZr().refreshImmediately(),this._labelsMesh.geometry.convertToTypedArray(),this._labelsMesh.geometry.dirty()}};ge.prototype.dispose=function(){this._labelTextureSurface.dispose()};var xh=Zt.vec3;const Th=Zr.extend({type:"bar3D",__ecgl__:!0,init:function(t,e){this.groupGL=new E.Node,this._api=e,this._labelsBuilder=new ge(256,256,e);var r=this;this._labelsBuilder.getLabelPosition=function(i,a,n){if(r._data){var o=r._data.getItemLayout(i),s=o[0],u=o[1],l=o[2][1];return xh.scaleAndAdd([],s,u,n+l)}else return[0,0]},this._labelsBuilder.getMesh().renderOrder=100},render:function(t,e,r){var i=this._prevBarMesh;this._prevBarMesh=this._barMesh,this._barMesh=i,this._barMesh||(this._barMesh=new E.Mesh({geometry:new na,shadowDepthMaterial:new E.Material({shader:new E.Shader(E.Shader.source("ecgl.sm.depth.vertex"),E.Shader.source("ecgl.sm.depth.fragment"))}),culling:t.coordinateSystem.type==="cartesian3D",renderOrder:10,renderNormal:!0})),this.groupGL.remove(this._prevBarMesh),this.groupGL.add(this._barMesh),this.groupGL.add(this._labelsBuilder.getMesh());var a=t.coordinateSystem;if(this._doRender(t,r),a&&a.viewGL){a.viewGL.add(this.groupGL);var n=a.viewGL.isLinearSpace()?"define":"undefine";this._barMesh.material[n]("fragment","SRGB_DECODE")}this._data=t.getData(),this._labelsBuilder.updateData(this._data),this._labelsBuilder.updateLabels(),this._updateAnimation(t)},_updateAnimation:function(t){E.updateVertexAnimation([["prevPosition","position"],["prevNormal","normal"]],this._prevBarMesh,this._barMesh,t)},_doRender:function(t,e){var r=t.getData(),i=t.get("shading"),a=i!=="color",n=this,o=this._barMesh,s="ecgl."+i;(!o.material||o.material.shader.name!==s)&&(o.material=E.createMaterial(s,["VERTEX_COLOR"])),E.setMaterialFromModel(i,o.material,t,e),o.geometry.enableNormal=a,o.geometry.resetOffset();var u=t.get("bevelSize"),l=t.get("bevelSmoothness");o.geometry.bevelSegments=l,o.geometry.bevelSize=u;var h=[],c=new Float32Array(r.count()*4),d=0,_=0,f=!1;r.each(function(x){if(r.hasValue(x)){var T=se(r,x),v=pe(r,x);v==null&&(v=1),E.parseColor(T,h),h[3]*=v,c[d++]=h[0],c[d++]=h[1],c[d++]=h[2],c[d++]=h[3],h[3]>0&&(_++,h[3]<.99&&(f=!0))}}),o.geometry.setBarCount(_);var p=r.getLayout("orient"),m=this._barIndexOfData=new Int32Array(r.count()),_=0;r.each(function(x){if(!r.hasValue(x)){m[x]=-1;return}var T=r.getItemLayout(x),v=T[0],w=T[1],b=T[2],L=x*4;h[0]=c[L++],h[1]=c[L++],h[2]=c[L++],h[3]=c[L++],h[3]>0&&(n._barMesh.geometry.addBar(v,w,p,b,h,x),m[x]=_++)}),o.geometry.dirty(),o.geometry.updateBoundingBox();var g=o.material;g.transparent=f,g.depthMask=!f,o.geometry.sortTriangles=f,this._initHandler(t,e)},_initHandler:function(t,e){var r=t.getData(),i=this._barMesh,a=t.coordinateSystem.type==="cartesian3D";i.seriesIndex=t.seriesIndex;var n=-1;i.off("mousemove"),i.off("mouseout"),i.on("mousemove",function(o){var s=i.geometry.getDataIndexOfVertex(o.triangle[0]);s!==n&&(this._downplay(n),this._highlight(s),this._labelsBuilder.updateLabels([s]),a&&e.dispatchAction({type:"grid3DShowAxisPointer",value:[r.get("x",s),r.get("y",s),r.get("z",s,!0)]})),n=s,i.dataIndex=s},this),i.on("mouseout",function(o){this._downplay(n),this._labelsBuilder.updateLabels(),n=-1,i.dataIndex=-1,a&&e.dispatchAction({type:"grid3DHideAxisPointer"})},this)},_highlight:function(t){var e=this._data;if(e){var r=this._barIndexOfData[t];if(!(r<0)){var i=e.getItemModel(t),a=i.getModel("emphasis.itemStyle"),n=a.get("color"),o=a.get("opacity");if(n==null){var s=se(e,t);n=An(s,-.4)}o==null&&(o=pe(e,t));var u=E.parseColor(n);u[3]*=o,this._barMesh.geometry.setColor(r,u),this._api.getZr().refresh()}}},_downplay:function(t){var e=this._data;if(e){var r=this._barIndexOfData[t];if(!(r<0)){var i=se(e,t),a=pe(e,t),n=E.parseColor(i);n[3]*=a,this._barMesh.geometry.setColor(r,n),this._api.getZr().refresh()}}},highlight:function(t,e,r,i){this._toggleStatus("highlight",t,e,r,i)},downplay:function(t,e,r,i){this._toggleStatus("downplay",t,e,r,i)},_toggleStatus:function(t,e,r,i,a){var n=e.getData(),o=wt.queryDataIndex(n,a),s=this;o!=null?te(Ye.normalizeToArray(o),function(u){t==="highlight"?this._highlight(u):this._downplay(u)},this):n.each(function(u){t==="highlight"?s._highlight(u):s._downplay(u)})},remove:function(){this.groupGL.removeAll()},dispose:function(){this._labelsBuilder.dispose(),this.groupGL.removeAll()}});function bh(t){t.registerChartView(Th),t.registerSeriesModel($n),fh(t),t.registerProcessor(function(e,r){e.eachSeriesByType("bar3d",function(i){var a=i.getData();a.filterSelf(function(n){return a.hasValue(n)})})})}var wh=qr.extend({type:"series.line3D",dependencies:["grid3D"],visualStyleAccessPath:"lineStyle",visualDrawType:"stroke",getInitialData:function(t,e){return aa(this)},formatTooltip:function(t){return ia(this,t)},defaultOption:{coordinateSystem:"cartesian3D",zlevel:-10,grid3DIndex:0,lineStyle:{width:2},animationDurationUpdate:500}}),Ai=Zt.vec3,cn=[[0,0],[1,1]],gr=J.extend(function(){return{segmentScale:1,dynamic:!0,useNativeLine:!0,attributes:{position:new J.Attribute("position","float",3,"POSITION"),positionPrev:new J.Attribute("positionPrev","float",3),positionNext:new J.Attribute("positionNext","float",3),prevPositionPrev:new J.Attribute("prevPositionPrev","float",3),prevPosition:new J.Attribute("prevPosition","float",3),prevPositionNext:new J.Attribute("prevPositionNext","float",3),offset:new J.Attribute("offset","float",1),color:new J.Attribute("color","float",4,"COLOR")}}},{resetOffset:function(){this._vertexOffset=0,this._triangleOffset=0,this._itemVertexOffsets=[]},setVertexCount:function(t){var e=this.attributes;this.vertexCount!==t&&(e.position.init(t),e.color.init(t),this.useNativeLine||(e.positionPrev.init(t),e.positionNext.init(t),e.offset.init(t)),t>65535?this.indices instanceof Uint16Array&&(this.indices=new Uint32Array(this.indices)):this.indices instanceof Uint32Array&&(this.indices=new Uint16Array(this.indices)))},setTriangleCount:function(t){this.triangleCount!==t&&(t===0?this.indices=null:this.indices=this.vertexCount>65535?new Uint32Array(t*3):new Uint16Array(t*3))},_getCubicCurveApproxStep:function(t,e,r,i){var a=Ai.dist(t,e)+Ai.dist(r,e)+Ai.dist(i,r),n=1/(a+1)*this.segmentScale;return n},getCubicCurveVertexCount:function(t,e,r,i){var a=this._getCubicCurveApproxStep(t,e,r,i),n=Math.ceil(1/a);return this.useNativeLine?n*2:n*2+2},getCubicCurveTriangleCount:function(t,e,r,i){var a=this._getCubicCurveApproxStep(t,e,r,i),n=Math.ceil(1/a);return this.useNativeLine?0:n*2},getLineVertexCount:function(){return this.getPolylineVertexCount(cn)},getLineTriangleCount:function(){return this.getPolylineTriangleCount(cn)},getPolylineVertexCount:function(t){var e;if(typeof t=="number")e=t;else{var r=typeof t[0]!="number";e=r?t.length:t.length/3}return this.useNativeLine?(e-1)*2:(e-1)*2+2},getPolylineTriangleCount:function(t){var e;if(typeof t=="number")e=t;else{var r=typeof t[0]!="number";e=r?t.length:t.length/3}return this.useNativeLine?0:Math.max(e-1,0)*2},addCubicCurve:function(t,e,r,i,a,n){n==null&&(n=1);for(var o=t[0],s=t[1],u=t[2],l=e[0],h=e[1],c=e[2],d=r[0],f=r[1],p=r[2],m=i[0],_=i[1],g=i[2],x=this._getCubicCurveApproxStep(t,e,r,i),T=x*x,v=T*x,w=3*x,b=3*T,L=6*T,A=6*v,P=o-l*2+d,H=s-h*2+f,O=u-c*2+p,z=(l-d)*3-o+m,k=(h-f)*3-s+_,F=(c-p)*3-u+g,W=o,X=s,j=u,it=(l-o)*w+P*b+z*v,_t=(h-s)*w+H*b+k*v,St=(c-u)*w+O*b+F*v,ft=P*L+z*A,yt=H*L+k*A,dt=O*L+F*A,Mt=z*A,Ft=k*A,It=F*A,Qe=0,ei=0,re=Math.ceil(1/x),ie=new Float32Array((re+1)*3),ie=[],ti=0,ei=0;ei<re+1;ei++)ie[ti++]=W,ie[ti++]=X,ie[ti++]=j,W+=it,X+=_t,j+=St,it+=ft,_t+=yt,St+=dt,ft+=Mt,yt+=Ft,dt+=It,Qe+=x,Qe>1&&(W=it>0?Math.min(W,m):Math.max(W,m),X=_t>0?Math.min(X,_):Math.max(X,_),j=St>0?Math.min(j,g):Math.max(j,g));return this.addPolyline(ie,a,n)},addLine:function(t,e,r,i){return this.addPolyline([t,e],r,i)},addPolyline:function(t,e,r,i,a){if(t.length){var n=typeof t[0]!="number";if(a==null&&(a=n?t.length:t.length/3),!(a<2)){i==null&&(i=0),r==null&&(r=1),this._itemVertexOffsets.push(this._vertexOffset);var n=typeof t[0]!="number",o=n?typeof e[0]!="number":e.length/4===a,s=this.attributes.position,u=this.attributes.positionPrev,l=this.attributes.positionNext,h=this.attributes.color,c=this.attributes.offset,d=this.indices,f=this._vertexOffset,p,m;r=Math.max(r,.01);for(var _=i;_<a;_++){if(n)p=t[_],o?m=e[_]:m=e;else{var g=_*3;if(p=p||[],p[0]=t[g],p[1]=t[g+1],p[2]=t[g+2],o){var x=_*4;m=m||[],m[0]=e[x],m[1]=e[x+1],m[2]=e[x+2],m[3]=e[x+3]}else m=e}if(this.useNativeLine?_>1&&(s.copy(f,f-1),h.copy(f,f-1),f++):(_<a-1&&(u.set(f+2,p),u.set(f+3,p)),_>0&&(l.set(f-2,p),l.set(f-1,p)),s.set(f,p),s.set(f+1,p),h.set(f,m),h.set(f+1,m),c.set(f,r/2),c.set(f+1,-r/2),f+=2),this.useNativeLine)h.set(f,m),s.set(f,p),f++;else if(_>0){var T=this._triangleOffset*3,d=this.indices;d[T]=f-4,d[T+1]=f-3,d[T+2]=f-2,d[T+3]=f-3,d[T+4]=f-1,d[T+5]=f-2,this._triangleOffset+=2}}if(!this.useNativeLine){var v=this._vertexOffset,w=this._vertexOffset+a*2;u.copy(v,v+2),u.copy(v+1,v+3),l.copy(w-1,w-3),l.copy(w-2,w-4)}return this._vertexOffset=f,this._vertexOffset}}},setItemColor:function(t,e){for(var r=this._itemVertexOffsets[t],i=t<this._itemVertexOffsets.length-1?this._itemVertexOffsets[t+1]:this._vertexOffset,a=r;a<i;a++)this.attributes.color.set(a,e);this.dirty("color")},currentTriangleOffset:function(){return this._triangleOffset},currentVertexOffset:function(){return this._vertexOffset}});me(gr.prototype,Qr);const ao=`@export ecgl.lines3D.vertex

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;

attribute vec3 position: POSITION;
attribute vec4 a_Color : COLOR;
varying vec4 v_Color;

void main()
{
 gl_Position = worldViewProjection * vec4(position, 1.0);
 v_Color = a_Color;
}

@end

@export ecgl.lines3D.fragment

uniform vec4 color : [1.0, 1.0, 1.0, 1.0];

varying vec4 v_Color;

@import clay.util.srgb

void main()
{
#ifdef SRGB_DECODE
 gl_FragColor = sRGBToLinear(color * v_Color);
#else
 gl_FragColor = color * v_Color;
#endif
}
@end



@export ecgl.lines3D.clipNear

vec4 clipNear(vec4 p1, vec4 p2) {
 float n = (p1.w - near) / (p1.w - p2.w);
 return vec4(mix(p1.xy, p2.xy, n), -near, near);
}

@end

@export ecgl.lines3D.expandLine
#ifdef VERTEX_ANIMATION
 vec4 prevProj = worldViewProjection * vec4(mix(prevPositionPrev, positionPrev, percent), 1.0);
 vec4 currProj = worldViewProjection * vec4(mix(prevPosition, position, percent), 1.0);
 vec4 nextProj = worldViewProjection * vec4(mix(prevPositionNext, positionNext, percent), 1.0);
#else
 vec4 prevProj = worldViewProjection * vec4(positionPrev, 1.0);
 vec4 currProj = worldViewProjection * vec4(position, 1.0);
 vec4 nextProj = worldViewProjection * vec4(positionNext, 1.0);
#endif

 if (currProj.w < 0.0) {
 if (nextProj.w > 0.0) {
 currProj = clipNear(currProj, nextProj);
 }
 else if (prevProj.w > 0.0) {
 currProj = clipNear(currProj, prevProj);
 }
 }

 vec2 prevScreen = (prevProj.xy / abs(prevProj.w) + 1.0) * 0.5 * viewport.zw;
 vec2 currScreen = (currProj.xy / abs(currProj.w) + 1.0) * 0.5 * viewport.zw;
 vec2 nextScreen = (nextProj.xy / abs(nextProj.w) + 1.0) * 0.5 * viewport.zw;

 vec2 dir;
 float len = offset;
 if (position == positionPrev) {
 dir = normalize(nextScreen - currScreen);
 }
 else if (position == positionNext) {
 dir = normalize(currScreen - prevScreen);
 }
 else {
 vec2 dirA = normalize(currScreen - prevScreen);
 vec2 dirB = normalize(nextScreen - currScreen);

 vec2 tanget = normalize(dirA + dirB);

 float miter = 1.0 / max(dot(tanget, dirA), 0.5);
 len *= miter;
 dir = tanget;
 }

 dir = vec2(-dir.y, dir.x) * len;
 currScreen += dir;

 currProj.xy = (currScreen / viewport.zw - 0.5) * 2.0 * abs(currProj.w);
@end


@export ecgl.meshLines3D.vertex

attribute vec3 position: POSITION;
attribute vec3 positionPrev;
attribute vec3 positionNext;
attribute float offset;
attribute vec4 a_Color : COLOR;

#ifdef VERTEX_ANIMATION
attribute vec3 prevPosition;
attribute vec3 prevPositionPrev;
attribute vec3 prevPositionNext;
uniform float percent : 1.0;
#endif

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
uniform vec4 viewport : VIEWPORT;
uniform float near : NEAR;

varying vec4 v_Color;

@import ecgl.common.wireframe.vertexHeader

@import ecgl.lines3D.clipNear

void main()
{
 @import ecgl.lines3D.expandLine

 gl_Position = currProj;

 v_Color = a_Color;

 @import ecgl.common.wireframe.vertexMain
}
@end


@export ecgl.meshLines3D.fragment

uniform vec4 color : [1.0, 1.0, 1.0, 1.0];

varying vec4 v_Color;

@import ecgl.common.wireframe.fragmentHeader

@import clay.util.srgb

void main()
{
#ifdef SRGB_DECODE
 gl_FragColor = sRGBToLinear(color * v_Color);
#else
 gl_FragColor = color * v_Color;
#endif

 @import ecgl.common.wireframe.fragmentMain
}

@end`;var Eh=Zt.vec3;E.Shader.import(ao);const Sh=Zr.extend({type:"line3D",__ecgl__:!0,init:function(t,e){this.groupGL=new E.Node,this._api=e},render:function(t,e,r){var i=this._prevLine3DMesh;this._prevLine3DMesh=this._line3DMesh,this._line3DMesh=i,this._line3DMesh||(this._line3DMesh=new E.Mesh({geometry:new gr({useNativeLine:!1,sortTriangles:!0}),material:new E.Material({shader:E.createShader("ecgl.meshLines3D")}),renderOrder:10}),this._line3DMesh.geometry.pick=this._pick.bind(this)),this.groupGL.remove(this._prevLine3DMesh),this.groupGL.add(this._line3DMesh);var a=t.coordinateSystem;if(a&&a.viewGL){a.viewGL.add(this.groupGL);var n=a.viewGL.isLinearSpace()?"define":"undefine";this._line3DMesh.material[n]("fragment","SRGB_DECODE")}this._doRender(t,r),this._data=t.getData(),this._camera=a.viewGL.camera,this.updateCamera(),this._updateAnimation(t)},updateCamera:function(){this._updateNDCPosition()},_doRender:function(t,e){var r=t.getData(),i=this._line3DMesh;i.geometry.resetOffset();var a=r.getLayout("points"),n=[],o=new Float32Array(a.length/3*4),s=0,u=!1;r.each(function(c){var d=se(r,c),f=pe(r,c);f==null&&(f=1),E.parseColor(d,n),n[3]*=f,o[s++]=n[0],o[s++]=n[1],o[s++]=n[2],o[s++]=n[3],n[3]<.99&&(u=!0)}),i.geometry.setVertexCount(i.geometry.getPolylineVertexCount(a)),i.geometry.setTriangleCount(i.geometry.getPolylineTriangleCount(a)),i.geometry.addPolyline(a,o,wt.firstNotNull(t.get("lineStyle.width"),1)),i.geometry.dirty(),i.geometry.updateBoundingBox();var l=i.material;l.transparent=u,l.depthMask=!u;var h=t.getModel("debug.wireframe");h.get("show")?(i.geometry.createAttribute("barycentric","float",3),i.geometry.generateBarycentric(),i.material.set("both","WIREFRAME_TRIANGLE"),i.material.set("wireframeLineColor",E.parseColor(h.get("lineStyle.color")||"rgba(0,0,0,0.5)")),i.material.set("wireframeLineWidth",wt.firstNotNull(h.get("lineStyle.width"),1))):i.material.set("both","WIREFRAME_TRIANGLE"),this._points=a,this._initHandler(t,e)},_updateAnimation:function(t){E.updateVertexAnimation([["prevPosition","position"],["prevPositionPrev","positionPrev"],["prevPositionNext","positionNext"]],this._prevLine3DMesh,this._line3DMesh,t)},_initHandler:function(t,e){var r=t.getData(),i=t.coordinateSystem,a=this._line3DMesh,n=-1;a.seriesIndex=t.seriesIndex,a.off("mousemove"),a.off("mouseout"),a.on("mousemove",function(o){var s=i.pointToData(o.point.array),u;t.indicesOfNearest?u=t.indicesOfNearest("x","x",s[0])[0]:u=r.indicesOfNearest("x",s[0])[0],u!==n&&(e.dispatchAction({type:"grid3DShowAxisPointer",value:[r.get("x",u),r.get("y",u),r.get("z",u)]}),a.dataIndex=u),n=u},this),a.on("mouseout",function(o){n=-1,a.dataIndex=-1,e.dispatchAction({type:"grid3DHideAxisPointer"})},this)},_updateNDCPosition:function(){var t=new I,e=this._camera;I.multiply(t,e.projectionMatrix,e.viewMatrix);var r=this._positionNDC,i=this._points,a=i.length/3;(!r||r.length/2!==a)&&(r=this._positionNDC=new Float32Array(a*2));for(var n=[],o=0;o<a;o++){var s=o*3,u=o*2;n[0]=i[s],n[1]=i[s+1],n[2]=i[s+2],n[3]=1,Eh.transformMat4(n,n,t.array),r[u]=n[0]/n[3],r[u+1]=n[1]/n[3]}},_pick:function(t,e,r,i,a,n){var o=this._positionNDC,s=this._data.hostModel,u=s.get("lineStyle.width"),l=-1,h=r.viewport.width,c=r.viewport.height,d=h*.5,f=c*.5;t=(t+1)*d,e=(e+1)*f;for(var p=1;p<o.length/2;p++){var m=(o[(p-1)*2]+1)*d,_=(o[(p-1)*2+1]+1)*f,g=(o[p*2]+1)*d,x=(o[p*2+1]+1)*f;if(Lo(m,_,g,x,u,t,e)){var T=(m-t)*(m-t)+(_-e)*(_-e),v=(g-t)*(g-t)+(x-e)*(x-e);l=T<v?p-1:p}}if(l>=0){var w=l*3,b=new S(this._points[w],this._points[w+1],this._points[w+2]);n.push({dataIndex:l,point:b,pointWorld:b.clone(),target:this._line3DMesh,distance:this._camera.getWorldPosition().dist(b)})}},remove:function(){this.groupGL.removeAll()},dispose:function(){this.groupGL.removeAll()}});function Ah(t){t.registerChartView(Sh),t.registerSeriesModel(wh),t.registerLayout(function(e,r){e.eachSeriesByType("line3D",function(i){var a=i.getData(),n=i.coordinateSystem;if(n){if(n.type!=="cartesian3D")return;var o=new Float32Array(a.count()*3),s=[],u=[],l=n.dimensions,h=l.map(function(c){return i.coordDimToDataDim(c)[0]});n&&a.each(h,function(c,d,f,p){s[0]=c,s[1]=d,s[2]=f,n.dataToPoint(s,u),o[p*3]=u[0],o[p*3+1]=u[1],o[p*3+2]=u[2]}),a.setLayout("points",o)}})})}const Mh=qr.extend({type:"series.scatter3D",dependencies:["globe","grid3D","geo3D"],visualStyleAccessPath:"itemStyle",hasSymbolVisual:!0,getInitialData:function(t,e){return aa(this)},getFormattedLabel:function(t,e,r,i){var a=Ye.getFormattedLabel(this,t,e,r,i);if(a==null){var n=this.getData(),o=n.dimensions[n.dimensions.length-1];a=n.get(o,t)}return a},formatTooltip:function(t){return ia(this,t)},defaultOption:{coordinateSystem:"cartesian3D",zlevel:-10,progressive:1e5,progressiveThreshold:1e5,grid3DIndex:0,globeIndex:0,symbol:"circle",symbolSize:10,blendMode:"source-over",label:{show:!1,position:"right",distance:5,textStyle:{fontSize:14,color:"#000",backgroundColor:"rgba(255,255,255,0.7)",padding:3,borderRadius:3}},itemStyle:{opacity:.8},emphasis:{label:{show:!0}},animationDurationUpdate:500}});function Mi(t,i,r){var i=i||document.createElement("canvas");i.width=t,i.height=t;var a=i.getContext("2d");return r&&r(a),i}function Ch(t,e,r,i){ee(e)||(e=[e,e]);var a=Vr.getMarginByStyle(r),n=e[0]+a.left+a.right,o=e[1]+a.top+a.bottom,s=Us(t,0,0,e[0],e[1]),u=Math.max(n,o);s.x=a.left,s.y=a.top,n>o?s.y+=(u-o)/2:s.x+=(u-n)/2;var l=s.getBoundingRect();return s.x-=l.x,s.y-=l.y,s.setStyle(r),s.update(),s.__size=u,s}function Lh(t,e,r){var i=e.width,a=e.height,n=t.canvas.width,o=t.canvas.height,s=i/n,u=a/o;function l(g){return g<128?1:-1}function h(g,x){var T=1/0;g=Math.floor(g*s),x=Math.floor(x*u);for(var v=x*i+g,w=e.data[v*4],b=l(w),L=Math.max(x-r,0);L<Math.min(x+r,a);L++)for(var A=Math.max(g-r,0);A<Math.min(g+r,i);A++){var v=L*i+A,P=e.data[v*4],H=l(P),O=A-g,z=L-x;if(b!==H){var k=O*O+z*z;k<T&&(T=k)}}return b*Math.sqrt(T)}for(var c=t.createImageData(n,o),d=0;d<o;d++)for(var f=0;f<n;f++){var p=h(f,d),m=p/r*.5+.5,_=(d*n+f)*4;c.data[_++]=(1-m)*255,c.data[_++]=(1-m)*255,c.data[_++]=(1-m)*255,c.data[_++]=255}return c}var Vr={getMarginByStyle:function(t){var e=t.minMargin||0,r=0;t.stroke&&t.stroke!=="none"&&(r=t.lineWidth==null?1:t.lineWidth);var i=t.shadowBlur||0,a=t.shadowOffsetX||0,n=t.shadowOffsetY||0,o={};return o.left=Math.max(r/2,-a+i,e),o.right=Math.max(r/2,a+i,e),o.top=Math.max(r/2,-n+i,e),o.bottom=Math.max(r/2,n+i,e),o},createSymbolSprite:function(t,e,r,i){var a=Ch(t,e,r),n=Vr.getMarginByStyle(r);return{image:Mi(a.__size,i,function(o){qi(o,a)}),margin:n}},createSDFFromCanvas:function(t,e,r,i){return Mi(e,i,function(a){var n=t.getContext("2d"),o=n.getImageData(0,0,t.width,t.height);a.putImageData(Lh(a,o,r),0,0)})},createSimpleSprite:function(t,e){return Mi(t,e,function(r){var i=t/2;r.beginPath(),r.arc(i,i,60,0,Math.PI*2,!1),r.closePath();var a=r.createRadialGradient(i,i,0,i,i,i);a.addColorStop(0,"rgba(255, 255, 255, 1)"),a.addColorStop(.5,"rgba(255, 255, 255, 0.5)"),a.addColorStop(1,"rgba(255, 255, 255, 0)"),r.fillStyle=a,r.fill()})}},fn=Zt.vec3;const Dh={needsSortVertices:function(){return this.sortVertices},needsSortVerticesProgressively:function(){return this.needsSortVertices()&&this.vertexCount>=2e4},doSortVertices:function(t,e){var r=this.indices,i=fn.create();if(!r){r=this.indices=this.vertexCount>65535?new Uint32Array(this.vertexCount):new Uint16Array(this.vertexCount);for(var a=0;a<r.length;a++)r[a]=a}if(e===0){var n=this.attributes.position,t=t.array,o=0;(!this._zList||this._zList.length!==this.vertexCount)&&(this._zList=new Float32Array(this.vertexCount));for(var s,a=0;a<this.vertexCount;a++){n.get(a,i);var u=fn.sqrDist(i,t);isNaN(u)&&(u=1e7,o++),a===0?(s=u,u=0):u=u-s,this._zList[a]=u}this._noneCount=o}if(this.vertexCount<2e4)e===0&&this._simpleSort(this._noneCount/this.vertexCount>.05);else for(var a=0;a<3;a++)this._progressiveQuickSort(e*3+a);this.dirtyIndices()},_simpleSort:function(t){var e=this._zList,r=this.indices;function i(a,n){return e[n]-e[a]}t?Array.prototype.sort.call(r,i):qe.sort(r,i,0,r.length-1)},_progressiveQuickSort:function(t){var e=this._zList,r=this.indices;this._quickSort=this._quickSort||new qe,this._quickSort.step(r,function(i,a){return e[a]-e[i]},t)}},Nh=`@export ecgl.sdfSprite.vertex

uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
uniform float elapsedTime : 0;

attribute vec3 position : POSITION;

#ifdef VERTEX_SIZE
attribute float size;
#else
uniform float u_Size;
#endif

#ifdef VERTEX_COLOR
attribute vec4 a_FillColor: COLOR;
varying vec4 v_Color;
#endif

#ifdef VERTEX_ANIMATION
attribute vec3 prevPosition;
attribute float prevSize;
uniform float percent : 1.0;
#endif


#ifdef POSITIONTEXTURE_ENABLED
uniform sampler2D positionTexture;
#endif

varying float v_Size;

void main()
{

#ifdef POSITIONTEXTURE_ENABLED
 gl_Position = worldViewProjection * vec4(texture2D(positionTexture, position.xy).xy, -10.0, 1.0);
#else

 #ifdef VERTEX_ANIMATION
 vec3 pos = mix(prevPosition, position, percent);
 #else
 vec3 pos = position;
 #endif
 gl_Position = worldViewProjection * vec4(pos, 1.0);
#endif

#ifdef VERTEX_SIZE
#ifdef VERTEX_ANIMATION
 v_Size = mix(prevSize, size, percent);
#else
 v_Size = size;
#endif
#else
 v_Size = u_Size;
#endif

#ifdef VERTEX_COLOR
 v_Color = a_FillColor;
 #endif

 gl_PointSize = v_Size;
}

@end

@export ecgl.sdfSprite.fragment

uniform vec4 color: [1, 1, 1, 1];
uniform vec4 strokeColor: [1, 1, 1, 1];
uniform float smoothing: 0.07;

uniform float lineWidth: 0.0;

#ifdef VERTEX_COLOR
varying vec4 v_Color;
#endif

varying float v_Size;

uniform sampler2D sprite;

@import clay.util.srgb

void main()
{
 gl_FragColor = color;

 vec4 _strokeColor = strokeColor;

#ifdef VERTEX_COLOR
 gl_FragColor *= v_Color;
 #endif

#ifdef SPRITE_ENABLED
 float d = texture2D(sprite, gl_PointCoord).r;
 gl_FragColor.a *= smoothstep(0.5 - smoothing, 0.5 + smoothing, d);

 if (lineWidth > 0.0) {
 float sLineWidth = lineWidth / 2.0;

 float outlineMaxValue0 = 0.5 + sLineWidth;
 float outlineMaxValue1 = 0.5 + sLineWidth + smoothing;
 float outlineMinValue0 = 0.5 - sLineWidth - smoothing;
 float outlineMinValue1 = 0.5 - sLineWidth;

 if (d <= outlineMaxValue1 && d >= outlineMinValue0) {
 float a = _strokeColor.a;
 if (d <= outlineMinValue1) {
 a = a * smoothstep(outlineMinValue0, outlineMinValue1, d);
 }
 else {
 a = a * smoothstep(outlineMaxValue1, outlineMaxValue0, d);
 }
 gl_FragColor.rgb = mix(gl_FragColor.rgb * gl_FragColor.a, _strokeColor.rgb, a);
 gl_FragColor.a = gl_FragColor.a * (1.0 - a) + a;
 }
 }
#endif

#ifdef SRGB_DECODE
 gl_FragColor = sRGBToLinear(gl_FragColor);
#endif
}
@end`;var Ci=Zt.vec4;E.Shader.import(Nh);var Ph=E.Mesh.extend(function(){var t=new E.Geometry({dynamic:!0,attributes:{color:new E.Geometry.Attribute("color","float",4,"COLOR"),position:new E.Geometry.Attribute("position","float",3,"POSITION"),size:new E.Geometry.Attribute("size","float",1),prevPosition:new E.Geometry.Attribute("prevPosition","float",3),prevSize:new E.Geometry.Attribute("prevSize","float",1)}});Object.assign(t,Dh);var e=new E.Material({shader:E.createShader("ecgl.sdfSprite"),transparent:!0,depthMask:!1});e.enableTexture("sprite"),e.define("both","VERTEX_COLOR"),e.define("both","VERTEX_SIZE");var r=new E.Texture2D({image:document.createElement("canvas"),flipY:!1});return e.set("sprite",r),t.pick=this._pick.bind(this),{geometry:t,material:e,mode:E.Mesh.POINTS,sizeScale:1}},{_pick:function(t,e,r,i,a,n){var o=this._positionNDC;if(o)for(var s=r.viewport,u=2/s.width,l=2/s.height,h=this.geometry.vertexCount-1;h>=0;h--){var c;this.geometry.indices?c=this.geometry.indices[h]:c=h;var d=o[c*2],f=o[c*2+1],p=this.geometry.attributes.size.get(c)/this.sizeScale,m=p/2;if(t>d-m*u&&t<d+m*u&&e>f-m*l&&e<f+m*l){var _=new E.Vector3,g=new E.Vector3;this.geometry.attributes.position.get(c,_.array),E.Vector3.transformMat4(g,_,this.worldTransform),n.push({vertexIndex:c,point:_,pointWorld:g,target:this,distance:g.distance(i.getWorldPosition())})}}},updateNDCPosition:function(t,e,r){var i=this._positionNDC,a=this.geometry;(!i||i.length/2!==a.vertexCount)&&(i=this._positionNDC=new Float32Array(a.vertexCount*2));for(var n=Ci.create(),o=0;o<a.vertexCount;o++)a.attributes.position.get(o,n),n[3]=1,Ci.transformMat4(n,n,t.array),Ci.scale(n,n,1/n[3]),i[o*2]=n[0],i[o*2+1]=n[1]}}),dn=20,pn=-10;function Rh(t,e){return t&&e&&t[0]===e[0]&&t[1]===e[1]}function Gr(t,e){this.rootNode=new E.Node,this.is2D=t,this._labelsBuilder=new ge(256,256,e),this._labelsBuilder.getMesh().renderOrder=100,this.rootNode.add(this._labelsBuilder.getMesh()),this._api=e,this._spriteImageCanvas=document.createElement("canvas"),this._startDataIndex=0,this._endDataIndex=0,this._sizeScale=1}Gr.prototype={constructor:Gr,highlightOnMouseover:!0,update:function(t,e,r,i,a){var n=this._prevMesh;this._prevMesh=this._mesh,this._mesh=n;var o=t.getData();if(i==null&&(i=0),a==null&&(a=o.count()),this._startDataIndex=i,this._endDataIndex=a-1,!this._mesh){var s=this._prevMesh&&this._prevMesh.material;this._mesh=new Ph({renderOrder:10,frustumCulling:!1}),s&&(this._mesh.material=s)}var s=this._mesh.material,u=this._mesh.geometry,l=u.attributes;this.rootNode.remove(this._prevMesh),this.rootNode.add(this._mesh),this._setPositionTextureToMesh(this._mesh,this._positionTexture);var h=this._getSymbolInfo(t,i,a),c=r.getDevicePixelRatio(),d=t.getModel("itemStyle").getItemStyle(),f=t.get("large"),p=1;h.maxSize>2?(p=this._updateSymbolSprite(t,d,h,c),s.enableTexture("sprite")):s.disableTexture("sprite"),l.position.init(a-i);var m=[];if(f){s.undefine("VERTEX_SIZE"),s.undefine("VERTEX_COLOR");var _=ph(o),g=mh(o);E.parseColor(_,m),m[3]*=g,s.set({color:m,u_Size:h.maxSize*this._sizeScale})}else s.set({color:[1,1,1,1]}),s.define("VERTEX_SIZE"),s.define("VERTEX_COLOR"),l.size.init(a-i),l.color.init(a-i),this._originalOpacity=new Float32Array(a-i);for(var x=o.getLayout("points"),T=l.position.value,v=0;v<a-i;v++){var w=v*3,b=v*2;if(this.is2D?(T[w]=x[b],T[w+1]=x[b+1],T[w+2]=pn):(T[w]=x[w],T[w+1]=x[w+1],T[w+2]=x[w+2]),!f){var _=se(o,v),g=pe(o,v);E.parseColor(_,m),m[3]*=g,l.color.set(v,m),m[3]<.99;var L=o.getItemVisual(v,"symbolSize");L=L instanceof Array?Math.max(L[0],L[1]):L,isNaN(L)&&(L=0),l.size.value[v]=L*p*this._sizeScale,this._originalOpacity[v]=m[3]}}this._mesh.sizeScale=p,u.updateBoundingBox(),u.dirty(),this._updateMaterial(t,d);var A=t.coordinateSystem;if(A&&A.viewGL){var P=A.viewGL.isLinearSpace()?"define":"undefine";s[P]("fragment","SRGB_DECODE")}f||this._updateLabelBuilder(t,i,a),this._updateHandler(t,e,r),this._updateAnimation(t),this._api=r},getPointsMesh:function(){return this._mesh},updateLabels:function(t){this._labelsBuilder.updateLabels(t)},hideLabels:function(){this.rootNode.remove(this._labelsBuilder.getMesh())},showLabels:function(){this.rootNode.add(this._labelsBuilder.getMesh())},dispose:function(){this._labelsBuilder.dispose()},_updateSymbolSprite:function(t,e,r,i){r.maxSize=Math.min(r.maxSize*2,200);var a=[];return r.aspect>1?(a[0]=r.maxSize,a[1]=r.maxSize/r.aspect):(a[1]=r.maxSize,a[0]=r.maxSize*r.aspect),a[0]=a[0]||1,a[1]=a[1]||1,(this._symbolType!==r.type||!Rh(this._symbolSize,a)||this._lineWidth!==e.lineWidth)&&(Vr.createSymbolSprite(r.type,a,{fill:"#fff",lineWidth:e.lineWidth,stroke:"transparent",shadowColor:"transparent",minMargin:Math.min(a[0]/2,10)},this._spriteImageCanvas),Vr.createSDFFromCanvas(this._spriteImageCanvas,Math.min(this._spriteImageCanvas.width,32),dn,this._mesh.material.get("sprite").image),this._symbolType=r.type,this._symbolSize=a,this._lineWidth=e.lineWidth),this._spriteImageCanvas.width/r.maxSize*i},_updateMaterial:function(t,e){var r=t.get("blendMode")==="lighter"?E.additiveBlend:null,i=this._mesh.material;i.blend=r,i.set("lineWidth",e.lineWidth/dn);var a=E.parseColor(e.stroke);i.set("strokeColor",a),i.transparent=!0,i.depthMask=!1,i.depthTest=!this.is2D,i.sortVertices=!this.is2D},_updateLabelBuilder:function(t,o,r){var i=t.getData(),a=this._mesh.geometry,n=a.attributes.position.value,o=this._startDataIndex,s=this._mesh.sizeScale;this._labelsBuilder.updateData(i,o,r),this._labelsBuilder.getLabelPosition=function(u,l,h){var c=(u-o)*3;return[n[c],n[c+1],n[c+2]]},this._labelsBuilder.getLabelDistance=function(u,l,h){var c=a.attributes.size.get(u-o)/s;return c/2+h},this._labelsBuilder.updateLabels()},_updateAnimation:function(t){E.updateVertexAnimation([["prevPosition","position"],["prevSize","size"]],this._prevMesh,this._mesh,t)},_updateHandler:function(t,e,r){var i=t.getData(),a=this._mesh,n=this,o=-1,s=t.coordinateSystem&&t.coordinateSystem.type==="cartesian3D",u;s&&(u=t.coordinateSystem.model),a.seriesIndex=t.seriesIndex,a.off("mousemove"),a.off("mouseout"),a.on("mousemove",function(l){var h=l.vertexIndex+n._startDataIndex;h!==o&&(this.highlightOnMouseover&&(this.downplay(i,o),this.highlight(i,h),this._labelsBuilder.updateLabels([h])),s&&r.dispatchAction({type:"grid3DShowAxisPointer",value:[i.get(t.coordDimToDataDim("x")[0],h),i.get(t.coordDimToDataDim("y")[0],h),i.get(t.coordDimToDataDim("z")[0],h)],grid3DIndex:u.componentIndex})),a.dataIndex=h,o=h},this),a.on("mouseout",function(l){var h=l.vertexIndex+n._startDataIndex;this.highlightOnMouseover&&(this.downplay(i,h),this._labelsBuilder.updateLabels()),o=-1,a.dataIndex=-1,s&&r.dispatchAction({type:"grid3DHideAxisPointer",grid3DIndex:u.componentIndex})},this)},updateLayout:function(t,e,r){var i=t.getData();if(this._mesh){var a=this._mesh.geometry.attributes.position.value,n=i.getLayout("points");if(this.is2D)for(var o=0;o<n.length/2;o++){var s=o*3,u=o*2;a[s]=n[u],a[s+1]=n[u+1],a[s+2]=pn}else for(var o=0;o<n.length;o++)a[o]=n[o];this._mesh.geometry.dirty(),r.getZr().refresh()}},updateView:function(t){if(this._mesh){var e=new I;I.mul(e,t.viewMatrix,this._mesh.worldTransform),I.mul(e,t.projectionMatrix,e),this._mesh.updateNDCPosition(e,this.is2D,this._api)}},highlight:function(t,e){if(!(e>this._endDataIndex||e<this._startDataIndex)){var r=t.getItemModel(e),i=r.getModel("emphasis.itemStyle"),a=i.get("color"),n=i.get("opacity");if(a==null){var o=se(t,e);a=An(o,-.4)}n==null&&(n=pe(t,e));var s=E.parseColor(a);s[3]*=n,this._mesh.geometry.attributes.color.set(e-this._startDataIndex,s),this._mesh.geometry.dirtyAttribute("color"),this._api.getZr().refresh()}},downplay:function(t,e){if(!(e>this._endDataIndex||e<this._startDataIndex)){var r=se(t,e),i=pe(t,e),a=E.parseColor(r);a[3]*=i,this._mesh.geometry.attributes.color.set(e-this._startDataIndex,a),this._mesh.geometry.dirtyAttribute("color"),this._api.getZr().refresh()}},fadeOutAll:function(t){if(this._originalOpacity){for(var e=this._mesh.geometry,r=0;r<e.vertexCount;r++){var i=this._originalOpacity[r]*t;e.attributes.color.value[r*4+3]=i}e.dirtyAttribute("color"),this._api.getZr().refresh()}},fadeInAll:function(){this.fadeOutAll(1)},setPositionTexture:function(t){this._mesh&&this._setPositionTextureToMesh(this._mesh,t),this._positionTexture=t},removePositionTexture:function(){this._positionTexture=null,this._mesh&&this._setPositionTextureToMesh(this._mesh,null)},setSizeScale:function(t){if(t!==this._sizeScale){if(this._mesh){var e=this._mesh.material.get("u_Size");this._mesh.material.set("u_Size",e/this._sizeScale*t);var r=this._mesh.geometry.attributes;if(r.size.value)for(var i=0;i<r.size.value.length;i++)r.size.value[i]=r.size.value[i]/this._sizeScale*t}this._sizeScale=t}},_setPositionTextureToMesh:function(t,e){e&&t.material.set("positionTexture",e),t.material[e?"enableTexture":"disableTexture"]("positionTexture")},_getSymbolInfo:function(t,e,r){if(t.get("large")){var i=wt.firstNotNull(t.get("symbolSize"),1),a,n;return i instanceof Array?(a=Math.max(i[0],i[1]),n=i[0]/i[1]):(a=i,n=1),{maxSize:i,type:t.get("symbol"),aspect:n}}for(var o=t.getData(),n,s=o.getItemVisual(0,"symbol")||"circle",a=0,u=e;u<r;u++){var i=o.getItemVisual(u,"symbolSize"),l=o.getItemVisual(u,"symbol"),h;if(i instanceof Array)h=i[0]/i[1],a=Math.max(Math.max(i[0],i[1]),a);else{if(isNaN(i))continue;h=1,a=Math.max(i,a)}s=l,n=h}return{maxSize:a,type:s,aspect:n}}};const Oh=Zr.extend({type:"scatter3D",hasSymbolVisual:!0,__ecgl__:!0,init:function(t,e){this.groupGL=new E.Node,this._pointsBuilderList=[],this._currentStep=0},render:function(t,e,r){if(this.groupGL.removeAll(),!!t.getData().count()){var i=t.coordinateSystem;if(i&&i.viewGL){i.viewGL.add(this.groupGL),this._camera=i.viewGL.camera;var a=this._pointsBuilderList[0];a||(a=this._pointsBuilderList[0]=new Gr(!1,r)),this._pointsBuilderList.length=1,this.groupGL.add(a.rootNode),a.update(t,e,r),a.updateView(i.viewGL.camera)}}},incrementalPrepareRender:function(t,e,r){var i=t.coordinateSystem;i&&i.viewGL&&(i.viewGL.add(this.groupGL),this._camera=i.viewGL.camera),this.groupGL.removeAll(),this._currentStep=0},incrementalRender:function(t,e,r,i){if(!(t.end<=t.start)){var a=this._pointsBuilderList[this._currentStep];a||(a=new Gr(!1,i),this._pointsBuilderList[this._currentStep]=a),this.groupGL.add(a.rootNode),a.update(e,r,i,t.start,t.end),a.updateView(e.coordinateSystem.viewGL.camera),this._currentStep++}},updateCamera:function(){this._pointsBuilderList.forEach(function(t){t.updateView(this._camera)},this)},highlight:function(t,e,r,i){this._toggleStatus("highlight",t,e,r,i)},downplay:function(t,e,r,i){this._toggleStatus("downplay",t,e,r,i)},_toggleStatus:function(t,e,r,i,a){var n=e.getData(),o=wt.queryDataIndex(n,a),s=t==="highlight";o!=null?te(Ye.normalizeToArray(o),function(u){for(var l=0;l<this._pointsBuilderList.length;l++){var h=this._pointsBuilderList[l];s?h.highlight(n,u):h.downplay(n,u)}},this):n.each(function(u){for(var l=0;l<this._pointsBuilderList.length;l++){var h=this._pointsBuilderList[l];s?h.highlight(n,u):h.downplay(n,u)}})},dispose:function(){this._pointsBuilderList.forEach(function(t){t.dispose()}),this.groupGL.removeAll()},remove:function(){this.groupGL.removeAll()}});function Ih(t){t.registerChartView(Oh),t.registerSeriesModel(Mh),t.registerLayout({seriesType:"scatter3D",reset:function(e){var r=e.coordinateSystem;if(r){var i=r.dimensions;if(i.length<3)return;var a=i.map(function(s){return e.coordDimToDataDim(s)[0]}),n=[],o=[];return{progress:function(s,u){for(var l=new Float32Array((s.end-s.start)*3),h=s.start;h<s.end;h++){var c=(h-s.start)*3;n[0]=u.get(a[0],h),n[1]=u.get(a[1],h),n[2]=u.get(a[2],h),r.dataToPoint(n,o),l[c]=o[0],l[c+1]=o[1],l[c+2]=o[2]}u.setLayout("points",l)}}}}})}const Bh={defaultOption:{viewControl:{projection:"perspective",autoRotate:!1,autoRotateDirection:"cw",autoRotateSpeed:10,autoRotateAfterStill:3,damping:.8,rotateSensitivity:1,zoomSensitivity:1,panSensitivity:1,panMouseButton:"middle",rotateMouseButton:"left",distance:150,minDistance:40,maxDistance:400,orthographicSize:150,maxOrthographicSize:400,minOrthographicSize:20,center:[0,0,0],alpha:0,beta:0,minAlpha:-90,maxAlpha:90}},setView:function(t){t=t||{},this.option.viewControl=this.option.viewControl||{},t.alpha!=null&&(this.option.viewControl.alpha=t.alpha),t.beta!=null&&(this.option.viewControl.beta=t.beta),t.distance!=null&&(this.option.viewControl.distance=t.distance),t.center!=null&&(this.option.viewControl.center=t.center)}},Fh={defaultOption:{postEffect:{enable:!1,bloom:{enable:!0,intensity:.1},depthOfField:{enable:!1,focalRange:20,focalDistance:50,blurRadius:10,fstop:2.8,quality:"medium"},screenSpaceAmbientOcclusion:{enable:!1,radius:2,quality:"medium",intensity:1},screenSpaceReflection:{enable:!1,quality:"medium",maxRoughness:.8},colorCorrection:{enable:!0,exposure:0,brightness:0,contrast:1,saturation:1,lookupTexture:""},edge:{enable:!1},FXAA:{enable:!1}},temporalSuperSampling:{enable:"auto"}}},Uh={defaultOption:{light:{main:{shadow:!1,shadowQuality:"high",color:"#fff",intensity:1,alpha:0,beta:0},ambient:{color:"#fff",intensity:.2},ambientCubemap:{texture:null,exposure:1,diffuseIntensity:.5,specularIntensity:.5}}}};var Wr=function(){this._pool={},this._allocatedTextures=[]};Wr.prototype={constructor:Wr,get:function(t){var e=mn(t);this._pool.hasOwnProperty(e)||(this._pool[e]=[]);var r=this._pool[e];if(!r.length){var i=new K(t);return this._allocatedTextures.push(i),i}return r.pop()},put:function(t){var e=mn(t);this._pool.hasOwnProperty(e)||(this._pool[e]=[]);var r=this._pool[e];r.push(t)},clear:function(t){for(var e=0;e<this._allocatedTextures.length;e++)this._allocatedTextures[e].dispose(t);this._pool={},this._allocatedTextures=[]}};var no={width:512,height:512,type:M.UNSIGNED_BYTE,format:M.RGBA,wrapS:M.CLAMP_TO_EDGE,wrapT:M.CLAMP_TO_EDGE,minFilter:M.LINEAR_MIPMAP_LINEAR,magFilter:M.LINEAR,useMipmap:!0,anisotropic:1,flipY:!0,unpackAlignment:4,premultiplyAlpha:!1},Li=Object.keys(no);function mn(t){ct.defaultsWithPropList(t,no,Li),zh(t);for(var e="",r=0;r<Li.length;r++){var i=Li[r],a=t[i].toString();e+=a}return e}function zh(t){var e=Hh(t.width,t.height);t.format===M.DEPTH_COMPONENT&&(t.useMipmap=!1),(!e||!t.useMipmap)&&(t.minFilter==M.NEAREST_MIPMAP_NEAREST||t.minFilter==M.NEAREST_MIPMAP_LINEAR?t.minFilter=M.NEAREST:(t.minFilter==M.LINEAR_MIPMAP_LINEAR||t.minFilter==M.LINEAR_MIPMAP_NEAREST)&&(t.minFilter=M.LINEAR)),e||(t.wrapS=M.CLAMP_TO_EDGE,t.wrapT=M.CLAMP_TO_EDGE)}function Hh(t,e){return(t&t-1)===0&&(e&e-1)===0}const kh=`@export clay.sm.depth.vertex
uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
attribute vec3 position : POSITION;
attribute vec2 texcoord : TEXCOORD_0;
uniform vec2 uvRepeat = vec2(1.0, 1.0);
uniform vec2 uvOffset = vec2(0.0, 0.0);
@import clay.chunk.skinning_header
@import clay.chunk.instancing_header
varying vec4 v_ViewPosition;
varying vec2 v_Texcoord;
void main(){
 vec4 P = vec4(position, 1.0);
#ifdef SKINNING
 @import clay.chunk.skin_matrix
 P = skinMatrixWS * P;
#endif
#ifdef INSTANCING
 @import clay.chunk.instancing_matrix
 P = instanceMat * P;
#endif
 v_ViewPosition = worldViewProjection * P;
 gl_Position = v_ViewPosition;
 v_Texcoord = texcoord * uvRepeat + uvOffset;
}
@end
@export clay.sm.depth.fragment
varying vec4 v_ViewPosition;
varying vec2 v_Texcoord;
uniform float bias : 0.001;
uniform float slopeScale : 1.0;
uniform sampler2D alphaMap;
uniform float alphaCutoff: 0.0;
@import clay.util.encode_float
void main(){
 float depth = v_ViewPosition.z / v_ViewPosition.w;
 if (alphaCutoff > 0.0) {
 if (texture2D(alphaMap, v_Texcoord).a <= alphaCutoff) {
 discard;
 }
 }
#ifdef USE_VSM
 depth = depth * 0.5 + 0.5;
 float moment1 = depth;
 float moment2 = depth * depth;
 #ifdef SUPPORT_STANDARD_DERIVATIVES
 float dx = dFdx(depth);
 float dy = dFdy(depth);
 moment2 += 0.25*(dx*dx+dy*dy);
 #endif
 gl_FragColor = vec4(moment1, moment2, 0.0, 1.0);
#else
 #ifdef SUPPORT_STANDARD_DERIVATIVES
 float dx = dFdx(depth);
 float dy = dFdy(depth);
 depth += sqrt(dx*dx + dy*dy) * slopeScale + bias;
 #else
 depth += bias;
 #endif
 gl_FragColor = encodeFloat(depth * 0.5 + 0.5);
#endif
}
@end
@export clay.sm.debug_depth
uniform sampler2D depthMap;
varying vec2 v_Texcoord;
@import clay.util.decode_float
void main() {
 vec4 tex = texture2D(depthMap, v_Texcoord);
#ifdef USE_VSM
 gl_FragColor = vec4(tex.rgb, 1.0);
#else
 float depth = decodeFloat(tex);
 gl_FragColor = vec4(depth, depth, depth, 1.0);
#endif
}
@end
@export clay.sm.distance.vertex
uniform mat4 worldViewProjection : WORLDVIEWPROJECTION;
uniform mat4 world : WORLD;
attribute vec3 position : POSITION;
@import clay.chunk.skinning_header
varying vec3 v_WorldPosition;
void main (){
 vec4 P = vec4(position, 1.0);
#ifdef SKINNING
 @import clay.chunk.skin_matrix
 P = skinMatrixWS * P;
#endif
#ifdef INSTANCING
 @import clay.chunk.instancing_matrix
 P = instanceMat * P;
#endif
 gl_Position = worldViewProjection * P;
 v_WorldPosition = (world * P).xyz;
}
@end
@export clay.sm.distance.fragment
uniform vec3 lightPosition;
uniform float range : 100;
varying vec3 v_WorldPosition;
@import clay.util.encode_float
void main(){
 float dist = distance(lightPosition, v_WorldPosition);
#ifdef USE_VSM
 gl_FragColor = vec4(dist, dist * dist, 0.0, 0.0);
#else
 dist = dist / range;
 gl_FragColor = encodeFloat(dist);
#endif
}
@end
@export clay.plugin.shadow_map_common
@import clay.util.decode_float
float tapShadowMap(sampler2D map, vec2 uv, float z){
 vec4 tex = texture2D(map, uv);
 return step(z, decodeFloat(tex) * 2.0 - 1.0);
}
float pcf(sampler2D map, vec2 uv, float z, float textureSize, vec2 scale) {
 float shadowContrib = tapShadowMap(map, uv, z);
 vec2 offset = vec2(1.0 / textureSize) * scale;
#ifdef PCF_KERNEL_SIZE
 for (int _idx_ = 0; _idx_ < PCF_KERNEL_SIZE; _idx_++) {{
 shadowContrib += tapShadowMap(map, uv + offset * pcfKernel[_idx_], z);
 }}
 return shadowContrib / float(PCF_KERNEL_SIZE + 1);
#else
 shadowContrib += tapShadowMap(map, uv+vec2(offset.x, 0.0), z);
 shadowContrib += tapShadowMap(map, uv+vec2(offset.x, offset.y), z);
 shadowContrib += tapShadowMap(map, uv+vec2(-offset.x, offset.y), z);
 shadowContrib += tapShadowMap(map, uv+vec2(0.0, offset.y), z);
 shadowContrib += tapShadowMap(map, uv+vec2(-offset.x, 0.0), z);
 shadowContrib += tapShadowMap(map, uv+vec2(-offset.x, -offset.y), z);
 shadowContrib += tapShadowMap(map, uv+vec2(offset.x, -offset.y), z);
 shadowContrib += tapShadowMap(map, uv+vec2(0.0, -offset.y), z);
 return shadowContrib / 9.0;
#endif
}
float pcf(sampler2D map, vec2 uv, float z, float textureSize) {
 return pcf(map, uv, z, textureSize, vec2(1.0));
}
float chebyshevUpperBound(vec2 moments, float z){
 float p = 0.0;
 z = z * 0.5 + 0.5;
 if (z <= moments.x) {
 p = 1.0;
 }
 float variance = moments.y - moments.x * moments.x;
 variance = max(variance, 0.0000001);
 float mD = moments.x - z;
 float pMax = variance / (variance + mD * mD);
 pMax = clamp((pMax-0.4)/(1.0-0.4), 0.0, 1.0);
 return max(p, pMax);
}
float computeShadowContrib(
 sampler2D map, mat4 lightVPM, vec3 position, float textureSize, vec2 scale, vec2 offset
) {
 vec4 posInLightSpace = lightVPM * vec4(position, 1.0);
 posInLightSpace.xyz /= posInLightSpace.w;
 float z = posInLightSpace.z;
 if(all(greaterThan(posInLightSpace.xyz, vec3(-0.99, -0.99, -1.0))) &&
 all(lessThan(posInLightSpace.xyz, vec3(0.99, 0.99, 1.0)))){
 vec2 uv = (posInLightSpace.xy+1.0) / 2.0;
 #ifdef USE_VSM
 vec2 moments = texture2D(map, uv * scale + offset).xy;
 return chebyshevUpperBound(moments, z);
 #else
 return pcf(map, uv * scale + offset, z, textureSize, scale);
 #endif
 }
 return 1.0;
}
float computeShadowContrib(sampler2D map, mat4 lightVPM, vec3 position, float textureSize) {
 return computeShadowContrib(map, lightVPM, position, textureSize, vec2(1.0), vec2(0.0));
}
float computeShadowContribOmni(samplerCube map, vec3 direction, float range)
{
 float dist = length(direction);
 vec4 shadowTex = textureCube(map, direction);
#ifdef USE_VSM
 vec2 moments = shadowTex.xy;
 float variance = moments.y - moments.x * moments.x;
 float mD = moments.x - dist;
 float p = variance / (variance + mD * mD);
 if(moments.x + 0.001 < dist){
 return clamp(p, 0.0, 1.0);
 }else{
 return 1.0;
 }
#else
 return step(dist, (decodeFloat(shadowTex) + 0.0002) * range);
#endif
}
@end
@export clay.plugin.compute_shadow_map
#if defined(SPOT_LIGHT_SHADOWMAP_COUNT) || defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT) || defined(POINT_LIGHT_SHADOWMAP_COUNT)
#ifdef SPOT_LIGHT_SHADOWMAP_COUNT
uniform sampler2D spotLightShadowMaps[SPOT_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
uniform mat4 spotLightMatrices[SPOT_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
uniform float spotLightShadowMapSizes[SPOT_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
#endif
#ifdef DIRECTIONAL_LIGHT_SHADOWMAP_COUNT
#if defined(SHADOW_CASCADE)
uniform sampler2D directionalLightShadowMaps[1]:unconfigurable;
uniform mat4 directionalLightMatrices[SHADOW_CASCADE]:unconfigurable;
uniform float directionalLightShadowMapSizes[1]:unconfigurable;
uniform float shadowCascadeClipsNear[SHADOW_CASCADE]:unconfigurable;
uniform float shadowCascadeClipsFar[SHADOW_CASCADE]:unconfigurable;
#else
uniform sampler2D directionalLightShadowMaps[DIRECTIONAL_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
uniform mat4 directionalLightMatrices[DIRECTIONAL_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
uniform float directionalLightShadowMapSizes[DIRECTIONAL_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
#endif
#endif
#ifdef POINT_LIGHT_SHADOWMAP_COUNT
uniform samplerCube pointLightShadowMaps[POINT_LIGHT_SHADOWMAP_COUNT]:unconfigurable;
#endif
uniform bool shadowEnabled : true;
#ifdef PCF_KERNEL_SIZE
uniform vec2 pcfKernel[PCF_KERNEL_SIZE];
#endif
@import clay.plugin.shadow_map_common
#if defined(SPOT_LIGHT_SHADOWMAP_COUNT)
void computeShadowOfSpotLights(vec3 position, inout float shadowContribs[SPOT_LIGHT_COUNT] ) {
 float shadowContrib;
 for(int _idx_ = 0; _idx_ < SPOT_LIGHT_SHADOWMAP_COUNT; _idx_++) {{
 shadowContrib = computeShadowContrib(
 spotLightShadowMaps[_idx_], spotLightMatrices[_idx_], position,
 spotLightShadowMapSizes[_idx_]
 );
 shadowContribs[_idx_] = shadowContrib;
 }}
 for(int _idx_ = SPOT_LIGHT_SHADOWMAP_COUNT; _idx_ < SPOT_LIGHT_COUNT; _idx_++){{
 shadowContribs[_idx_] = 1.0;
 }}
}
#endif
#if defined(DIRECTIONAL_LIGHT_SHADOWMAP_COUNT)
#ifdef SHADOW_CASCADE
void computeShadowOfDirectionalLights(vec3 position, inout float shadowContribs[DIRECTIONAL_LIGHT_COUNT]){
 float depth = (2.0 * gl_FragCoord.z - gl_DepthRange.near - gl_DepthRange.far)
 / (gl_DepthRange.far - gl_DepthRange.near);
 float shadowContrib;
 shadowContribs[0] = 1.0;
 for (int _idx_ = 0; _idx_ < SHADOW_CASCADE; _idx_++) {{
 if (
 depth >= shadowCascadeClipsNear[_idx_] &&
 depth <= shadowCascadeClipsFar[_idx_]
 ) {
 shadowContrib = computeShadowContrib(
 directionalLightShadowMaps[0], directionalLightMatrices[_idx_], position,
 directionalLightShadowMapSizes[0],
 vec2(1.0 / float(SHADOW_CASCADE), 1.0),
 vec2(float(_idx_) / float(SHADOW_CASCADE), 0.0)
 );
 shadowContribs[0] = shadowContrib;
 }
 }}
 for(int _idx_ = DIRECTIONAL_LIGHT_SHADOWMAP_COUNT; _idx_ < DIRECTIONAL_LIGHT_COUNT; _idx_++) {{
 shadowContribs[_idx_] = 1.0;
 }}
}
#else
void computeShadowOfDirectionalLights(vec3 position, inout float shadowContribs[DIRECTIONAL_LIGHT_COUNT]){
 float shadowContrib;
 for(int _idx_ = 0; _idx_ < DIRECTIONAL_LIGHT_SHADOWMAP_COUNT; _idx_++) {{
 shadowContrib = computeShadowContrib(
 directionalLightShadowMaps[_idx_], directionalLightMatrices[_idx_], position,
 directionalLightShadowMapSizes[_idx_]
 );
 shadowContribs[_idx_] = shadowContrib;
 }}
 for(int _idx_ = DIRECTIONAL_LIGHT_SHADOWMAP_COUNT; _idx_ < DIRECTIONAL_LIGHT_COUNT; _idx_++) {{
 shadowContribs[_idx_] = 1.0;
 }}
}
#endif
#endif
#if defined(POINT_LIGHT_SHADOWMAP_COUNT)
void computeShadowOfPointLights(vec3 position, inout float shadowContribs[POINT_LIGHT_COUNT] ){
 vec3 lightPosition;
 vec3 direction;
 for(int _idx_ = 0; _idx_ < POINT_LIGHT_SHADOWMAP_COUNT; _idx_++) {{
 lightPosition = pointLightPosition[_idx_];
 direction = position - lightPosition;
 shadowContribs[_idx_] = computeShadowContribOmni(pointLightShadowMaps[_idx_], direction, pointLightRange[_idx_]);
 }}
 for(int _idx_ = POINT_LIGHT_SHADOWMAP_COUNT; _idx_ < POINT_LIGHT_COUNT; _idx_++) {{
 shadowContribs[_idx_] = 1.0;
 }}
}
#endif
#endif
@end`;var fe=["px","nx","py","ny","pz","nz"];U.import(kh);function Di(t,e,r){if(r==="alphaMap")return t.material.get("diffuseMap");if(r==="alphaCutoff"){if(t.material.isDefined("fragment","ALPHA_TEST")&&t.material.get("diffuseMap")){var i=t.material.get("alphaCutoff");return i||0}return 0}else return r==="uvRepeat"?t.material.get("uvRepeat"):r==="uvOffset"?t.material.get("uvOffset"):e.get(r)}function _n(t,e){var r=t.material,i=e.material;return r.get("diffuseMap")!==i.get("diffuseMap")||(r.get("alphaCutoff")||0)!==(i.get("alphaCutoff")||0)}var Kt=At.extend(function(){return{softShadow:Kt.PCF,shadowBlur:1,lightFrustumBias:"auto",kernelPCF:new Float32Array([1,0,1,1,-1,1,0,1,-1,0,-1,-1,1,-1,0,-1]),precision:"highp",_lastRenderNotCastShadow:!1,_frameBuffer:new mt,_textures:{},_shadowMapNumber:{POINT_LIGHT:0,DIRECTIONAL_LIGHT:0,SPOT_LIGHT:0},_depthMaterials:{},_distanceMaterials:{},_receivers:[],_lightsCastShadow:[],_lightCameras:{},_lightMaterials:{},_texturePool:new Wr}},function(){this._gaussianPassH=new Dt({fragment:U.source("clay.compositor.gaussian_blur")}),this._gaussianPassV=new Dt({fragment:U.source("clay.compositor.gaussian_blur")}),this._gaussianPassH.setUniform("blurSize",this.shadowBlur),this._gaussianPassH.setUniform("blurDir",0),this._gaussianPassV.setUniform("blurSize",this.shadowBlur),this._gaussianPassV.setUniform("blurDir",1),this._outputDepthPass=new Dt({fragment:U.source("clay.sm.debug_depth")})},{render:function(t,e,r,i){r||(r=e.getMainCamera()),this.trigger("beforerender",this,t,e,r),this._renderShadowPass(t,e,r,i),this.trigger("afterrender",this,t,e,r)},renderDebug:function(t,e){t.saveClear();var r=t.viewport,i=0,a=0,n=e||r.width/4,o=n;this.softShadow===Kt.VSM?this._outputDepthPass.material.define("fragment","USE_VSM"):this._outputDepthPass.material.undefine("fragment","USE_VSM");for(var s in this._textures){var u=this._textures[s];t.setViewport(i,a,n*u.width/u.height,o),this._outputDepthPass.setUniform("depthMap",u),this._outputDepthPass.render(t),i+=n*u.width/u.height}t.setViewport(r),t.restoreClear()},_updateReceivers:function(t,e){if(e.receiveShadow?(this._receivers.push(e),e.material.set("shadowEnabled",1),e.material.set("pcfKernel",this.kernelPCF)):e.material.set("shadowEnabled",0),this.softShadow===Kt.VSM)e.material.define("fragment","USE_VSM"),e.material.undefine("fragment","PCF_KERNEL_SIZE");else{e.material.undefine("fragment","USE_VSM");var r=this.kernelPCF;r&&r.length?e.material.define("fragment","PCF_KERNEL_SIZE",r.length/2):e.material.undefine("fragment","PCF_KERNEL_SIZE")}},_update:function(t,e){var r=this;e.traverse(function(n){n.isRenderable()&&r._updateReceivers(t,n)});for(var i=0;i<e.lights.length;i++){var a=e.lights[i];a.castShadow&&!a.invisible&&this._lightsCastShadow.push(a)}},_renderShadowPass:function(t,e,r,i){for(var a in this._shadowMapNumber)this._shadowMapNumber[a]=0;this._lightsCastShadow.length=0,this._receivers.length=0;var n=t.gl;if(i||e.update(),r&&r.update(),e.updateLights(),this._update(t,e),!this._lightsCastShadow.length&&this._lastRenderNotCastShadow)return;this._lastRenderNotCastShadow=this._lightsCastShadow===0,n.enable(n.DEPTH_TEST),n.depthMask(!0),n.disable(n.BLEND),n.clearColor(1,1,1,1);for(var o=[],s=[],u=[],l=[],h=[],c=[],d,f=0;f<this._lightsCastShadow.length;f++){var p=this._lightsCastShadow[f];if(p.type==="DIRECTIONAL_LIGHT"){if(d){console.warn("Only one direectional light supported with shadow cascade");continue}if(p.shadowCascade>4){console.warn("Support at most 4 cascade");continue}p.shadowCascade>1&&(d=p),this.renderDirectionalLightShadow(t,e,r,p,h,l,u)}else p.type==="SPOT_LIGHT"?this.renderSpotLightShadow(t,e,p,s,o):p.type==="POINT_LIGHT"&&this.renderPointLightShadow(t,e,p,c);this._shadowMapNumber[p.type]++}for(var m in this._shadowMapNumber)for(var _=this._shadowMapNumber[m],g=m+"_SHADOWMAP_COUNT",f=0;f<this._receivers.length;f++){var x=this._receivers[f],T=x.material;T.fragmentDefines[g]!==_&&(_>0?T.define("fragment",g,_):T.isDefined("fragment",g)&&T.undefine("fragment",g))}for(var f=0;f<this._receivers.length;f++){var x=this._receivers[f],T=x.material;d?T.define("fragment","SHADOW_CASCADE",d.shadowCascade):T.undefine("fragment","SHADOW_CASCADE")}var v=e.shadowUniforms;function w(H){return H.height}if(u.length>0){var b=u.map(w);if(v.directionalLightShadowMaps={value:u,type:"tv"},v.directionalLightMatrices={value:l,type:"m4v"},v.directionalLightShadowMapSizes={value:b,type:"1fv"},d){var L=h.slice(),A=h.slice();L.pop(),A.shift(),L.reverse(),A.reverse(),l.reverse(),v.shadowCascadeClipsNear={value:L,type:"1fv"},v.shadowCascadeClipsFar={value:A,type:"1fv"}}}if(o.length>0){var P=o.map(w),v=e.shadowUniforms;v.spotLightShadowMaps={value:o,type:"tv"},v.spotLightMatrices={value:s,type:"m4v"},v.spotLightShadowMapSizes={value:P,type:"1fv"}}c.length>0&&(v.pointLightShadowMaps={value:c,type:"tv"})},renderDirectionalLightShadow:(function(){var t=new Yr,e=new I,r=new bt,i=new I,a=new I,n=new I,o=new I;return function(s,u,l,h,c,d,f){var p=this._getDepthMaterial(h),m={getMaterial:function(dt){return dt.shadowDepthMaterial||p},isMaterialChanged:_n,getUniform:Di,ifRender:function(dt){return dt.castShadow},sortCompare:kt.opaqueSortCompare};if(!u.viewBoundingBoxLastFrame.isFinite()){var _=u.getBoundingBox();u.viewBoundingBoxLastFrame.copy(_).applyTransform(l.viewMatrix)}var g=Math.min(-u.viewBoundingBoxLastFrame.min.z,l.far),x=Math.max(-u.viewBoundingBoxLastFrame.max.z,l.near),T=this._getDirectionalLightCamera(h,u,l),v=n.array;o.copy(T.projectionMatrix),D.invert(a.array,T.worldTransform.array),D.multiply(a.array,a.array,l.worldTransform.array),D.multiply(v,o.array,a.array);for(var w=[],b=l instanceof gt,L=(l.near+l.far)/(l.near-l.far),A=2*l.near*l.far/(l.near-l.far),P=0;P<=h.shadowCascade;P++){var H=x*Math.pow(g/x,P/h.shadowCascade),O=x+(g-x)*P/h.shadowCascade,z=H*h.cascadeSplitLogFactor+O*(1-h.cascadeSplitLogFactor);w.push(z),c.push(-(-z*L+A)/-z)}var k=this._getTexture(h,h.shadowCascade);f.push(k);var F=s.viewport,W=s.gl;this._frameBuffer.attach(k),this._frameBuffer.bind(s),W.clear(W.COLOR_BUFFER_BIT|W.DEPTH_BUFFER_BIT);for(var P=0;P<h.shadowCascade;P++){var X=w[P],j=w[P+1];b?D.perspective(e.array,l.fov/180*Math.PI,l.aspect,X,j):D.ortho(e.array,l.left,l.right,l.bottom,l.top,X,j),t.setFromProjection(e),t.getTransformedBoundingBox(r,a),r.applyProjection(o);var it=r.min.array,_t=r.max.array;it[0]=Math.max(it[0],-1),it[1]=Math.max(it[1],-1),_t[0]=Math.min(_t[0],1),_t[1]=Math.min(_t[1],1),i.ortho(it[0],_t[0],it[1],_t[1],1,-1),T.projectionMatrix.multiplyLeft(i);var St=h.shadowResolution||512;s.setViewport((h.shadowCascade-P-1)*St,0,St,St,1);var ft=u.updateRenderList(T);s.renderPass(ft.opaque,T,m),this.softShadow===Kt.VSM&&this._gaussianFilter(s,k,k.width);var yt=new I;yt.copy(T.viewMatrix).multiplyLeft(T.projectionMatrix),d.push(yt.array),T.projectionMatrix.copy(o)}this._frameBuffer.unbind(s),s.setViewport(F)}})(),renderSpotLightShadow:function(t,e,r,i,a){var n=this._getTexture(r),o=this._getSpotLightCamera(r),s=t.gl;this._frameBuffer.attach(n),this._frameBuffer.bind(t),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);var u=this._getDepthMaterial(r),l={getMaterial:function(d){return d.shadowDepthMaterial||u},isMaterialChanged:_n,getUniform:Di,ifRender:function(d){return d.castShadow},sortCompare:kt.opaqueSortCompare},h=e.updateRenderList(o);t.renderPass(h.opaque,o,l),this._frameBuffer.unbind(t),this.softShadow===Kt.VSM&&this._gaussianFilter(t,n,n.width);var c=new I;c.copy(o.worldTransform).invert().multiplyLeft(o.projectionMatrix),a.push(n),i.push(c.array)},renderPointLightShadow:function(t,e,r,i){var a=this._getTexture(r),n=t.gl;i.push(a);var o=this._getDepthMaterial(r),s={getMaterial:function(x){return x.shadowDepthMaterial||o},getUniform:Di,sortCompare:kt.opaqueSortCompare},u={px:[],py:[],pz:[],nx:[],ny:[],nz:[]},l=new bt,h=r.getWorldPosition().array,c=new bt,d=r.range;c.min.setArray(h),c.max.setArray(h);var f=new S(d,d,d);c.max.add(f),c.min.sub(f);var p={px:!1,py:!1,pz:!1,nx:!1,ny:!1,nz:!1};e.traverse(function(x){if(x.isRenderable()&&x.castShadow){var T=x.geometry;if(!T.boundingBox){for(var v=0;v<fe.length;v++)u[fe[v]].push(x);return}if(l.transformFrom(T.boundingBox,x.worldTransform),!l.intersectBoundingBox(c))return;l.updateVertices();for(var v=0;v<fe.length;v++)p[fe[v]]=!1;for(var v=0;v<8;v++){var w=l.vertices[v],b=w[0]-h[0],L=w[1]-h[1],A=w[2]-h[2],P=Math.abs(b),H=Math.abs(L),O=Math.abs(A);P>H?P>O?p[b>0?"px":"nx"]=!0:p[A>0?"pz":"nz"]=!0:H>O?p[L>0?"py":"ny"]=!0:p[A>0?"pz":"nz"]=!0}for(var v=0;v<fe.length;v++)p[fe[v]]&&u[fe[v]].push(x)}});for(var m=0;m<6;m++){var _=fe[m],g=this._getPointLightCamera(r,_);this._frameBuffer.attach(a,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+m),this._frameBuffer.bind(t),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),t.renderPass(u[_],g,s)}this._frameBuffer.unbind(t)},_getDepthMaterial:function(t){var e=this._lightMaterials[t.__uid__],r=t.type==="POINT_LIGHT";if(!e){var i=r?"clay.sm.distance.":"clay.sm.depth.";e=new ue({precision:this.precision,shader:new U(U.source(i+"vertex"),U.source(i+"fragment"))}),this._lightMaterials[t.__uid__]=e}return t.shadowSlopeScale!=null&&e.setUniform("slopeScale",t.shadowSlopeScale),t.shadowBias!=null&&e.setUniform("bias",t.shadowBias),this.softShadow===Kt.VSM?e.define("fragment","USE_VSM"):e.undefine("fragment","USE_VSM"),r&&(e.set("lightPosition",t.getWorldPosition().array),e.set("range",t.range)),e},_gaussianFilter:function(t,e,r){var i={width:r,height:r,type:R.FLOAT},a=this._texturePool.get(i);this._frameBuffer.attach(a),this._frameBuffer.bind(t),this._gaussianPassH.setUniform("texture",e),this._gaussianPassH.setUniform("textureWidth",r),this._gaussianPassH.render(t),this._frameBuffer.attach(e),this._gaussianPassV.setUniform("texture",a),this._gaussianPassV.setUniform("textureHeight",r),this._gaussianPassV.render(t),this._frameBuffer.unbind(t),this._texturePool.put(a)},_getTexture:function(t,e){var r=t.__uid__,i=this._textures[r],a=t.shadowResolution||512;return e=e||1,i||(t.type==="POINT_LIGHT"?i=new De:i=new K,i.width=a*e,i.height=a,this.softShadow===Kt.VSM?(i.type=R.FLOAT,i.anisotropic=4):(i.minFilter=M.NEAREST,i.magFilter=M.NEAREST,i.useMipmap=!1),this._textures[r]=i),i},_getPointLightCamera:function(t,e){this._lightCameras.point||(this._lightCameras.point={px:new gt,nx:new gt,py:new gt,ny:new gt,pz:new gt,nz:new gt});var r=this._lightCameras.point[e];switch(r.far=t.range,r.fov=90,r.position.set(0,0,0),e){case"px":r.lookAt(S.POSITIVE_X,S.NEGATIVE_Y);break;case"nx":r.lookAt(S.NEGATIVE_X,S.NEGATIVE_Y);break;case"py":r.lookAt(S.POSITIVE_Y,S.POSITIVE_Z);break;case"ny":r.lookAt(S.NEGATIVE_Y,S.NEGATIVE_Z);break;case"pz":r.lookAt(S.POSITIVE_Z,S.NEGATIVE_Y);break;case"nz":r.lookAt(S.NEGATIVE_Z,S.NEGATIVE_Y);break}return t.getWorldPosition(r.position),r.update(),r},_getDirectionalLightCamera:(function(){var t=new I,e=new bt,r=new bt;return function(i,a,n){this._lightCameras.directional||(this._lightCameras.directional=new fr);var o=this._lightCameras.directional;e.copy(a.viewBoundingBoxLastFrame),e.intersection(n.frustum.boundingBox),o.position.copy(e.min).add(e.max).scale(.5).transformMat4(n.worldTransform),o.rotation.copy(i.rotation),o.scale.copy(i.scale),o.updateWorldTransform(),I.invert(t,o.worldTransform),I.multiply(t,t,n.worldTransform),r.copy(e).applyTransform(t);var s=r.min.array,u=r.max.array;return o.position.set((s[0]+u[0])/2,(s[1]+u[1])/2,u[2]).transformMat4(o.worldTransform),o.near=0,o.far=-s[2]+u[2],isNaN(this.lightFrustumBias)?o.far*=4:o.far+=this.lightFrustumBias,o.left=s[0],o.right=u[0],o.top=u[1],o.bottom=s[1],o.update(!0),o}})(),_getSpotLightCamera:function(t){this._lightCameras.spot||(this._lightCameras.spot=new gt);var e=this._lightCameras.spot;return e.fov=t.penumbraAngle*2,e.far=t.range,e.worldTransform.copy(t.worldTransform),e.updateProjectionMatrix(),D.invert(e.viewMatrix.array,e.worldTransform.array),e},dispose:function(t){var e=t.gl||t;this._frameBuffer&&this._frameBuffer.dispose(e);for(var r in this._textures)this._textures[r].dispose(e);this._texturePool.clear(t.gl),this._depthMaterials={},this._distanceMaterials={},this._textures={},this._lightCameras={},this._shadowMapNumber={POINT_LIGHT:0,DIRECTIONAL_LIGHT:0,SPOT_LIGHT:0},this._meshMaterials={};for(var i=0;i<this._receivers.length;i++){var a=this._receivers[i];if(a.material){var n=a.material;n.undefine("fragment","POINT_LIGHT_SHADOW_COUNT"),n.undefine("fragment","DIRECTIONAL_LIGHT_SHADOW_COUNT"),n.undefine("fragment","AMBIENT_LIGHT_SHADOW_COUNT"),n.set("shadowEnabled",0)}}this._receivers=[],this._lightsCastShadow=[]}});Kt.VSM=1;Kt.PCF=2;var dr=At.extend(function(){return{name:"",inputLinks:{},outputLinks:{},_prevOutputTextures:{},_outputTextures:{},_outputReferences:{},_rendering:!1,_rendered:!1,_compositor:null}},{updateParameter:function(t,e){var r=this.outputs[t],i=r.parameters,a=r._parametersCopy;if(a||(a=r._parametersCopy={}),i)for(var n in i)n!=="width"&&n!=="height"&&(a[n]=i[n]);var o,s;return i.width instanceof Function?o=i.width.call(this,e):o=i.width,i.height instanceof Function?s=i.height.call(this,e):s=i.height,(a.width!==o||a.height!==s)&&this._outputTextures[t]&&this._outputTextures[t].dispose(e.gl),a.width=o,a.height=s,a},setParameter:function(t,e){},getParameter:function(t){},setParameters:function(t){for(var e in t)this.setParameter(e,t[e])},render:function(){},getOutput:function(t,e){if(e==null)return e=t,this._outputTextures[e];var r=this.outputs[e];if(r)return this._rendered?r.outputLastFrame?this._prevOutputTextures[e]:this._outputTextures[e]:this._rendering?(this._prevOutputTextures[e]||(this._prevOutputTextures[e]=this._compositor.allocateTexture(r.parameters||{})),this._prevOutputTextures[e]):(this.render(t),this._outputTextures[e])},removeReference:function(t){if(this._outputReferences[t]--,this._outputReferences[t]===0){var e=this.outputs[t];e.keepLastFrame?(this._prevOutputTextures[t]&&this._compositor.releaseTexture(this._prevOutputTextures[t]),this._prevOutputTextures[t]=this._outputTextures[t]):this._compositor.releaseTexture(this._outputTextures[t])}},link:function(t,e,r){this.inputLinks[t]={node:e,pin:r},e.outputLinks[r]||(e.outputLinks[r]=[]),e.outputLinks[r].push({node:this,pin:t}),this.pass.material.enableTexture(t)},clear:function(){this.inputLinks={},this.outputLinks={}},updateReference:function(t){if(!this._rendering){this._rendering=!0;for(var e in this.inputLinks){var r=this.inputLinks[e];r.node.updateReference(r.pin)}this._rendering=!1}t&&this._outputReferences[t]++},beforeFrame:function(){this._rendered=!1;for(var t in this.outputLinks)this._outputReferences[t]=0},afterFrame:function(){for(var t in this.outputLinks)if(this._outputReferences[t]>0){var e=this.outputs[t];e.keepLastFrame?(this._prevOutputTextures[t]&&this._compositor.releaseTexture(this._prevOutputTextures[t]),this._prevOutputTextures[t]=this._outputTextures[t]):this._compositor.releaseTexture(this._outputTextures[t])}}}),gn=At.extend(function(){return{nodes:[]}},{dirty:function(){this._dirty=!0},addNode:function(t){this.nodes.indexOf(t)>=0||(this.nodes.push(t),this._dirty=!0)},removeNode:function(t){typeof t=="string"&&(t=this.getNodeByName(t));var e=this.nodes.indexOf(t);e>=0&&(this.nodes.splice(e,1),this._dirty=!0)},getNodeByName:function(t){for(var e=0;e<this.nodes.length;e++)if(this.nodes[e].name===t)return this.nodes[e]},update:function(){for(var t=0;t<this.nodes.length;t++)this.nodes[t].clear();for(var t=0;t<this.nodes.length;t++){var e=this.nodes[t];if(e.inputs){for(var r in e.inputs)if(e.inputs[r]){if(e.pass&&!e.pass.material.isUniformEnabled(r)){console.warn("Pin "+e.name+"."+r+" not used.");continue}var i=e.inputs[r],a=this.findPin(i);a?e.link(r,a.node,a.pin):console.warn(typeof i=="string"?"Node "+i+" not exist":"Pin of "+i.node+"."+i.pin+" not exist")}}}},findPin:function(t){var e;if((typeof t=="string"||t instanceof dr)&&(t={node:t}),typeof t.node=="string")for(var r=0;r<this.nodes.length;r++){var i=this.nodes[r];i.name===t.node&&(e=i)}else e=t.node;if(e){var a=t.pin;if(a||e.outputs&&(a=Object.keys(e.outputs)[0]),e.outputs[a])return{node:e,pin:a}}}}),Vh=gn.extend(function(){return{_outputs:[],_texturePool:new Wr,_frameBuffer:new mt({depthBuffer:!1})}},{addNode:function(t){gn.prototype.addNode.call(this,t),t._compositor=this},render:function(t,e){if(this._dirty){this.update(),this._dirty=!1,this._outputs.length=0;for(var r=0;r<this.nodes.length;r++)this.nodes[r].outputs||this._outputs.push(this.nodes[r])}for(var r=0;r<this.nodes.length;r++)this.nodes[r].beforeFrame();for(var r=0;r<this._outputs.length;r++)this._outputs[r].updateReference();for(var r=0;r<this._outputs.length;r++)this._outputs[r].render(t,e);for(var r=0;r<this.nodes.length;r++)this.nodes[r].afterFrame()},allocateTexture:function(t){return this._texturePool.get(t)},releaseTexture:function(t){this._texturePool.put(t)},getFrameBuffer:function(){return this._frameBuffer},dispose:function(t){this._texturePool.clear(t)}}),Gh=dr.extend({name:"scene",scene:null,camera:null,autoUpdateScene:!0,preZ:!1},function(){this.frameBuffer=new mt},{render:function(t){this._rendering=!0;var e=t.gl;this.trigger("beforerender");var r;if(!this.outputs)r=t.render(this.scene,this.camera,!this.autoUpdateScene,this.preZ);else{var i=this.frameBuffer;for(var a in this.outputs){var n=this.updateParameter(a,t),o=this.outputs[a],s=this._compositor.allocateTexture(n);this._outputTextures[a]=s;var u=o.attachment||e.COLOR_ATTACHMENT0;typeof u=="string"&&(u=e[u]),i.attach(s,u)}i.bind(t);var l=t.getGLExtension("EXT_draw_buffers");if(l){var h=[];for(var u in this.outputs)u=parseInt(u),u>=e.COLOR_ATTACHMENT0&&u<=e.COLOR_ATTACHMENT0+8&&h.push(u);l.drawBuffersEXT(h)}t.saveClear(),t.clearBit=M.DEPTH_BUFFER_BIT|M.COLOR_BUFFER_BIT,r=t.render(this.scene,this.camera,!this.autoUpdateScene,this.preZ),t.restoreClear(),i.unbind(t)}this.trigger("afterrender",r),this._rendering=!1,this._rendered=!0}}),Wh=dr.extend(function(){return{texture:null,outputs:{color:{}}}},function(){},{getOutput:function(t,e){return this.texture},beforeFrame:function(){},afterFrame:function(){}}),Xh=dr.extend(function(){return{name:"",inputs:{},outputs:null,shader:"",inputLinks:{},outputLinks:{},pass:null,_prevOutputTextures:{},_outputTextures:{},_outputReferences:{},_rendering:!1,_rendered:!1,_compositor:null}},function(){var t=new Dt({fragment:this.shader});this.pass=t},{render:function(t,e){this.trigger("beforerender",t),this._rendering=!0;var r=t.gl;for(var i in this.inputLinks){var a=this.inputLinks[i],n=a.node.getOutput(t,a.pin);this.pass.setUniform(i,n)}if(!this.outputs)this.pass.outputs=null,this._compositor.getFrameBuffer().unbind(t),this.pass.render(t,e);else{this.pass.outputs={};var o={};for(var s in this.outputs){var u=this.updateParameter(s,t);isNaN(u.width)&&this.updateParameter(s,t);var l=this.outputs[s],h=this._compositor.allocateTexture(u);this._outputTextures[s]=h;var c=l.attachment||r.COLOR_ATTACHMENT0;typeof c=="string"&&(c=r[c]),o[c]=h}this._compositor.getFrameBuffer().bind(t);for(var c in o)this._compositor.getFrameBuffer().attach(o[c],c);this.pass.render(t),this._compositor.getFrameBuffer().updateMipmap(t)}for(var i in this.inputLinks){var a=this.inputLinks[i];a.node.removeReference(a.pin)}this._rendering=!1,this._rendered=!0,this.trigger("afterrender",t)},updateParameter:function(t,e){var r=this.outputs[t],i=r.parameters,a=r._parametersCopy;if(a||(a=r._parametersCopy={}),i)for(var n in i)n!=="width"&&n!=="height"&&(a[n]=i[n]);var o,s;return typeof i.width=="function"?o=i.width.call(this,e):o=i.width,typeof i.height=="function"?s=i.height.call(this,e):s=i.height,o=Math.ceil(o),s=Math.ceil(s),(a.width!==o||a.height!==s)&&this._outputTextures[t]&&this._outputTextures[t].dispose(e),a.width=o,a.height=s,a},setParameter:function(t,e){this.pass.setUniform(t,e)},getParameter:function(t){return this.pass.getUniform(t)},setParameters:function(t){for(var e in t)this.setParameter(e,t[e])},define:function(t,e){this.pass.material.define("fragment",t,e)},undefine:function(t){this.pass.material.undefine("fragment",t)},removeReference:function(t){if(this._outputReferences[t]--,this._outputReferences[t]===0){var e=this.outputs[t];e.keepLastFrame?(this._prevOutputTextures[t]&&this._compositor.releaseTexture(this._prevOutputTextures[t]),this._prevOutputTextures[t]=this._outputTextures[t]):this._compositor.releaseTexture(this._outputTextures[t])}},clear:function(){dr.prototype.clear.call(this),this.pass.material.disableTexturesAll()}});const jh=`@export clay.compositor.coloradjust
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float brightness : 0.0;
uniform float contrast : 1.0;
uniform float exposure : 0.0;
uniform float gamma : 1.0;
uniform float saturation : 1.0;
const vec3 w = vec3(0.2125, 0.7154, 0.0721);
void main()
{
 vec4 tex = texture2D( texture, v_Texcoord);
 vec3 color = clamp(tex.rgb + vec3(brightness), 0.0, 1.0);
 color = clamp( (color-vec3(0.5))*contrast+vec3(0.5), 0.0, 1.0);
 color = clamp( color * pow(2.0, exposure), 0.0, 1.0);
 color = clamp( pow(color, vec3(gamma)), 0.0, 1.0);
 float luminance = dot( color, w );
 color = mix(vec3(luminance), color, saturation);
 gl_FragColor = vec4(color, tex.a);
}
@end
@export clay.compositor.brightness
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float brightness : 0.0;
void main()
{
 vec4 tex = texture2D( texture, v_Texcoord);
 vec3 color = tex.rgb + vec3(brightness);
 gl_FragColor = vec4(color, tex.a);
}
@end
@export clay.compositor.contrast
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float contrast : 1.0;
void main()
{
 vec4 tex = texture2D( texture, v_Texcoord);
 vec3 color = (tex.rgb-vec3(0.5))*contrast+vec3(0.5);
 gl_FragColor = vec4(color, tex.a);
}
@end
@export clay.compositor.exposure
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float exposure : 0.0;
void main()
{
 vec4 tex = texture2D(texture, v_Texcoord);
 vec3 color = tex.rgb * pow(2.0, exposure);
 gl_FragColor = vec4(color, tex.a);
}
@end
@export clay.compositor.gamma
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float gamma : 1.0;
void main()
{
 vec4 tex = texture2D(texture, v_Texcoord);
 vec3 color = pow(tex.rgb, vec3(gamma));
 gl_FragColor = vec4(color, tex.a);
}
@end
@export clay.compositor.saturation
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float saturation : 1.0;
const vec3 w = vec3(0.2125, 0.7154, 0.0721);
void main()
{
 vec4 tex = texture2D(texture, v_Texcoord);
 vec3 color = tex.rgb;
 float luminance = dot(color, w);
 color = mix(vec3(luminance), color, saturation);
 gl_FragColor = vec4(color, tex.a);
}
@end`,oo=`@export clay.compositor.kernel.gaussian_9
float gaussianKernel[9];
gaussianKernel[0] = 0.07;
gaussianKernel[1] = 0.09;
gaussianKernel[2] = 0.12;
gaussianKernel[3] = 0.14;
gaussianKernel[4] = 0.16;
gaussianKernel[5] = 0.14;
gaussianKernel[6] = 0.12;
gaussianKernel[7] = 0.09;
gaussianKernel[8] = 0.07;
@end
@export clay.compositor.kernel.gaussian_13
float gaussianKernel[13];
gaussianKernel[0] = 0.02;
gaussianKernel[1] = 0.03;
gaussianKernel[2] = 0.06;
gaussianKernel[3] = 0.08;
gaussianKernel[4] = 0.11;
gaussianKernel[5] = 0.13;
gaussianKernel[6] = 0.14;
gaussianKernel[7] = 0.13;
gaussianKernel[8] = 0.11;
gaussianKernel[9] = 0.08;
gaussianKernel[10] = 0.06;
gaussianKernel[11] = 0.03;
gaussianKernel[12] = 0.02;
@end
@export clay.compositor.gaussian_blur
#define SHADER_NAME gaussian_blur
uniform sampler2D texture;varying vec2 v_Texcoord;
uniform float blurSize : 2.0;
uniform vec2 textureSize : [512.0, 512.0];
uniform float blurDir : 0.0;
@import clay.util.rgbm
@import clay.util.clamp_sample
void main (void)
{
 @import clay.compositor.kernel.gaussian_9
 vec2 off = blurSize / textureSize;
 off *= vec2(1.0 - blurDir, blurDir);
 vec4 sum = vec4(0.0);
 float weightAll = 0.0;
 for (int i = 0; i < 9; i++) {
 float w = gaussianKernel[i];
 vec4 texel = decodeHDR(clampSample(texture, v_Texcoord + float(i - 4) * off));
 sum += texel * w;
 weightAll += w;
 }
 gl_FragColor = encodeHDR(sum / max(weightAll, 0.01));
}
@end
`,qh=`@export clay.compositor.hdr.log_lum
varying vec2 v_Texcoord;
uniform sampler2D texture;
const vec3 w = vec3(0.2125, 0.7154, 0.0721);
@import clay.util.rgbm
void main()
{
 vec4 tex = decodeHDR(texture2D(texture, v_Texcoord));
 float luminance = dot(tex.rgb, w);
 luminance = log(luminance + 0.001);
 gl_FragColor = encodeHDR(vec4(vec3(luminance), 1.0));
}
@end
@export clay.compositor.hdr.lum_adaption
varying vec2 v_Texcoord;
uniform sampler2D adaptedLum;
uniform sampler2D currentLum;
uniform float frameTime : 0.02;
@import clay.util.rgbm
void main()
{
 float fAdaptedLum = decodeHDR(texture2D(adaptedLum, vec2(0.5, 0.5))).r;
 float fCurrentLum = exp(encodeHDR(texture2D(currentLum, vec2(0.5, 0.5))).r);
 fAdaptedLum += (fCurrentLum - fAdaptedLum) * (1.0 - pow(0.98, 30.0 * frameTime));
 gl_FragColor = encodeHDR(vec4(vec3(fAdaptedLum), 1.0));
}
@end
@export clay.compositor.lum
varying vec2 v_Texcoord;
uniform sampler2D texture;
const vec3 w = vec3(0.2125, 0.7154, 0.0721);
void main()
{
 vec4 tex = texture2D( texture, v_Texcoord );
 float luminance = dot(tex.rgb, w);
 gl_FragColor = vec4(vec3(luminance), 1.0);
}
@end`,so=`
@export clay.compositor.lut
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform sampler2D lookup;
void main()
{
 vec4 tex = texture2D(texture, v_Texcoord);
 float blueColor = tex.b * 63.0;
 vec2 quad1;
 quad1.y = floor(floor(blueColor) / 8.0);
 quad1.x = floor(blueColor) - (quad1.y * 8.0);
 vec2 quad2;
 quad2.y = floor(ceil(blueColor) / 8.0);
 quad2.x = ceil(blueColor) - (quad2.y * 8.0);
 vec2 texPos1;
 texPos1.x = (quad1.x * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * tex.r);
 texPos1.y = (quad1.y * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * tex.g);
 vec2 texPos2;
 texPos2.x = (quad2.x * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * tex.r);
 texPos2.y = (quad2.y * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * tex.g);
 vec4 newColor1 = texture2D(lookup, texPos1);
 vec4 newColor2 = texture2D(lookup, texPos2);
 vec4 newColor = mix(newColor1, newColor2, fract(blueColor));
 gl_FragColor = vec4(newColor.rgb, tex.w);
}
@end`,Zh=`@export clay.compositor.vignette
#define OUTPUT_ALPHA
varying vec2 v_Texcoord;
uniform sampler2D texture;
uniform float darkness: 1;
uniform float offset: 1;
@import clay.util.rgbm
void main()
{
 vec4 texel = decodeHDR(texture2D(texture, v_Texcoord));
 gl_FragColor.rgb = texel.rgb;
 vec2 uv = (v_Texcoord - vec2(0.5)) * vec2(offset);
 gl_FragColor = encodeHDR(vec4(mix(texel.rgb, vec3(1.0 - darkness), dot(uv, uv)), texel.a));
}
@end`,uo=`@export clay.compositor.output
#define OUTPUT_ALPHA
varying vec2 v_Texcoord;
uniform sampler2D texture;
@import clay.util.rgbm
void main()
{
 vec4 tex = decodeHDR(texture2D(texture, v_Texcoord));
 gl_FragColor.rgb = tex.rgb;
#ifdef OUTPUT_ALPHA
 gl_FragColor.a = tex.a;
#else
 gl_FragColor.a = 1.0;
#endif
 gl_FragColor = encodeHDR(gl_FragColor);
#ifdef PREMULTIPLY_ALPHA
 gl_FragColor.rgb *= gl_FragColor.a;
#endif
}
@end`,lo=`@export clay.compositor.bright
uniform sampler2D texture;
uniform float threshold : 1;
uniform float scale : 1.0;
uniform vec2 textureSize: [512, 512];
varying vec2 v_Texcoord;
const vec3 lumWeight = vec3(0.2125, 0.7154, 0.0721);
@import clay.util.rgbm
vec4 median(vec4 a, vec4 b, vec4 c)
{
 return a + b + c - min(min(a, b), c) - max(max(a, b), c);
}
void main()
{
 vec4 texel = decodeHDR(texture2D(texture, v_Texcoord));
#ifdef ANTI_FLICKER
 vec3 d = 1.0 / textureSize.xyx * vec3(1.0, 1.0, 0.0);
 vec4 s1 = decodeHDR(texture2D(texture, v_Texcoord - d.xz));
 vec4 s2 = decodeHDR(texture2D(texture, v_Texcoord + d.xz));
 vec4 s3 = decodeHDR(texture2D(texture, v_Texcoord - d.zy));
 vec4 s4 = decodeHDR(texture2D(texture, v_Texcoord + d.zy));
 texel = median(median(texel, s1, s2), s3, s4);
#endif
 float lum = dot(texel.rgb , lumWeight);
 vec4 color;
 if (lum > threshold && texel.a > 0.0)
 {
 color = vec4(texel.rgb * scale, texel.a * scale);
 }
 else
 {
 color = vec4(0.0);
 }
 gl_FragColor = encodeHDR(color);
}
@end
`,ho=`@export clay.compositor.downsample
uniform sampler2D texture;
uniform vec2 textureSize : [512, 512];
varying vec2 v_Texcoord;
@import clay.util.rgbm
float brightness(vec3 c)
{
 return max(max(c.r, c.g), c.b);
}
@import clay.util.clamp_sample
void main()
{
 vec4 d = vec4(-1.0, -1.0, 1.0, 1.0) / textureSize.xyxy;
#ifdef ANTI_FLICKER
 vec3 s1 = decodeHDR(clampSample(texture, v_Texcoord + d.xy)).rgb;
 vec3 s2 = decodeHDR(clampSample(texture, v_Texcoord + d.zy)).rgb;
 vec3 s3 = decodeHDR(clampSample(texture, v_Texcoord + d.xw)).rgb;
 vec3 s4 = decodeHDR(clampSample(texture, v_Texcoord + d.zw)).rgb;
 float s1w = 1.0 / (brightness(s1) + 1.0);
 float s2w = 1.0 / (brightness(s2) + 1.0);
 float s3w = 1.0 / (brightness(s3) + 1.0);
 float s4w = 1.0 / (brightness(s4) + 1.0);
 float oneDivideSum = 1.0 / (s1w + s2w + s3w + s4w);
 vec4 color = vec4(
 (s1 * s1w + s2 * s2w + s3 * s3w + s4 * s4w) * oneDivideSum,
 1.0
 );
#else
 vec4 color = decodeHDR(clampSample(texture, v_Texcoord + d.xy));
 color += decodeHDR(clampSample(texture, v_Texcoord + d.zy));
 color += decodeHDR(clampSample(texture, v_Texcoord + d.xw));
 color += decodeHDR(clampSample(texture, v_Texcoord + d.zw));
 color *= 0.25;
#endif
 gl_FragColor = encodeHDR(color);
}
@end`,co=`
@export clay.compositor.upsample
#define HIGH_QUALITY
uniform sampler2D texture;
uniform vec2 textureSize : [512, 512];
uniform float sampleScale: 0.5;
varying vec2 v_Texcoord;
@import clay.util.rgbm
@import clay.util.clamp_sample
void main()
{
#ifdef HIGH_QUALITY
 vec4 d = vec4(1.0, 1.0, -1.0, 0.0) / textureSize.xyxy * sampleScale;
 vec4 s;
 s = decodeHDR(clampSample(texture, v_Texcoord - d.xy));
 s += decodeHDR(clampSample(texture, v_Texcoord - d.wy)) * 2.0;
 s += decodeHDR(clampSample(texture, v_Texcoord - d.zy));
 s += decodeHDR(clampSample(texture, v_Texcoord + d.zw)) * 2.0;
 s += decodeHDR(clampSample(texture, v_Texcoord )) * 4.0;
 s += decodeHDR(clampSample(texture, v_Texcoord + d.xw)) * 2.0;
 s += decodeHDR(clampSample(texture, v_Texcoord + d.zy));
 s += decodeHDR(clampSample(texture, v_Texcoord + d.wy)) * 2.0;
 s += decodeHDR(clampSample(texture, v_Texcoord + d.xy));
 gl_FragColor = encodeHDR(s / 16.0);
#else
 vec4 d = vec4(-1.0, -1.0, +1.0, +1.0) / textureSize.xyxy;
 vec4 s;
 s = decodeHDR(clampSample(texture, v_Texcoord + d.xy));
 s += decodeHDR(clampSample(texture, v_Texcoord + d.zy));
 s += decodeHDR(clampSample(texture, v_Texcoord + d.xw));
 s += decodeHDR(clampSample(texture, v_Texcoord + d.zw));
 gl_FragColor = encodeHDR(s / 4.0);
#endif
}
@end`,fo=`@export clay.compositor.hdr.composite
#define TONEMAPPING
uniform sampler2D texture;
#ifdef BLOOM_ENABLED
uniform sampler2D bloom;
#endif
#ifdef LENSFLARE_ENABLED
uniform sampler2D lensflare;
uniform sampler2D lensdirt;
#endif
#ifdef LUM_ENABLED
uniform sampler2D lum;
#endif
#ifdef LUT_ENABLED
uniform sampler2D lut;
#endif
#ifdef COLOR_CORRECTION
uniform float brightness : 0.0;
uniform float contrast : 1.0;
uniform float saturation : 1.0;
#endif
#ifdef VIGNETTE
uniform float vignetteDarkness: 1.0;
uniform float vignetteOffset: 1.0;
#endif
uniform float exposure : 1.0;
uniform float bloomIntensity : 0.25;
uniform float lensflareIntensity : 1;
varying vec2 v_Texcoord;
@import clay.util.srgb
vec3 ACESToneMapping(vec3 color)
{
 const float A = 2.51;
 const float B = 0.03;
 const float C = 2.43;
 const float D = 0.59;
 const float E = 0.14;
 return (color * (A * color + B)) / (color * (C * color + D) + E);
}
float eyeAdaption(float fLum)
{
 return mix(0.2, fLum, 0.5);
}
#ifdef LUT_ENABLED
vec3 lutTransform(vec3 color) {
 float blueColor = color.b * 63.0;
 vec2 quad1;
 quad1.y = floor(floor(blueColor) / 8.0);
 quad1.x = floor(blueColor) - (quad1.y * 8.0);
 vec2 quad2;
 quad2.y = floor(ceil(blueColor) / 8.0);
 quad2.x = ceil(blueColor) - (quad2.y * 8.0);
 vec2 texPos1;
 texPos1.x = (quad1.x * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * color.r);
 texPos1.y = (quad1.y * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * color.g);
 vec2 texPos2;
 texPos2.x = (quad2.x * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * color.r);
 texPos2.y = (quad2.y * 0.125) + 0.5/512.0 + ((0.125 - 1.0/512.0) * color.g);
 vec4 newColor1 = texture2D(lut, texPos1);
 vec4 newColor2 = texture2D(lut, texPos2);
 vec4 newColor = mix(newColor1, newColor2, fract(blueColor));
 return newColor.rgb;
}
#endif
@import clay.util.rgbm
void main()
{
 vec4 texel = vec4(0.0);
 vec4 originalTexel = vec4(0.0);
#ifdef TEXTURE_ENABLED
 texel = decodeHDR(texture2D(texture, v_Texcoord));
 originalTexel = texel;
#endif
#ifdef BLOOM_ENABLED
 vec4 bloomTexel = decodeHDR(texture2D(bloom, v_Texcoord));
 texel.rgb += bloomTexel.rgb * bloomIntensity;
 texel.a += bloomTexel.a * bloomIntensity;
#endif
#ifdef LENSFLARE_ENABLED
 texel += decodeHDR(texture2D(lensflare, v_Texcoord)) * texture2D(lensdirt, v_Texcoord) * lensflareIntensity;
#endif
 texel.a = min(texel.a, 1.0);
#ifdef LUM_ENABLED
 float fLum = texture2D(lum, vec2(0.5, 0.5)).r;
 float adaptedLumDest = 3.0 / (max(0.1, 1.0 + 10.0*eyeAdaption(fLum)));
 float exposureBias = adaptedLumDest * exposure;
#else
 float exposureBias = exposure;
#endif
#ifdef TONEMAPPING
 texel.rgb *= exposureBias;
 texel.rgb = ACESToneMapping(texel.rgb);
#endif
 texel = linearTosRGB(texel);
#ifdef LUT_ENABLED
 texel.rgb = lutTransform(clamp(texel.rgb,vec3(0.0),vec3(1.0)));
#endif
#ifdef COLOR_CORRECTION
 texel.rgb = clamp(texel.rgb + vec3(brightness), 0.0, 1.0);
 texel.rgb = clamp((texel.rgb - vec3(0.5))*contrast+vec3(0.5), 0.0, 1.0);
 float lum = dot(texel.rgb, vec3(0.2125, 0.7154, 0.0721));
 texel.rgb = mix(vec3(lum), texel.rgb, saturation);
#endif
#ifdef VIGNETTE
 vec2 uv = (v_Texcoord - vec2(0.5)) * vec2(vignetteOffset);
 texel.rgb = mix(texel.rgb, vec3(1.0 - vignetteDarkness), dot(uv, uv));
#endif
 gl_FragColor = encodeHDR(texel);
#ifdef DEBUG
 #if DEBUG == 1
 gl_FragColor = encodeHDR(decodeHDR(texture2D(texture, v_Texcoord)));
 #elif DEBUG == 2
 gl_FragColor = encodeHDR(decodeHDR(texture2D(bloom, v_Texcoord)) * bloomIntensity);
 #elif DEBUG == 3
 gl_FragColor = encodeHDR(decodeHDR(texture2D(lensflare, v_Texcoord) * lensflareIntensity));
 #endif
#endif
 if (originalTexel.a <= 0.01 && gl_FragColor.a > 1e-5) {
 gl_FragColor.a = dot(gl_FragColor.rgb, vec3(0.2125, 0.7154, 0.0721));
 }
#ifdef PREMULTIPLY_ALPHA
 gl_FragColor.rgb *= gl_FragColor.a;
#endif
}
@end`,Yh=`@export clay.compositor.lensflare
#define SAMPLE_NUMBER 8
uniform sampler2D texture;
uniform sampler2D lenscolor;
uniform vec2 textureSize : [512, 512];
uniform float dispersal : 0.3;
uniform float haloWidth : 0.4;
uniform float distortion : 1.0;
varying vec2 v_Texcoord;
@import clay.util.rgbm
vec4 textureDistorted(
 in vec2 texcoord,
 in vec2 direction,
 in vec3 distortion
) {
 return vec4(
 decodeHDR(texture2D(texture, texcoord + direction * distortion.r)).r,
 decodeHDR(texture2D(texture, texcoord + direction * distortion.g)).g,
 decodeHDR(texture2D(texture, texcoord + direction * distortion.b)).b,
 1.0
 );
}
void main()
{
 vec2 texcoord = -v_Texcoord + vec2(1.0); vec2 textureOffset = 1.0 / textureSize;
 vec2 ghostVec = (vec2(0.5) - texcoord) * dispersal;
 vec2 haloVec = normalize(ghostVec) * haloWidth;
 vec3 distortion = vec3(-textureOffset.x * distortion, 0.0, textureOffset.x * distortion);
 vec4 result = vec4(0.0);
 for (int i = 0; i < SAMPLE_NUMBER; i++)
 {
 vec2 offset = fract(texcoord + ghostVec * float(i));
 float weight = length(vec2(0.5) - offset) / length(vec2(0.5));
 weight = pow(1.0 - weight, 10.0);
 result += textureDistorted(offset, normalize(ghostVec), distortion) * weight;
 }
 result *= texture2D(lenscolor, vec2(length(vec2(0.5) - texcoord)) / length(vec2(0.5)));
 float weight = length(vec2(0.5) - fract(texcoord + haloVec)) / length(vec2(0.5));
 weight = pow(1.0 - weight, 10.0);
 vec2 offset = fract(texcoord + haloVec);
 result += textureDistorted(offset, normalize(ghostVec), distortion) * weight;
 gl_FragColor = result;
}
@end`,po=`@export clay.compositor.blend
#define SHADER_NAME blend
#ifdef TEXTURE1_ENABLED
uniform sampler2D texture1;
uniform float weight1 : 1.0;
#endif
#ifdef TEXTURE2_ENABLED
uniform sampler2D texture2;
uniform float weight2 : 1.0;
#endif
#ifdef TEXTURE3_ENABLED
uniform sampler2D texture3;
uniform float weight3 : 1.0;
#endif
#ifdef TEXTURE4_ENABLED
uniform sampler2D texture4;
uniform float weight4 : 1.0;
#endif
#ifdef TEXTURE5_ENABLED
uniform sampler2D texture5;
uniform float weight5 : 1.0;
#endif
#ifdef TEXTURE6_ENABLED
uniform sampler2D texture6;
uniform float weight6 : 1.0;
#endif
varying vec2 v_Texcoord;
@import clay.util.rgbm
void main()
{
 vec4 tex = vec4(0.0);
#ifdef TEXTURE1_ENABLED
 tex += decodeHDR(texture2D(texture1, v_Texcoord)) * weight1;
#endif
#ifdef TEXTURE2_ENABLED
 tex += decodeHDR(texture2D(texture2, v_Texcoord)) * weight2;
#endif
#ifdef TEXTURE3_ENABLED
 tex += decodeHDR(texture2D(texture3, v_Texcoord)) * weight3;
#endif
#ifdef TEXTURE4_ENABLED
 tex += decodeHDR(texture2D(texture4, v_Texcoord)) * weight4;
#endif
#ifdef TEXTURE5_ENABLED
 tex += decodeHDR(texture2D(texture5, v_Texcoord)) * weight5;
#endif
#ifdef TEXTURE6_ENABLED
 tex += decodeHDR(texture2D(texture6, v_Texcoord)) * weight6;
#endif
 gl_FragColor = encodeHDR(tex);
}
@end`,mo=`@export clay.compositor.fxaa
uniform sampler2D texture;
uniform vec4 viewport : VIEWPORT;
varying vec2 v_Texcoord;
#define FXAA_REDUCE_MIN (1.0/128.0)
#define FXAA_REDUCE_MUL (1.0/8.0)
#define FXAA_SPAN_MAX 8.0
@import clay.util.rgbm
void main()
{
 vec2 resolution = 1.0 / viewport.zw;
 vec3 rgbNW = decodeHDR( texture2D( texture, ( gl_FragCoord.xy + vec2( -1.0, -1.0 ) ) * resolution ) ).xyz;
 vec3 rgbNE = decodeHDR( texture2D( texture, ( gl_FragCoord.xy + vec2( 1.0, -1.0 ) ) * resolution ) ).xyz;
 vec3 rgbSW = decodeHDR( texture2D( texture, ( gl_FragCoord.xy + vec2( -1.0, 1.0 ) ) * resolution ) ).xyz;
 vec3 rgbSE = decodeHDR( texture2D( texture, ( gl_FragCoord.xy + vec2( 1.0, 1.0 ) ) * resolution ) ).xyz;
 vec4 rgbaM = decodeHDR( texture2D( texture, gl_FragCoord.xy * resolution ) );
 vec3 rgbM = rgbaM.xyz;
 float opacity = rgbaM.w;
 vec3 luma = vec3( 0.299, 0.587, 0.114 );
 float lumaNW = dot( rgbNW, luma );
 float lumaNE = dot( rgbNE, luma );
 float lumaSW = dot( rgbSW, luma );
 float lumaSE = dot( rgbSE, luma );
 float lumaM = dot( rgbM, luma );
 float lumaMin = min( lumaM, min( min( lumaNW, lumaNE ), min( lumaSW, lumaSE ) ) );
 float lumaMax = max( lumaM, max( max( lumaNW, lumaNE) , max( lumaSW, lumaSE ) ) );
 vec2 dir;
 dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
 dir.y = ((lumaNW + lumaSW) - (lumaNE + lumaSE));
 float dirReduce = max( ( lumaNW + lumaNE + lumaSW + lumaSE ) * ( 0.25 * FXAA_REDUCE_MUL ), FXAA_REDUCE_MIN );
 float rcpDirMin = 1.0 / ( min( abs( dir.x ), abs( dir.y ) ) + dirReduce );
 dir = min( vec2( FXAA_SPAN_MAX, FXAA_SPAN_MAX),
 max( vec2(-FXAA_SPAN_MAX, -FXAA_SPAN_MAX),
 dir * rcpDirMin)) * resolution;
 vec3 rgbA = decodeHDR( texture2D( texture, gl_FragCoord.xy * resolution + dir * ( 1.0 / 3.0 - 0.5 ) ) ).xyz;
 rgbA += decodeHDR( texture2D( texture, gl_FragCoord.xy * resolution + dir * ( 2.0 / 3.0 - 0.5 ) ) ).xyz;
 rgbA *= 0.5;
 vec3 rgbB = decodeHDR( texture2D( texture, gl_FragCoord.xy * resolution + dir * -0.5 ) ).xyz;
 rgbB += decodeHDR( texture2D( texture, gl_FragCoord.xy * resolution + dir * 0.5 ) ).xyz;
 rgbB *= 0.25;
 rgbB += rgbA * 0.5;
 float lumaB = dot( rgbB, luma );
 if ( ( lumaB < lumaMin ) || ( lumaB > lumaMax ) )
 {
 gl_FragColor = vec4( rgbA, opacity );
 }
 else {
 gl_FragColor = vec4( rgbB, opacity );
 }
}
@end`;function Kh(t){t.import(jh),t.import(oo),t.import(qh),t.import(so),t.import(Zh),t.import(uo),t.import(lo),t.import(ho),t.import(co),t.import(fo),t.import(Yh),t.import(po),t.import(mo)}Kh(U);var Qh=/^#source\((.*?)\)/;function Jh(t,e){var r=new Vh;e=e||{};var i={textures:{},parameters:{}},a=function(s,u){for(var l=0;l<t.nodes.length;l++){var h=t.nodes[l],c=$h(h,i,e);c&&r.addNode(c)}};for(var n in t.parameters){var o=t.parameters[n];i.parameters[n]=sa(o)}return rc(t,i,e,function(s){i.textures=s,a()}),r}function $h(t,e,r){var i=t.type||"filter",a,n,o;if(i==="filter"){var s=t.shader.trim(),u=Qh.exec(s);if(u?a=U.source(u[1].trim()):s.charAt(0)==="#"&&(a=e.shaders[s.substr(1)]),a||(a=s),!a)return}if(t.inputs){n={};for(var l in t.inputs)typeof t.inputs[l]=="string"?n[l]=t.inputs[l]:n[l]={node:t.inputs[l].node,pin:t.inputs[l].pin}}if(t.outputs){o={};for(var l in t.outputs){var h=t.outputs[l];o[l]={},h.attachment!=null&&(o[l].attachment=h.attachment),h.keepLastFrame!=null&&(o[l].keepLastFrame=h.keepLastFrame),h.outputLastFrame!=null&&(o[l].outputLastFrame=h.outputLastFrame),h.parameters&&(o[l].parameters=sa(h.parameters))}}var c;if(i==="scene"?c=new Gh({name:t.name,scene:r.scene,camera:r.camera,outputs:o}):i==="texture"?c=new Wh({name:t.name,outputs:o}):c=new Xh({name:t.name,shader:a,inputs:n,outputs:o}),c){if(t.parameters)for(var l in t.parameters){var d=t.parameters[l];typeof d=="string"?(d=d.trim(),d.charAt(0)==="#"?d=e.textures[d.substr(1)]:c.on("beforerender",ic(l,_o(d)))):typeof d=="function"&&c.on("beforerender",d),c.setParameter(l,d)}if(t.defines&&c.pass)for(var l in t.defines){var d=t.defines[l];c.pass.material.define("fragment",l,d)}}return c}function tc(t,e){return t}function ec(t,e){return e}function sa(t){var e={};if(!t)return e;["type","minFilter","magFilter","wrapS","wrapT","flipY","useMipmap"].forEach(function(i){var a=t[i];a!=null&&(typeof a=="string"&&(a=R[a]),e[i]=a)});var r=t.scale||1;return["width","height"].forEach(function(i){if(t[i]!=null){var a=t[i];typeof a=="string"?(a=a.trim(),e[i]=ac(i,_o(a),r)):e[i]=a}}),e.width||(e.width=tc),e.height||(e.height=ec),t.useMipmap!=null&&(e.useMipmap=t.useMipmap),e}function rc(t,e,r,i){if(!t.textures){i({});return}var a={},n=0,o=!1,s=r.textureRootPath;ct.each(t.textures,function(u,l){var h,c=u.path,d=sa(u.parameters);if(Array.isArray(c)&&c.length===6)s&&(c=c.map(function(f){return ct.relative2absolute(f,s)})),h=new De(d);else if(typeof c=="string")s&&(c=ct.relative2absolute(c,s)),h=new K(d);else return;h.load(c),n++,h.once("success",function(){a[l]=h,n--,n===0&&(i(a),o=!0)})}),n===0&&!o&&i(a)}function ic(t,e){return function(r){var i=r.getDevicePixelRatio(),a=r.getWidth(),n=r.getHeight(),o=e(a,n,i);this.setParameter(t,o)}}function ac(t,e,r){return r=r||1,function(i){var a=i.getDevicePixelRatio(),n=i.getWidth()*r,o=i.getHeight()*r;return e(n,o,a)}}function _o(t){var e=/^expr\((.*)\)$/.exec(t);if(e)try{var r=new Function("width","height","dpr","return "+e[1]);return r(1,1),r}catch{throw new Error("Invalid expression.")}}function Ze(t,e){for(var r=0,i=1/e,a=t;a>0;)r=r+i*(a%e),a=Math.floor(a/e),i=i/e;return r}const nc=`@export ecgl.ssao.estimate

uniform sampler2D depthTex;

uniform sampler2D normalTex;

uniform sampler2D noiseTex;

uniform vec2 depthTexSize;

uniform vec2 noiseTexSize;

uniform mat4 projection;

uniform mat4 projectionInv;

uniform mat4 viewInverseTranspose;

uniform vec3 kernel[KERNEL_SIZE];

uniform float radius : 1;

uniform float power : 1;

uniform float bias: 1e-2;

uniform float intensity: 1.0;

varying vec2 v_Texcoord;

float ssaoEstimator(in vec3 originPos, in mat3 kernelBasis) {
 float occlusion = 0.0;

 for (int i = 0; i < KERNEL_SIZE; i++) {
 vec3 samplePos = kernel[i];
#ifdef NORMALTEX_ENABLED
 samplePos = kernelBasis * samplePos;
#endif
 samplePos = samplePos * radius + originPos;

 vec4 texCoord = projection * vec4(samplePos, 1.0);
 texCoord.xy /= texCoord.w;

 vec4 depthTexel = texture2D(depthTex, texCoord.xy * 0.5 + 0.5);

 float sampleDepth = depthTexel.r * 2.0 - 1.0;
 if (projection[3][3] == 0.0) {
 sampleDepth = projection[3][2] / (sampleDepth * projection[2][3] - projection[2][2]);
 }
 else {
 sampleDepth = (sampleDepth - projection[3][2]) / projection[2][2];
 }
 
 float rangeCheck = smoothstep(0.0, 1.0, radius / abs(originPos.z - sampleDepth));
 occlusion += rangeCheck * step(samplePos.z, sampleDepth - bias);
 }
#ifdef NORMALTEX_ENABLED
 occlusion = 1.0 - occlusion / float(KERNEL_SIZE);
#else
 occlusion = 1.0 - clamp((occlusion / float(KERNEL_SIZE) - 0.6) * 2.5, 0.0, 1.0);
#endif
 return pow(occlusion, power);
}

void main()
{

 vec4 depthTexel = texture2D(depthTex, v_Texcoord);

#ifdef NORMALTEX_ENABLED
 vec4 tex = texture2D(normalTex, v_Texcoord);
 if (dot(tex.rgb, tex.rgb) == 0.0) {
 gl_FragColor = vec4(1.0);
 return;
 }
 vec3 N = tex.rgb * 2.0 - 1.0;
 N = (viewInverseTranspose * vec4(N, 0.0)).xyz;

 vec2 noiseTexCoord = depthTexSize / vec2(noiseTexSize) * v_Texcoord;
 vec3 rvec = texture2D(noiseTex, noiseTexCoord).rgb * 2.0 - 1.0;
 vec3 T = normalize(rvec - N * dot(rvec, N));
 vec3 BT = normalize(cross(N, T));
 mat3 kernelBasis = mat3(T, BT, N);
#else
 if (depthTexel.r > 0.99999) {
 gl_FragColor = vec4(1.0);
 return;
 }
 mat3 kernelBasis;
#endif

 float z = depthTexel.r * 2.0 - 1.0;

 vec4 projectedPos = vec4(v_Texcoord * 2.0 - 1.0, z, 1.0);
 vec4 p4 = projectionInv * projectedPos;

 vec3 position = p4.xyz / p4.w;

 float ao = ssaoEstimator(position, kernelBasis);
 ao = clamp(1.0 - (1.0 - ao) * intensity, 0.0, 1.0);
 gl_FragColor = vec4(vec3(ao), 1.0);
}

@end


@export ecgl.ssao.blur
#define SHADER_NAME SSAO_BLUR

uniform sampler2D ssaoTexture;

#ifdef NORMALTEX_ENABLED
uniform sampler2D normalTex;
#endif

varying vec2 v_Texcoord;

uniform vec2 textureSize;
uniform float blurSize : 1.0;

uniform int direction: 0.0;

#ifdef DEPTHTEX_ENABLED
uniform sampler2D depthTex;
uniform mat4 projection;
uniform float depthRange : 0.5;

float getLinearDepth(vec2 coord)
{
 float depth = texture2D(depthTex, coord).r * 2.0 - 1.0;
 return projection[3][2] / (depth * projection[2][3] - projection[2][2]);
}
#endif

void main()
{
 float kernel[5];
 kernel[0] = 0.122581;
 kernel[1] = 0.233062;
 kernel[2] = 0.288713;
 kernel[3] = 0.233062;
 kernel[4] = 0.122581;

 vec2 off = vec2(0.0);
 if (direction == 0) {
 off[0] = blurSize / textureSize.x;
 }
 else {
 off[1] = blurSize / textureSize.y;
 }

 vec2 coord = v_Texcoord;

 float sum = 0.0;
 float weightAll = 0.0;

#ifdef NORMALTEX_ENABLED
 vec3 centerNormal = texture2D(normalTex, v_Texcoord).rgb * 2.0 - 1.0;
#endif
#if defined(DEPTHTEX_ENABLED)
 float centerDepth = getLinearDepth(v_Texcoord);
#endif

 for (int i = 0; i < 5; i++) {
 vec2 coord = clamp(v_Texcoord + vec2(float(i) - 2.0) * off, vec2(0.0), vec2(1.0));

 float w = kernel[i];
#ifdef NORMALTEX_ENABLED
 vec3 normal = texture2D(normalTex, coord).rgb * 2.0 - 1.0;
 w *= clamp(dot(normal, centerNormal), 0.0, 1.0);
#endif
#ifdef DEPTHTEX_ENABLED
 float d = getLinearDepth(coord);
 w *= (1.0 - smoothstep(abs(centerDepth - d) / depthRange, 0.0, 1.0));
#endif

 weightAll += w;
 sum += texture2D(ssaoTexture, coord).r * w;
 }

 gl_FragColor = vec4(vec3(sum / weightAll), 1.0);
}

@end
`;U.import(nc);function go(t){for(var e=new Uint8Array(t*t*4),r=0,i=new S,a=0;a<t;a++)for(var n=0;n<t;n++)i.set(Math.random()*2-1,Math.random()*2-1,0).normalize(),e[r++]=(i.x*.5+.5)*255,e[r++]=(i.y*.5+.5)*255,e[r++]=0,e[r++]=255;return e}function vn(t){return new K({pixels:go(t),wrapS:R.REPEAT,wrapT:R.REPEAT,width:t,height:t})}function oc(t,e,r){var i=new Float32Array(t*3);e=e||0;for(var a=0;a<t;a++){var n=Ze(a+e,2)*(r?1:2)*Math.PI,o=Ze(a+e,3)*Math.PI,s=Math.random(),u=Math.cos(n)*Math.sin(o)*s,l=Math.cos(o)*s,h=Math.sin(n)*Math.sin(o)*s;i[a*3]=u,i[a*3+1]=l,i[a*3+2]=h}return i}function le(t){t=t||{},this._ssaoPass=new Dt({fragment:U.source("ecgl.ssao.estimate")}),this._blurPass=new Dt({fragment:U.source("ecgl.ssao.blur")}),this._framebuffer=new mt({depthBuffer:!1}),this._ssaoTexture=new K,this._blurTexture=new K,this._blurTexture2=new K,this._depthTex=t.depthTexture,this._normalTex=t.normalTexture,this.setNoiseSize(4),this.setKernelSize(t.kernelSize||12),t.radius!=null&&this.setParameter("radius",t.radius),t.power!=null&&this.setParameter("power",t.power),this._normalTex||(this._ssaoPass.material.disableTexture("normalTex"),this._blurPass.material.disableTexture("normalTex")),this._depthTex||this._blurPass.material.disableTexture("depthTex"),this._blurPass.material.setUniform("normalTex",this._normalTex),this._blurPass.material.setUniform("depthTex",this._depthTex)}le.prototype.setDepthTexture=function(t){this._depthTex=t};le.prototype.setNormalTexture=function(t){this._normalTex=t,this._ssaoPass.material[t?"enableTexture":"disableTexture"]("normalTex"),this.setKernelSize(this._kernelSize)};le.prototype.update=function(t,e,r){var i=t.getWidth(),a=t.getHeight(),n=this._ssaoPass,o=this._blurPass;n.setUniform("kernel",this._kernels[r%this._kernels.length]),n.setUniform("depthTex",this._depthTex),this._normalTex!=null&&n.setUniform("normalTex",this._normalTex),n.setUniform("depthTexSize",[this._depthTex.width,this._depthTex.height]);var s=new I;I.transpose(s,e.worldTransform),n.setUniform("projection",e.projectionMatrix.array),n.setUniform("projectionInv",e.invProjectionMatrix.array),n.setUniform("viewInverseTranspose",s.array);var u=this._ssaoTexture,l=this._blurTexture,h=this._blurTexture2;u.width=i/2,u.height=a/2,l.width=i,l.height=a,h.width=i,h.height=a,this._framebuffer.attach(u),this._framebuffer.bind(t),t.gl.clearColor(1,1,1,1),t.gl.clear(t.gl.COLOR_BUFFER_BIT),n.render(t),o.setUniform("textureSize",[i/2,a/2]),o.setUniform("projection",e.projectionMatrix.array),this._framebuffer.attach(l),o.setUniform("direction",0),o.setUniform("ssaoTexture",u),o.render(t),this._framebuffer.attach(h),o.setUniform("textureSize",[i,a]),o.setUniform("direction",1),o.setUniform("ssaoTexture",l),o.render(t),this._framebuffer.unbind(t);var c=t.clearColor;t.gl.clearColor(c[0],c[1],c[2],c[3])};le.prototype.getTargetTexture=function(){return this._blurTexture2};le.prototype.setParameter=function(t,e){t==="noiseTexSize"?this.setNoiseSize(e):t==="kernelSize"?this.setKernelSize(e):t==="intensity"?this._ssaoPass.material.set("intensity",e):this._ssaoPass.setUniform(t,e)};le.prototype.setKernelSize=function(t){this._kernelSize=t,this._ssaoPass.material.define("fragment","KERNEL_SIZE",t),this._kernels=this._kernels||[];for(var e=0;e<30;e++)this._kernels[e]=oc(t,e*t,!!this._normalTex)};le.prototype.setNoiseSize=function(t){var e=this._ssaoPass.getUniform("noiseTex");e?(e.data=go(t),e.width=e.height=t,e.dirty()):(e=vn(t),this._ssaoPass.setUniform("noiseTex",vn(t))),this._ssaoPass.setUniform("noiseTexSize",[t,t])};le.prototype.dispose=function(t){this._blurTexture.dispose(t),this._ssaoTexture.dispose(t),this._blurTexture2.dispose(t)};const sc=`@export ecgl.ssr.main

#define SHADER_NAME SSR
#define MAX_ITERATION 20;
#define SAMPLE_PER_FRAME 5;
#define TOTAL_SAMPLES 128;

uniform sampler2D sourceTexture;
uniform sampler2D gBufferTexture1;
uniform sampler2D gBufferTexture2;
uniform sampler2D gBufferTexture3;
uniform samplerCube specularCubemap;
uniform float specularIntensity: 1;

uniform mat4 projection;
uniform mat4 projectionInv;
uniform mat4 toViewSpace;
uniform mat4 toWorldSpace;

uniform float maxRayDistance: 200;

uniform float pixelStride: 16;
uniform float pixelStrideZCutoff: 50; 
uniform float screenEdgeFadeStart: 0.9; 
uniform float eyeFadeStart : 0.2; uniform float eyeFadeEnd: 0.8; 
uniform float minGlossiness: 0.2; uniform float zThicknessThreshold: 1;

uniform float nearZ;
uniform vec2 viewportSize : VIEWPORT_SIZE;

uniform float jitterOffset: 0;

varying vec2 v_Texcoord;

#ifdef DEPTH_DECODE
@import clay.util.decode_float
#endif

#ifdef PHYSICALLY_CORRECT
uniform sampler2D normalDistribution;
uniform float sampleOffset: 0;
uniform vec2 normalDistributionSize;

vec3 transformNormal(vec3 H, vec3 N) {
 vec3 upVector = N.y > 0.999 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
 vec3 tangentX = normalize(cross(N, upVector));
 vec3 tangentZ = cross(N, tangentX);
 return normalize(tangentX * H.x + N * H.y + tangentZ * H.z);
}
vec3 importanceSampleNormalGGX(float i, float roughness, vec3 N) {
 float p = fract((i + sampleOffset) / float(TOTAL_SAMPLES));
 vec3 H = texture2D(normalDistribution,vec2(roughness, p)).rgb;
 return transformNormal(H, N);
}
float G_Smith(float g, float ndv, float ndl) {
 float roughness = 1.0 - g;
 float k = roughness * roughness / 2.0;
 float G1V = ndv / (ndv * (1.0 - k) + k);
 float G1L = ndl / (ndl * (1.0 - k) + k);
 return G1L * G1V;
}
vec3 F_Schlick(float ndv, vec3 spec) {
 return spec + (1.0 - spec) * pow(1.0 - ndv, 5.0);
}
#endif

float fetchDepth(sampler2D depthTexture, vec2 uv)
{
 vec4 depthTexel = texture2D(depthTexture, uv);
 return depthTexel.r * 2.0 - 1.0;
}

float linearDepth(float depth)
{
 if (projection[3][3] == 0.0) {
 return projection[3][2] / (depth * projection[2][3] - projection[2][2]);
 }
 else {
 return (depth - projection[3][2]) / projection[2][2];
 }
}

bool rayIntersectDepth(float rayZNear, float rayZFar, vec2 hitPixel)
{
 if (rayZFar > rayZNear)
 {
 float t = rayZFar; rayZFar = rayZNear; rayZNear = t;
 }
 float cameraZ = linearDepth(fetchDepth(gBufferTexture2, hitPixel));
 return rayZFar <= cameraZ && rayZNear >= cameraZ - zThicknessThreshold;
}


bool traceScreenSpaceRay(
 vec3 rayOrigin, vec3 rayDir, float jitter,
 out vec2 hitPixel, out vec3 hitPoint, out float iterationCount
)
{
 float rayLength = ((rayOrigin.z + rayDir.z * maxRayDistance) > -nearZ)
 ? (-nearZ - rayOrigin.z) / rayDir.z : maxRayDistance;

 vec3 rayEnd = rayOrigin + rayDir * rayLength;

 vec4 H0 = projection * vec4(rayOrigin, 1.0);
 vec4 H1 = projection * vec4(rayEnd, 1.0);

 float k0 = 1.0 / H0.w, k1 = 1.0 / H1.w;

 vec3 Q0 = rayOrigin * k0, Q1 = rayEnd * k1;

 vec2 P0 = (H0.xy * k0 * 0.5 + 0.5) * viewportSize;
 vec2 P1 = (H1.xy * k1 * 0.5 + 0.5) * viewportSize;

 P1 += dot(P1 - P0, P1 - P0) < 0.0001 ? 0.01 : 0.0;
 vec2 delta = P1 - P0;

 bool permute = false;
 if (abs(delta.x) < abs(delta.y)) {
 permute = true;
 delta = delta.yx;
 P0 = P0.yx;
 P1 = P1.yx;
 }
 float stepDir = sign(delta.x);
 float invdx = stepDir / delta.x;

 vec3 dQ = (Q1 - Q0) * invdx;
 float dk = (k1 - k0) * invdx;

 vec2 dP = vec2(stepDir, delta.y * invdx);

 float strideScaler = 1.0 - min(1.0, -rayOrigin.z / pixelStrideZCutoff);
 float pixStride = 1.0 + strideScaler * pixelStride;

 dP *= pixStride; dQ *= pixStride; dk *= pixStride;

 vec4 pqk = vec4(P0, Q0.z, k0);
 vec4 dPQK = vec4(dP, dQ.z, dk);

 pqk += dPQK * jitter;
 float rayZFar = (dPQK.z * 0.5 + pqk.z) / (dPQK.w * 0.5 + pqk.w);
 float rayZNear;

 bool intersect = false;

 vec2 texelSize = 1.0 / viewportSize;

 iterationCount = 0.0;

 for (int i = 0; i < MAX_ITERATION; i++)
 {
 pqk += dPQK;

 rayZNear = rayZFar;
 rayZFar = (dPQK.z * 0.5 + pqk.z) / (dPQK.w * 0.5 + pqk.w);

 hitPixel = permute ? pqk.yx : pqk.xy;
 hitPixel *= texelSize;

 intersect = rayIntersectDepth(rayZNear, rayZFar, hitPixel);

 iterationCount += 1.0;

 dPQK *= 1.2;

 if (intersect) {
 break;
 }
 }

 Q0.xy += dQ.xy * iterationCount;
 Q0.z = pqk.z;
 hitPoint = Q0 / pqk.w;

 return intersect;
}

float calculateAlpha(
 float iterationCount, float reflectivity,
 vec2 hitPixel, vec3 hitPoint, float dist, vec3 rayDir
)
{
 float alpha = clamp(reflectivity, 0.0, 1.0);
 alpha *= 1.0 - (iterationCount / float(MAX_ITERATION));
 vec2 hitPixelNDC = hitPixel * 2.0 - 1.0;
 float maxDimension = min(1.0, max(abs(hitPixelNDC.x), abs(hitPixelNDC.y)));
 alpha *= 1.0 - max(0.0, maxDimension - screenEdgeFadeStart) / (1.0 - screenEdgeFadeStart);

 float _eyeFadeStart = eyeFadeStart;
 float _eyeFadeEnd = eyeFadeEnd;
 if (_eyeFadeStart > _eyeFadeEnd) {
 float tmp = _eyeFadeEnd;
 _eyeFadeEnd = _eyeFadeStart;
 _eyeFadeStart = tmp;
 }

 float eyeDir = clamp(rayDir.z, _eyeFadeStart, _eyeFadeEnd);
 alpha *= 1.0 - (eyeDir - _eyeFadeStart) / (_eyeFadeEnd - _eyeFadeStart);

 alpha *= 1.0 - clamp(dist / maxRayDistance, 0.0, 1.0);

 return alpha;
}

@import clay.util.rand

@import clay.util.rgbm

void main()
{
 vec4 normalAndGloss = texture2D(gBufferTexture1, v_Texcoord);

 if (dot(normalAndGloss.rgb, vec3(1.0)) == 0.0) {
 discard;
 }

 float g = normalAndGloss.a;
#if !defined(PHYSICALLY_CORRECT)
 if (g <= minGlossiness) {
 discard;
 }
#endif

 float reflectivity = (g - minGlossiness) / (1.0 - minGlossiness);

 vec3 N = normalize(normalAndGloss.rgb * 2.0 - 1.0);
 N = normalize((toViewSpace * vec4(N, 0.0)).xyz);

 vec4 projectedPos = vec4(v_Texcoord * 2.0 - 1.0, fetchDepth(gBufferTexture2, v_Texcoord), 1.0);
 vec4 pos = projectionInv * projectedPos;
 vec3 rayOrigin = pos.xyz / pos.w;
 vec3 V = -normalize(rayOrigin);

 float ndv = clamp(dot(N, V), 0.0, 1.0);
 float iterationCount;
 float jitter = rand(fract(v_Texcoord + jitterOffset));

#ifdef PHYSICALLY_CORRECT
 vec4 color = vec4(vec3(0.0), 1.0);
 vec4 albedoMetalness = texture2D(gBufferTexture3, v_Texcoord);
 vec3 albedo = albedoMetalness.rgb;
 float m = albedoMetalness.a;
 vec3 diffuseColor = albedo * (1.0 - m);
 vec3 spec = mix(vec3(0.04), albedo, m);

 float jitter2 = rand(fract(v_Texcoord)) * float(TOTAL_SAMPLES);

 for (int i = 0; i < SAMPLE_PER_FRAME; i++) {
 vec3 H = importanceSampleNormalGGX(float(i) + jitter2, 1.0 - g, N);
 vec3 rayDir = normalize(reflect(-V, H));
#else
 vec3 rayDir = normalize(reflect(-V, N));
#endif
 vec2 hitPixel;
 vec3 hitPoint;

 bool intersect = traceScreenSpaceRay(rayOrigin, rayDir, jitter, hitPixel, hitPoint, iterationCount);

 float dist = distance(rayOrigin, hitPoint);

 vec3 hitNormal = texture2D(gBufferTexture1, hitPixel).rgb * 2.0 - 1.0;
 hitNormal = normalize((toViewSpace * vec4(hitNormal, 0.0)).xyz);
#ifdef PHYSICALLY_CORRECT
 float ndl = clamp(dot(N, rayDir), 0.0, 1.0);
 float vdh = clamp(dot(V, H), 0.0, 1.0);
 float ndh = clamp(dot(N, H), 0.0, 1.0);
 vec3 litTexel = vec3(0.0);
 if (dot(hitNormal, rayDir) < 0.0 && intersect) {
 litTexel = texture2D(sourceTexture, hitPixel).rgb;
 litTexel *= pow(clamp(1.0 - dist / 200.0, 0.0, 1.0), 3.0);

 }
 else {
 #ifdef SPECULARCUBEMAP_ENABLED
 vec3 rayDirW = normalize(toWorldSpace * vec4(rayDir, 0.0)).rgb;
 litTexel = RGBMDecode(textureCubeLodEXT(specularCubemap, rayDirW, 0.0), 8.12).rgb * specularIntensity;
#endif
 }
 color.rgb += ndl * litTexel * (
 F_Schlick(ndl, spec) * G_Smith(g, ndv, ndl) * vdh / (ndh * ndv + 0.001)
 );
 }
 color.rgb /= float(SAMPLE_PER_FRAME);
#else
 #if !defined(SPECULARCUBEMAP_ENABLED)
 if (dot(hitNormal, rayDir) >= 0.0) {
 discard;
 }
 if (!intersect) {
 discard;
 }
#endif
 float alpha = clamp(calculateAlpha(iterationCount, reflectivity, hitPixel, hitPoint, dist, rayDir), 0.0, 1.0);
 vec4 color = texture2D(sourceTexture, hitPixel);
 color.rgb *= alpha;

#ifdef SPECULARCUBEMAP_ENABLED
 vec3 rayDirW = normalize(toWorldSpace * vec4(rayDir, 0.0)).rgb;
 alpha = alpha * (intersect ? 1.0 : 0.0);
 float bias = (1.0 -g) * 5.0;
 color.rgb += (1.0 - alpha)
 * RGBMDecode(textureCubeLodEXT(specularCubemap, rayDirW, bias), 8.12).rgb
 * specularIntensity;
#endif

#endif

 gl_FragColor = encodeHDR(color);
}
@end

@export ecgl.ssr.blur

uniform sampler2D texture;
uniform sampler2D gBufferTexture1;
uniform sampler2D gBufferTexture2;
uniform mat4 projection;
uniform float depthRange : 0.05;

varying vec2 v_Texcoord;

uniform vec2 textureSize;
uniform float blurSize : 1.0;

#ifdef BLEND
 #ifdef SSAOTEX_ENABLED
uniform sampler2D ssaoTex;
 #endif
uniform sampler2D sourceTexture;
#endif

float getLinearDepth(vec2 coord)
{
 float depth = texture2D(gBufferTexture2, coord).r * 2.0 - 1.0;
 return projection[3][2] / (depth * projection[2][3] - projection[2][2]);
}

@import clay.util.rgbm


void main()
{
 @import clay.compositor.kernel.gaussian_9

 vec4 centerNTexel = texture2D(gBufferTexture1, v_Texcoord);
 float g = centerNTexel.a;
 float maxBlurSize = clamp(1.0 - g, 0.0, 1.0) * blurSize;
#ifdef VERTICAL
 vec2 off = vec2(0.0, maxBlurSize / textureSize.y);
#else
 vec2 off = vec2(maxBlurSize / textureSize.x, 0.0);
#endif

 vec2 coord = v_Texcoord;

 vec4 sum = vec4(0.0);
 float weightAll = 0.0;

 vec3 cN = centerNTexel.rgb * 2.0 - 1.0;
 float cD = getLinearDepth(v_Texcoord);
 for (int i = 0; i < 9; i++) {
 vec2 coord = clamp((float(i) - 4.0) * off + v_Texcoord, vec2(0.0), vec2(1.0));
 float w = gaussianKernel[i]
 * clamp(dot(cN, texture2D(gBufferTexture1, coord).rgb * 2.0 - 1.0), 0.0, 1.0);
 float d = getLinearDepth(coord);
 w *= (1.0 - smoothstep(abs(cD - d) / depthRange, 0.0, 1.0));

 weightAll += w;
 sum += decodeHDR(texture2D(texture, coord)) * w;
 }

#ifdef BLEND
 float aoFactor = 1.0;
 #ifdef SSAOTEX_ENABLED
 aoFactor = texture2D(ssaoTex, v_Texcoord).r;
 #endif
 gl_FragColor = encodeHDR(
 sum / weightAll * aoFactor + decodeHDR(texture2D(sourceTexture, v_Texcoord))
 );
#else
 gl_FragColor = encodeHDR(sum / weightAll);
#endif
}

@end`;U.import(sc);function he(t){t=t||{},this._ssrPass=new Dt({fragment:U.source("ecgl.ssr.main"),clearColor:[0,0,0,0]}),this._blurPass1=new Dt({fragment:U.source("ecgl.ssr.blur"),clearColor:[0,0,0,0]}),this._blurPass2=new Dt({fragment:U.source("ecgl.ssr.blur"),clearColor:[0,0,0,0]}),this._blendPass=new Dt({fragment:U.source("clay.compositor.blend")}),this._blendPass.material.disableTexturesAll(),this._blendPass.material.enableTexture(["texture1","texture2"]),this._ssrPass.setUniform("gBufferTexture1",t.normalTexture),this._ssrPass.setUniform("gBufferTexture2",t.depthTexture),this._blurPass1.setUniform("gBufferTexture1",t.normalTexture),this._blurPass1.setUniform("gBufferTexture2",t.depthTexture),this._blurPass2.setUniform("gBufferTexture1",t.normalTexture),this._blurPass2.setUniform("gBufferTexture2",t.depthTexture),this._blurPass2.material.define("fragment","VERTICAL"),this._blurPass2.material.define("fragment","BLEND"),this._ssrTexture=new K({type:R.HALF_FLOAT}),this._texture2=new K({type:R.HALF_FLOAT}),this._texture3=new K({type:R.HALF_FLOAT}),this._prevTexture=new K({type:R.HALF_FLOAT}),this._currentTexture=new K({type:R.HALF_FLOAT}),this._frameBuffer=new mt({depthBuffer:!1}),this._normalDistribution=null,this._totalSamples=256,this._samplePerFrame=4,this._ssrPass.material.define("fragment","SAMPLE_PER_FRAME",this._samplePerFrame),this._ssrPass.material.define("fragment","TOTAL_SAMPLES",this._totalSamples),this._downScale=1}he.prototype.setAmbientCubemap=function(t,e){this._ssrPass.material.set("specularCubemap",t),this._ssrPass.material.set("specularIntensity",e);var r=t&&e;this._ssrPass.material[r?"enableTexture":"disableTexture"]("specularCubemap")};he.prototype.update=function(t,e,r,i){var a=t.getWidth(),n=t.getHeight(),o=this._ssrTexture,s=this._texture2,u=this._texture3;o.width=this._prevTexture.width=this._currentTexture.width=a/this._downScale,o.height=this._prevTexture.height=this._currentTexture.height=n/this._downScale,s.width=u.width=a,s.height=u.height=n;var l=this._frameBuffer,h=this._ssrPass,c=this._blurPass1,d=this._blurPass2,f=this._blendPass,p=new I,m=new I;I.transpose(p,e.worldTransform),I.transpose(m,e.viewMatrix),h.setUniform("sourceTexture",r),h.setUniform("projection",e.projectionMatrix.array),h.setUniform("projectionInv",e.invProjectionMatrix.array),h.setUniform("toViewSpace",p.array),h.setUniform("toWorldSpace",m.array),h.setUniform("nearZ",e.near);var _=i/this._totalSamples*this._samplePerFrame;if(h.setUniform("jitterOffset",_),h.setUniform("sampleOffset",i*this._samplePerFrame),c.setUniform("textureSize",[o.width,o.height]),d.setUniform("textureSize",[a,n]),d.setUniform("sourceTexture",r),c.setUniform("projection",e.projectionMatrix.array),d.setUniform("projection",e.projectionMatrix.array),l.attach(o),l.bind(t),h.render(t),this._physicallyCorrect&&(l.attach(this._currentTexture),f.setUniform("texture1",this._prevTexture),f.setUniform("texture2",o),f.material.set({weight1:i>=1?.95:0,weight2:i>=1?.05:1}),f.render(t)),l.attach(s),c.setUniform("texture",this._physicallyCorrect?this._currentTexture:o),c.render(t),l.attach(u),d.setUniform("texture",s),d.render(t),l.unbind(t),this._physicallyCorrect){var g=this._prevTexture;this._prevTexture=this._currentTexture,this._currentTexture=g}};he.prototype.getTargetTexture=function(){return this._texture3};he.prototype.setParameter=function(t,e){t==="maxIteration"?this._ssrPass.material.define("fragment","MAX_ITERATION",e):this._ssrPass.setUniform(t,e)};he.prototype.setPhysicallyCorrect=function(t){t?(this._normalDistribution||(this._normalDistribution=$t.generateNormalDistribution(64,this._totalSamples)),this._ssrPass.material.define("fragment","PHYSICALLY_CORRECT"),this._ssrPass.material.set("normalDistribution",this._normalDistribution),this._ssrPass.material.set("normalDistributionSize",[64,this._totalSamples])):this._ssrPass.material.undefine("fragment","PHYSICALLY_CORRECT"),this._physicallyCorrect=t};he.prototype.setSSAOTexture=function(t){var e=this._blurPass2;t?(e.material.enableTexture("ssaoTex"),e.material.set("ssaoTex",t)):e.material.disableTexture("ssaoTex")};he.prototype.isFinished=function(t){return this._physicallyCorrect?t>this._totalSamples/this._samplePerFrame:!0};he.prototype.dispose=function(t){this._ssrTexture.dispose(t),this._texture2.dispose(t),this._texture3.dispose(t),this._prevTexture.dispose(t),this._currentTexture.dispose(t),this._frameBuffer.dispose(t)};const yn=[0,0,-.321585265978,-.154972575841,.458126042375,.188473391593,.842080129861,.527766490688,.147304551086,-.659453822776,-.331943915203,-.940619700594,.0479226680259,.54812163202,.701581552186,-.709825561388,-.295436780218,.940589268233,-.901489676764,.237713156085,.973570876096,-.109899459384,-.866792314779,-.451805525005,.330975007087,.800048655954,-.344275183665,.381779221166,-.386139432542,-.437418421534,-.576478634965,-.0148463392551,.385798197415,-.262426961053,-.666302061145,.682427250835,-.628010632582,-.732836215494,.10163141741,-.987658134403,.711995289051,-.320024291314,.0296005138058,.950296523438,.0130612307608,-.351024443122,-.879596633704,-.10478487883,.435712737232,.504254490347,.779203817497,.206477676721,.388264289969,-.896736162545,-.153106280781,-.629203242522,-.245517550697,.657969239148,.126830499058,.26862328493,-.634888119007,-.302301223431,.617074219636,.779817204925],uc=`@export ecgl.normal.vertex

@import ecgl.common.transformUniforms

@import ecgl.common.uv.header

@import ecgl.common.attributes

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

@import ecgl.common.normalMap.vertexHeader

@import ecgl.common.vertexAnimation.header

void main()
{

 @import ecgl.common.vertexAnimation.main

 @import ecgl.common.uv.main

 v_Normal = normalize((worldInverseTranspose * vec4(normal, 0.0)).xyz);
 v_WorldPosition = (world * vec4(pos, 1.0)).xyz;

 @import ecgl.common.normalMap.vertexMain

 gl_Position = worldViewProjection * vec4(pos, 1.0);

}


@end


@export ecgl.normal.fragment

#define ROUGHNESS_CHANEL 0

uniform bool useBumpMap;
uniform bool useRoughnessMap;
uniform bool doubleSide;
uniform float roughness;

@import ecgl.common.uv.fragmentHeader

varying vec3 v_Normal;
varying vec3 v_WorldPosition;

uniform mat4 viewInverse : VIEWINVERSE;

@import ecgl.common.normalMap.fragmentHeader
@import ecgl.common.bumpMap.header

uniform sampler2D roughnessMap;

void main()
{
 vec3 N = v_Normal;
 
 bool flipNormal = false;
 if (doubleSide) {
 vec3 eyePos = viewInverse[3].xyz;
 vec3 V = normalize(eyePos - v_WorldPosition);

 if (dot(N, V) < 0.0) {
 flipNormal = true;
 }
 }

 @import ecgl.common.normalMap.fragmentMain

 if (useBumpMap) {
 N = bumpNormal(v_WorldPosition, v_Normal, N);
 }

 float g = 1.0 - roughness;

 if (useRoughnessMap) {
 float g2 = 1.0 - texture2D(roughnessMap, v_DetailTexcoord)[ROUGHNESS_CHANEL];
 g = clamp(g2 + (g - 0.5) * 2.0, 0.0, 1.0);
 }

 if (flipNormal) {
 N = -N;
 }

 gl_FragColor.rgb = (N.xyz + 1.0) * 0.5;
 gl_FragColor.a = g;
}
@end`;U.import(uc);function Ni(t,e,r,i,a){var n=t.gl;e.setUniform(n,"1i",r,a),n.activeTexture(n.TEXTURE0+a),i.isRenderable()?i.bind(t):i.unbind(t)}function lc(t,e,r,i,a){var n,o,s,u,l=t.gl;return function(h,c,d){if(!(u&&u.material===h.material)){var f=h.material,p=h.__program,m=f.get("roughness");m==null&&(m=1);var _=f.get("normalMap")||e,g=f.get("roughnessMap"),x=f.get("bumpMap"),T=f.get("uvRepeat"),v=f.get("uvOffset"),w=f.get("detailUvRepeat"),b=f.get("detailUvOffset"),L=!!x&&f.isTextureEnabled("bumpMap"),A=!!g&&f.isTextureEnabled("roughnessMap"),P=f.isDefined("fragment","DOUBLE_SIDED");x=x||r,g=g||i,d!==c?(c.set("normalMap",_),c.set("bumpMap",x),c.set("roughnessMap",g),c.set("useBumpMap",L),c.set("useRoughnessMap",A),c.set("doubleSide",P),T!=null&&c.set("uvRepeat",T),v!=null&&c.set("uvOffset",v),w!=null&&c.set("detailUvRepeat",w),b!=null&&c.set("detailUvOffset",b),c.set("roughness",m)):(p.setUniform(l,"1f","roughness",m),n!==_&&Ni(t,p,"normalMap",_,0),o!==x&&x&&Ni(t,p,"bumpMap",x,1),s!==g&&g&&Ni(t,p,"roughnessMap",g,2),T!=null&&p.setUniform(l,"2f","uvRepeat",T),v!=null&&p.setUniform(l,"2f","uvOffset",v),w!=null&&p.setUniform(l,"2f","detailUvRepeat",w),b!=null&&p.setUniform(l,"2f","detailUvOffset",b),p.setUniform(l,"1i","useBumpMap",+L),p.setUniform(l,"1i","useRoughnessMap",+A),p.setUniform(l,"1i","doubleSide",+P)),n=_,o=x,s=g,u=h}}}function Ke(t){this._depthTex=new K({format:R.DEPTH_COMPONENT,type:R.UNSIGNED_INT}),this._normalTex=new K({type:R.HALF_FLOAT}),this._framebuffer=new mt,this._framebuffer.attach(this._normalTex),this._framebuffer.attach(this._depthTex,mt.DEPTH_ATTACHMENT),this._normalMaterial=new ue({shader:new U(U.source("ecgl.normal.vertex"),U.source("ecgl.normal.fragment"))}),this._normalMaterial.enableTexture(["normalMap","bumpMap","roughnessMap"]),this._defaultNormalMap=Jt.createBlank("#000"),this._defaultBumpMap=Jt.createBlank("#000"),this._defaultRoughessMap=Jt.createBlank("#000"),this._debugPass=new Dt({fragment:U.source("clay.compositor.output")}),this._debugPass.setUniform("texture",this._normalTex),this._debugPass.material.undefine("fragment","OUTPUT_ALPHA")}Ke.prototype.getDepthTexture=function(){return this._depthTex};Ke.prototype.getNormalTexture=function(){return this._normalTex};Ke.prototype.update=function(t,e,r){var i=t.getWidth(),a=t.getHeight(),n=this._depthTex,o=this._normalTex,s=this._normalMaterial;n.width=i,n.height=a,o.width=i,o.height=a;var u=e.getRenderList(r).opaque;this._framebuffer.bind(t),t.gl.clearColor(0,0,0,0),t.gl.clear(t.gl.COLOR_BUFFER_BIT|t.gl.DEPTH_BUFFER_BIT),t.gl.disable(t.gl.BLEND),t.renderPass(u,r,{getMaterial:function(){return s},ifRender:function(l){return l.renderNormal},beforeRender:lc(t,this._defaultNormalMap,this._defaultBumpMap,this._defaultRoughessMap,this._normalMaterial),sort:t.opaqueSortCompare}),this._framebuffer.unbind(t)};Ke.prototype.renderDebug=function(t){this._debugPass.render(t)};Ke.prototype.dispose=function(t){this._depthTex.dispose(t),this._normalTex.dispose(t)};function vr(t){t=t||{},this._edgePass=new Dt({fragment:U.source("ecgl.edge")}),this._edgePass.setUniform("normalTexture",t.normalTexture),this._edgePass.setUniform("depthTexture",t.depthTexture),this._targetTexture=new K({type:R.HALF_FLOAT}),this._frameBuffer=new mt,this._frameBuffer.attach(this._targetTexture)}vr.prototype.update=function(t,e,r,i){var a=t.getWidth(),n=t.getHeight(),o=this._targetTexture;o.width=a,o.height=n;var s=this._frameBuffer;s.bind(t),this._edgePass.setUniform("projectionInv",e.invProjectionMatrix.array),this._edgePass.setUniform("textureSize",[a,n]),this._edgePass.setUniform("texture",r),this._edgePass.render(t),s.unbind(t)};vr.prototype.getTargetTexture=function(){return this._targetTexture};vr.prototype.setParameter=function(t,e){this._edgePass.setUniform(t,e)};vr.prototype.dispose=function(t){this._targetTexture.dispose(t),this._frameBuffer.dispose(t)};const hc={nodes:[{name:"source",type:"texture",outputs:{color:{}}},{name:"source_half",shader:"#source(clay.compositor.downsample)",inputs:{texture:"source"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 2)",height:"expr(height * 1.0 / 2)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0, height * 1.0] )"}},{name:"bright",shader:"#source(clay.compositor.bright)",inputs:{texture:"source_half"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 2)",height:"expr(height * 1.0 / 2)",type:"HALF_FLOAT"}}},parameters:{threshold:2,scale:4,textureSize:"expr([width * 1.0 / 2, height / 2])"}},{name:"bright_downsample_4",shader:"#source(clay.compositor.downsample)",inputs:{texture:"bright"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 4)",height:"expr(height * 1.0 / 4)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0 / 2, height / 2] )"}},{name:"bright_downsample_8",shader:"#source(clay.compositor.downsample)",inputs:{texture:"bright_downsample_4"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 8)",height:"expr(height * 1.0 / 8)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0 / 4, height / 4] )"}},{name:"bright_downsample_16",shader:"#source(clay.compositor.downsample)",inputs:{texture:"bright_downsample_8"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 16)",height:"expr(height * 1.0 / 16)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0 / 8, height / 8] )"}},{name:"bright_downsample_32",shader:"#source(clay.compositor.downsample)",inputs:{texture:"bright_downsample_16"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 32)",height:"expr(height * 1.0 / 32)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0 / 16, height / 16] )"}},{name:"bright_upsample_16_blur_h",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_downsample_32"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 16)",height:"expr(height * 1.0 / 16)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:0,textureSize:"expr( [width * 1.0 / 32, height / 32] )"}},{name:"bright_upsample_16_blur_v",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_upsample_16_blur_h"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 16)",height:"expr(height * 1.0 / 16)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:1,textureSize:"expr( [width * 1.0 / 16, height * 1.0 / 16] )"}},{name:"bright_upsample_8_blur_h",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_downsample_16"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 8)",height:"expr(height * 1.0 / 8)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:0,textureSize:"expr( [width * 1.0 / 16, height * 1.0 / 16] )"}},{name:"bright_upsample_8_blur_v",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_upsample_8_blur_h"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 8)",height:"expr(height * 1.0 / 8)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:1,textureSize:"expr( [width * 1.0 / 8, height * 1.0 / 8] )"}},{name:"bright_upsample_8_blend",shader:"#source(clay.compositor.blend)",inputs:{texture1:"bright_upsample_8_blur_v",texture2:"bright_upsample_16_blur_v"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 8)",height:"expr(height * 1.0 / 8)",type:"HALF_FLOAT"}}},parameters:{weight1:.3,weight2:.7}},{name:"bright_upsample_4_blur_h",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_downsample_8"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 4)",height:"expr(height * 1.0 / 4)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:0,textureSize:"expr( [width * 1.0 / 8, height * 1.0 / 8] )"}},{name:"bright_upsample_4_blur_v",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_upsample_4_blur_h"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 4)",height:"expr(height * 1.0 / 4)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:1,textureSize:"expr( [width * 1.0 / 4, height * 1.0 / 4] )"}},{name:"bright_upsample_4_blend",shader:"#source(clay.compositor.blend)",inputs:{texture1:"bright_upsample_4_blur_v",texture2:"bright_upsample_8_blend"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 4)",height:"expr(height * 1.0 / 4)",type:"HALF_FLOAT"}}},parameters:{weight1:.3,weight2:.7}},{name:"bright_upsample_2_blur_h",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_downsample_4"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 2)",height:"expr(height * 1.0 / 2)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:0,textureSize:"expr( [width * 1.0 / 4, height * 1.0 / 4] )"}},{name:"bright_upsample_2_blur_v",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_upsample_2_blur_h"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 2)",height:"expr(height * 1.0 / 2)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:1,textureSize:"expr( [width * 1.0 / 2, height * 1.0 / 2] )"}},{name:"bright_upsample_2_blend",shader:"#source(clay.compositor.blend)",inputs:{texture1:"bright_upsample_2_blur_v",texture2:"bright_upsample_4_blend"},outputs:{color:{parameters:{width:"expr(width * 1.0 / 2)",height:"expr(height * 1.0 / 2)",type:"HALF_FLOAT"}}},parameters:{weight1:.3,weight2:.7}},{name:"bright_upsample_full_blur_h",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:0,textureSize:"expr( [width * 1.0 / 2, height * 1.0 / 2] )"}},{name:"bright_upsample_full_blur_v",shader:"#source(clay.compositor.gaussian_blur)",inputs:{texture:"bright_upsample_full_blur_h"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}},parameters:{blurSize:1,blurDir:1,textureSize:"expr( [width * 1.0, height * 1.0] )"}},{name:"bloom_composite",shader:"#source(clay.compositor.blend)",inputs:{texture1:"bright_upsample_full_blur_v",texture2:"bright_upsample_2_blend"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}},parameters:{weight1:.3,weight2:.7}},{name:"coc",shader:"#source(ecgl.dof.coc)",outputs:{color:{parameters:{minFilter:"NEAREST",magFilter:"NEAREST",width:"expr(width * 1.0)",height:"expr(height * 1.0)"}}},parameters:{focalDist:50,focalRange:30}},{name:"dof_far_blur",shader:"#source(ecgl.dof.diskBlur)",inputs:{texture:"source",coc:"coc"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0, height * 1.0] )"}},{name:"dof_near_blur",shader:"#source(ecgl.dof.diskBlur)",inputs:{texture:"source",coc:"coc"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}},parameters:{textureSize:"expr( [width * 1.0, height * 1.0] )"},defines:{BLUR_NEARFIELD:null}},{name:"dof_coc_blur",shader:"#source(ecgl.dof.diskBlur)",inputs:{texture:"coc"},outputs:{color:{parameters:{minFilter:"NEAREST",magFilter:"NEAREST",width:"expr(width * 1.0)",height:"expr(height * 1.0)"}}},parameters:{textureSize:"expr( [width * 1.0, height * 1.0] )"},defines:{BLUR_COC:null}},{name:"dof_composite",shader:"#source(ecgl.dof.composite)",inputs:{original:"source",blurred:"dof_far_blur",nearfield:"dof_near_blur",coc:"coc",nearcoc:"dof_coc_blur"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)",type:"HALF_FLOAT"}}}},{name:"composite",shader:"#source(clay.compositor.hdr.composite)",inputs:{texture:"source",bloom:"bloom_composite"},outputs:{color:{parameters:{width:"expr(width * 1.0)",height:"expr(height * 1.0)"}}},defines:{}},{name:"FXAA",shader:"#source(clay.compositor.fxaa)",inputs:{texture:"composite"}}]},cc=`@export ecgl.dof.coc

uniform sampler2D depth;

uniform float zNear: 0.1;
uniform float zFar: 2000;

uniform float focalDistance: 3;
uniform float focalRange: 1;
uniform float focalLength: 30;
uniform float fstop: 2.8;

varying vec2 v_Texcoord;

@import clay.util.encode_float

void main()
{
 float z = texture2D(depth, v_Texcoord).r * 2.0 - 1.0;

 float dist = 2.0 * zNear * zFar / (zFar + zNear - z * (zFar - zNear));

 float aperture = focalLength / fstop;

 float coc;

 float uppper = focalDistance + focalRange;
 float lower = focalDistance - focalRange;
 if (dist <= uppper && dist >= lower) {
 coc = 0.5;
 }
 else {
 float focalAdjusted = dist > uppper ? uppper : lower;

 coc = abs(aperture * (focalLength * (dist - focalAdjusted)) / (dist * (focalAdjusted - focalLength)));
 coc = clamp(coc, 0.0, 2.0) / 2.00001;

 if (dist < lower) {
 coc = -coc;
 }
 coc = coc * 0.5 + 0.5;
 }

 gl_FragColor = encodeFloat(coc);
}
@end


@export ecgl.dof.composite

#define DEBUG 0

uniform sampler2D original;
uniform sampler2D blurred;
uniform sampler2D nearfield;
uniform sampler2D coc;
uniform sampler2D nearcoc;
varying vec2 v_Texcoord;

@import clay.util.rgbm
@import clay.util.float

void main()
{
 vec4 blurredColor = texture2D(blurred, v_Texcoord);
 vec4 originalColor = texture2D(original, v_Texcoord);

 float fCoc = decodeFloat(texture2D(coc, v_Texcoord));

 fCoc = abs(fCoc * 2.0 - 1.0);

 float weight = smoothstep(0.0, 1.0, fCoc);
 
#ifdef NEARFIELD_ENABLED
 vec4 nearfieldColor = texture2D(nearfield, v_Texcoord);
 float fNearCoc = decodeFloat(texture2D(nearcoc, v_Texcoord));
 fNearCoc = abs(fNearCoc * 2.0 - 1.0);

 gl_FragColor = encodeHDR(
 mix(
 nearfieldColor, mix(originalColor, blurredColor, weight),
 pow(1.0 - fNearCoc, 4.0)
 )
 );
#else
 gl_FragColor = encodeHDR(mix(originalColor, blurredColor, weight));
#endif

}

@end



@export ecgl.dof.diskBlur

#define POISSON_KERNEL_SIZE 16;

uniform sampler2D texture;
uniform sampler2D coc;
varying vec2 v_Texcoord;

uniform float blurRadius : 10.0;
uniform vec2 textureSize : [512.0, 512.0];

uniform vec2 poissonKernel[POISSON_KERNEL_SIZE];

uniform float percent;

float nrand(const in vec2 n) {
 return fract(sin(dot(n.xy ,vec2(12.9898,78.233))) * 43758.5453);
}

@import clay.util.rgbm
@import clay.util.float


void main()
{
 vec2 offset = blurRadius / textureSize;

 float rnd = 6.28318 * nrand(v_Texcoord + 0.07 * percent );
 float cosa = cos(rnd);
 float sina = sin(rnd);
 vec4 basis = vec4(cosa, -sina, sina, cosa);

#if !defined(BLUR_NEARFIELD) && !defined(BLUR_COC)
 offset *= abs(decodeFloat(texture2D(coc, v_Texcoord)) * 2.0 - 1.0);
#endif

#ifdef BLUR_COC
 float cocSum = 0.0;
#else
 vec4 color = vec4(0.0);
#endif


 float weightSum = 0.0;

 for (int i = 0; i < POISSON_KERNEL_SIZE; i++) {
 vec2 ofs = poissonKernel[i];

 ofs = vec2(dot(ofs, basis.xy), dot(ofs, basis.zw));

 vec2 uv = v_Texcoord + ofs * offset;
 vec4 texel = texture2D(texture, uv);

 float w = 1.0;
#ifdef BLUR_COC
 float fCoc = decodeFloat(texel) * 2.0 - 1.0;
 cocSum += clamp(fCoc, -1.0, 0.0) * w;
#else
 texel = texel;
 #if !defined(BLUR_NEARFIELD)
 float fCoc = decodeFloat(texture2D(coc, uv)) * 2.0 - 1.0;
 w *= abs(fCoc);
 #endif
 texel.rgb *= texel.a;
 color += texel * w;
#endif

 weightSum += w;
 }

#ifdef BLUR_COC
 gl_FragColor = encodeFloat(clamp(cocSum / weightSum, -1.0, 0.0) * 0.5 + 0.5);
#else
 color /= weightSum;
 color.rgb /= (color.a + 0.0001);
 gl_FragColor = color;
#endif
}

@end`,fc=`@export ecgl.edge

uniform sampler2D texture;

uniform sampler2D normalTexture;
uniform sampler2D depthTexture;

uniform mat4 projectionInv;

uniform vec2 textureSize;

uniform vec4 edgeColor: [0,0,0,0.8];

varying vec2 v_Texcoord;

vec3 packColor(vec2 coord) {
 float z = texture2D(depthTexture, coord).r * 2.0 - 1.0;
 vec4 p = vec4(v_Texcoord * 2.0 - 1.0, z, 1.0);
 vec4 p4 = projectionInv * p;

 return vec3(
 texture2D(normalTexture, coord).rg,
 -p4.z / p4.w / 5.0
 );
}

void main() {
 vec2 cc = v_Texcoord;
 vec3 center = packColor(cc);

 float size = clamp(1.0 - (center.z - 10.0) / 100.0, 0.0, 1.0) * 0.5;
 float dx = size / textureSize.x;
 float dy = size / textureSize.y;

 vec2 coord;
 vec3 topLeft = packColor(cc+vec2(-dx, -dy));
 vec3 top = packColor(cc+vec2(0.0, -dy));
 vec3 topRight = packColor(cc+vec2(dx, -dy));
 vec3 left = packColor(cc+vec2(-dx, 0.0));
 vec3 right = packColor(cc+vec2(dx, 0.0));
 vec3 bottomLeft = packColor(cc+vec2(-dx, dy));
 vec3 bottom = packColor(cc+vec2(0.0, dy));
 vec3 bottomRight = packColor(cc+vec2(dx, dy));

 vec3 v = -topLeft-2.0*top-topRight+bottomLeft+2.0*bottom+bottomRight;
 vec3 h = -bottomLeft-2.0*left-topLeft+bottomRight+2.0*right+topRight;

 float edge = sqrt(dot(h, h) + dot(v, v));

 edge = smoothstep(0.8, 1.0, edge);

 gl_FragColor = mix(texture2D(texture, v_Texcoord), vec4(edgeColor.rgb, 1.0), edgeColor.a * edge);
}
@end`;U.import(oo);U.import(so);U.import(uo);U.import(lo);U.import(ho);U.import(co);U.import(fo);U.import(po);U.import(mo);U.import(cc);U.import(fc);function vo(t,e){return{color:{parameters:{width:t,height:e}}}}var ua=["composite","FXAA"];function q(){this._width,this._height,this._dpr,this._sourceTexture=new K({type:R.HALF_FLOAT}),this._depthTexture=new K({format:R.DEPTH_COMPONENT,type:R.UNSIGNED_INT}),this._framebuffer=new mt,this._framebuffer.attach(this._sourceTexture),this._framebuffer.attach(this._depthTexture,mt.DEPTH_ATTACHMENT),this._normalPass=new Ke,this._compositor=Jh(hc);var t=this._compositor.getNodeByName("source");t.texture=this._sourceTexture;var e=this._compositor.getNodeByName("coc");this._sourceNode=t,this._cocNode=e,this._compositeNode=this._compositor.getNodeByName("composite"),this._fxaaNode=this._compositor.getNodeByName("FXAA"),this._dofBlurNodes=["dof_far_blur","dof_near_blur","dof_coc_blur"].map(function(i){return this._compositor.getNodeByName(i)},this),this._dofBlurKernel=0,this._dofBlurKernelSize=new Float32Array(0),this._finalNodesChain=ua.map(function(i){return this._compositor.getNodeByName(i)},this);var r={normalTexture:this._normalPass.getNormalTexture(),depthTexture:this._normalPass.getDepthTexture()};this._ssaoPass=new le(r),this._ssrPass=new he(r),this._edgePass=new vr(r)}q.prototype.resize=function(i,a,r){r=r||1;var i=i*r,a=a*r,n=this._sourceTexture,o=this._depthTexture;n.width=i,n.height=a,o.width=i,o.height=a;var s={getWidth:function(){return i},getHeight:function(){return a},getDevicePixelRatio:function(){return r}};function u(l,h){if(typeof l[h]=="function"){var c=l[h].__original||l[h];l[h]=function(d){return c.call(this,s)},l[h].__original=c}}this._compositor.nodes.forEach(function(l){for(var h in l.outputs){var c=l.outputs[h].parameters;c&&(u(c,"width"),u(c,"height"))}for(var d in l.parameters)u(l.parameters,d)}),this._width=i,this._height=a,this._dpr=r};q.prototype.getWidth=function(){return this._width};q.prototype.getHeight=function(){return this._height};q.prototype._ifRenderNormalPass=function(){return this._enableSSAO||this._enableEdge||this._enableSSR};q.prototype._getPrevNode=function(t){for(var e=ua.indexOf(t.name)-1,r=this._finalNodesChain[e];r&&!this._compositor.getNodeByName(r.name);)e-=1,r=this._finalNodesChain[e];return r};q.prototype._getNextNode=function(t){for(var e=ua.indexOf(t.name)+1,r=this._finalNodesChain[e];r&&!this._compositor.getNodeByName(r.name);)e+=1,r=this._finalNodesChain[e];return r};q.prototype._addChainNode=function(t){var e=this._getPrevNode(t),r=this._getNextNode(t);e&&(t.inputs.texture=e.name,r?(t.outputs=vo(this.getWidth.bind(this),this.getHeight.bind(this)),r.inputs.texture=t.name):t.outputs=null,this._compositor.addNode(t))};q.prototype._removeChainNode=function(t){var e=this._getPrevNode(t),r=this._getNextNode(t);e&&(r?(e.outputs=vo(this.getWidth.bind(this),this.getHeight.bind(this)),r.inputs.texture=e.name):e.outputs=null,this._compositor.removeNode(t))};q.prototype.updateNormal=function(t,e,r,i){this._ifRenderNormalPass()&&this._normalPass.update(t,e,r)};q.prototype.updateSSAO=function(t,e,r,i){this._ssaoPass.update(t,r,i)};q.prototype.enableSSAO=function(){this._enableSSAO=!0};q.prototype.disableSSAO=function(){this._enableSSAO=!1};q.prototype.enableSSR=function(){this._enableSSR=!0};q.prototype.disableSSR=function(){this._enableSSR=!1};q.prototype.getSSAOTexture=function(){return this._ssaoPass.getTargetTexture()};q.prototype.getSourceFrameBuffer=function(){return this._framebuffer};q.prototype.getSourceTexture=function(){return this._sourceTexture};q.prototype.disableFXAA=function(){this._removeChainNode(this._fxaaNode)};q.prototype.enableFXAA=function(){this._addChainNode(this._fxaaNode)};q.prototype.enableBloom=function(){this._compositeNode.inputs.bloom="bloom_composite",this._compositor.dirty()};q.prototype.disableBloom=function(){this._compositeNode.inputs.bloom=null,this._compositor.dirty()};q.prototype.enableDOF=function(){this._compositeNode.inputs.texture="dof_composite",this._compositor.dirty()};q.prototype.disableDOF=function(){this._compositeNode.inputs.texture="source",this._compositor.dirty()};q.prototype.enableColorCorrection=function(){this._compositeNode.define("COLOR_CORRECTION"),this._enableColorCorrection=!0};q.prototype.disableColorCorrection=function(){this._compositeNode.undefine("COLOR_CORRECTION"),this._enableColorCorrection=!1};q.prototype.enableEdge=function(){this._enableEdge=!0};q.prototype.disableEdge=function(){this._enableEdge=!1};q.prototype.setBloomIntensity=function(t){this._compositeNode.setParameter("bloomIntensity",t)};q.prototype.setSSAOParameter=function(t,e){switch(t){case"quality":var r={low:6,medium:12,high:32,ultra:62}[e]||12;this._ssaoPass.setParameter("kernelSize",r);break;case"radius":this._ssaoPass.setParameter(t,e),this._ssaoPass.setParameter("bias",e/200);break;case"intensity":this._ssaoPass.setParameter(t,e);break}};q.prototype.setDOFParameter=function(t,e){switch(t){case"focalDistance":case"focalRange":case"fstop":this._cocNode.setParameter(t,e);break;case"blurRadius":for(var r=0;r<this._dofBlurNodes.length;r++)this._dofBlurNodes[r].setParameter("blurRadius",e);break;case"quality":var i={low:4,medium:8,high:16,ultra:32}[e]||8;this._dofBlurKernelSize=i;for(var r=0;r<this._dofBlurNodes.length;r++)this._dofBlurNodes[r].pass.material.define("POISSON_KERNEL_SIZE",i);this._dofBlurKernel=new Float32Array(i*2);break}};q.prototype.setSSRParameter=function(t,e){if(e!=null)switch(t){case"quality":var r={low:10,medium:15,high:30,ultra:80}[e]||20,i={low:32,medium:16,high:8,ultra:4}[e]||16;this._ssrPass.setParameter("maxIteration",r),this._ssrPass.setParameter("pixelStride",i);break;case"maxRoughness":this._ssrPass.setParameter("minGlossiness",Math.max(Math.min(1-e,1),0));break;case"physical":this.setPhysicallyCorrectSSR(e);break;default:console.warn("Unkown SSR parameter "+t)}};q.prototype.setPhysicallyCorrectSSR=function(t){this._ssrPass.setPhysicallyCorrect(t)};q.prototype.setEdgeColor=function(t){var e=E.parseColor(t);this._edgePass.setParameter("edgeColor",e)};q.prototype.setExposure=function(t){this._compositeNode.setParameter("exposure",Math.pow(2,t))};q.prototype.setColorLookupTexture=function(t,e){this._compositeNode.pass.material.setTextureImage("lut",this._enableColorCorrection?t:"none",e,{minFilter:E.Texture.NEAREST,magFilter:E.Texture.NEAREST,flipY:!1})};q.prototype.setColorCorrection=function(t,e){this._compositeNode.setParameter(t,e)};q.prototype.isSSREnabled=function(){return this._enableSSR};q.prototype.composite=function(t,e,r,i,a){var n=this._sourceTexture,o=n;this._enableEdge&&(this._edgePass.update(t,r,n,a),n=o=this._edgePass.getTargetTexture()),this._enableSSR&&(this._ssrPass.update(t,r,n,a),o=this._ssrPass.getTargetTexture(),this._ssrPass.setSSAOTexture(this._enableSSAO?this._ssaoPass.getTargetTexture():null)),this._sourceNode.texture=o,this._cocNode.setParameter("depth",this._depthTexture);for(var s=this._dofBlurKernel,u=this._dofBlurKernelSize,l=Math.floor(yn.length/2/u),h=a%l,c=0;c<u*2;c++)s[c]=yn[c+h*u*2];for(var c=0;c<this._dofBlurNodes.length;c++)this._dofBlurNodes[c].setParameter("percent",a/30),this._dofBlurNodes[c].setParameter("poissonKernel",s);this._cocNode.setParameter("zNear",r.near),this._cocNode.setParameter("zFar",r.far),this._compositor.render(t,i)};q.prototype.dispose=function(t){this._sourceTexture.dispose(t),this._depthTexture.dispose(t),this._framebuffer.dispose(t),this._compositor.dispose(t),this._normalPass.dispose(t),this._ssaoPass.dispose(t)};function Vi(t){for(var e=[],r=0;r<30;r++)e.push([Ze(r,2),Ze(r,3)]);this._haltonSequence=e,this._frame=0,this._sourceTex=new K,this._sourceFb=new mt,this._sourceFb.attach(this._sourceTex),this._prevFrameTex=new K,this._outputTex=new K;var i=this._blendPass=new Dt({fragment:U.source("clay.compositor.blend")});i.material.disableTexturesAll(),i.material.enableTexture(["texture1","texture2"]),this._blendFb=new mt({depthBuffer:!1}),this._outputPass=new Dt({fragment:U.source("clay.compositor.output"),blendWithPrevious:!0}),this._outputPass.material.define("fragment","OUTPUT_ALPHA"),this._outputPass.material.blend=function(a){a.blendEquationSeparate(a.FUNC_ADD,a.FUNC_ADD),a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA)}}Vi.prototype={constructor:Vi,jitterProjection:function(t,e){var r=t.viewport,i=r.devicePixelRatio||t.getDevicePixelRatio(),a=r.width*i,n=r.height*i,o=this._haltonSequence[this._frame%this._haltonSequence.length],s=new I;s.array[12]=(o[0]*2-1)/a,s.array[13]=(o[1]*2-1)/n,I.mul(e.projectionMatrix,s,e.projectionMatrix),I.invert(e.invProjectionMatrix,e.projectionMatrix)},resetFrame:function(){this._frame=0},getFrame:function(){return this._frame},getSourceFrameBuffer:function(){return this._sourceFb},getOutputTexture:function(){return this._outputTex},resize:function(t,e){this._prevFrameTex.width=t,this._prevFrameTex.height=e,this._outputTex.width=t,this._outputTex.height=e,this._sourceTex.width=t,this._sourceTex.height=e,this._prevFrameTex.dirty(),this._outputTex.dirty(),this._sourceTex.dirty()},isFinished:function(){return this._frame>=this._haltonSequence.length},render:function(t,e,r){var i=this._blendPass;this._frame===0?(i.setUniform("weight1",0),i.setUniform("weight2",1)):(i.setUniform("weight1",.9),i.setUniform("weight2",.1)),i.setUniform("texture1",this._prevFrameTex),i.setUniform("texture2",e||this._sourceTex),this._blendFb.attach(this._outputTex),this._blendFb.bind(t),i.render(t),this._blendFb.unbind(t),r||(this._outputPass.setUniform("texture",this._outputTex),this._outputPass.render(t));var a=this._prevFrameTex;this._prevFrameTex=this._outputTex,this._outputTex=a,this._frame++},dispose:function(t){this._sourceFb.dispose(t),this._blendFb.dispose(t),this._prevFrameTex.dispose(t),this._outputTex.dispose(t),this._sourceTex.dispose(t),this._outputPass.dispose(t),this._blendPass.dispose(t)}};function st(t){t=t||"perspective",this.layer=null,this.scene=new _e,this.rootNode=this.scene,this.viewport={x:0,y:0,width:0,height:0},this.setProjection(t),this._compositor=new q,this._temporalSS=new Vi,this._shadowMapPass=new Kt;for(var e=[],r=0,i=0;i<30;i++){for(var a=[],n=0;n<6;n++)a.push(Ze(r,2)*4-2),a.push(Ze(r,3)*4-2),r++;e.push(a)}this._pcfKernels=e,this.scene.on("beforerender",function(o,s,u){this.needsTemporalSS()&&this._temporalSS.jitterProjection(o,u)},this)}st.prototype.setProjection=function(t){var e=this.camera;e&&e.update(),t==="perspective"?this.camera instanceof gt||(this.camera=new gt,e&&this.camera.setLocalTransform(e.localTransform)):this.camera instanceof fr||(this.camera=new fr,e&&this.camera.setLocalTransform(e.localTransform)),this.camera.near=.1,this.camera.far=2e3};st.prototype.setViewport=function(t,e,r,i,a){this.camera instanceof gt&&(this.camera.aspect=r/i),a=a||1,this.viewport.x=t,this.viewport.y=e,this.viewport.width=r,this.viewport.height=i,this.viewport.devicePixelRatio=a,this._compositor.resize(r*a,i*a),this._temporalSS.resize(r*a,i*a)};st.prototype.containPoint=function(t,e){var r=this.viewport,i=this.layer.renderer.getHeight();return e=i-e,t>=r.x&&e>=r.y&&t<=r.x+r.width&&e<=r.y+r.height};var xn=new G;st.prototype.castRay=function(t,e,r){var i=this.layer.renderer,a=i.viewport;return i.viewport=this.viewport,i.screenToNDC(t,e,xn),this.camera.castRay(xn,r),i.viewport=a,r};st.prototype.prepareRender=function(){this.scene.update(),this.camera.update(),this.scene.updateLights();var t=this.scene.updateRenderList(this.camera);this._needsSortProgressively=!1;for(var e=0;e<t.transparent.length;e++){var r=t.transparent[e],i=r.geometry;i.needsSortVerticesProgressively&&i.needsSortVerticesProgressively()&&(this._needsSortProgressively=!0),i.needsSortTrianglesProgressively&&i.needsSortTrianglesProgressively()&&(this._needsSortProgressively=!0)}this._frame=0,this._temporalSS.resetFrame()};st.prototype.render=function(t,e){this._doRender(t,e,this._frame),this._frame++};st.prototype.needsAccumulate=function(){return this.needsTemporalSS()||this._needsSortProgressively};st.prototype.needsTemporalSS=function(){var t=this._enableTemporalSS;return t==="auto"&&(t=this._enablePostEffect),t};st.prototype.hasDOF=function(){return this._enableDOF};st.prototype.isAccumulateFinished=function(){return this.needsTemporalSS()?this._temporalSS.isFinished():this._frame>30};st.prototype._doRender=function(t,e,r){var i=this.scene,a=this.camera;r=r||0,this._updateTransparent(t,i,a,r),e||(this._shadowMapPass.kernelPCF=this._pcfKernels[0],this._shadowMapPass.render(t,i,a,!0)),this._updateShadowPCFKernel(r);var n=t.clearColor;if(t.gl.clearColor(n[0],n[1],n[2],n[3]),this._enablePostEffect&&(this.needsTemporalSS()&&this._temporalSS.jitterProjection(t,a),this._compositor.updateNormal(t,i,a,this._temporalSS.getFrame())),this._updateSSAO(t,i,a,this._temporalSS.getFrame()),this._enablePostEffect){var o=this._compositor.getSourceFrameBuffer();o.bind(t),t.gl.clear(t.gl.DEPTH_BUFFER_BIT|t.gl.COLOR_BUFFER_BIT),t.render(i,a,!0,!0),o.unbind(t),this.needsTemporalSS()&&e?(this._compositor.composite(t,i,a,this._temporalSS.getSourceFrameBuffer(),this._temporalSS.getFrame()),t.setViewport(this.viewport),this._temporalSS.render(t)):(t.setViewport(this.viewport),this._compositor.composite(t,i,a,null,0))}else if(this.needsTemporalSS()&&e){var o=this._temporalSS.getSourceFrameBuffer();o.bind(t),t.saveClear(),t.clearBit=t.gl.DEPTH_BUFFER_BIT|t.gl.COLOR_BUFFER_BIT,t.render(i,a,!0,!0),t.restoreClear(),o.unbind(t),t.setViewport(this.viewport),this._temporalSS.render(t)}else t.setViewport(this.viewport),t.render(i,a,!0,!0)};st.prototype._updateTransparent=function(t,e,r,i){for(var a=new S,n=new I,o=r.getWorldPosition(),s=e.getRenderList(r).transparent,u=0;u<s.length;u++){var l=s[u],h=l.geometry;I.invert(n,l.worldTransform),S.transformMat4(a,o,n),h.needsSortTriangles&&h.needsSortTriangles()&&h.doSortTriangles(a,i),h.needsSortVertices&&h.needsSortVertices()&&h.doSortVertices(a,i)}};st.prototype._updateSSAO=function(t,e,r){var i=this._enableSSAO&&this._enablePostEffect;i&&this._compositor.updateSSAO(t,e,r,this._temporalSS.getFrame());for(var a=e.getRenderList(r),n=0;n<a.opaque.length;n++){var o=a.opaque[n];o.renderNormal&&o.material[i?"enableTexture":"disableTexture"]("ssaoMap"),i&&o.material.set("ssaoMap",this._compositor.getSSAOTexture())}};st.prototype._updateShadowPCFKernel=function(t){for(var e=this._pcfKernels[t%this._pcfKernels.length],r=this.scene.getRenderList(this.camera),i=r.opaque,a=0;a<i.length;a++)i[a].receiveShadow&&(i[a].material.set("pcfKernel",e),i[a].material.define("fragment","PCF_KERNEL_SIZE",e.length/2))};st.prototype.dispose=function(t){this._compositor.dispose(t.gl),this._temporalSS.dispose(t.gl),this._shadowMapPass.dispose(t)};st.prototype.setPostEffect=function(t,e){var r=this._compositor;this._enablePostEffect=t.get("enable");var i=t.getModel("bloom"),a=t.getModel("edge"),n=t.getModel("DOF",t.getModel("depthOfField")),o=t.getModel("SSAO",t.getModel("screenSpaceAmbientOcclusion")),s=t.getModel("SSR",t.getModel("screenSpaceReflection")),u=t.getModel("FXAA"),l=t.getModel("colorCorrection");i.get("enable")?r.enableBloom():r.disableBloom(),n.get("enable")?r.enableDOF():r.disableDOF(),s.get("enable")?r.enableSSR():r.disableSSR(),l.get("enable")?r.enableColorCorrection():r.disableColorCorrection(),a.get("enable")?r.enableEdge():r.disableEdge(),u.get("enable")?r.enableFXAA():r.disableFXAA(),this._enableDOF=n.get("enable"),this._enableSSAO=o.get("enable"),this._enableSSAO?r.enableSSAO():r.disableSSAO(),r.setBloomIntensity(i.get("intensity")),r.setEdgeColor(a.get("color")),r.setColorLookupTexture(l.get("lookupTexture"),e),r.setExposure(l.get("exposure")),["radius","quality","intensity"].forEach(function(h){r.setSSAOParameter(h,o.get(h))}),["quality","maxRoughness","physical"].forEach(function(h){r.setSSRParameter(h,s.get(h))}),["quality","focalDistance","focalRange","blurRadius","fstop"].forEach(function(h){r.setDOFParameter(h,n.get(h))}),["brightness","contrast","saturation"].forEach(function(h){r.setColorCorrection(h,l.get(h))})};st.prototype.setDOFFocusOnPoint=function(t){if(this._enablePostEffect)return t>this.camera.far||t<this.camera.near?void 0:(this._compositor.setDOFParameter("focalDistance",t),!0)};st.prototype.setTemporalSuperSampling=function(t){this._enableTemporalSS=t.get("enable")};st.prototype.isLinearSpace=function(){return this._enablePostEffect};st.prototype.setRootNode=function(t){if(this.rootNode!==t){for(var e=this.rootNode.children(),r=0;r<e.length;r++)t.add(e[r]);t!==this.scene&&this.scene.add(t),this.rootNode=t}};st.prototype.add=function(t){this.rootNode.add(t)};st.prototype.remove=function(t){this.rootNode.remove(t)};st.prototype.removeAll=function(t){this.rootNode.removeAll(t)};Object.assign(st.prototype,Ki);var nr=wt.firstNotNull,Tn={left:0,middle:1,right:2};function bn(t){return t instanceof Array||(t=[t,t]),t}var yo=At.extend(function(){return{zr:null,viewGL:null,_center:new S,minDistance:.5,maxDistance:1.5,maxOrthographicSize:300,minOrthographicSize:30,minAlpha:-90,maxAlpha:90,minBeta:-1/0,maxBeta:1/0,autoRotateAfterStill:0,autoRotateDirection:"cw",autoRotateSpeed:60,damping:.8,rotateSensitivity:1,zoomSensitivity:1,panSensitivity:1,panMouseButton:"middle",rotateMouseButton:"left",_mode:"rotate",_camera:null,_needsUpdate:!1,_rotating:!1,_phi:0,_theta:0,_mouseX:0,_mouseY:0,_rotateVelocity:new G,_panVelocity:new G,_distance:500,_zoomSpeed:0,_stillTimeout:0,_animators:[]}},function(){["_mouseDownHandler","_mouseWheelHandler","_mouseMoveHandler","_mouseUpHandler","_pinchHandler","_contextMenuHandler","_update"].forEach(function(t){this[t]=this[t].bind(this)},this)},{init:function(){var t=this.zr;t&&(t.on("mousedown",this._mouseDownHandler),t.on("globalout",this._mouseUpHandler),t.on("mousewheel",this._mouseWheelHandler),t.on("pinch",this._pinchHandler),t.animation.on("frame",this._update),t.dom.addEventListener("contextmenu",this._contextMenuHandler))},dispose:function(){var t=this.zr;t&&(t.off("mousedown",this._mouseDownHandler),t.off("mousemove",this._mouseMoveHandler),t.off("mouseup",this._mouseUpHandler),t.off("mousewheel",this._mouseWheelHandler),t.off("pinch",this._pinchHandler),t.off("globalout",this._mouseUpHandler),t.dom.removeEventListener("contextmenu",this._contextMenuHandler),t.animation.off("frame",this._update)),this.stopAllAnimation()},getDistance:function(){return this._distance},setDistance:function(t){this._distance=t,this._needsUpdate=!0},getOrthographicSize:function(){return this._orthoSize},setOrthographicSize:function(t){this._orthoSize=t,this._needsUpdate=!0},getAlpha:function(){return this._theta/Math.PI*180},getBeta:function(){return-this._phi/Math.PI*180},getCenter:function(){return this._center.toArray()},setAlpha:function(t){t=Math.max(Math.min(this.maxAlpha,t),this.minAlpha),this._theta=t/180*Math.PI,this._needsUpdate=!0},setBeta:function(t){t=Math.max(Math.min(this.maxBeta,t),this.minBeta),this._phi=-t/180*Math.PI,this._needsUpdate=!0},setCenter:function(t){this._center.setArray(t)},setViewGL:function(t){this.viewGL=t},getCamera:function(){return this.viewGL.camera},setFromViewControlModel:function(t,e){e=e||{};var r=e.baseDistance||0,i=e.baseOrthoSize||1,a=t.get("projection");a!=="perspective"&&a!=="orthographic"&&a!=="isometric"&&(a="perspective"),this._projection=a,this.viewGL.setProjection(a);var n=t.get("distance")+r,o=t.get("orthographicSize")+i;[["damping",.8],["autoRotate",!1],["autoRotateAfterStill",3],["autoRotateDirection","cw"],["autoRotateSpeed",10],["minDistance",30],["maxDistance",400],["minOrthographicSize",30],["maxOrthographicSize",300],["minAlpha",-90],["maxAlpha",90],["minBeta",-1/0],["maxBeta",1/0],["rotateSensitivity",1],["zoomSensitivity",1],["panSensitivity",1],["panMouseButton","left"],["rotateMouseButton","middle"]].forEach(function(d){this[d[0]]=nr(t.get(d[0]),d[1])},this),this.minDistance+=r,this.maxDistance+=r,this.minOrthographicSize+=i,this.maxOrthographicSize+=i;var s=t.ecModel,u={};["animation","animationDurationUpdate","animationEasingUpdate"].forEach(function(d){u[d]=nr(t.get(d),s&&s.get(d))});var l=nr(e.alpha,t.get("alpha"))||0,h=nr(e.beta,t.get("beta"))||0,c=nr(e.center,t.get("center"))||[0,0,0];u.animation&&u.animationDurationUpdate>0&&this._notFirst?this.animateTo({alpha:l,beta:h,center:c,distance:n,orthographicSize:o,easing:u.animationEasingUpdate,duration:u.animationDurationUpdate}):(this.setDistance(n),this.setAlpha(l),this.setBeta(h),this.setCenter(c),this.setOrthographicSize(o)),this._notFirst=!0,this._validateProperties()},_validateProperties:function(){},animateTo:function(t){var e=this.zr,r=this,i={},a={};return t.distance!=null&&(i.distance=this.getDistance(),a.distance=t.distance),t.orthographicSize!=null&&(i.orthographicSize=this.getOrthographicSize(),a.orthographicSize=t.orthographicSize),t.alpha!=null&&(i.alpha=this.getAlpha(),a.alpha=t.alpha),t.beta!=null&&(i.beta=this.getBeta(),a.beta=t.beta),t.center!=null&&(i.center=this.getCenter(),a.center=t.center),this._addAnimator(e.animation.animate(i).when(t.duration||1e3,a).during(function(){i.alpha!=null&&r.setAlpha(i.alpha),i.beta!=null&&r.setBeta(i.beta),i.distance!=null&&r.setDistance(i.distance),i.center!=null&&r.setCenter(i.center),i.orthographicSize!=null&&r.setOrthographicSize(i.orthographicSize),r._needsUpdate=!0})).start(t.easing||"linear")},stopAllAnimation:function(){for(var t=0;t<this._animators.length;t++)this._animators[t].stop();this._animators.length=0},update:function(){this._needsUpdate=!0,this._update(20)},_isAnimating:function(){return this._animators.length>0},_update:function(t){if(this._rotating){var e=(this.autoRotateDirection==="cw"?1:-1)*this.autoRotateSpeed/180*Math.PI;this._phi-=e*t/1e3,this._needsUpdate=!0}else this._rotateVelocity.len()>0&&(this._needsUpdate=!0);(Math.abs(this._zoomSpeed)>.1||this._panVelocity.len()>0)&&(this._needsUpdate=!0),this._needsUpdate&&(t=Math.min(t,50),this._updateDistanceOrSize(t),this._updatePan(t),this._updateRotate(t),this._updateTransform(),this.getCamera().update(),this.zr&&this.zr.refresh(),this.trigger("update"),this._needsUpdate=!1)},_updateRotate:function(t){var e=this._rotateVelocity;this._phi=e.y*t/20+this._phi,this._theta=e.x*t/20+this._theta,this.setAlpha(this.getAlpha()),this.setBeta(this.getBeta()),this._vectorDamping(e,Math.pow(this.damping,t/16))},_updateDistanceOrSize:function(t){this._projection==="perspective"?this._setDistance(this._distance+this._zoomSpeed*t/20):this._setOrthoSize(this._orthoSize+this._zoomSpeed*t/20),this._zoomSpeed*=Math.pow(this.damping,t/16)},_setDistance:function(t){this._distance=Math.max(Math.min(t,this.maxDistance),this.minDistance)},_setOrthoSize:function(t){this._orthoSize=Math.max(Math.min(t,this.maxOrthographicSize),this.minOrthographicSize);var e=this.getCamera(),r=this._orthoSize,i=r/this.viewGL.viewport.height*this.viewGL.viewport.width;e.left=-i/2,e.right=i/2,e.top=r/2,e.bottom=-r/2},_updatePan:function(t){var e=this._panVelocity,r=this._distance,i=this.getCamera(),a=i.worldTransform.y,n=i.worldTransform.x;this._center.scaleAndAdd(n,-e.x*r/200).scaleAndAdd(a,-e.y*r/200),this._vectorDamping(e,0)},_updateTransform:function(){var t=this.getCamera(),e=new S,r=this._theta+Math.PI/2,i=this._phi+Math.PI/2,a=Math.sin(r);e.x=a*Math.cos(i),e.y=-Math.cos(r),e.z=a*Math.sin(i),t.position.copy(this._center).scaleAndAdd(e,this._distance),t.rotation.identity().rotateY(-this._phi).rotateX(-this._theta)},_startCountingStill:function(){clearTimeout(this._stillTimeout);var t=this.autoRotateAfterStill,e=this;!isNaN(t)&&t>0&&(this._stillTimeout=setTimeout(function(){e._rotating=!0},t*1e3))},_vectorDamping:function(t,e){var r=t.len();r=r*e,r<1e-4&&(r=0),t.normalize().scale(r)},_decomposeTransform:function(){if(this.getCamera()){this.getCamera().updateWorldTransform();var t=this.getCamera().worldTransform.z,e=Math.asin(t.y),r=Math.atan2(t.x,t.z);this._theta=e,this._phi=-r,this.setBeta(this.getBeta()),this.setAlpha(this.getAlpha()),this.getCamera().aspect?this._setDistance(this.getCamera().position.dist(this._center)):this._setOrthoSize(this.getCamera().top-this.getCamera().bottom)}},_mouseDownHandler:function(t){if(!t.target&&!this._isAnimating()){var e=t.offsetX,r=t.offsetY;this.viewGL&&!this.viewGL.containPoint(e,r)||(this.zr.on("mousemove",this._mouseMoveHandler),this.zr.on("mouseup",this._mouseUpHandler),t.event.targetTouches?t.event.targetTouches.length===1&&(this._mode="rotate"):t.event.button===Tn[this.rotateMouseButton]?this._mode="rotate":t.event.button===Tn[this.panMouseButton]?this._mode="pan":this._mode="",this._rotateVelocity.set(0,0),this._rotating=!1,this.autoRotate&&this._startCountingStill(),this._mouseX=t.offsetX,this._mouseY=t.offsetY)}},_mouseMoveHandler:function(t){if(!(t.target&&t.target.__isGLToZRProxy)&&!this._isAnimating()){var e=bn(this.panSensitivity),r=bn(this.rotateSensitivity);this._mode==="rotate"?(this._rotateVelocity.y=(t.offsetX-this._mouseX)/this.zr.getHeight()*2*r[0],this._rotateVelocity.x=(t.offsetY-this._mouseY)/this.zr.getWidth()*2*r[1]):this._mode==="pan"&&(this._panVelocity.x=(t.offsetX-this._mouseX)/this.zr.getWidth()*e[0]*400,this._panVelocity.y=(-t.offsetY+this._mouseY)/this.zr.getHeight()*e[1]*400),this._mouseX=t.offsetX,this._mouseY=t.offsetY,t.event.preventDefault()}},_mouseWheelHandler:function(t){if(!this._isAnimating()){var e=t.event.wheelDelta||-t.event.detail;this._zoomHandler(t,e)}},_pinchHandler:function(t){this._isAnimating()||(this._zoomHandler(t,t.pinchScale>1?1:-1),this._mode="")},_zoomHandler:function(t,e){if(e!==0){var r=t.offsetX,i=t.offsetY;if(!(this.viewGL&&!this.viewGL.containPoint(r,i))){var a;this._projection==="perspective"?a=Math.max(Math.max(Math.min(this._distance-this.minDistance,this.maxDistance-this._distance))/20,.5):a=Math.max(Math.max(Math.min(this._orthoSize-this.minOrthographicSize,this.maxOrthographicSize-this._orthoSize))/20,.5),this._zoomSpeed=(e>0?-1:1)*a*this.zoomSensitivity,this._rotating=!1,this.autoRotate&&this._mode==="rotate"&&this._startCountingStill(),t.event.preventDefault()}}},_mouseUpHandler:function(){this.zr.off("mousemove",this._mouseMoveHandler),this.zr.off("mouseup",this._mouseUpHandler)},_isRightMouseButtonUsed:function(){return this.rotateMouseButton==="right"||this.panMouseButton==="right"},_contextMenuHandler:function(t){this._isRightMouseButtonUsed()&&t.preventDefault()},_addAnimator:function(t){var e=this._animators;return e.push(t),t.done(function(){var r=e.indexOf(t);r>=0&&e.splice(r,1)}),t}});Object.defineProperty(yo.prototype,"autoRotate",{get:function(t){return this._autoRotate},set:function(t){this._autoRotate=t,this._rotating=t}});function Gi(){}Gi.prototype={constructor:Gi,setScene:function(t){this._scene=t,this._skybox&&this._skybox.attachScene(this._scene)},initLight:function(t){this._lightRoot=t,this.mainLight=new E.DirectionalLight({shadowBias:.005}),this.ambientLight=new E.AmbientLight,t.add(this.mainLight),t.add(this.ambientLight)},dispose:function(){this._lightRoot&&(this._lightRoot.remove(this.mainLight),this._lightRoot.remove(this.ambientLight))},updateLight:function(t){var e=this.mainLight,r=this.ambientLight,i=t.getModel("light"),a=i.getModel("main"),n=i.getModel("ambient");e.intensity=a.get("intensity"),r.intensity=n.get("intensity"),e.color=E.parseColor(a.get("color")).slice(0,3),r.color=E.parseColor(n.get("color")).slice(0,3);var o=a.get("alpha")||0,s=a.get("beta")||0;e.position.setArray(E.directionFromAlphaBeta(o,s)),e.lookAt(E.Vector3.ZERO),e.castShadow=a.get("shadow"),e.shadowResolution=E.getShadowResolution(a.get("shadowQuality"))},updateAmbientCubemap:function(t,e,r){var i=e.getModel("light.ambientCubemap"),a=i.get("texture");if(a){this._cubemapLightsCache=this._cubemapLightsCache||{};var n=this._cubemapLightsCache[a];if(!n){var o=this;n=this._cubemapLightsCache[a]=E.createAmbientCubemap(i.option,t,r,function(){o._isSkyboxFromAmbientCubemap&&o._skybox.setEnvironmentMap(n.specular.cubemap),r.getZr().refresh()})}this._lightRoot.add(n.diffuse),this._lightRoot.add(n.specular),this._currentCubemapLights=n}else this._currentCubemapLights&&(this._lightRoot.remove(this._currentCubemapLights.diffuse),this._lightRoot.remove(this._currentCubemapLights.specular),this._currentCubemapLights=null)},updateSkybox:function(t,e,r){var i=e.get("environment"),a=this;function n(){return a._skybox=a._skybox||new cr,a._skybox}var o=n();if(i&&i!=="none")if(i==="auto")if(this._isSkyboxFromAmbientCubemap=!0,this._currentCubemapLights){var s=this._currentCubemapLights.specular.cubemap;o.setEnvironmentMap(s),this._scene&&o.attachScene(this._scene),o.material.set("lod",3)}else this._skybox&&this._skybox.detachScene();else if(typeof i=="object"&&i.colorStops||typeof i=="string"&&Sn(i)){this._isSkyboxFromAmbientCubemap=!1;var u=new E.Texture2D({anisotropic:8,flipY:!1});o.setEnvironmentMap(u);var l=u.image=document.createElement("canvas");l.width=l.height=16;var h=l.getContext("2d"),c=new Mn({shape:{x:0,y:0,width:16,height:16},style:{fill:i}});qi(h,c),o.attachScene(this._scene)}else{this._isSkyboxFromAmbientCubemap=!1;var u=E.loadTexture(i,r,{anisotropic:8,flipY:!1});o.setEnvironmentMap(u),o.attachScene(this._scene)}else this._skybox&&this._skybox.detachScene(this._scene),this._skybox=null;var d=e.coordinateSystem;if(this._skybox)if(d&&d.viewGL&&i!=="auto"&&!(i.match&&i.match(/.hdr$/))){var f=d.viewGL.isLinearSpace()?"define":"undefine";this._skybox.material[f]("fragment","SRGB_DECODE")}else this._skybox.material.undefine("fragment","SRGB_DECODE")}};var Jr=Zi.extend({type:"grid3D",dependencies:["xAxis3D","yAxis3D","zAxis3D"],defaultOption:{show:!0,zlevel:-10,left:0,top:0,width:"100%",height:"100%",environment:"auto",boxWidth:100,boxHeight:100,boxDepth:100,axisPointer:{show:!0,lineStyle:{color:"rgba(0, 0, 0, 0.8)",width:1},label:{show:!0,formatter:null,margin:8,textStyle:{fontSize:14,color:"#fff",backgroundColor:"rgba(0,0,0,0.5)",padding:3,borderRadius:3}}},axisLine:{show:!0,lineStyle:{color:"#333",width:2,type:"solid"}},axisTick:{show:!0,inside:!1,length:3,lineStyle:{width:1}},axisLabel:{show:!0,inside:!1,rotate:0,margin:8,textStyle:{fontSize:12}},splitLine:{show:!0,lineStyle:{color:["#ccc"],width:1,type:"solid"}},splitArea:{show:!1,areaStyle:{color:["rgba(250,250,250,0.3)","rgba(200,200,200,0.3)"]}},light:{main:{alpha:30,beta:40},ambient:{intensity:.4}},viewControl:{alpha:20,beta:40,autoRotate:!1,distance:200,minDistance:40,maxDistance:400}}});oe(Jr.prototype,Bh);oe(Jr.prototype,Fh);oe(Jr.prototype,Uh);var be=Zt.vec3,xo=J.extend(function(){return{segmentScale:1,useNativeLine:!0,attributes:{position:new J.Attribute("position","float",3,"POSITION"),normal:new J.Attribute("normal","float",3,"NORMAL"),color:new J.Attribute("color","float",4,"COLOR")}}},{resetOffset:function(){this._vertexOffset=0,this._faceOffset=0},setQuadCount:function(t){var e=this.attributes,r=this.getQuadVertexCount()*t,i=this.getQuadTriangleCount()*t;this.vertexCount!==r&&(e.position.init(r),e.normal.init(r),e.color.init(r)),this.triangleCount!==i&&(this.indices=r>65535?new Uint32Array(i*3):new Uint16Array(i*3))},getQuadVertexCount:function(){return 4},getQuadTriangleCount:function(){return 2},addQuad:(function(){var t=be.create(),e=be.create(),r=be.create(),i=[0,3,1,3,2,1];return function(a,n){var o=this.attributes.position,s=this.attributes.normal,u=this.attributes.color;be.sub(t,a[1],a[0]),be.sub(e,a[2],a[1]),be.cross(r,t,e),be.normalize(r,r);for(var l=0;l<4;l++)o.set(this._vertexOffset+l,a[l]),u.set(this._vertexOffset+l,n),s.set(this._vertexOffset+l,r);for(var h=this._faceOffset*3,l=0;l<6;l++)this.indices[h+l]=i[l]+this._vertexOffset;this._vertexOffset+=4,this._faceOffset+=2}})()});me(xo.prototype,Qr);var Wi=wt.firstNotNull,dc={x:0,y:2,z:1};function pc(t,e,r,i){var a=[0,0,0],n=i<0?r.getExtentMin():r.getExtentMax();a[dc[r.dim]]=n,t.position.setArray(a),t.rotation.identity(),e.distance=-Math.abs(n),e.normal.set(0,0,0),r.dim==="x"?(t.rotation.rotateY(i*Math.PI/2),e.normal.x=-i):r.dim==="z"?(t.rotation.rotateX(-i*Math.PI/2),e.normal.y=-i):(i>0&&t.rotation.rotateY(Math.PI),e.normal.z=-i)}function $r(t,e,r){this.rootNode=new E.Node;var i=new E.Mesh({geometry:new gr({useNativeLine:!1}),material:e,castShadow:!1,ignorePicking:!0,$ignorePicking:!0,renderOrder:1}),a=new E.Mesh({geometry:new xo,material:r,castShadow:!1,culling:!1,ignorePicking:!0,$ignorePicking:!0,renderOrder:0});this.rootNode.add(a),this.rootNode.add(i),this.faceInfo=t,this.plane=new E.Plane,this.linesMesh=i,this.quadsMesh=a}$r.prototype.update=function(t,e,r){var i=t.coordinateSystem,a=[i.getAxis(this.faceInfo[0]),i.getAxis(this.faceInfo[1])],n=this.linesMesh.geometry,o=this.quadsMesh.geometry;n.convertToDynamicArray(!0),o.convertToDynamicArray(!0),this._updateSplitLines(n,a,t,r),this._udpateSplitAreas(o,a,t,r),n.convertToTypedArray(),o.convertToTypedArray();var s=i.getAxis(this.faceInfo[2]);pc(this.rootNode,this.plane,s,this.faceInfo[3])};$r.prototype._updateSplitLines=function(t,e,r,i){var a=i.getDevicePixelRatio();e.forEach(function(n,o){var s=n.model,u=e[1-o].getExtent();if(!n.scale.isBlank()){var l=s.getModel("splitLine",r.getModel("splitLine"));if(l.get("show")){var h=l.getModel("lineStyle"),c=h.get("color"),d=Wi(h.get("opacity"),1),f=Wi(h.get("width"),1);c=ee(c)?c:[c];for(var p=n.getTicksCoords({tickModel:l}),m=0,_=0;_<p.length;_++){var g=p[_].coord,x=E.parseColor(c[m%c.length]);x[3]*=d;var T=[0,0,0],v=[0,0,0];T[o]=v[o]=g,T[1-o]=u[0],v[1-o]=u[1],t.addLine(T,v,x,f*a),m++}}}})};$r.prototype._udpateSplitAreas=function(t,e,r,i){e.forEach(function(a,n){var o=a.model,s=e[1-n].getExtent();if(!a.scale.isBlank()){var u=o.getModel("splitArea",r.getModel("splitArea"));if(u.get("show")){var l=u.getModel("areaStyle"),h=l.get("color"),c=Wi(l.get("opacity"),1);h=ee(h)?h:[h];for(var d=a.getTicksCoords({tickModel:u,clamp:!0}),f=0,p=[0,0,0],m=[0,0,0],_=0;_<d.length;_++){var g=d[_].coord,x=[0,0,0],T=[0,0,0];if(x[n]=T[n]=g,x[1-n]=s[0],T[1-n]=s[1],_===0){p=x,m=T;continue}var v=E.parseColor(h[f%h.length]);v[3]*=c,t.addQuad([p,x,T,m],v),p=x,m=T,f++}}}})};var we=wt.firstNotNull,Ee={x:0,y:2,z:1};function la(t,e){var r=new E.Mesh({geometry:new gr({useNativeLine:!1}),material:e,castShadow:!1,ignorePicking:!0,renderOrder:2}),i=new oa;i.material.depthMask=!1;var a=new E.Node;a.add(r),a.add(i),this.rootNode=a,this.dim=t,this.linesMesh=r,this.labelsMesh=i,this.axisLineCoords=null,this.labelElements=[]}var Pi={x:"y",y:"x",z:"y"};la.prototype.update=function(t,e,r){var i=t.coordinateSystem,a=i.getAxis(this.dim),n=this.linesMesh.geometry,o=this.labelsMesh.geometry;n.convertToDynamicArray(!0),o.convertToDynamicArray(!0);var s=a.model,u=a.getExtent(),O=r.getDevicePixelRatio(),l=s.getModel("axisLine",t.getModel("axisLine")),h=s.getModel("axisTick",t.getModel("axisTick")),c=s.getModel("axisLabel",t.getModel("axisLabel")),d=l.get("lineStyle.color");if(l.get("show")){var f=l.getModel("lineStyle"),p=[0,0,0],m=[0,0,0],_=Ee[a.dim];p[_]=u[0],m[_]=u[1],this.axisLineCoords=[p,m];var g=E.parseColor(d),x=we(f.get("width"),1),T=we(f.get("opacity"),1);g[3]*=T,n.addLine(p,m,g,x*O)}if(h.get("show")){var v=h.getModel("lineStyle"),w=E.parseColor(we(v.get("color"),d)),x=we(v.get("width"),1);w[3]*=we(v.get("opacity"),1);for(var b=a.getTicksCoords(),L=h.get("length"),A=0;A<b.length;A++){var P=b[A].coord,p=[0,0,0],m=[0,0,0],_=Ee[a.dim],H=Ee[Pi[a.dim]];p[_]=m[_]=P,m[H]=L,n.addLine(p,m,w,x*O)}}this.labelElements=[];var O=r.getDevicePixelRatio();if(c.get("show"))for(var b=a.getTicksCoords(),z=s.get("data"),k=c.get("margin"),F=a.getViewLabels(),A=0;A<F.length;A++){var W=In(F[A].tick)?F[A].tick.value:F[A].tickValue,X=F[A].formattedLabel,j=F[A].rawLabel,P=a.dataToCoord(W),it=[0,0,0],_=Ee[a.dim],H=Ee[Pi[a.dim]];it[_]=it[_]=P,it[H]=k;var _t=c;z&&z[W]&&z[W].textStyle&&(_t=new Rn(z[W].textStyle,c,s.ecModel));var St=we(_t.get("color"),d),ft=new Ir({style:Br(_t,{text:X,fill:typeof St=="function"?St(a.type==="category"?j:a.type==="value"?W+"":W,A):St,verticalAlign:"top",align:"left"})}),yt=e.add(ft),dt=ft.getBoundingRect();o.addSprite(it,[dt.width*O,dt.height*O],yt),this.labelElements.push(ft)}if(s.get("name")){var Mt=s.getModel("nameTextStyle"),it=[0,0,0],_=Ee[a.dim],H=Ee[Pi[a.dim]],Ft=we(Mt.get("color"),d),It=Mt.get("borderColor"),x=Mt.get("borderWidth");it[_]=it[_]=(u[0]+u[1])/2,it[H]=s.get("nameGap");var ft=new Ir({style:Br(Mt,{text:s.get("name"),fill:Ft,stroke:It,lineWidth:x})}),yt=e.add(ft),dt=ft.getBoundingRect();o.addSprite(it,[dt.width*O,dt.height*O],yt),ft.__idx=this.labelElements.length,this.nameLabelElement=ft}this.labelsMesh.material.set("textureAtlas",e.getTexture()),this.labelsMesh.material.set("uvScale",e.getCoordsScale()),n.convertToTypedArray(),o.convertToTypedArray()};la.prototype.setSpriteAlign=function(t,e,r){for(var i=r.getDevicePixelRatio(),a=this.labelsMesh.geometry,n=0;n<this.labelElements.length;n++){var o=this.labelElements[n],s=o.getBoundingRect();a.setSpriteAlign(n,[s.width*i,s.height*i],t,e)}var u=this.nameLabelElement;if(u){var s=u.getBoundingRect();a.setSpriteAlign(u.__idx,[s.width*i,s.height*i],t,e),a.dirty()}this.textAlign=t,this.textVerticalAlign=e};var wn=wt.firstNotNull;E.Shader.import(ao);var Se={x:0,y:2,z:1};const mc=Cn.extend({type:"grid3D",__ecgl__:!0,init:function(t,e){var r=[["y","z","x",-1,"left"],["y","z","x",1,"right"],["x","y","z",-1,"bottom"],["x","y","z",1,"top"],["x","z","y",-1,"far"],["x","z","y",1,"near"]],i=["x","y","z"],a=new E.Material({shader:E.createShader("ecgl.color"),depthMask:!1,transparent:!0}),n=new E.Material({shader:E.createShader("ecgl.meshLines3D"),depthMask:!1,transparent:!0});a.define("fragment","DOUBLE_SIDED"),a.define("both","VERTEX_COLOR"),this.groupGL=new E.Node,this._control=new yo({zr:e.getZr()}),this._control.init(),this._faces=r.map(function(s){var u=new $r(s,n,a);return this.groupGL.add(u.rootNode),u},this),this._axes=i.map(function(s){var u=new la(s,n);return this.groupGL.add(u.rootNode),u},this);var o=e.getDevicePixelRatio();this._axisLabelSurface=new kr({width:256,height:256,devicePixelRatio:o}),this._axisLabelSurface.onupdate=function(){e.getZr().refresh()},this._axisPointerLineMesh=new E.Mesh({geometry:new gr({useNativeLine:!1}),material:n,castShadow:!1,ignorePicking:!0,renderOrder:3}),this.groupGL.add(this._axisPointerLineMesh),this._axisPointerLabelsSurface=new kr({width:128,height:128,devicePixelRatio:o}),this._axisPointerLabelsMesh=new oa({ignorePicking:!0,renderOrder:4,castShadow:!1}),this._axisPointerLabelsMesh.material.set("textureAtlas",this._axisPointerLabelsSurface.getTexture()),this.groupGL.add(this._axisPointerLabelsMesh),this._lightRoot=new E.Node,this._sceneHelper=new Gi,this._sceneHelper.initLight(this._lightRoot)},render:function(t,e,r){this._model=t,this._api=r;var i=t.coordinateSystem;i.viewGL.add(this._lightRoot),t.get("show")?i.viewGL.add(this.groupGL):i.viewGL.remove(this.groupGL);var a=this._control;a.setViewGL(i.viewGL);var n=t.getModel("viewControl");a.setFromViewControlModel(n,0),this._axisLabelSurface.clear(),a.off("update"),t.get("show")&&(this._faces.forEach(function(o){o.update(t,e,r)},this),this._axes.forEach(function(o){o.update(t,this._axisLabelSurface,r)},this)),a.on("update",this._onCameraChange.bind(this,t,r),this),this._sceneHelper.setScene(i.viewGL.scene),this._sceneHelper.updateLight(t),i.viewGL.setPostEffect(t.getModel("postEffect"),r),i.viewGL.setTemporalSuperSampling(t.getModel("temporalSuperSampling")),this._initMouseHandler(t)},afterRender:function(t,e,r,i){var a=i.renderer;this._sceneHelper.updateAmbientCubemap(a,t,r),this._sceneHelper.updateSkybox(a,t,r)},showAxisPointer:function(t,e,r,i){this._doShowAxisPointer(),this._updateAxisPointer(i.value)},hideAxisPointer:function(t,e,r,i){this._doHideAxisPointer()},_initMouseHandler:function(t){var e=t.coordinateSystem,r=e.viewGL;t.get("show")&&t.get("axisPointer.show")?r.on("mousemove",this._updateAxisPointerOnMousePosition,this):r.off("mousemove",this._updateAxisPointerOnMousePosition)},_updateAxisPointerOnMousePosition:function(t){if(!t.target){for(var e=this._model,r=e.coordinateSystem,i=r.viewGL,a=i.castRay(t.offsetX,t.offsetY,new E.Ray),n,o=0;o<this._faces.length;o++){var s=this._faces[o];if(!s.rootNode.invisible){s.plane.normal.dot(i.camera.worldTransform.z)<0&&s.plane.normal.negate();var u=a.intersectPlane(s.plane);if(u){var l=r.getAxis(s.faceInfo[0]),h=r.getAxis(s.faceInfo[1]),c=Se[s.faceInfo[0]],d=Se[s.faceInfo[1]];l.contain(u.array[c])&&h.contain(u.array[d])&&(n=u)}}}if(n){var f=r.pointToData(n.array,[],!0);this._updateAxisPointer(f),this._doShowAxisPointer()}else this._doHideAxisPointer()}},_onCameraChange:function(t,e){t.get("show")&&(this._updateFaceVisibility(),this._updateAxisLinePosition());var r=this._control;e.dispatchAction({type:"grid3DChangeCamera",alpha:r.getAlpha(),beta:r.getBeta(),distance:r.getDistance(),center:r.getCenter(),from:this.uid,grid3DId:t.id})},_updateFaceVisibility:function(){var t=this._control.getCamera(),e=new E.Vector3;t.update();for(var r=0;r<this._faces.length/2;r++){for(var i=[],a=0;a<2;a++){var n=this._faces[r*2+a];n.rootNode.getWorldPosition(e),e.transformMat4(t.viewMatrix),i[a]=e.z}var o=i[0]>i[1]?0:1,s=this._faces[r*2+o],u=this._faces[r*2+1-o];s.rootNode.invisible=!0,u.rootNode.invisible=!1}},_updateAxisLinePosition:function(){var t=this._model.coordinateSystem,e=t.getAxis("x"),r=t.getAxis("y"),i=t.getAxis("z"),a=i.getExtentMax(),n=i.getExtentMin(),o=e.getExtentMin(),s=e.getExtentMax(),u=r.getExtentMax(),l=r.getExtentMin(),h=this._axes[0].rootNode,c=this._axes[1].rootNode,d=this._axes[2].rootNode,f=this._faces,p=f[4].rootNode.invisible?l:u,m=f[2].rootNode.invisible?a:n,_=f[0].rootNode.invisible?o:s,g=f[2].rootNode.invisible?a:n,x=f[0].rootNode.invisible?s:o,T=f[4].rootNode.invisible?l:u;h.rotation.identity(),c.rotation.identity(),d.rotation.identity(),f[4].rootNode.invisible&&(this._axes[0].flipped=!0,h.rotation.rotateX(Math.PI)),f[0].rootNode.invisible&&(this._axes[1].flipped=!0,c.rotation.rotateZ(Math.PI)),f[4].rootNode.invisible&&(this._axes[2].flipped=!0,d.rotation.rotateY(Math.PI)),h.position.set(0,m,p),c.position.set(_,g,0),d.position.set(x,0,T),h.update(),c.update(),d.update(),this._updateAxisLabelAlign()},_updateAxisLabelAlign:function(){var t=this._control.getCamera(),e=[new E.Vector4,new E.Vector4],r=new E.Vector4;this.groupGL.getWorldPosition(r),r.w=1,r.transformMat4(t.viewMatrix).transformMat4(t.projectionMatrix),r.x/=r.w,r.y/=r.w,this._axes.forEach(function(i){var a=i.axisLineCoords;i.labelsMesh.geometry;for(var n=0;n<e.length;n++)e[n].setArray(a[n]),e[n].w=1,e[n].transformMat4(i.rootNode.worldTransform).transformMat4(t.viewMatrix).transformMat4(t.projectionMatrix),e[n].x/=e[n].w,e[n].y/=e[n].w;var o=e[1].x-e[0].x,s=e[1].y-e[0].y,u=(e[1].x+e[0].x)/2,l=(e[1].y+e[0].y)/2,h,c;Math.abs(s/o)<.5?(h="center",c=l>r.y?"bottom":"top"):(c="middle",h=u>r.x?"left":"right"),i.setSpriteAlign(h,c,this._api)},this)},_doShowAxisPointer:function(){this._axisPointerLineMesh.invisible&&(this._axisPointerLineMesh.invisible=!1,this._axisPointerLabelsMesh.invisible=!1,this._api.getZr().refresh())},_doHideAxisPointer:function(){this._axisPointerLineMesh.invisible||(this._axisPointerLineMesh.invisible=!0,this._axisPointerLabelsMesh.invisible=!0,this._api.getZr().refresh())},_updateAxisPointer:function(t){var e=this._model.coordinateSystem,r=e.dataToPoint(t),i=this._axisPointerLineMesh,a=i.geometry,n=this._model.getModel("axisPointer"),o=this._api.getDevicePixelRatio();a.convertToDynamicArray(!0);function s(A){return wt.firstNotNull(A.model.get("axisPointer.show"),n.get("show"))}function u(A){var P=A.model.getModel("axisPointer",n),H=P.getModel("lineStyle"),O=E.parseColor(H.get("color")),z=wn(H.get("width"),1),k=wn(H.get("opacity"),1);return O[3]*=k,{color:O,lineWidth:z}}for(var l=0;l<this._faces.length;l++){var h=this._faces[l];if(!h.rootNode.invisible){for(var c=h.faceInfo,d=c[3]<0?e.getAxis(c[2]).getExtentMin():e.getAxis(c[2]).getExtentMax(),f=Se[c[2]],p=0;p<2;p++){var m=c[p],_=c[1-p],g=e.getAxis(m),x=e.getAxis(_);if(s(g)){var T=[0,0,0],v=[0,0,0],w=Se[m],b=Se[_];T[w]=v[w]=r[w],T[f]=v[f]=d,T[b]=x.getExtentMin(),v[b]=x.getExtentMax();var L=u(g);a.addLine(T,v,L.color,L.lineWidth*o)}}if(s(e.getAxis(c[2]))){var T=r.slice(),v=r.slice();v[f]=d;var L=u(e.getAxis(c[2]));a.addLine(T,v,L.color,L.lineWidth*o)}}}a.convertToTypedArray(),this._updateAxisPointerLabelsMesh(t),this._api.getZr().refresh()},_updateAxisPointerLabelsMesh:function(t){var e=this._model,r=this._axisPointerLabelsMesh,i=this._axisPointerLabelsSurface,a=e.coordinateSystem,n=e.getModel("axisPointer");r.geometry.convertToDynamicArray(!0),i.clear();var o={x:"y",y:"x",z:"y"};this._axes.forEach(function(s,u){var l=a.getAxis(s.dim),h=l.model,c=h.getModel("axisPointer",n),d=c.getModel("label"),f=c.get("lineStyle.color");if(!(!d.get("show")||!c.get("show"))){var p=t[u],m=d.get("formatter"),_=l.scale.getLabel({value:p});if(m!=null)_=m(_,t);else if(l.scale.type==="interval"||l.scale.type==="log"){var g=Do(l.scale.getTicks()[0]);_=p.toFixed(g+2)}var x=d.get("color"),T=new Ir({style:Br(d,{text:_,fill:x||f,align:"left",verticalAlign:"top"})}),v=i.add(T),w=T.getBoundingRect(),b=this._api.getDevicePixelRatio(),L=s.rootNode.position.toArray(),A=Se[o[s.dim]];L[A]+=(s.flipped?-1:1)*d.get("margin"),L[Se[s.dim]]=l.dataToCoord(t[u]),r.geometry.addSprite(L,[w.width*b,w.height*b],v,s.textAlign,s.textVerticalAlign)}},this),i.getZr().refreshImmediately(),r.material.set("uvScale",i.getCoordsScale()),r.geometry.convertToTypedArray()},dispose:function(){this.groupGL.removeAll(),this._control.dispose(),this._axisLabelSurface.dispose(),this._axisPointerLabelsSurface.dispose()}});function pr(t){Dn.call(this,t),this.type="cartesian3D",this.dimensions=["x","y","z"],this.size=[0,0,0]}pr.prototype={constructor:pr,model:null,containPoint:function(t){return this.getAxis("x").contain(t[0])&&this.getAxis("y").contain(t[2])&&this.getAxis("z").contain(t[1])},containData:function(t){return this.getAxis("x").containData(t[0])&&this.getAxis("y").containData(t[1])&&this.getAxis("z").containData(t[2])},dataToPoint:function(t,e,r){return e=e||[],e[0]=this.getAxis("x").dataToCoord(t[0],r),e[2]=this.getAxis("y").dataToCoord(t[1],r),e[1]=this.getAxis("z").dataToCoord(t[2],r),e},pointToData:function(t,e,r){return e=e||[],e[0]=this.getAxis("x").coordToData(t[0],r),e[1]=this.getAxis("y").coordToData(t[2],r),e[2]=this.getAxis("z").coordToData(t[1],r),e}};Ln(pr,Dn);function Xr(t,e,r){Yi.call(this,t,e,r)}Xr.prototype={constructor:Xr,getExtentMin:function(){var t=this._extent;return Math.min(t[0],t[1])},getExtentMax:function(){var t=this._extent;return Math.max(t[0],t[1])},calculateCategoryInterval:function(){return Math.floor(this.scale.count()/8)}};Ln(Xr,Yi);function _c(t,e){var r=t.getBoxLayoutParams(),i=Xs(r,{width:e.getWidth(),height:e.getHeight()});i.y=e.getHeight()-i.y-i.height,this.viewGL.setViewport(i.x,i.y,i.width,i.height,e.getDevicePixelRatio());var a=t.get("boxWidth"),n=t.get("boxHeight"),o=t.get("boxDepth");this.getAxis("x").setExtent(-a/2,a/2),this.getAxis("y").setExtent(o/2,-o/2),this.getAxis("z").setExtent(-n/2,n/2),this.size=[a,n,o]}function gc(t,e){var r={};function i(a,n){r[a]=r[a]||[1/0,-1/0],r[a][0]=Math.min(n[0],r[a][0]),r[a][1]=Math.max(n[1],r[a][1])}t.eachSeries(function(a){if(a.coordinateSystem===this){var n=a.getData();["x","y","z"].forEach(function(o){n.mapDimensionsAll(o,!0).forEach(function(s){i(o,n.getDataExtent(s,!0))})})}},this),["xAxis3D","yAxis3D","zAxis3D"].forEach(function(a){t.eachComponent(a,function(n){var o=a.charAt(0),s=n.getReferringComponents("grid3D").models[0],u=s.coordinateSystem;if(u===this){var l=u.getAxis(o);if(!l){var h=js(r[o]||[1/0,-1/0],n);l=new Xr(o,h),l.type=n.get("type");var c=l.type==="category";l.onBand=c&&n.get("boundaryGap"),l.inverse=n.get("inverse"),n.axis=l,l.model=n,l.getLabelModel=function(){return n.getModel("axisLabel",s.getModel("axisLabel"))},l.getTickModel=function(){return n.getModel("axisTick",s.getModel("axisTick"))},u.addAxis(l)}}},this)},this),this.resize(this.model,e)}var vc={dimensions:pr.prototype.dimensions,create:function(t,e){var r=[];t.eachComponent("grid3D",function(n){n.__viewGL=n.__viewGL||new st;var o=new pr;o.model=n,o.viewGL=n.__viewGL,n.coordinateSystem=o,r.push(o),o.resize=_c,o.update=gc});var i=["xAxis3D","yAxis3D","zAxis3D"];function a(n,o){return i.map(function(s){var u=n.getReferringComponents(s).models[0];return u==null&&(u=o.getComponent(s)),u})}return t.eachSeries(function(n){if(n.get("coordinateSystem")==="cartesian3D"){var o=n.getReferringComponents("grid3D").models[0];if(o==null){var s=a(n,t),o=s[0].getCoordSysModel();s.forEach(function(h){h.getCoordSysModel()})}var u=o.coordinateSystem;n.coordinateSystem=u}}),r}},To=Zi.extend({type:"cartesian3DAxis",axis:null,getCoordSysModel:function(){return this.ecModel.queryComponents({mainType:"grid3D",index:this.option.gridIndex,id:this.option.gridId})[0]}});No(To);var bo={show:!0,grid3DIndex:0,inverse:!1,name:"",nameLocation:"middle",nameTextStyle:{fontSize:16},nameGap:20,axisPointer:{},axisLine:{},axisTick:{},axisLabel:{},splitArea:{}},yc=oe({boundaryGap:!0,axisTick:{alignWithLabel:!1,interval:"auto"},axisLabel:{interval:"auto"},axisPointer:{label:{show:!1}}},bo),ha=oe({boundaryGap:[0,0],splitNumber:5,axisPointer:{label:{}}},bo),xc=me({scale:!0,min:"dataMin",max:"dataMax"},ha),wo=me({logBase:10},ha);wo.scale=!0;const Tc={categoryAxis3D:yc,valueAxis3D:ha,timeAxis3D:xc,logAxis3D:wo};var bc=["value","category","time","log"];function wc(t,e,r,i,a){bc.forEach(function(n){var o=r.extend({type:e+"Axis3D."+n,__ordinalMeta:null,mergeDefaultAndTheme:function(s,u){var l=u.getTheme();oe(s,l.get(n+"Axis3D")),oe(s,this.getDefaultOption()),s.type=i(e,s)},optionUpdated:function(){var s=this.option;s.type==="category"&&(this.__ordinalMeta=Hs.createByAxisModel(this))},getCategories:function(){if(this.option.type==="category")return this.__ordinalMeta.categories},getOrdinalMeta:function(){return this.__ordinalMeta},defaultOption:oe(zs(Tc[n+"Axis3D"]),a||{},!0)});t.registerComponentModel(o)}),t.registerSubTypeDefaulter(e+"Axis3D",ks(i,e))}function Ec(t,e){return e.type||(e.data?"category":"value")}function Sc(t){t.registerComponentModel(Jr),t.registerComponentView(mc),t.registerCoordinateSystem("grid3D",vc),["x","y","z"].forEach(function(e){wc(t,e,To,Ec,{name:e.toUpperCase()});const r=t.ComponentView.extend({type:e+"Axis3D"});t.registerComponentView(r)}),t.registerAction({type:"grid3DChangeCamera",event:"grid3dcamerachanged",update:"series:updateCamera"},function(e,r){r.eachComponent({mainType:"grid3D",query:e},function(i){i.setView(e)})}),t.registerAction({type:"grid3DShowAxisPointer",event:"grid3dshowaxispointer",update:"grid3D:showAxisPointer"},function(e,r){}),t.registerAction({type:"grid3DHideAxisPointer",event:"grid3dhideaxispointer",update:"grid3D:hideAxisPointer"},function(e,r){})}jr([bh,Ah,Ih,Sc,Po,Ro,En]);function Cc({echartsRef:t,option:e}){return Eo.createElement(So,{ref:t,echarts:Ao,option:e,style:{width:"100%",height:"100%"},notMerge:!0})}export{Cc as default};
