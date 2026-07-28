import './Background.scss'

function Background() {
  return (
    <div className="bg">

      {[...Array(90)].map((_, i) => (
        <span
          key={i}
          className="bg__rain"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${0.8 + Math.random() * 1.2}s`,
            animationDelay: `${Math.random() * 2}s`,
            height: `${10 + Math.random() * 20}px`,
            opacity: 0.2 + Math.random() * 0.4
          }}
        />
      ))}

      {[...Array(25)].map((_, i) => (
        <span
          key={i}
          className="bg__light"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}
        />
      ))}

    </div>
  )
}

export default Background