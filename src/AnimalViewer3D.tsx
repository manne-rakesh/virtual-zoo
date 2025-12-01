import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type AnimalKind = 'lion' | 'elephant' | 'trex' | 'giraffe' | 'zebra' | 'penguin' | 'panda' | 'tiger' | 'gorilla';

interface AnimalViewer3DProps {
    animalId: AnimalKind;
    className?: string;
    azimuthDeg?: number; // horizontal angle around the target
    polarDeg?: number;   // vertical angle from the up axis
    variantIndex?: number; // which candidate model to try first
    autoRotate?: boolean;
    autoRotateSpeed?: number;
}

function AnimalMesh({ animalId }: { animalId: AnimalKind }) {
    console.log('Rendering AnimalMesh for:', animalId);

    // Enhanced 3D models for each animal
    switch (animalId) {
        case 'lion':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[1.2, 0.8, 0.6]} />
                        <meshStandardMaterial color="#D97706" roughness={0.8} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.7, 0.3, 0]} castShadow>
                        <sphereGeometry args={[0.4, 32, 32]} />
                        <meshStandardMaterial color="#D97706" roughness={0.8} />
                    </mesh>
                    {/* Mane */}
                    <mesh position={[0.5, 0.3, 0]} castShadow>
                        <sphereGeometry args={[0.6, 16, 16]} />
                        <meshStandardMaterial color="#92400E" roughness={0.9} />
                    </mesh>
                    {/* Legs */}
                    {[[-0.3, -0.6, 0.2], [-0.3, -0.6, -0.2], [0.3, -0.6, 0.2], [0.3, -0.6, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
                            <meshStandardMaterial color="#D97706" />
                        </mesh>
                    ))}
                    {/* Tail */}
                    <mesh position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
                        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
                        <meshStandardMaterial color="#D97706" />
                    </mesh>
                </group>
            );

        case 'elephant':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[1.6, 1.2, 1]} />
                        <meshStandardMaterial color="#6B7280" roughness={0.9} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[1, 0.3, 0]} castShadow>
                        <sphereGeometry args={[0.5, 32, 32]} />
                        <meshStandardMaterial color="#6B7280" roughness={0.9} />
                    </mesh>
                    {/* Trunk */}
                    <mesh position={[1.4, -0.2, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
                        <cylinderGeometry args={[0.15, 0.1, 1, 16]} />
                        <meshStandardMaterial color="#6B7280" />
                    </mesh>
                    {/* Ears */}
                    {[[1, 0.5, 0.5], [1, 0.5, -0.5]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <boxGeometry args={[0.1, 0.6, 0.4]} />
                            <meshStandardMaterial color="#6B7280" />
                        </mesh>
                    ))}
                    {/* Legs */}
                    {[[-0.4, -0.9, 0.4], [-0.4, -0.9, -0.4], [0.4, -0.9, 0.4], [0.4, -0.9, -0.4]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.2, 0.2, 0.9, 16]} />
                            <meshStandardMaterial color="#6B7280" />
                        </mesh>
                    ))}
                </group>
            );

        case 'trex':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0.5, 0]} rotation={[0, 0, Math.PI / 8]} castShadow>
                        <boxGeometry args={[1.5, 0.8, 0.7]} />
                        <meshStandardMaterial color="#059669" roughness={0.7} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.9, 1, 0]} castShadow>
                        <boxGeometry args={[0.6, 0.5, 0.5]} />
                        <meshStandardMaterial color="#059669" roughness={0.7} />
                    </mesh>
                    {/* Jaw */}
                    <mesh position={[1.2, 0.8, 0]} castShadow>
                        <boxGeometry args={[0.4, 0.2, 0.4]} />
                        <meshStandardMaterial color="#047857" />
                    </mesh>
                    {/* Legs */}
                    {[[-0.3, -0.3, 0.3], [-0.3, -0.3, -0.3]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.15, 0.2, 1, 16]} />
                            <meshStandardMaterial color="#059669" />
                        </mesh>
                    ))}
                    {/* Tail */}
                    <mesh position={[-1, 0.3, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
                        <cylinderGeometry args={[0.1, 0.05, 1.2, 16]} />
                        <meshStandardMaterial color="#059669" />
                    </mesh>
                    {/* Small arms */}
                    {[[0.3, 0.6, 0.3], [0.3, 0.6, -0.3]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
                            <meshStandardMaterial color="#059669" />
                        </mesh>
                    ))}
                </group>
            );

        case 'giraffe':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[1.2, 0.8, 0.6]} />
                        <meshStandardMaterial color="#FBBF24" roughness={0.8} />
                    </mesh>
                    {/* Long Neck */}
                    <mesh position={[0.5, 1.2, 0]} castShadow>
                        <cylinderGeometry args={[0.15, 0.2, 2, 16]} />
                        <meshStandardMaterial color="#FBBF24" />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.5, 2.3, 0]} castShadow>
                        <boxGeometry args={[0.3, 0.4, 0.3]} />
                        <meshStandardMaterial color="#FBBF24" />
                    </mesh>
                    {/* Horns */}
                    {[[0.4, 2.6, 0.1], [0.4, 2.6, -0.1]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
                            <meshStandardMaterial color="#92400E" />
                        </mesh>
                    ))}
                    {/* Legs */}
                    {[[-0.3, -0.8, 0.2], [-0.3, -0.8, -0.2], [0.3, -0.8, 0.2], [0.3, -0.8, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.1, 0.1, 1.2, 16]} />
                            <meshStandardMaterial color="#FBBF24" />
                        </mesh>
                    ))}
                    {/* Spots */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <mesh key={i} position={[Math.random() * 0.8 - 0.4, Math.random() * 0.6 - 0.3, Math.random() * 0.4 - 0.2]} castShadow>
                            <sphereGeometry args={[0.08, 8, 8]} />
                            <meshStandardMaterial color="#92400E" />
                        </mesh>
                    ))}
                </group>
            );

        case 'zebra':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[1.2, 0.7, 0.5]} />
                        <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
                    </mesh>
                    {/* Neck */}
                    <mesh position={[0.5, 0.5, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
                        <cylinderGeometry args={[0.15, 0.18, 0.8, 16]} />
                        <meshStandardMaterial color="#FFFFFF" />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.8, 0.9, 0]} castShadow>
                        <boxGeometry args={[0.4, 0.3, 0.3]} />
                        <meshStandardMaterial color="#FFFFFF" />
                    </mesh>
                    {/* Mane */}
                    <mesh position={[0.5, 0.7, 0]} castShadow>
                        <boxGeometry args={[0.5, 0.2, 0.1]} />
                        <meshStandardMaterial color="#1F2937" />
                    </mesh>
                    {/* Legs */}
                    {[[-0.3, -0.6, 0.2], [-0.3, -0.6, -0.2], [0.3, -0.6, 0.2], [0.3, -0.6, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
                            <meshStandardMaterial color="#FFFFFF" />
                        </mesh>
                    ))}
                    {/* Black stripes */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <mesh key={i} position={[-0.4 + i * 0.15, 0, 0]} castShadow>
                            <boxGeometry args={[0.05, 0.7, 0.52]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                </group>
            );

        case 'penguin':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <sphereGeometry args={[0.5, 32, 32]} />
                        <meshStandardMaterial color="#1F2937" roughness={0.6} />
                    </mesh>
                    {/* Belly */}
                    <mesh position={[0.2, 0, 0]} castShadow>
                        <sphereGeometry args={[0.35, 32, 32]} />
                        <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0, 0.6, 0]} castShadow>
                        <sphereGeometry args={[0.3, 32, 32]} />
                        <meshStandardMaterial color="#1F2937" />
                    </mesh>
                    {/* Beak */}
                    <mesh position={[0.25, 0.6, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
                        <coneGeometry args={[0.1, 0.2, 8]} />
                        <meshStandardMaterial color="#F59E0B" />
                    </mesh>
                    {/* Flippers */}
                    {[[0, 0.1, 0.4], [0, 0.1, -0.4]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, i === 0 ? -Math.PI / 6 : Math.PI / 6]} castShadow>
                            <boxGeometry args={[0.15, 0.5, 0.1]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                    {/* Feet */}
                    {[[0.1, -0.5, 0.15], [0.1, -0.5, -0.15]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <boxGeometry args={[0.2, 0.05, 0.15]} />
                            <meshStandardMaterial color="#F59E0B" />
                        </mesh>
                    ))}
                </group>
            );

        case 'panda':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <sphereGeometry args={[0.6, 32, 32]} />
                        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.5, 0.5, 0]} castShadow>
                        <sphereGeometry args={[0.4, 32, 32]} />
                        <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
                    </mesh>
                    {/* Black ears */}
                    {[[0.5, 0.8, 0.2], [0.5, 0.8, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <sphereGeometry args={[0.15, 16, 16]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                    {/* Eye patches */}
                    {[[0.7, 0.6, 0.15], [0.7, 0.6, -0.15]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <sphereGeometry args={[0.12, 16, 16]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                    {/* Legs and arms - black */}
                    {[[-0.2, -0.5, 0.3], [-0.2, -0.5, -0.3], [0.2, -0.5, 0.3], [0.2, -0.5, -0.3]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.12, 0.12, 0.6, 16]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                    {/* Arms */}
                    {[[0.1, 0.2, 0.5], [0.1, 0.2, -0.5]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, i === 0 ? -Math.PI / 4 : Math.PI / 4]} castShadow>
                            <cylinderGeometry args={[0.1, 0.1, 0.5, 16]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                </group>
            );

        case 'tiger':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[1.3, 0.7, 0.6]} />
                        <meshStandardMaterial color="#F97316" roughness={0.8} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0.8, 0.2, 0]} castShadow>
                        <sphereGeometry args={[0.35, 32, 32]} />
                        <meshStandardMaterial color="#F97316" roughness={0.8} />
                    </mesh>
                    {/* Ears */}
                    {[[0.8, 0.45, 0.2], [0.8, 0.45, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <coneGeometry args={[0.1, 0.15, 8]} />
                            <meshStandardMaterial color="#F97316" />
                        </mesh>
                    ))}
                    {/* Legs */}
                    {[[-0.3, -0.6, 0.2], [-0.3, -0.6, -0.2], [0.3, -0.6, 0.2], [0.3, -0.6, -0.2]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.1, 0.1, 0.7, 16]} />
                            <meshStandardMaterial color="#F97316" />
                        </mesh>
                    ))}
                    {/* Tail */}
                    <mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 3]} castShadow>
                        <cylinderGeometry args={[0.06, 0.04, 0.8, 8]} />
                        <meshStandardMaterial color="#F97316" />
                    </mesh>
                    {/* Black stripes */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <mesh key={i} position={[-0.5 + i * 0.15, 0, 0]} castShadow>
                            <boxGeometry args={[0.04, 0.7, 0.62]} />
                            <meshStandardMaterial color="#1F2937" />
                        </mesh>
                    ))}
                </group>
            );

        case 'gorilla':
            return (
                <group>
                    {/* Body */}
                    <mesh position={[0, 0, 0]} castShadow>
                        <boxGeometry args={[0.9, 1.2, 0.7]} />
                        <meshStandardMaterial color="#374151" roughness={0.9} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0, 0.9, 0.2]} castShadow>
                        <boxGeometry args={[0.6, 0.6, 0.5]} />
                        <meshStandardMaterial color="#374151" roughness={0.9} />
                    </mesh>
                    {/* Face */}
                    <mesh position={[0, 0.9, 0.5]} castShadow>
                        <boxGeometry args={[0.4, 0.4, 0.2]} />
                        <meshStandardMaterial color="#1F2937" />
                    </mesh>
                    {/* Arms - long and powerful */}
                    {[[-0.6, 0.3, 0], [0.6, 0.3, 0]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, i === 0 ? Math.PI / 3 : -Math.PI / 3]} castShadow>
                            <cylinderGeometry args={[0.15, 0.12, 1.2, 16]} />
                            <meshStandardMaterial color="#374151" />
                        </mesh>
                    ))}
                    {/* Legs */}
                    {[[-0.25, -0.8, 0], [0.25, -0.8, 0]].map((pos, i) => (
                        <mesh key={i} position={pos as [number, number, number]} castShadow>
                            <cylinderGeometry args={[0.18, 0.15, 0.9, 16]} />
                            <meshStandardMaterial color="#374151" />
                        </mesh>
                    ))}
                    {/* Silverback marking */}
                    <mesh position={[0, 0.2, -0.35]} castShadow>
                        <boxGeometry args={[0.9, 0.6, 0.02]} />
                        <meshStandardMaterial color="#9CA3AF" />
                    </mesh>
                </group>
            );

        default:
            return (
                <mesh castShadow>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#888888" />
                </mesh>
            );
    }
}

export default function AnimalViewer3D({ animalId, className, azimuthDeg, polarDeg, variantIndex = 0, autoRotate = true, autoRotateSpeed = 1.0 }: AnimalViewer3DProps) {
    const [hasModel, setHasModel] = useState<boolean>(false);
    const [selectedUrl, setSelectedUrl] = useState<string | undefined>(undefined);
    const controlsRef = useRef<any>(null);

    const modelCandidates = useMemo(() => {
        const map: Record<AnimalKind, (string | undefined)[]> = {
            // Local models - download from Sketchfab and place in public/models/
            // Instructions: See ADDING_3D_MODELS.md for download links
            lion: [
                '/models/lion.glb',
                '/models/lionsub.glb',
                '/models/lion_realistic.glb'
            ],
            elephant: [
                '/models/elephant.glb',
                '/models/african_elephant.glb',
                '/models/elephant_realistic.glb'
            ],
            trex: [
                '/models/Pteradactal.glb',
                '/models/jurassic_world_alive_-_rexy.glb'
            ],
            giraffe: [
                '/models/giraffe.glb',
            ],
            zebra: [
                '/models/zebra.glb',

            ],
            penguin: [
                '/models/penguin.glb',
                '/models/emperor_penguin.glb',
                '/models/penguin_realistic.glb'
            ],
            panda: [
                '/models/giant_panda.glb',
            ],
            tiger: [
                '/models/bengal_tiger_-_pseudo-melanistic.glb',
            ],
            gorilla: [
                '/models/gorilla.glb',
            ]
        };
        const list = (map[animalId] || []).filter(Boolean) as string[];
        if (list.length === 0) return list;
        // rotate list so the requested variant index is first
        const start = ((variantIndex % list.length) + list.length) % list.length;
        return [...list.slice(start), ...list.slice(0, start)];
    }, [animalId, variantIndex]);

    // Preload candidates so all angles use the same cached model immediately
    useEffect(() => {
        modelCandidates.forEach((u) => {
            try {
                console.log('Preloading model:', u);
                (useGLTF as any).preload?.(u);
            } catch (error) {
                console.warn('Failed to preload model:', u, error);
            }
        });
    }, [modelCandidates.join('|')]);

    useEffect(() => {
        let cancelled = false;
        async function probe() {
            console.log('Probing models for animal:', animalId, modelCandidates);
            for (const url of modelCandidates) {
                try {
                    console.log('Checking model availability:', url);
                    const resp = await fetch(url, { method: 'HEAD' });
                    console.log('Model response:', url, resp.status, resp.ok);
                    if (resp.ok) {
                        if (!cancelled) {
                            console.log('Model found and selected:', url);
                            setSelectedUrl(url);
                            setHasModel(true);
                        }
                        return;
                    }
                } catch (error) {
                    console.warn('Failed to fetch model:', url, error);
                }
            }
            if (!cancelled) {
                console.log('No valid models found for animal:', animalId);
                setSelectedUrl(undefined);
                setHasModel(false);
            }
        }
        probe();
        return () => { cancelled = true; };
    }, [modelCandidates.join('|')]);

    function GLTFAnimal() {
        console.log('Loading GLTF model:', selectedUrl);

        if (!selectedUrl) {
            console.warn('No selected URL for GLTF model');
            return <AnimalMesh animalId={animalId} />;
        }

        try {
            const gltf = useGLTF(selectedUrl as string);
            console.log('GLTF loaded:', gltf);

            if (!gltf || !gltf.scene) {
                console.error('GLTF model loaded but scene is missing:', gltf);
                return <AnimalMesh animalId={animalId} />;
            }

            // Clone the scene to avoid modifying the cached version
            const scene = gltf.scene.clone();

            // Calculate bounding box and center the model
            const box = new THREE.Box3().setFromObject(scene);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());

            // Scale model to fit in view (target size of 2 units)
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = maxDim > 0 ? 2 / maxDim : 1;

            scene.scale.setScalar(scale);
            scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

            return (
                <primitive object={scene} />
            );
        } catch (error) {
            console.error('Error loading GLTF model:', error);
            return <AnimalMesh animalId={animalId} />;
        }
    }


    useEffect(() => {
        if (!controlsRef.current) return;
        const controls = controlsRef.current;
        if (typeof azimuthDeg === 'number' && isFinite(azimuthDeg)) {
            controls.setAzimuthalAngle(THREE.MathUtils.degToRad(azimuthDeg));
        }
        if (typeof polarDeg === 'number' && isFinite(polarDeg)) {
            const clamped = THREE.MathUtils.clamp(THREE.MathUtils.degToRad(polarDeg), 0.01, Math.PI - 0.01);
            controls.setPolarAngle(clamped);
        }
        controls.update();
    }, [azimuthDeg, polarDeg]);

    return (
        <div className={className} style={{ height: '100%', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
            {/* Debug info */}
            <div className="absolute top-2 left-2 z-10 bg-black/50 text-white text-xs p-2 rounded">
                <div>Animal: {animalId}</div>
                <div>Has Model: {hasModel ? 'Yes' : 'No'}</div>
                <div>Selected URL: {selectedUrl || 'None'}</div>
                <div>Variant: {variantIndex}</div>
                <div>Model Candidates: {modelCandidates.length}</div>
            </div>

            <Canvas
                shadows
                camera={{ position: [3, 2, 3], fov: 45 }}
                dpr={[1, 2]}
                style={{ width: '100%', height: '100%' }}
            >
                <color attach="background" args={[0x0b1020]} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Suspense fallback={null}>
                    {hasModel && selectedUrl ? (
                        <GLTFAnimal />
                    ) : (
                        <AnimalMesh animalId={animalId} />
                    )}
                </Suspense>
                <OrbitControls
                    ref={controlsRef}
                    enableDamping
                    makeDefault
                    maxPolarAngle={Math.PI * 0.95}
                    autoRotate={autoRotate}
                    autoRotateSpeed={autoRotateSpeed}
                />
            </Canvas>
        </div>
    );
}


