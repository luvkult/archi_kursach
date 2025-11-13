import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import './House3D.css'

function LandscapePark({ position }) {
  const sceneRef = useRef()
  const tree1Ref = useRef()
  const tree2Ref = useRef()
  const tree3Ref = useRef()
  const tree4Ref = useRef()
  const benchRef = useRef()

  useFrame((state) => {
    if (sceneRef.current) {
      sceneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
    }
    if (tree1Ref.current) {
      tree1Ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
    if (tree2Ref.current) {
      tree2Ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4 + 1) * 0.1
    }
    if (tree3Ref.current) {
      tree3Ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45 + 2) * 0.1
    }
    if (tree4Ref.current) {
      tree4Ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35 + 3) * 0.1
    }
  })

  // Компонент дерева
  const TreeComponent = ({ position, scale = 1, treeRef }) => (
    <group ref={treeRef} position={position} scale={scale}>
      {/* Ствол */}
      <mesh>
        <cylinderGeometry args={[0.15 * scale, 0.15 * scale, 1 * scale, 8]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      {/* Крона 1 */}
      <mesh position={[0, 0.8 * scale, 0]}>
        <coneGeometry args={[0.6 * scale, 1.2 * scale, 8]} />
        <meshStandardMaterial color="#228b22" />
      </mesh>
      {/* Крона 2 */}
      <mesh position={[0, 1.3 * scale, 0]}>
        <coneGeometry args={[0.5 * scale, 1 * scale, 8]} />
        <meshStandardMaterial color="#32cd32" />
      </mesh>
      {/* Крона 3 */}
      <mesh position={[0, 1.7 * scale, 0]}>
        <coneGeometry args={[0.4 * scale, 0.8 * scale, 8]} />
        <meshStandardMaterial color="#228b22" />
      </mesh>
    </group>
  )

  // Функция для создания куста
  const Bush = ({ position, scale = 1 }) => (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[0.4, 8, 8]} />
      <meshStandardMaterial color="#3cb371" />
    </mesh>
  )

  // Функция для создания лавочки
  const Bench = ({ position, rotation = 0 }) => (
    <group ref={benchRef} position={position} rotation={[0, rotation, 0]}>
      {/* Спинка */}
      <mesh position={[0, 0.35, -0.2]}>
        <boxGeometry args={[1.2, 0.05, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      {/* Сиденье */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.2, 0.05, 0.4]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      {/* Ножки */}
      <mesh position={[-0.55, 0.1, 0.15]}>
        <boxGeometry args={[0.05, 0.2, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      <mesh position={[0.55, 0.1, 0.15]}>
        <boxGeometry args={[0.05, 0.2, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      <mesh position={[-0.55, 0.1, -0.15]}>
        <boxGeometry args={[0.05, 0.2, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      <mesh position={[0.55, 0.1, -0.15]}>
        <boxGeometry args={[0.05, 0.2, 0.05]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  )

  return (
    <group ref={sceneRef} position={position} scale={0.9} rotation={[0, 0.6, 0]}>
      {/* Объемная зеленая площадка с округлыми углами */}
      <RoundedBox
        args={[5, 0.35, 4]}
        radius={0.3}
        smoothness={4}
        position={[0, -0.35, 0]}
      >
        <meshStandardMaterial color="#7cb342" />
      </RoundedBox>

      {/* Деревья - платформа верх = -0.175, ствол высота 1, цилиндр центрирован (-0.5 до +0.5), значит position y = -0.175 + 0.5 = 0.325 */}
      <TreeComponent treeRef={tree1Ref} position={[-1.5, 0.225, -1]} scale={0.8} />
      <TreeComponent treeRef={tree2Ref} position={[1.5, 0.325, -1.5]} scale={1} />
      <TreeComponent treeRef={tree3Ref} position={[-1.8, 0.275, 1.2]} scale={0.9} />
      <TreeComponent treeRef={tree4Ref} position={[1.8, 0.2625, 1]} scale={0.85} />

      {/* Кусты - сфера радиусом 0.4*scale, центр должен быть на поверхности + радиус */}
      <Bush position={[-0.8, 0.215, -1.8]} scale={0.6} />
      <Bush position={[0.8, 0.245, -1.8]} scale={0.7} />
      <Bush position={[-1, 0.226, 1.5]} scale={0.65} />
      <Bush position={[1, 0.210, 1.5]} scale={0.6} />
      {/* Убрали куст перед лавочкой position={[0, 0.203, 1.8]} */}
      {/* Добавляем кусты по бокам на пустых местах */}
      <Bush position={[-1.3, 0.22, 0.5]} scale={0.7} />
      <Bush position={[1.3, 0.22, 0.5]} scale={0.65} />
      <Bush position={[0, 0.21, -1.2]} scale={0.6} />

      {/* Лавочка - поднимаем еще выше, чтобы точно на поверхности */}
      <Bench position={[0, 0.05, 1.2]} rotation={0} />

      {/* Небольшие декоративные элементы - камни (сфера радиусом 0.15 и 0.12) */}
      <mesh position={[-0.6, -0.025, 0.8]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#708090" />
      </mesh>
      <mesh position={[0.6, -0.055, 0.8]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#708090" />
      </mesh>

      {/* Фонарные столбы */}
      {/* Столб 1 - левый задний */}
      <group position={[-1.5, 0.05, -1.5]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#4a4a4a" />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>
      
      {/* Столб 2 - правый задний */}
      <group position={[1.5, 0.05, -1.5]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#4a4a4a" />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Столб 3 - левый передний */}
      <group position={[-1.5, 0.05, 1.5]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#4a4a4a" />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Столб 4 - правый передний */}
      <group position={[1.5, 0.05, 1.5]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
          <meshStandardMaterial color="#4a4a4a" />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Стилизованные камни на местности */}
      {/* Большие камни */}
      <mesh position={[-0.4, 0.12, -0.8]} rotation={[0.2, 0.3, 0.1]}>
        <dodecahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#808080" />
      </mesh>
      <mesh position={[0.5, 0.15, -0.6]} rotation={[-0.1, 0.5, 0.2]}>
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#6a6a6a" />
      </mesh>
      <mesh position={[-0.3, 0.1, 0.3]} rotation={[0.3, -0.2, -0.1]}>
        <dodecahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial color="#707070" />
      </mesh>
      <mesh position={[0.4, 0.13, 0.5]} rotation={[-0.2, 0.4, 0.15]}>
        <dodecahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial color="#757575" />
      </mesh>

      {/* Средние камни */}
      <mesh position={[0.2, 0.08, -1]} rotation={[0.15, 0.25, -0.1]}>
        <dodecahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#8a8a8a" />
      </mesh>
      <mesh position={[-0.6, 0.09, 0.1]} rotation={[-0.1, -0.3, 0.2]}>
        <dodecahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial color="#858585" />
      </mesh>
      <mesh position={[0.7, 0.07, 0.2]} rotation={[0.2, 0.35, -0.15]}>
        <dodecahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial color="#808080" />
      </mesh>

      {/* Маленькие камни */}
      <mesh position={[-1.2, 0.06, 0.8]} rotation={[0.1, 0.2, 0.1]}>
        <dodecahedronGeometry args={[0.08, 0]} />
        <meshStandardMaterial color="#909090" />
      </mesh>
      <mesh position={[1.1, 0.05, 0.9]} rotation={[-0.15, -0.25, 0.1]}>
        <dodecahedronGeometry args={[0.07, 0]} />
        <meshStandardMaterial color="#8b8b8b" />
      </mesh>
      <mesh position={[0, 0.04, -0.4]} rotation={[0.05, 0.15, -0.05]}>
        <dodecahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial color="#858585" />
      </mesh>
    </group>
  )
}

export { LandscapePark }

