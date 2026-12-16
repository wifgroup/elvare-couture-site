(function(){
  const mount=document.querySelector('#cloth-stage'); if(!mount||!window.THREE)return;
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(32,mount.clientWidth/mount.clientHeight,.1,100);camera.position.set(0,0,7.1);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
  const texture=new THREE.TextureLoader().load('assets/hero-textile.png');texture.colorSpace=THREE.SRGBColorSpace;
  const geo=new THREE.PlaneGeometry(6.8,4.45,90,60);const pos=geo.attributes.position;const base=[];for(let i=0;i<pos.count;i++)base.push(pos.getX(i),pos.getY(i),pos.getZ(i));
  const mat=new THREE.MeshStandardMaterial({map:texture,side:THREE.DoubleSide,roughness:.72,metalness:.08});const cloth=new THREE.Mesh(geo,mat);cloth.rotation.set(-.06,.08,-.08);scene.add(cloth);
  const frame=new THREE.Mesh(new THREE.TorusGeometry(3.25,.012,8,100),new THREE.MeshBasicMaterial({color:0xc3a56c,transparent:true,opacity:.45}));frame.rotation.x=Math.PI/2;frame.position.z=-.16;scene.add(frame);
  scene.add(new THREE.AmbientLight(0x8e6d58,1.7));const key=new THREE.PointLight(0xf1c788,12,12);key.position.set(-2,2,5);scene.add(key);const wine=new THREE.PointLight(0x692f3a,8,10);wine.position.set(3,-2,2);scene.add(wine);
  let tx=0,ty=0;mount.addEventListener('pointermove',e=>{const r=mount.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5});
  function resize(){camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)}window.addEventListener('resize',resize);
  function tick(t){requestAnimationFrame(tick);for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1];const wave=Math.sin(x*2.2+t*.0012+y*.7)*.14+Math.sin(y*3.1+t*.0017)*.08;pos.setZ(i,base[i*3+2]+wave+(x*x*.008));}pos.needsUpdate=true;cloth.rotation.y+=(tx*.18-cloth.rotation.y)*.035;cloth.rotation.x+=(-ty*.12-cloth.rotation.x)*.035;frame.rotation.z=t*.00008;renderer.render(scene,camera)}tick(0);
})();
