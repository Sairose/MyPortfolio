import React from 'react'
import Hero from './Hero'

function ZoomSVG() {
    return (
        <>
            <div className='svg w-full h-screen fixed top-0 left-0 z-[100] bg-[#000]'>
                <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <mask id="viMask">
                            <rect width="100%" height="100%" fill="black" />
                            <g className="vi-mask-group">
                                <text
                                    x="50%"
                                    y="50%"
                                    fontSize="250"
                                    textAnchor="middle"
                                    fill="white"
                                    dominantBaseline="middle"
                                    fontFamily="Arial Black"
                                >
                                    S
                                </text>
                            </g>
                        </mask>
                    </defs>
                    {/* <image
                        href="./bg.png"
                        width="100%"
                        height="100%"
                        preserveAspectRatio="xMidYMid slice"
                        mask="url(#viMask)"
                    /> */}
                    <Hero preserveAspectRatio="xMidYMid slice"
                        mask="url(#viMask)"/>
                </svg>
            </div>
        </>

    )
}

export default ZoomSVG
