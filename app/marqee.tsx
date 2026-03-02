import React from 'react'

const Marqee = () => {
  return (
    <div>
    <div className="overflow-hidden w-full rotate-[-3deg] bg-black py-3">

  <div className="flex whitespace-nowrap animate-marquee text-white font-semibold text-lg">

    <span className="mx-18">React</span>
    <span className="mx-18">Node.js</span>
    <span className="mx-18">MongoDB</span>
    <span className="mx-18">JavaScript</span>
    <span className="mx-18">DSA</span>

    {/* duplicate for smooth loop */}
    <span className="mx-18">React</span>
    <span className="mx-18">Node.js</span>
    <span className="mx-18">MongoDB</span>
    <span className="mx-18">JavaScript</span>
    <span className="mx-18">DSA</span>

  </div>

</div>
    </div>
  )
}

export default Marqee
