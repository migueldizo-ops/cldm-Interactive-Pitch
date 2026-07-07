'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode, CSSProperties } from 'react'
import { motion } from 'framer-motion'

// Global configuration for the "electric arc" divider. Tweak values here.
export const ELECTRIC_CONFIG = {
	timeClampSec: 0.05, // clamp for RAF delta to avoid big jumps
	// SVG/styling — recolored to the Chain Lightning yellow (#F5C400)
	svg: {
		strokes: {
			outer: { width: 3, color: 'rgba(245,196,0,0.55)' }, // wide soft halo
			mid: { width: 2.2, color: 'rgba(245,196,0,0.65)' }, // yellow glow
			core: { width: 1.2, opacity: 0.95, color: '#FFF7A3' }, // bright inner line
		},
		glowBlur: 0.9,
	},

	speeds: [-1.32, 0.42, 0.95],
	// Extra shimmer/noise layer
	shimmer: {
		speed: 4.2,
		freq: 8.5,
		amp: 0.25,
	},
	// Geometry/details
	segments: 48, // polyline resolution (higher = smoother, heavier)

	freqs: [0.7, 2.7, 3.9],

	// Motion smoothing for divider position
	easeStiffness: 6, // higher = faster easing
	clipOffset: 25, // diagonal offset between top and bottom X in percent

	// Multi-frequency wave settings
	amps: [0.4, -0.8, 0.6],
} as const

interface DiagonalSliderProps {
	leftComponent?: ReactNode
	rightComponent?: ReactNode
	/** Resting split position (0..100). 60 keeps the left panel slightly dominant. */
	restPosition?: number
	className?: string
}

// Integrated ShaderCanvas component — tinted warm to match the yellow arc.
function ShaderCanvas({ className = '' }: { className?: string }) {
	const canvasRef = useRef<HTMLCanvasElement>(null)
	const animationFrameRef = useRef<number>(0)

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas) return

		const gl = canvas.getContext('webgl', { premultipliedAlpha: false, alpha: true })
		if (!gl) {
			console.error('WebGL not supported')
			return
		}

		const vertexShaderSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

		// Fragment shader — same electric field, but the output colour is
		// weighted toward the brand yellow instead of cold blue-white.
		const fragmentShaderSource = `
      precision highp float;
      
      uniform float iTime;
      uniform vec2 iResolution;
      
      vec3 random3(vec3 c) {
          float j = 4096.0*sin(dot(c,vec3(17.0, 59.4, 15.0)));
          vec3 r;
          r.z = fract(512.0*j);
          j *= .125;
          r.x = fract(512.0*j);
          j *= .125;
          r.y = fract(512.0*j);
          return r-0.5;
      }

      const float F3 =  0.3333333;
      const float G3 =  0.1666667;

      float simplex3d(vec3 p) {
           vec3 s = floor(p + dot(p, vec3(F3)));
           vec3 x = p - s + dot(s, vec3(G3));
           
           vec3 e = step(vec3(0.0), x - x.yzx);
           vec3 i1 = e*(1.0 - e.zxy);
           vec3 i2 = 1.0 - e.zxy*(1.0 - e);
               
           vec3 x1 = x - i1 + G3;
           vec3 x2 = x - i2 + 2.0*G3;
           vec3 x3 = x - 1.0 + 3.0*G3;
           
           vec4 w, d;
           
           w.x = dot(x, x);
           w.y = dot(x1, x1);
           w.z = dot(x2, x2);
           w.w = dot(x3, x3);
           
           w = max(0.6 - w, 0.0);
           
           d.x = dot(random3(s), x);
           d.y = dot(random3(s + i1), x1);
           d.z = dot(random3(s + i2), x2);
           d.w = dot(random3(s + 1.0), x3);
           
           w *= w;
           w *= w;
           d *= w;
           
           return dot(d, vec4(52.0));
      }

      float noise(vec3 m) {
          return   0.5333333*simplex3d(m)
                  +0.2666667*simplex3d(2.0*m)
                  +0.1333333*simplex3d(4.0*m)
                  +0.0666667*simplex3d(8.0*m);
      }

      void main() {
        vec2 fragCoord = gl_FragCoord.xy;
        vec4 fragColor;
        
        vec2 uv = fragCoord.xy / iResolution.xy;    
        uv = uv * 2. -1.;  
       
        vec2 p = fragCoord.xy/iResolution.x;
        vec3 p3 = vec3(p, iTime*0.25);    
          
        float intensity = noise(vec3(p3*12.0+12.0));
                                
        float t = clamp((uv.x * -uv.x * 0.16) + 0.15, 0., 1.);                         
        float y = abs(intensity * -t + uv.y);
          
        float g = pow(y, 0.14);

        // Warm yellow electric tint (R > G > B) instead of the original blue-white.
        vec3 col = vec3(2.3, 1.9, 0.6);
        col = col * -g + col;                    
        col = col * col;
        col = col * col;
                                
        fragColor.rgb = col;                          
        fragColor.w = dot(col, vec3(0.299, 0.587, 0.114));
        
        gl_FragColor = fragColor;
      }
    `

		function createShader(gl: WebGLRenderingContext, type: number, source: string) {
			const shader = gl.createShader(type)
			if (!shader) return null

			gl.shaderSource(shader, source)
			gl.compileShader(shader)

			if (gl.getShaderParameter(shader, gl.COMPILE_STATUS) == false) {
				console.error('Error compiling shader:', gl.getShaderInfoLog(shader))
				gl.deleteShader(shader)
				return null
			}

			return shader
		}

		function createProgram(gl: WebGLRenderingContext, vertexShader: WebGLShader, fragmentShader: WebGLShader) {
			const program = gl.createProgram()
			if (program == null || vertexShader == null || fragmentShader == null || gl == null) return null

			gl.attachShader(program, vertexShader)
			gl.attachShader(program, fragmentShader)
			gl.linkProgram(program)

			if (gl.getProgramParameter(program, gl.LINK_STATUS) == false) {
				console.error('Error linking program:', gl.getProgramInfoLog(program))
				gl.deleteProgram(program)
				return null
			}

			return program
		}

		const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource)
		const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource)

		if (!vertexShader || !fragmentShader) return

		const program = createProgram(gl, vertexShader, fragmentShader)
		if (!program) return

		const positionAttributeLocation = gl.getAttribLocation(program, 'a_position')
		const timeUniformLocation = gl.getUniformLocation(program, 'iTime')
		const resolutionUniformLocation = gl.getUniformLocation(program, 'iResolution')

		const positionBuffer = gl.createBuffer()
		gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)

		function resizeCanvasToDisplaySize(canvas: HTMLCanvasElement) {
			const displayWidth = canvas.clientWidth
			const displayHeight = canvas.clientHeight

			if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
				canvas.width = displayWidth
				canvas.height = displayHeight
			}
		}

		function render(time: number) {
			if (!canvas || !gl) return

			resizeCanvasToDisplaySize(canvas)

			gl.viewport(0, 0, canvas.width, canvas.height)
			gl.clearColor(0, 0, 0, 0)
			gl.clear(gl.COLOR_BUFFER_BIT)
			gl.enable(gl.BLEND)
			gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

			gl.useProgram(program)

			gl.enableVertexAttribArray(positionAttributeLocation)
			gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
			gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0)

			gl.uniform1f(timeUniformLocation, time * 0.001)
			gl.uniform2f(resolutionUniformLocation, canvas.width, canvas.height)

			gl.drawArrays(gl.TRIANGLES, 0, 6)

			animationFrameRef.current = requestAnimationFrame(render)
		}

		animationFrameRef.current = requestAnimationFrame(render)

		return () => {
			if (animationFrameRef.current) {
				cancelAnimationFrame(animationFrameRef.current)
			}
		}
	}, [])

	return (
		<canvas
			ref={canvasRef}
			className={`${className} pointer-events-none bg-transparent`}
			style={{ display: 'block' }}
		/>
	)
}

export function Component({
	leftComponent,
	rightComponent,
	restPosition = 60,
	className = '',
}: DiagonalSliderProps) {
	const containerRef = useRef<HTMLDivElement>(null)

	// Position states: 50% = center, low = show mostly right, high = show mostly left
	const [position, setPosition] = useState(restPosition)

	// Smooth display position + time accumulator for the wave animation
	const [displayPos, setDisplayPos] = useState(restPosition)
	const [time, setTime] = useState(0)

	// Animation loop: advance time and gently ease displayPos towards target position
	useEffect(() => {
		let raf = 0
		let last = performance.now()
		const tick = (now: number) => {
			const dt = Math.min(ELECTRIC_CONFIG.timeClampSec, (now - last) / 1000)
			last = now

			setTime(t => t + dt)

			setDisplayPos(p => {
				const target = position
				const stiffness = ELECTRIC_CONFIG.easeStiffness
				return p + (target - p) * (1 - Math.exp(-stiffness * dt))
			})

			raf = requestAnimationFrame(tick)
		}
		raf = requestAnimationFrame(tick)
		return () => cancelAnimationFrame(raf)
	}, [position])

	// The split stays locked until the section nearly fills the viewport.
	// This delays activation so the two sides don't jump ahead while the
	// section is still scrolling into place — building curiosity first.
	const [armed, setArmed] = useState(false)
	useEffect(() => {
		const el = containerRef.current
		if (!el) return
		const io = new IntersectionObserver(
			([entry]) => {
				// arm once ~90% of the section is on screen; disarm when it leaves
				if (entry.intersectionRatio >= 0.9) {
					setArmed(true)
				} else if (entry.intersectionRatio < 0.35) {
					setArmed(false)
					setPosition(restPosition) // reset the seam to rest when out of view
				}
			},
			{ threshold: [0, 0.35, 0.9, 1] }
		)
		io.observe(el)
		return () => io.disconnect()
	}, [restPosition])

	// Hover system: left half reveals the left panel, right half reveals the right.
	// Ignored entirely until `armed` — the seam holds at rest position.
	const handleMouseMove = (e: React.MouseEvent) => {
		if (!armed || !containerRef.current) return

		const rect = containerRef.current.getBoundingClientRect()
		const x = ((e.clientX - rect.left) / rect.width) * 100

		if (x < 50) {
			setPosition(110) // reveal more of the left panel
		} else {
			setPosition(20) // reveal more of the right panel
		}
	}

	const handleMouseLeave = () => {
		if (!armed) return
		setPosition(restPosition)
	}

	const clamp01_100 = (v: number) => Math.max(0, Math.min(100, v))

	// Generate wavy diagonal points and corresponding clip-path polygon
	const { polyPointsStr, clipPolygonStr } = useMemo<{ polyPointsStr: string; clipPolygonStr: string }>(() => {
		const SEGMENTS = ELECTRIC_CONFIG.segments
		const AMPS = ELECTRIC_CONFIG.amps
		const FREQS = ELECTRIC_CONFIG.freqs
		const SPEEDS = ELECTRIC_CONFIG.speeds

		const topX = clamp01_100(displayPos)
		const bottomX = clamp01_100(displayPos - ELECTRIC_CONFIG.clipOffset)

		const pts: Array<{ x: number; y: number }> = []
		for (let i = 0; i <= SEGMENTS; i++) {
			const tNorm = i / SEGMENTS
			const y = tNorm * 100
			const base = topX * (1 - tNorm) + bottomX * tNorm
			let off = 0
			for (let k = 0; k < AMPS.length; k++) {
				off += AMPS[k] * Math.sin(2 * Math.PI * (FREQS[k] * tNorm + SPEEDS[k] * time) + k * 1.3)
			}
			off +=
				ELECTRIC_CONFIG.shimmer.amp *
				Math.sin(2 * Math.PI * (ELECTRIC_CONFIG.shimmer.freq * tNorm + ELECTRIC_CONFIG.shimmer.speed * time))

			const x = clamp01_100(base + off)
			pts.push({ y, x })
		}

		const polyPointsStr = pts.map(p => `${p.x},${p.y}`).join(' ')

		const edgePoints = pts.map(p => `${p.x}% ${p.y}%`).join(', ')
		const clipPolygonStr = `polygon(0% 0%, ${edgePoints}, 0% 100%)`

		return { polyPointsStr, clipPolygonStr }
	}, [displayPos, time])

	// Shader-strip alignment — measured from the container, not the viewport,
	// so the component stays contained instead of spanning the whole screen.
	const [size, setSize] = useState({ w: 1920, h: 1080 })
	useEffect(() => {
		const measure = () => {
			if (containerRef.current) {
				const r = containerRef.current.getBoundingClientRect()
				setSize({ w: r.width, h: r.height })
			}
		}
		measure()
		window.addEventListener('resize', measure)
		return () => window.removeEventListener('resize', measure)
	}, [])

	const x1 = position
	const x2 = Math.max(0, Math.min(100, position - 25))
	const realX1 = (x1 / 100) * size.w
	const realY1 = 0
	const realX2 = (x2 / 100) * size.w
	const realY2 = size.h

	const angle = Math.atan2(realY2 - realY1, realX2 - realX1) * (180 / Math.PI)
	const lineLength = Math.sqrt(Math.pow(realX2 - realX1, 2) + Math.pow(realY2 - realY1, 2))

	const overlayX = realX1
	const overlayY = realY1

	const leftClipStyle: CSSProperties & { WebkitClipPath?: string } = {
		WebkitClipPath: clipPolygonStr,
		clipPath: clipPolygonStr,
	}

	// Fallbacks if no content is passed in
	const leftContent = leftComponent ?? (
		<div className="flex h-full w-full items-center justify-center bg-black">
			<h1 className="text-6xl font-black text-white">A</h1>
		</div>
	)
	const rightContent = rightComponent ?? (
		<div className="flex h-full w-full items-center justify-center bg-[#0a0a0a]">
			<h1 className="text-6xl font-black text-white">B</h1>
		</div>
	)

	return (
		<motion.div
			ref={containerRef}
			className={`relative h-full w-full overflow-hidden select-none ${className}`}
			onMouseMove={handleMouseMove}
			onMouseEnter={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			initial={{ opacity: 0 }}
			whileInView={{ opacity: 1 }}
			viewport={{ once: false, amount: 0.3 }}
			transition={{ duration: 0.6 }}
			style={{ pointerEvents: 'auto' }}
		>
			{/* Right panel — base layer */}
			<div className="pointer-events-auto absolute inset-0 overflow-hidden">
				<div className="h-full w-full">{rightContent}</div>
			</div>

			{/* Left panel — wavy electric clipped layer */}
			<div className="pointer-events-auto absolute inset-0 overflow-hidden" style={leftClipStyle}>
				<div className="h-full w-full">{leftContent}</div>
			</div>

			{/* SVG electric arc divider */}
			<svg
				className="pointer-events-none absolute inset-0 z-30 select-none"
				width="100%"
				height="100%"
				viewBox="0 0 100 100"
				preserveAspectRatio="none"
				style={{ userSelect: 'none' }}
			>
				<defs>
					<filter id="electric-glow" x="-50%" y="-50%" width="200%" height="200%">
						<feGaussianBlur stdDeviation={ELECTRIC_CONFIG.svg.glowBlur} result="blur" />
						<feMerge>
							<feMergeNode in="blur" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>

				<polyline
					points={polyPointsStr}
					fill="none"
					stroke={ELECTRIC_CONFIG.svg.strokes.mid.color}
					strokeWidth={ELECTRIC_CONFIG.svg.strokes.mid.width}
					vectorEffect="non-scaling-stroke"
					filter="url(#electric-glow)"
				/>
				<polyline
					points={polyPointsStr}
					fill="none"
					stroke={ELECTRIC_CONFIG.svg.strokes.core.color}
					strokeOpacity={ELECTRIC_CONFIG.svg.strokes.core.opacity}
					strokeWidth={ELECTRIC_CONFIG.svg.strokes.core.width}
					vectorEffect="non-scaling-stroke"
				/>
				<polyline
					points={polyPointsStr}
					fill="none"
					stroke={ELECTRIC_CONFIG.svg.strokes.outer.color}
					strokeWidth={ELECTRIC_CONFIG.svg.strokes.outer.width}
					vectorEffect="non-scaling-stroke"
					filter="url(#electric-glow)"
				/>
			</svg>

			{/* Shader strip that rides along the arc */}
			<motion.div
				className="pointer-events-none absolute z-20 select-none"
				animate={{
					y: overlayY,
					x: overlayX,
					rotate: angle,
				}}
				transition={{
					type: 'spring',
					stiffness: 120,
					restSpeed: 0.001,
					restDelta: 0.001,
					mass: 1.2,
					damping: 20,
				}}
				style={{
					width: `${lineLength}px`,
					userSelect: 'none',
					transformOrigin: 'left center',
				}}
			>
				<div className="h-8 w-[120%] -translate-x-16 translate-y-2">
					<div className="pointer-events-none relative h-full w-full opacity-90">
						<div className="pointer-events-none absolute inset-0 z-20 h-full w-[120%] -translate-y-[48%] scale-150">
							<ShaderCanvas className="pointer-events-none h-[200px] w-full" />
						</div>
					</div>
				</div>
			</motion.div>

			{/* Hint — only appears once the section is armed */}
			<motion.div
				aria-hidden
				className="pointer-events-none absolute bottom-6 left-1/2 z-40 -translate-x-1/2 text-xs font-black uppercase tracking-[0.3em] text-[#F5C400]/70"
				initial={false}
				animate={{ opacity: armed ? 1 : 0, y: armed ? 0 : 8 }}
				transition={{ duration: 0.5, ease: 'easeOut' }}
			>
				Hover to shift
			</motion.div>
		</motion.div>
	)
}
