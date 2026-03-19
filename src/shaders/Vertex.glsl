varying vec2 vUv;
uniform float uScroll;

void main() {
  vUv = uv;
  
  vec3 newPosition = position;

  float wave = sin(uv.x * 3.141);

  // ✅ direction automatically handled by uScroll (+ / -)
  newPosition.z -= wave * uScroll;


  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}