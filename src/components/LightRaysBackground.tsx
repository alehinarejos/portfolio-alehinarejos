import { useEffect, useRef } from 'react';

interface LightRaysBackgroundProps {
  theme: 'liquid' | 'slate' | 'frost';
  accent: 'cyan' | 'purple' | 'orange' | 'emerald' | 'white';
}

const ACCENT_RGB_MAP: Record<LightRaysBackgroundProps['accent'], [number, number, number]> = {
  white: [0.88, 0.88, 0.90],
  cyan: [0.22, 0.74, 0.97],
  purple: [0.75, 0.52, 0.99],
  orange: [0.98, 0.57, 0.24],
  emerald: [0.20, 0.83, 0.60],
};

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_accent;
  uniform float u_isLight;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
    vec2 sourceToCoord = coord - raySource;
    float cosAngle = dot(normalize(sourceToCoord), rayRefDirection);
    float diagonal = length(u_resolution);

    return clamp(
      (0.45 + 0.18 * sin(cosAngle * seedA + u_time * speed)) +
      (0.32 + 0.22 * cos(-cosAngle * seedB + u_time * speed * 0.85)),
      0.0, 1.0
    ) * clamp((diagonal - length(sourceToCoord)) / diagonal, 0.0, 1.0);
  }

  void main() {
    // Flip Y so (0, 0) is top-left in screen space
    vec2 fragCoord = vec2(v_uv.x * u_resolution.x, (1.0 - v_uv.y) * u_resolution.y);

    // Subtle cursor-influenced volumetric light origin above top-center
    float mouseShiftX = (u_mouse.x - 0.5) * u_resolution.x * 0.28;
    float mouseShiftY = (u_mouse.y - 0.3) * u_resolution.y * 0.06;

    vec2 rayPos1 = vec2(u_resolution.x * 0.5 + mouseShiftX, -u_resolution.y * 0.18 + mouseShiftY);
    vec2 rayRefDir1 = normalize(vec2((u_mouse.x - 0.5) * 0.22, 1.0));

    vec2 rayPos2 = vec2(u_resolution.x * 0.52 + mouseShiftX * 0.65, -u_resolution.y * 0.24);
    vec2 rayRefDir2 = normalize(vec2((0.5 - u_mouse.x) * 0.16, 1.0));

    float r1 = rayStrength(rayPos1, rayRefDir1, fragCoord, 28.4, 19.7, 0.85);
    float r2 = rayStrength(rayPos2, rayRefDir2, fragCoord, 21.1, 14.3, 0.62);

    // Narrow cone towards center for cinematic Niladri-style top rays over deep black
    vec2 dirFromSource = normalize(fragCoord - rayPos1);
    float cone = pow(max(0.0, dot(dirFromSource, rayRefDir1)), 4.2);

    // Smooth vertical falloff so the canvas stays deep pure black
    float verticalFade = pow(clamp(1.0 - (fragCoord.y / (u_resolution.y * 0.78)), 0.0, 1.0), 1.85);
    float intensity = (r1 * 0.58 + r2 * 0.42) * cone * verticalFade;

    // Subtle filmic grain to prevent gradient banding
    float grain = (hash(fragCoord + fract(u_time)) - 0.5) * 0.012;

    // Blend crisp neutral silver-white light with the active chromatic accent
    vec3 pureLight = mix(vec3(0.92, 0.92, 0.94), u_accent, 0.55);
    if (u_isLight > 0.5) {
      pureLight = mix(vec3(0.22, 0.24, 0.28), u_accent, 0.72);
      intensity *= 0.34;
    } else {
      intensity *= 0.38;
    }

    vec3 col = pureLight * intensity + grain;
    float alpha = clamp(intensity * 0.95, 0.0, 1.0);

    gl_FragColor = vec4(max(col, 0.0), alpha);
  }
`;

export function LightRaysBackground({ theme, accent }: LightRaysBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetAccentRef = useRef<[number, number, number]>(ACCENT_RGB_MAP[accent]);
  const currentAccentRef = useRef<[number, number, number]>([...ACCENT_RGB_MAP[accent]]);
  const isLightRef = useRef<number>(theme === 'frost' ? 1 : 0);

  useEffect(() => {
    targetAccentRef.current = ACCENT_RGB_MAP[accent];
  }, [accent]);

  useEffect(() => {
    isLightRef.current = theme === 'frost' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    // Full-screen triangle (more efficient than quad, 3 vertices)
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uAccent = gl.getUniformLocation(program, 'u_accent');
    const uIsLight = gl.getUniformLocation(program, 'u_isLight');

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.floor(window.innerWidth * dpr);
      height = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const mouseTarget = { x: 0.5, y: 0.2 };
    const mouseCurrent = { x: 0.5, y: 0.2 };

    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      mouseTarget.y = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    let isTabVisible = !document.hidden;
    const startTime = performance.now();

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !prefersReducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const render = (now: number) => {
      if (!isTabVisible) return;

      const elapsed = prefersReducedMotion ? 1.5 : (now - startTime) * 0.001;

      // Smooth damped cursor & color interpolation
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.045;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.045;

      const targetAcc = targetAccentRef.current;
      const curAcc = currentAccentRef.current;
      curAcc[0] += (targetAcc[0] - curAcc[0]) * 0.08;
      curAcc[1] += (targetAcc[1] - curAcc[1]) * 0.08;
      curAcc[2] += (targetAcc[2] - curAcc[2]) * 0.08;

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouseCurrent.x, mouseCurrent.y);
      gl.uniform3f(uAccent, curAcc[0], curAcc[1], curAcc[2]);
      gl.uniform1f(uIsLight, isLightRef.current);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="webgl-light-rays-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="webgl-light-rays-canvas" />
      <div className="ambient-radial-grid" />
    </div>
  );
}
