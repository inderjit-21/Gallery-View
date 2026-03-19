// fragment.glsl
uniform sampler2D uTexture;
uniform vec2 uPlaneResolution;   // plane size (width, height)
uniform vec2 uImageResolution;   // image size (width, height)

varying vec2 vUv;

void main() {
  vec2 uv = vUv;

  // aspect ratios
  float planeRatio = uPlaneResolution.x / uPlaneResolution.y;
  float imageRatio = uImageResolution.x / uImageResolution.y;

  vec2 newUv = uv;

  if (planeRatio > imageRatio) {
    // plane is wider → scale Y
    float scale = imageRatio / planeRatio;
    newUv.y = uv.y * scale + (1.0 - scale) * 0.5;
  } else {
    // plane is taller → scale X
    float scale = planeRatio / imageRatio;
    newUv.x = uv.x * scale + (1.0 - scale) * 0.5;
  }

  vec4 color = texture2D(uTexture, newUv);
  gl_FragColor = color;
}