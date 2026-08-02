/* ============================================================
   MASTER SAURAV SHOP — 3D Luxury Watch
   Built with Three.js — Fully Procedural Geometry
   ============================================================ */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

class LuxuryWatch {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.watchGroup = null;
        this.secondHand = null;
        this.minuteHand = null;
        this.hourHand = null;
        this.clock = new THREE.Clock();

        this.init();
    }

    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupLighting();
        this.createWatch();
        this.setupControls();
        this.animate();

        window.addEventListener('resize', () => this.onResize());
    }

    /* ─── Scene Setup ─── */
    setupScene() {
        this.scene = new THREE.Scene();

        // Subtle dark gradient background (handled by CSS behind canvas)
        this.scene.background = null; // Transparent — CSS handles background

        // Fog for depth
        this.scene.fog = new THREE.FogExp2(0x050510, 0.015);
    }

    /* ─── Camera ─── */
    setupCamera() {
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
        this.camera.position.set(0, 2, 8);
        this.camera.lookAt(0, 0, 0);
    }

    /* ─── Renderer ─── */
    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.container.appendChild(this.renderer.domElement);
    }

    /* ─── Lighting ─── */
    setupLighting() {
        // Ambient
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);

        // Key light (warm, from upper-right)
        const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.5);
        keyLight.position.set(5, 8, 5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 0.5;
        keyLight.shadow.camera.far = 30;
        this.scene.add(keyLight);

        // Fill light (cool, from left)
        const fillLight = new THREE.DirectionalLight(0xb0c4de, 0.6);
        fillLight.position.set(-5, 4, 3);
        this.scene.add(fillLight);

        // Rim light (behind, for edge highlights)
        const rimLight = new THREE.DirectionalLight(0xd4af37, 0.8);
        rimLight.position.set(0, 3, -6);
        this.scene.add(rimLight);

        // Accent point light (golden glow under watch)
        const accentLight = new THREE.PointLight(0xd4af37, 0.5, 15);
        accentLight.position.set(0, -3, 2);
        this.scene.add(accentLight);

        // Top spotlight for specular highlights
        const spotLight = new THREE.SpotLight(0xffffff, 1.0, 20, Math.PI / 6, 0.5, 1);
        spotLight.position.set(2, 10, 4);
        spotLight.target.position.set(0, 0, 0);
        this.scene.add(spotLight);
        this.scene.add(spotLight.target);

        // Environment map approximation with hemisphere light
        const hemiLight = new THREE.HemisphereLight(0xfff5e6, 0x080820, 0.4);
        this.scene.add(hemiLight);
    }

    /* ─── Materials ─── */
    get materials() {
        if (this._materials) return this._materials;

        this._materials = {
            // Polished steel case
            steel: new THREE.MeshPhysicalMaterial({
                color: 0xc8c8cc,
                metalness: 0.95,
                roughness: 0.08,
                clearcoat: 0.8,
                clearcoatRoughness: 0.1,
                reflectivity: 1.0,
                envMapIntensity: 1.5
            }),

            // Rose gold accents
            roseGold: new THREE.MeshPhysicalMaterial({
                color: 0xd4a574,
                metalness: 0.95,
                roughness: 0.12,
                clearcoat: 0.6,
                clearcoatRoughness: 0.15,
                reflectivity: 0.9
            }),

            // Gold
            gold: new THREE.MeshPhysicalMaterial({
                color: 0xd4af37,
                metalness: 0.95,
                roughness: 0.1,
                clearcoat: 0.7,
                clearcoatRoughness: 0.1,
                reflectivity: 1.0
            }),

            // Sapphire glass
            glass: new THREE.MeshPhysicalMaterial({
                color: 0xffffff,
                metalness: 0.0,
                roughness: 0.0,
                transmission: 0.95,
                thickness: 0.3,
                transparent: true,
                opacity: 0.3,
                clearcoat: 1.0,
                clearcoatRoughness: 0.0,
                ior: 1.77, // Sapphire IOR
                side: THREE.DoubleSide
            }),

            // Watch face (dark navy)
            dial: null, // Will be set with canvas texture

            // Hands
            handMaterial: new THREE.MeshPhysicalMaterial({
                color: 0xf0d080,
                metalness: 0.9,
                roughness: 0.15,
                clearcoat: 0.5
            }),

            // Second hand
            secondHandMaterial: new THREE.MeshPhysicalMaterial({
                color: 0xcc3333,
                metalness: 0.7,
                roughness: 0.2,
                emissive: 0x440000,
                emissiveIntensity: 0.3
            }),

            // Leather strap
            leather: new THREE.MeshStandardMaterial({
                color: 0x1a1209,
                metalness: 0.0,
                roughness: 0.85,
                bumpScale: 0.02
            }),

            // Strap stitching
            stitching: new THREE.MeshStandardMaterial({
                color: 0xc8b070,
                metalness: 0.2,
                roughness: 0.6
            }),

            // Buckle
            buckle: new THREE.MeshPhysicalMaterial({
                color: 0xc0c0c0,
                metalness: 0.95,
                roughness: 0.1,
                clearcoat: 0.8
            }),

            // Luminous markers
            lume: new THREE.MeshStandardMaterial({
                color: 0xe8e0c8,
                emissive: 0xd4c89a,
                emissiveIntensity: 0.15,
                metalness: 0.1,
                roughness: 0.4
            })
        };

        // Create dial material with canvas texture
        this._materials.dial = new THREE.MeshStandardMaterial({
            map: this.createDialTexture(),
            metalness: 0.3,
            roughness: 0.6
        });

        // Create leather bump texture
        this._materials.leather.bumpMap = this.createLeatherBumpTexture();

        return this._materials;
    }

    /* ─── Watch Dial Texture (Canvas) ─── */
    createDialTexture() {
        const size = 1024;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const cx = size / 2;
        const cy = size / 2;
        const radius = size / 2 - 20;

        // Background — deep navy gradient
        const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        bgGrad.addColorStop(0, '#0f1729');
        bgGrad.addColorStop(0.7, '#0a1020');
        bgGrad.addColorStop(1, '#060a14');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle sunburst pattern
        ctx.save();
        ctx.clip();
        for (let i = 0; i < 360; i += 2) {
            const angle = (i / 180) * Math.PI;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(
                cx + Math.cos(angle) * radius,
                cy + Math.sin(angle) * radius
            );
            ctx.strokeStyle = i % 4 === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.01)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
        ctx.restore();

        // Minute track (outer ring of small ticks)
        for (let i = 0; i < 60; i++) {
            const angle = ((i / 60) * 360 - 90) * (Math.PI / 180);
            const outerR = radius - 15;
            const innerR = i % 5 === 0 ? radius - 40 : radius - 28;
            const x1 = cx + Math.cos(angle) * innerR;
            const y1 = cy + Math.sin(angle) * innerR;
            const x2 = cx + Math.cos(angle) * outerR;
            const y2 = cy + Math.sin(angle) * outerR;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = i % 5 === 0 ? '#d4af37' : 'rgba(212,175,55,0.4)';
            ctx.lineWidth = i % 5 === 0 ? 2.5 : 1;
            ctx.stroke();
        }

        // Hour markers (applied indices at 12, 3, 6, 9 — baton style)
        const batonPositions = [0, 3, 6, 9];
        const hourR = radius - 70;
        const batonLength = 40;
        const batonWidth = 12;

        for (const h of batonPositions) {
            const angle = ((h / 12) * 360 - 90) * (Math.PI / 180);
            const mx = cx + Math.cos(angle) * hourR;
            const my = cy + Math.sin(angle) * hourR;

            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(angle + Math.PI / 2);

            // Baton with gold gradient
            const batonGrad = ctx.createLinearGradient(-batonWidth / 2, -batonLength / 2, batonWidth / 2, batonLength / 2);
            batonGrad.addColorStop(0, '#f0d080');
            batonGrad.addColorStop(0.5, '#d4af37');
            batonGrad.addColorStop(1, '#a08520');

            ctx.fillStyle = batonGrad;
            ctx.fillRect(-batonWidth / 2, -batonLength / 2, batonWidth, batonLength);

            // Subtle border
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 0.5;
            ctx.strokeRect(-batonWidth / 2, -batonLength / 2, batonWidth, batonLength);

            ctx.restore();
        }

        // Smaller dot markers for other hours
        for (let h = 0; h < 12; h++) {
            if (batonPositions.includes(h)) continue;
            const angle = ((h / 12) * 360 - 90) * (Math.PI / 180);
            const mx = cx + Math.cos(angle) * hourR;
            const my = cy + Math.sin(angle) * hourR;

            ctx.beginPath();
            ctx.arc(mx, my, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#d4af37';
            ctx.fill();
        }

        // Brand name
        ctx.font = '600 28px "Playfair Display", Georgia, serif';
        ctx.fillStyle = '#d4af37';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MASTER SAURAV', cx, cy - 120);

        // Sub-brand text
        ctx.font = '300 16px "Inter", sans-serif';
        ctx.fillStyle = 'rgba(212,175,55,0.6)';
        ctx.letterSpacing = '4px';
        ctx.fillText('S W I S S   M A D E', cx, cy + 150);

        // Sub-dial circle (decorative — small seconds)
        ctx.beginPath();
        ctx.arc(cx, cy + 85, 45, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212,175,55,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Small seconds ticks inside sub-dial
        for (let i = 0; i < 60; i++) {
            const angle = ((i / 60) * 360 - 90) * (Math.PI / 180);
            const outerR2 = 42;
            const innerR2 = i % 5 === 0 ? 34 : 38;
            const x1 = cx + Math.cos(angle) * innerR2;
            const y1 = (cy + 85) + Math.sin(angle) * innerR2;
            const x2 = cx + Math.cos(angle) * outerR2;
            const y2 = (cy + 85) + Math.sin(angle) * outerR2;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = i % 5 === 0 ? 'rgba(212,175,55,0.5)' : 'rgba(212,175,55,0.2)';
            ctx.lineWidth = i % 5 === 0 ? 1.5 : 0.5;
            ctx.stroke();
        }

        // Date window at 3 o'clock
        const dateX = cx + 135;
        const dateY = cy;
        ctx.fillStyle = '#f5f0e0';
        ctx.fillRect(dateX - 18, dateY - 12, 36, 24);
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(dateX - 18, dateY - 12, 36, 24);

        ctx.font = 'bold 16px "Inter", sans-serif';
        ctx.fillStyle = '#1a1a2e';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const today = new Date().getDate();
        ctx.fillText(today.toString(), dateX, dateY + 1);

        // Center dot
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#d4af37';
        ctx.fill();

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 16;
        return texture;
    }

    /* ─── Leather Bump Texture ─── */
    createLeatherBumpTexture() {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        // Base
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, size, size);

        // Leather grain noise
        for (let y = 0; y < size; y += 2) {
            for (let x = 0; x < size; x += 2) {
                const v = Math.random() * 40 + 108;
                ctx.fillStyle = `rgb(${v},${v},${v})`;
                ctx.fillRect(x, y, 2, 2);
            }
        }

        // Horizontal stitching lines
        for (let y = 40; y < size; y += 80) {
            for (let x = 0; x < size; x += 8) {
                ctx.fillStyle = x % 16 < 8 ? '#606060' : '#a0a0a0';
                ctx.fillRect(x, y, 6, 2);
            }
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(2, 4);
        return texture;
    }

    /* ─── Create Full Watch ─── */
    createWatch() {
        this.watchGroup = new THREE.Group();

        this.createCase();
        this.createBezel();
        this.createDial();
        this.createGlass();
        this.createHands();
        this.createCrown();
        this.createLugs();
        this.createStrap();
        this.createCaseBack();

        // Tilt watch slightly for a more dynamic initial view
        this.watchGroup.rotation.x = -0.15;
        this.watchGroup.rotation.z = 0.05;

        this.scene.add(this.watchGroup);
    }

    /* ─── Watch Case ─── */
    createCase() {
        // Main case body
        const caseGeo = new THREE.CylinderGeometry(2.0, 2.0, 0.55, 64, 1);
        const caseMesh = new THREE.Mesh(caseGeo, this.materials.steel);
        caseMesh.castShadow = true;
        caseMesh.receiveShadow = true;
        this.watchGroup.add(caseMesh);

        // Case middle band (polished ring)
        const midBandGeo = new THREE.CylinderGeometry(2.02, 2.02, 0.15, 64, 1, true);
        const midBandMesh = new THREE.Mesh(midBandGeo, this.materials.gold);
        midBandMesh.position.y = 0;
        this.watchGroup.add(midBandMesh);

        // Chamfered edges (top ring)
        const chamferTopGeo = new THREE.TorusGeometry(2.0, 0.04, 8, 64);
        const chamferTop = new THREE.Mesh(chamferTopGeo, this.materials.steel);
        chamferTop.rotation.x = Math.PI / 2;
        chamferTop.position.y = 0.275;
        this.watchGroup.add(chamferTop);

        // Chamfered edges (bottom ring)
        const chamferBot = chamferTop.clone();
        chamferBot.position.y = -0.275;
        this.watchGroup.add(chamferBot);
    }

    /* ─── Bezel ─── */
    createBezel() {
        // Outer bezel ring
        const bezelGeo = new THREE.TorusGeometry(2.05, 0.12, 16, 64);
        const bezelMesh = new THREE.Mesh(bezelGeo, this.materials.steel);
        bezelMesh.rotation.x = Math.PI / 2;
        bezelMesh.position.y = 0.22;
        bezelMesh.castShadow = true;
        this.watchGroup.add(bezelMesh);

        // Bezel knurling (tiny bumps around the bezel for grip)
        const knurlCount = 120;
        for (let i = 0; i < knurlCount; i++) {
            const angle = (i / knurlCount) * Math.PI * 2;
            const knurlGeo = new THREE.SphereGeometry(0.018, 4, 4);
            const knurl = new THREE.Mesh(knurlGeo, this.materials.steel);
            knurl.position.set(
                Math.cos(angle) * 2.17,
                0.22,
                Math.sin(angle) * 2.17
            );
            this.watchGroup.add(knurl);
        }
    }

    /* ─── Dial (Watch Face) ─── */
    createDial() {
        const dialGeo = new THREE.CircleGeometry(1.85, 64);
        const dialMesh = new THREE.Mesh(dialGeo, this.materials.dial);
        dialMesh.rotation.x = -Math.PI / 2;
        dialMesh.position.y = 0.279;
        this.watchGroup.add(dialMesh);
    }

    /* ─── Sapphire Glass ─── */
    createGlass() {
        const glassGeo = new THREE.CylinderGeometry(1.9, 1.9, 0.08, 64, 1);
        const glassMesh = new THREE.Mesh(glassGeo, this.materials.glass);
        glassMesh.position.y = 0.32;
        this.watchGroup.add(glassMesh);
    }

    /* ─── Watch Hands ─── */
    createHands() {
        const now = new Date();
        const seconds = now.getSeconds();
        const minutes = now.getMinutes() + seconds / 60;
        const hours = (now.getHours() % 12) + minutes / 60;

        // Hour hand — short and wide, flat in XZ plane
        const hourGeo = new THREE.BoxGeometry(0.12, 0.04, 1.0);
        hourGeo.translate(0, 0, -0.5); // Extend toward 12 o'clock (-Z)
        this.hourHand = new THREE.Mesh(hourGeo, this.materials.handMaterial);
        this.hourHand.position.y = 0.30;
        this.hourHand.rotation.y = -(hours / 12) * Math.PI * 2;
        this.watchGroup.add(this.hourHand);

        // Minute hand — long and thinner, flat in XZ plane
        const minuteGeo = new THREE.BoxGeometry(0.08, 0.03, 1.45);
        minuteGeo.translate(0, 0, -0.725); // Extend toward 12 o'clock (-Z)
        this.minuteHand = new THREE.Mesh(minuteGeo, this.materials.handMaterial);
        this.minuteHand.position.y = 0.32;
        this.minuteHand.rotation.y = -(minutes / 60) * Math.PI * 2;
        this.watchGroup.add(this.minuteHand);

        // Second hand — very thin with counterweight, flat in XZ plane
        const secondGroup = new THREE.Group();
        secondGroup.position.y = 0.34;

        // Main shaft (extends toward 12 o'clock)
        const secGeo = new THREE.BoxGeometry(0.025, 0.02, 1.6);
        secGeo.translate(0, 0, -0.5);
        const secMesh = new THREE.Mesh(secGeo, this.materials.secondHandMaterial);
        secondGroup.add(secMesh);

        // Counterweight (tail, extends opposite direction)
        const tailGeo = new THREE.BoxGeometry(0.06, 0.02, 0.35);
        tailGeo.translate(0, 0, 0.175);
        const tailMesh = new THREE.Mesh(tailGeo, this.materials.secondHandMaterial);
        secondGroup.add(tailMesh);

        // Circle at pivot
        const pivotGeo = new THREE.CircleGeometry(0.06, 16);
        pivotGeo.rotateX(-Math.PI / 2); // Lay flat in XZ plane
        const pivotMesh = new THREE.Mesh(pivotGeo, this.materials.secondHandMaterial);
        secondGroup.add(pivotMesh);

        secondGroup.rotation.y = -(seconds / 60) * Math.PI * 2;
        this.secondHand = secondGroup;
        this.watchGroup.add(this.secondHand);

        // Center cap
        const capGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.08, 16);
        const capMesh = new THREE.Mesh(capGeo, this.materials.gold);
        capMesh.position.y = 0.36;
        this.watchGroup.add(capMesh);
    }

    /* ─── Crown ─── */
    createCrown() {
        // Main crown cylinder
        const crownGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.4, 16);
        const crownMesh = new THREE.Mesh(crownGeo, this.materials.steel);
        crownMesh.rotation.z = Math.PI / 2;
        crownMesh.position.set(2.35, 0, 0);
        crownMesh.castShadow = true;
        this.watchGroup.add(crownMesh);

        // Crown grip ridges
        const ridgeCount = 24;
        for (let i = 0; i < ridgeCount; i++) {
            const angle = (i / ridgeCount) * Math.PI * 2;
            const ridgeGeo = new THREE.BoxGeometry(0.4, 0.02, 0.02);
            const ridge = new THREE.Mesh(ridgeGeo, this.materials.steel);
            ridge.position.set(
                2.35,
                Math.cos(angle) * 0.16,
                Math.sin(angle) * 0.16
            );
            ridge.rotation.x = angle;
            this.watchGroup.add(ridge);
        }

        // Crown guards (protective bumps above and below crown)
        const guardGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.35, 8);

        const guardTop = new THREE.Mesh(guardGeo, this.materials.steel);
        guardTop.rotation.z = Math.PI / 2;
        guardTop.position.set(2.2, 0, -0.35);
        this.watchGroup.add(guardTop);

        const guardBot = new THREE.Mesh(guardGeo, this.materials.steel);
        guardBot.rotation.z = Math.PI / 2;
        guardBot.position.set(2.2, 0, 0.35);
        this.watchGroup.add(guardBot);
    }

    /* ─── Lugs ─── */
    createLugs() {
        const lugPositions = [
            { x: -0.7, z: -2.1, rotY: -0.15 },  // top-left
            { x: 0.7, z: -2.1, rotY: 0.15 },   // top-right
            { x: -0.7, z: 2.1, rotY: 0.15 },   // bottom-left
            { x: 0.7, z: 2.1, rotY: -0.15 },   // bottom-right
        ];

        for (const lug of lugPositions) {
            const lugGeo = new THREE.BoxGeometry(0.35, 0.4, 0.6);
            const lugMesh = new THREE.Mesh(lugGeo, this.materials.steel);
            lugMesh.position.set(lug.x, 0, lug.z);
            lugMesh.rotation.y = lug.rotY;
            lugMesh.castShadow = true;

            // Round the edges with a slightly smaller scale
            lugMesh.scale.set(1, 1, 1);
            this.watchGroup.add(lugMesh);

            // Spring bar (small cylinder connecting lug to strap)
            const barGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);
            const barMesh = new THREE.Mesh(barGeo, this.materials.steel);
            barMesh.rotation.z = Math.PI / 2;
            barMesh.position.set(0, -0.05, lug.z > 0 ? lug.z + 0.25 : lug.z - 0.25);
            this.watchGroup.add(barMesh);
        }
    }

    /* ─── Leather Strap ─── */
    createStrap() {
        const strapWidth = 1.1;
        const strapThickness = 0.12;
        const segmentLength = 0.5;

        // Upper strap (12 o'clock side) — curves up and back
        this.createStrapSegments(
            strapWidth, strapThickness, segmentLength,
            -2.6,    // start Z
            -5.5,    // end Z
            'up'
        );

        // Lower strap (6 o'clock side) — curves down and back
        this.createStrapSegments(
            strapWidth, strapThickness, segmentLength,
            2.6,     // start Z
            5.5,     // end Z
            'down'
        );

        // Buckle on lower strap
        this.createBuckle(5.0);
    }

    createStrapSegments(width, thickness, segLen, startZ, endZ, direction) {
        const count = Math.abs(endZ - startZ) / segLen;
        const sign = direction === 'up' ? -1 : 1;

        for (let i = 0; i < count; i++) {
            const t = i / count;
            const z = startZ + sign * i * segLen;

            // Slight curve: strap bends away from wrist
            const curveY = -Math.pow(t, 2) * 1.8;
            const curveAngle = t * 0.4 * sign;

            const segGeo = new THREE.BoxGeometry(width, thickness, segLen + 0.02);
            const segMesh = new THREE.Mesh(segGeo, this.materials.leather);
            segMesh.position.set(0, curveY, z + sign * segLen / 2);
            segMesh.rotation.x = curveAngle;
            segMesh.castShadow = true;
            segMesh.receiveShadow = true;
            this.watchGroup.add(segMesh);

            // Stitching lines on edges
            if (i > 0 && i < count - 1) {
                const stitchGeoL = new THREE.BoxGeometry(0.02, thickness + 0.02, segLen);
                const stitchL = new THREE.Mesh(stitchGeoL, this.materials.stitching);
                stitchL.position.set(-width / 2 + 0.08, curveY + 0.01, z + sign * segLen / 2);
                stitchL.rotation.x = curveAngle;
                this.watchGroup.add(stitchL);

                const stitchR = stitchL.clone();
                stitchR.position.x = width / 2 - 0.08;
                this.watchGroup.add(stitchR);
            }
        }
    }

    createBuckle(zPos) {
        // Buckle frame
        const frameGeo = new THREE.BoxGeometry(1.2, 0.1, 0.3);
        const frameMesh = new THREE.Mesh(frameGeo, this.materials.buckle);
        frameMesh.position.set(0, -0.6, zPos);
        this.watchGroup.add(frameMesh);

        // Buckle pin
        const pinGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.0, 8);
        const pinMesh = new THREE.Mesh(pinGeo, this.materials.buckle);
        pinMesh.rotation.z = Math.PI / 2;
        pinMesh.position.set(0, -0.55, zPos);
        this.watchGroup.add(pinMesh);

        // Buckle tongue
        const tongueGeo = new THREE.BoxGeometry(0.06, 0.04, 0.4);
        const tongueMesh = new THREE.Mesh(tongueGeo, this.materials.buckle);
        tongueMesh.position.set(0, -0.52, zPos + 0.2);
        tongueMesh.rotation.x = 0.15;
        this.watchGroup.add(tongueMesh);
    }

    /* ─── Case Back ─── */
    createCaseBack() {
        const backGeo = new THREE.CylinderGeometry(1.95, 1.95, 0.06, 64);
        const backMesh = new THREE.Mesh(backGeo, this.materials.steel);
        backMesh.position.y = -0.28;
        this.watchGroup.add(backMesh);

        // Exhibition caseback ring
        const ringGeo = new THREE.TorusGeometry(1.7, 0.05, 8, 64);
        const ringMesh = new THREE.Mesh(ringGeo, this.materials.steel);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = -0.31;
        this.watchGroup.add(ringMesh);
    }

    /* ─── Controls ─── */
    setupControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.enablePan = false;
        this.controls.enableZoom = false; // Prevent scroll conflicts
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 1.5;
        this.controls.minPolarAngle = Math.PI * 0.15;
        this.controls.maxPolarAngle = Math.PI * 0.85;

        // Stop auto-rotate on user interaction, resume after delay
        let autoRotateTimeout;
        this.controls.addEventListener('start', () => {
            this.controls.autoRotate = false;
            clearTimeout(autoRotateTimeout);
        });
        this.controls.addEventListener('end', () => {
            autoRotateTimeout = setTimeout(() => {
                this.controls.autoRotate = true;
            }, 4000);
        });
    }

    /* ─── Animation Loop ─── */
    animate() {
        requestAnimationFrame(() => this.animate());

        // Update clock hands in real time
        const now = new Date();
        const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
        const minutes = now.getMinutes() + seconds / 60;
        const hours = (now.getHours() % 12) + minutes / 60;

        if (this.secondHand) {
            this.secondHand.rotation.y = -(seconds / 60) * Math.PI * 2;
        }
        if (this.minuteHand) {
            this.minuteHand.rotation.y = -(minutes / 60) * Math.PI * 2;
        }
        if (this.hourHand) {
            this.hourHand.rotation.y = -(hours / 12) * Math.PI * 2;
        }

        // Controls
        if (this.controls) {
            this.controls.update();
        }

        // Render
        this.renderer.render(this.scene, this.camera);
    }

    /* ─── Resize Handler ─── */
    onResize() {
        if (!this.container) return;
        const w = this.container.clientWidth;
        const h = this.container.clientHeight;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
    }
}

/* ─── Initialize ─── */
const watch = new LuxuryWatch('watch-canvas-container');
