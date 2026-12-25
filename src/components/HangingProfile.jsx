import profileImg from '../assets/profile.png'

export default function HangingProfile({ wrapRef, frameRef }) {
  return (
    <div ref={wrapRef} className="flex flex-col items-center">
      <div className="w-[2px] h-[300px] lg:h-[420px] bg-blood/40 origin-top" />
      <div
        ref={frameRef}
        className="profile-frame mt-4 w-72 h-72 lg:w-80 lg:h-80 rounded-full border-4 border-blood overflow-hidden"
      >
        <img
          src={profileImg}
          alt="Profile"
          className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-[filter] duration-500 ease-out"
        />
      </div>
    </div>
  )
}
