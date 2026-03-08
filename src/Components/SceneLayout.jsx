// // src/Components/SceneLayout.jsx

// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";

// // Define your 3D scene elements here
// const Scene = () => {
//   return (
//     <>
//       <ambientLight intensity={0.5} />
//       <OrbitControls enableZoom={false} />
//       {/* You can add your 3D objects like the FloatingCube here if you want them in the background */}
//       {/* 
//       <mesh>
//         <boxGeometry args={[1, 1, 1]} />
//         <meshStandardMaterial color="hotpink" />
//       </mesh>
//       */}
//     </>
//   );
// };

// export default function SceneLayout({ children }) {
//   return (
//     <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
//       <Canvas
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "100%",
//           zIndex: 1, // Ensure canvas is in the background
//         }}
//         camera={{ position: [0, 0, 6], fov: 50 }}
//       >
//         <Scene />
//       </Canvas>
//       {/* The children (your HTML UI) will be rendered on top */}
//       <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
//     </div>
//   );
// }
