(function(){
  const mount=document.querySelector('#three-stage'); if(!mount||!window.THREE)return;
  const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0x120907,5,13);
  const camera=new THREE.PerspectiveCamera(35,mount.clientWidth/mount.clientHeight,.1,100);camera.position.set(0,0,6.2);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
  const group=new THREE.Group();scene.add(group);
  const gold=new THREE.MeshStandardMaterial({color:0xb99a61,metalness:.72,roughness:.24});
  const dark=new THREE.MeshStandardMaterial({color:0x3b201a,metalness:.3,roughness:.42,wireframe:true,transparent:true,opacity:.42});
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.04,.16,180,18,2,3),gold);group.add(knot);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.55,.008,12,160),new THREE.MeshBasicMaterial({color:0xc3a56c,transparent:true,opacity:.7}));ring.rotation.x=Math.PI/2.5;group.add(ring);
  const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(1.82,2),dark);group.add(shell);
  const points=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xd7bd86,size:.025,transparent:true,opacity:.75}));const arr=[];for(let i=0;i<280;i++){const a=Math.random()*Math.PI*2,b=Math.random()*Math.PI;const r=2.2+Math.random()*.8;arr.push(Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r)}points.geometry.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));group.add(points);
  scene.add(new THREE.AmbientLight(0x8b6348,1.2));const key=new THREE.PointLight(0xe1b775,12,12);key.position.set(3,2,4);scene.add(key);const fill=new THREE.PointLight(0x572d38,8,10);fill.position.set(-3,-1,2);scene.add(fill);
  let px=0,py=0;mount.addEventListener('pointermove',e=>{const r=mount.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5});
  function resize(){camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)}window.addEventListener('resize',resize);
  function tick(t){requestAnimationFrame(tick);group.rotation.y+=(px*.65-group.rotation.y)*.025;group.rotation.x+=(py*.35-group.rotation.x)*.025;group.rotation.z=t*.00008;knot.rotation.z=t*.00022;ring.rotation.z=-t*.00018;points.rotation.y=t*.00004;renderer.render(scene,camera)}tick(0);
})();
