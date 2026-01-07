// // ================= THREE.JS =================
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(70, window.innerWidth/window.innerHeight, 0.1, 1000);
// camera.position.z = 5;

// const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("three"), alpha: true });
// renderer.setSize(window.innerWidth, window.innerHeight);

// // LIGHT
// const light = new THREE.PointLight(0xffffff, 1);
// light.position.set(5, 5, 5);
// scene.add(light);

// // SHAPE
// let geometry = new THREE.IcosahedronGeometry(1, 3);
// let material = new THREE.MeshStandardMaterial({
//   color: 0x00ffff,
//   wireframe: false,
//   roughness: 0.3,
//   metalness: 0.6
// });

// const shape = new THREE.Mesh(geometry, material);
// shape.position.z = -1;
// scene.add(shape);

// // IDLE ANIMATION
// let idleRotation = 0;

// // ================= HAND TRACKING =================
// const video = document.getElementById("video");

// const hands = new Hands({
//   locateFile: file => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
// });

// hands.setOptions({
//   maxNumHands: 1,
//   modelComplexity: 1,
//   minDetectionConfidence: 0.7,
//   minTrackingConfidence: 0.7
// });

// hands.onResults(onHandResults);

// const cameraFeed = new Camera(video, {
//   onFrame: async () => {
//     await hands.send({ image: video });
//   },
//   width: 640,
//   height: 480
// });
// cameraFeed.start();

// // ================= HAND LOGIC =================
// function onHandResults(results) {
//   if (!results.multiHandLandmarks.length) return;

//   const lm = results.multiHandLandmarks[0];

//   // Barmoqlar masofasi
//   const thumb = lm[4];
//   const index = lm[8];

//   let dx = thumb.x - index.x;
//   let dy = thumb.y - index.y;
//   let dist = Math.sqrt(dx*dx + dy*dy);

//   // SHAKLNI BOSHQARISH
//   shape.scale.setScalar(1 + dist * 5);
//   shape.rotation.x = dy * 10;
//   shape.rotation.y = dx * 10;

//   // SHAKLNI MORPH QILISH
//   geometry.dispose();
//   geometry = new THREE.TorusKnotGeometry(
//     0.8 + dist,
//     0.25,
//     120,
//     16
//   );
//   shape.geometry = geometry;
// }

// // ================= RENDER LOOP =================
// function animate() {
//   requestAnimationFrame(animate);

//   // sekin o‘zi aylanib turadi
//   idleRotation += 0.003;
//   shape.rotation.z += 0.002;
//   shape.position.y = Math.sin(idleRotation) * 0.2;

//   renderer.render(scene, camera);
// }

// animate();





