import './GlassIcons.css'

const gradientMapping = {
  blue: 'linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))',
  purple: 'linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))',
  red: 'linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))',
  indigo: 'linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))',
  orange: 'linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))',
  green: 'linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))'
}

// Vendored from React Bits "GlassIcons" (JS/CSS), extended so an item with an
// `href` renders an anchor (with optional target/rel) instead of a button.
const GlassIcons = ({ items, className }) => {
  const getBackgroundStyle = color => {
    if (gradientMapping[color]) {
      return { background: gradientMapping[color] }
    }
    return { background: color }
  }

  return (
    <div className={`icon-btns ${className || ''}`}>
      {items.map((item, index) => {
        const inner = (
          <>
            <span className="icon-btn__back" style={getBackgroundStyle(item.color)}></span>
            <span className="icon-btn__front">
              <span className="icon-btn__icon" aria-hidden="true">
                {item.icon}
              </span>
            </span>
            <span className="icon-btn__label">{item.label}</span>
          </>
        )

        if (item.href) {
          return (
            <a
              key={index}
              href={item.href}
              target={item.target}
              rel={item.rel}
              className={`icon-btn ${item.customClass || ''}`}
              aria-label={item.label}
            >
              {inner}
            </a>
          )
        }

        return (
          <button key={index} className={`icon-btn ${item.customClass || ''}`} aria-label={item.label} type="button">
            {inner}
          </button>
        )
      })}
    </div>
  )
}

export default GlassIcons
