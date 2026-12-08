import './CaesarPortrait.css'

// Get images
const PORTRAITS = {
  statue: "/images/statue.png",
  idle: "/images/Idle%20Caesar.png",
  thinking: "/images/Caesar%20thinking.png",
  happy: "/images/Caesar%20happy.png",
  angry: "/images/Caesar%20angry.png",
  raging: "/images/Caesar%20raging.png",
}

const ALT = {
  statue: "Statue of Julius Caesar",
  idle: "Julius Caesar, idle",
  thinking: "Julius Caesar, thinking",
  happy: "Julius Caesar, happy",
  angry: "Julius Caesar, angry",
  raging: "Julius Caesar, raging",
}

// Set images based on mood
function CaesarPortrait({ mood }) {
  const face = PORTRAITS[mood] ? mood : "idle"

  return (
    <div
      className="caesar-portrait"
      style={{ "--caesar-portrait-mask": `url("${PORTRAITS[face]}")` }}
    >
      <img className="caesar-img" src={PORTRAITS[face]} alt={ALT[face]} />
      <span className="caesar-edge-light" aria-hidden="true" />
    </div>
  )
}

export default CaesarPortrait
