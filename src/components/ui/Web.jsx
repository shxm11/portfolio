import webImg from '../../assets/web1-770H2sSx.png'

export function Web({ className = "", opacity = 0.15 }) {
  return (
    <img
      src={webImg}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={className}
      width="160"
      height="160"
      style={{ opacity }}
    />
  )
}
