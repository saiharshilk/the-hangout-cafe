import React, { useEffect, useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Rotate3D, RotateCcw } from "lucide-react";
import { items } from "./data";
const red = "#ed4027",
  cream = "#fff4d8",
  brown = "#bd662e",
  dark = "#302328",
  yellow = "#ffbe17",
  blue = "#75c4ef";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
}
function shape(
  p: T.Object3D,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  type = "ball",
) {
  let geo =
    type === "ball"
      ? new T.SphereGeometry(1, 24, 16)
      : type === "box"
        ? new RoundedBoxGeometry(
            w,
            h,
            d,
            2,
            Math.min(0.11, w / 4, h / 4, d / 4),
          )
        : type === "ring"
          ? new T.TorusGeometry(w, h, 24, 64)
          : new T.CylinderGeometry(w, d, h, 48, 1, type === "glass");
  let a = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      color: c,
      transparent: type === "glass",
      opacity: type === "glass" ? 0.23 : 1,
      side: T.DoubleSide,
    }),
  );
  if (type === "ball") a.scale.set(w, h, d);
  a.position.set(x, y, z);
  a.castShadow = type !== "glass";
  a.receiveShadow = true;
  p.add(a);
  return a;
}
function label(
  p: T.Object3D,
  s: string,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
) {
  let cv = document.createElement("canvas");
  cv.width = 1024;
  cv.height = 220;
  let ctx = cv.getContext("2d")!;
  ctx.font = '170px "Bagel Fat One"';
  ctx.textAlign = "center";
  ctx.fillStyle = c;
  ctx.fillText(s, 512, 174, 990);
  let map = new T.CanvasTexture(cv);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  let mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  mesh.position.set(x, y, z);
  p.add(mesh);
  return mesh;
}
function bean(p: T.Object3D) {
  let head = group(p, 0, 1.32, 0.16),
    tail = group(p, 0.29, 0.45, -0.32),
    eyes = [];
  shape(p, "#e59742", 0, 0.64, 0, 0.52, 0.65, 0.49);
  shape(p, red, 0, 1, 0, 0.55, 0.12, 0.53);
  shape(p, yellow, 0, 0.89, 0.54, 0.12, 0.12, 0.04);
  shape(head, "#f3a849", 0, 0.2, 0, 0.67, 0.63, 0.59);
  for (let i of [-1, 1]) {
    shape(head, brown, i * 0.59, 0.14, 0, 0.24, 0.52, 0.29).rotation.z =
      i * 0.27;
    eyes.push(shape(head, dark, i * 0.254, 0.25, 0.53, 0.069, 0.095, 0.05));
    shape(head, "white", i * 0.254 + 0.018, 0.28, 0.578, 0.018, 0.018, 0.01);
    shape(p, "#ffcc83", i * 0.28, 0.2, 0.33, 0.23, 0.2, 0.3);
  }
  shape(head, cream, 0, 0.01, 0.52, 0.33, 0.22, 0.22);
  shape(head, dark, 0, 0.1, 0.72, 0.117, 0.08, 0.065);
  shape(head, "pink", 0, -0.17, 0.66, 0.09, 0.125, 0.046);
  shape(tail, brown, 0.32, 0.28, 0, 0.14, 0.45, 0.14).rotation.z = -0.65;
  return (t: number) => {
    head.rotation.z = 0.13 * Math.sin(t * 2);
    tail.rotation.x = Math.sin(8 * t);
    eyes.forEach((e) => (e.scale.y = t % 4 > 3.84 ? 0.012 : 0.095));
  };
}
const views = [
  [0, 1.45, 0, 0.53, 13.8, 0.39],
  [-0.55, 1.55, 1.7, 0.17, 7, 0.15],
  [1, 1.42, 1.8, -0.19, 5, 0.14],
  [2.65, 1.4, 0, 1.19, 8, 0.3],
  [0, 1, -2.6, 3.33, 11, 0.36],
  [0.8, 1, -3, 3, 5, 0.28],
  [0.65, 0.86, 3, 0.12, 3, 0.15],
  [-2, 1, -3, 3.6, 6, 0.42],
];
function build(name: string, hide: number) {
  let p = new T.Group(),
    animate = (t: number, f: number, v: number) => {};
  if (name === "cafe") {
    label(p, "Hangout Cafe", red, -0.7, 3.39, 1.81, 5.02, 0.98);
    label(p, "DRIVE THRU", cream, 2.65, 2.92, 0, 2.18, 0.58).rotation.y =
      Math.PI / 2;
    let car = group(p, 3.54, 0.16, 1.5);
    shape(car, blue, 0, 0.51, 0, 1.48, 0.64, 2.53, "box");
    shape(car, "#254553", 0, 0.99, -0.13, 1.23, 0.55, 1.58, "box");
    shape(car, blue, 0, 1.29, -0.13, 1.34, 0.16, 1.68, "box");
    let wheels = [];
    for (let i of [-1, 1]) {
      shape(car, cream, 0.47 * i, 0.57, 1.26, 0.16, 0.14, 0.04);
      shape(car, blue, 0.8 * i, 0.9, 0.47, 0.11, 0.09, 0.12);
      shape(car, blue, 0.62 * i, 1, -0.16, 0.06, 0.51, 0.11, "box");
      shape(car, cream, 0.75 * i, 0.75, 0.06, 0.04, 0.045, 0.19, "box");
      for (let j of [-1, 1]) {
        let wheel = group(car, i * 0.716, 0.32, j * 0.77);
        wheels.push(wheel);
        shape(wheel, dark, 0, 0, 0, 0.14, 0.32, 0.32);
        shape(wheel, cream, i * 0.129, 0, 0, 0.025, 0.17, 0.17);
        shape(wheel, blue, i * 0.15, 0.07, 0, 0.01, 0.045, 0.045);
      }
    }
    shape(car, cream, 0, 0.32, 1.28, 1.32, 0.12, 0.1, "box");
    let dog = group(p, 0.65, 0.18, 3);
    dog.scale.setScalar(0.65);
    if (hide) {
      dog.position.set(hide === 1 ? -1.06 : 1.83, 0.13, -2.5);
      dog.rotation.y = Math.PI;
    }
    let wag = bean(dog);
    let swing = group(p, 0.85, 1.88, -2.99);
    for (let i of [-1, 1]) {
      shape(p, red, 0.85 + i * 0.7, 1, -2.99, 0.09, 1.89, 0.09, "box");
      shape(swing, dark, i * 0.32, -0.6, 0, 0.023, 1.22, 0.023, "box");
    }
    shape(p, red, 0.85, 1.92, -2.99, 1.57, 0.11, 0.11, "box");
    shape(swing, yellow, 0, -1.2, 0, 0.83, 0.1, 0.44, "box");
    let door = group(p, -1.04, 0.21, 1.74);
    shape(door, red, 0.53, 1.04, 0, 1.05, 2.07, 0.09, "box");
    shape(door, "#395866", 0.53, 1.22, 0.05, 0.86, 1.39, 0.05, "box");
    shape(door, yellow, 0.92, 0.93, 0.12, 0.07, 0.39, 0.08, "box");
    label(door, "OPEN", cream, 0.53, 1.38, 0.09, 0.76, 0.24);
    let cup = shape(p, cream, 2.51, 1.18, 0, 0.135, 0.37, 0.1, "cup"),
      pane = shape(p, "#7499ac", 2.29, 1.66, 0.45, 0.04, 1.27, 0.96, "box");
    let counter = shape(p, cream, 1, 0.98, 1.89, 0.13, 0.26, 0.105, "cup");
    animate = (t, f, v) => {
      wag(t);
      swing.rotation.x = 0.35 * Math.sin(2 * t);
      car.position.z = 1.64 - 2.14 * f;
      wheels.forEach((w) => (w.rotation.x = -6 * f));
      cup.scale.setScalar(f);
      pane.position.z = 0.45 - f * 0.92;
      door.rotation.y = v === 1 ? -0.84 : 0;
      counter.position.z = v === 2 ? 2.21 : 1.89;
    };
  } else if (name === "Location") {
    shape(p, red, 0, 0.43, 0, 1.12, 1.12, 0.31);
    const tip = new T.Mesh(
      new T.ConeGeometry(0.9, 1.55, 36),
      new T.MeshStandardMaterial({ color: red }),
    );
    tip.rotation.z = Math.PI;
    tip.position.y = -0.72;
    tip.scale.z = 0.26;
    p.add(tip);
    shape(p, cream, 0, 0.41, 0.36, 0.48, 1.08, 0.33, "cup");
    shape(p, dark, 0, 0.98, 0.36, 0.53, 0.16, 0.52, "cup");
    shape(p, brown, 0, 0.36, 0.79, 0.16, 0.13, 0.05);
    for (let i = -1; i <= 1; i++)
      shape(
        p,
        brown,
        0.16 * i,
        0.59 - 0.06 * Math.abs(i),
        0.79,
        0.06,
        0.08,
        0.04,
      );
  } else if (name === "Bean") {
    let dog = group(p, -0.55, -1, 0),
      wag = bean(dog);
    for (let j = 0; j < 28; j++) {
      let a = -0.5 + j * 0.151;
      shape(
        p,
        yellow,
        0.84 + 0.43 * Math.sin(a),
        0.52 + 0.44 * Math.cos(a),
        0,
        0.14,
        0.14,
        0.14,
      );
    }
    shape(p, yellow, 0.7, -0.025, 0, 0.14, 0.32, 0.14);
    shape(p, yellow, 0.7, -0.64, 0, 0.16, 0.16, 0.16);
    animate = (t) => wag(t);
  } else if (items[4].includes(name)) {
    let top = group(p);
    if (name === "Bagels") {
      for (let i of [-1, 1])
        shape(
          i === 1 ? top : p,
          "#df832b",
          0,
          i * 0.19,
          0,
          0.705,
          0.312,
          1,
          "ring",
        ).rotation.x = Math.PI / 2;
      shape(p, cream, 0, 0, 0, 0.73, 0.228, 1, "ring").rotation.x = Math.PI / 2;
      for (let i = 0; i < 135; i++) {
        let a = 2.4 * i,
          b = Math.sin(i * 39) * 1.19,
          r = 0.705 + 0.31 * Math.sin(b);
        shape(
          top,
          i % 4 ? cream : dark,
          r * Math.cos(a),
          0.19 + 0.312 * Math.cos(b),
          r * Math.sin(a),
          0.043,
          0.016,
          0.021,
        ).rotation.y = a;
      }
    } else if (name === "Pop Tart") {
      shape(p, brown, 0, 0, 0, 1.46, 0.24, 1.95, "box");
      shape(p, "pink", 0, 0.13, 0, 1.24, 0.09, 1.7, "box");
    } else {
      shape(
        p,
        name.startsWith("Cocoa") ? "#50281a" : brown,
        0,
        0,
        0,
        1,
        name === "Scones" ? 0.57 : 0.2,
        1,
      );
      for (let i = 0; i < 25; i++)
        shape(
          p,
          dark,
          0.74 * Math.sin(i) * Math.cos(i * 0.7),
          0.176,
          0.74 * Math.cos(i),
          0.07,
          0.05,
          0.07,
        );
    }
    animate = (t, f) => (top.position.y = f * 0.58);
  } else {
    let pour = name === "Pour",
      iced = pour || /Cold|Chai|Mint|Matcha/.test(name),
      r = iced ? 0.63 : 0.8;
    shape(
      p,
      iced ? "#dbf6ff" : red,
      0,
      0,
      0,
      r,
      1.64,
      r * 0.81,
      "glass",
    ).material.opacity = iced ? 0.29 : 1;
    shape(p, cream, 0, 0.82, 0, r, 0.028, 1, "ring").rotation.x = Math.PI / 2;
    if (!iced) {
      shape(p, red, 0.82, 0, 0, 0.36, 0.083, 1, "ring");
      label(p, "Hangout", cream, 0, 0, 0.76, 1.04, 0.38);
    }
    let fluid = shape(
      p,
      /Matcha|Mint/.test(name)
        ? "#85aa44"
        : /Cold|Espresso/.test(name)
          ? "#582512"
          : "#cd8951",
      0,
      0,
      0,
      r - 0.035,
      1.54,
      r * 0.8,
      "cup",
    );
    let ice = [];
    if (iced)
      for (let i of [-1, 1])
        for (let j of [-1, 1])
          ice.push(
            shape(
              p,
              "#ffe6c3",
              i * 0.23,
              0.68,
              j * 0.23,
              0.36,
              0.34,
              0.36,
              "box",
            ),
          );
    else
      for (let i = 0; i < 7; i++)
        shape(
          p,
          cream,
          0,
          0.775,
          0.38 - i * 0.115,
          0.37 * Math.sin(0.2 + i * 0.45),
          0.012,
          0.066,
        );
    if (name.startsWith("Rose"))
      for (let i = 0; i < 16; i++)
        shape(
          p,
          "#c83564",
          0.56 * Math.sin(i * 2.4),
          0.793,
          0.56 * Math.cos(i * 2.4),
          0.077,
          0.018,
          0.042,
        );
    if (pour) {
      let jug = group(p, 0.42, 1.92, 0);
      shape(jug, cream, 0, 0, 0, 0.41, 0.67, 0.32, "cup");
      jug.rotation.z = 1.12;
      let stream = new T.Mesh(
        new T.CylinderGeometry(0.048, 0.074, 1.44),
        new T.ShaderMaterial({
          uniforms: { phase: { value: 0 } },
          vertexShader:
            "varying float h;void main(){h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader:
            "varying float h;uniform float phase;void main(){gl_FragColor=vec4(mix(vec3(1.,.87,.6),vec3(.28,.08,.02),smoothstep(.54,.68,phase+h*.075)),1.);}",
        }),
      );
      stream.position.y = 1.06;
      p.add(stream);
      animate = (t, f) => {
        fluid.scale.y = Math.max(0.001, f);
        fluid.position.y = -0.77 * (1 - f);
        fluid.material.color
          .set(cream)
          .lerp(new T.Color("#b06124"), Math.max(0, 2 * f - 1));
        ice.forEach(
          (a, i) =>
            (a.position.y =
              -0.55 + 1.23 * f + Math.max(0, 1 - 6 * f + i * 0.12) * 1.65),
        );
        jug.visible = stream.visible = f > 0.14 && f < 0.98;
        stream.material.uniforms.phase.value = f;
        jug.rotation.z = 1 + f * 0.4;
      };
    }
  }
  return { p, animate };
}
const url = import.meta.env.BASE_URL + "cafe.glb";
function House() {
  let { scene } = useGLTF(url);
  return (
    <primitive
      object={useMemo(() => {
        let a = scene.clone();
        a.traverse((o) => (o.castShadow = o.receiveShadow = true));
        return a;
      }, [scene])}
    />
  );
}
function World({
  name,
  v,
  drag,
  active,
  hide,
}: {
  name: string;
  v: number;
  drag: React.RefObject<number>;
  active: boolean;
  hide: number;
}) {
  let { p, animate } = useMemo(() => build(name, hide), [name, hide]),
    cafe = name === "cafe",
    target = useMemo(() => new T.Vector3(), []),
    state = useRef([0, 0, 0, 0]);
  useEffect(
    () => () =>
      p.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      }),
    [p],
  );
  useFrame(({ camera, size, clock }, dt) => {
    let [x, y, z, a, w, h] = cafe
      ? hide && v === 6
        ? [hide === 1 ? -1.06 : 1.83, 0.8, -2.5, 3.17, 3.9, 0.2]
        : views[v]
      : [
          0,
          name === "Pour" ? 0.52 : 0,
          0,
          0.12,
          name === "Pour" ? 5.6 : 3.72,
          name === "Bean" ? 0.11 : 0.39,
        ];
    let s = state.current,
      k = reduced.matches || !s[1] ? 1 : 1 - Math.exp(-dt * 5);
    target.lerp(new T.Vector3(x, y, z), k);
    s[0] += (a - s[0]) * k;
    s[1] += (w - s[1]) * k;
    s[2] += (h - s[2]) * k;
    s[3] +=
      ((active || v === 3 ? 1 : 0) - s[3]) *
      (reduced.matches ? 1 : 1 - Math.exp(-dt * 1.6));
    a = s[0] + drag.current;
    h = s[2];
    camera.position
      .set(Math.sin(a) * 20, 20 * Math.tan(h), Math.cos(a) * 20)
      .add(target);
    camera.lookAt(target);
    camera.zoom = Math.min(size.width, size.height * (cafe ? 1.46 : 1)) / s[1];
    camera.updateProjectionMatrix();
    animate(reduced.matches ? 0 : clock.elapsedTime, s[3], v);
  });
  return (
    <>
      <primitive object={p} />
      {cafe && <House />}
    </>
  );
}
const stops = [
    "Reset view",
    "Front entrance",
    "Coffee counter",
    "Drive-through",
    "Backyard",
    "Playground",
    "Bean",
    "Picnic tables",
  ],
  copy = [
    "",
    "Welcome to The Hangout.",
    "Explore our menu",
    "In a hurry? We’ve got a drive-through.",
    "Room for the whole crew.",
    "A little extra room for little ones.",
    "Four-legged friends are part of the hangout.",
    "Grab a seat out back.",
  ];
const webgl = !!document.createElement("canvas").getContext("webgl2");
export default function Scene({
  name = "cafe",
  start = 0,
  active = false,
}: {
  name?: string;
  start?: number;
  active?: boolean;
}) {
  let ref = useRef<HTMLDivElement>(null),
    drag = useRef(0),
    last = useRef<number | null>(null),
    [show, set] = useState(false),
    [v, go] = useState(start),
    [hide, find] = useState(0),
    [open, toggle] = useState(start === 4);
  useEffect(() => go(start), [start]);
  useEffect(() => {
    let obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) document.fonts.ready.then(() => set(true));
        else set(false);
      },
      { rootMargin: "180px" },
    );
    obs.observe(ref.current!);
    return () => obs.disconnect();
  }, []);
  return (
    <div className={"stage " + (name === "cafe" ? "town" : "")} ref={ref}>
      <div
        className="world"
        tabIndex={0}
        role="group"
        aria-label={name + " 3D view. Rotate with left and right arrows."}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.stopPropagation();
            drag.current += e.key === "ArrowLeft" ? -0.25 : 0.25;
          }
        }}
        onPointerDown={(e) => {
          last.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={() => (last.current = null)}
        onPointerMove={(e) => {
          if (last.current != null) {
            drag.current += (last.current - e.clientX) * 0.012;
            last.current = e.clientX;
          }
        }}
      >
        {webgl ? (
          show && (
            <Canvas
              orthographic
              shadows
              dpr={[1, 1.7]}
              gl={{ toneMapping: T.NoToneMapping }}
            >
              <hemisphereLight args={["#fffaff", "#ffe1be", 1.72]} />
              <directionalLight
                position={[-5, 10, 6]}
                intensity={2.04}
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-8}
                shadow-camera-right={8}
                shadow-camera-top={8}
                shadow-camera-bottom={-8}
                shadow-normalBias={0.023}
              />
              <Suspense fallback={null}>
                <World {...{ name, v, drag, active, hide }} />
              </Suspense>
            </Canvas>
          )
        ) : (
          <img
            src={import.meta.env.BASE_URL + "fallback.webp"}
            alt="Miniature Hangout Cafe"
          />
        )}
      </div>
      {webgl && name === "cafe" && (
        <>
          <div className="tools">
            <button onClick={() => toggle(!open)} aria-expanded={open}>
              <Rotate3D size={21} /> Drag to explore ▾
            </button>
            <button
              aria-label="Reset view"
              onClick={() => {
                drag.current = 0;
                go(start === 4 ? 4 : 0);
                find(0);
                toggle(start === 4);
              }}
            >
              <RotateCcw size={16} />
            </button>
          </div>
          {open && (
            <div className="spots">
              {stops.slice(1).map((s, i) => (
                <button
                  key={s === "Bean" && start === 4 ? "Find Bean" : s}
                  className={v === i + 1 ? "selected" : ""}
                  onClick={() => {
                    drag.current = 0;
                    if (i === 5 && start === 4) find(hide === 1 ? 2 : 1);
                    go(i + 1);
                  }}
                >
                  {s === "Bean" && start === 4 ? "Find Bean" : s}
                </button>
              ))}
              <div aria-live="polite">
                {v === 2 ? <a href="#/menu">Explore our menu ↗</a> : copy[v]}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
