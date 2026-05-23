export default function TechIllustration() {
    return (
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0a1628] via-[#1a3a5c] to-[#2a4a6c] relative overflow-hidden items-center justify-center p-12">
            {/* Particles Background */}
            <div className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 4}s`,
                            animationDuration: `${3 + Math.random() * 3}s`,
                        }}
                    />
                ))}
            </div>

            {/* Tech Illustration */}
            <div className="relative z-10 w-full max-w-md">
                {/* Circuit Lines */}
                <svg className="absolute top-8 left-8 w-40 h-40 opacity-60" viewBox="0 0 180 180">
                    <circle cx="30" cy="30" r="10" fill="#3b82f6" opacity="0.9">
                        <animate attributeName="r" values="10;13;10" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="80" cy="25" r="8" fill="#3b82f6" opacity="0.7">
                        <animate attributeName="r" values="8;11;8" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    <path stroke="#3b82f6" strokeWidth="2" fill="none" strokeDasharray="5,5" d="M 30 30 Q 55 28 80 25">
                        <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="20s" repeatCount="indefinite" />
                    </path>
                </svg>

                {/* Central Lightbulb with Brain */}
                <div className="relative mx-auto w-72 h-96 flex items-center justify-center">
                    <div className="relative w-36 h-44 bg-gradient-to-b from-blue-500/20 to-purple-500/20 rounded-[50%_50%_45%_45%] border-4 border-blue-400 shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                        {/* Brain */}
                        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-orange-500 shadow-[0_0_40px_rgba(59,130,246,0.8),0_0_80px_rgba(249,115,22,0.6)] animate-pulse" />

                        {/* Bulb Base */}
                        <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-12 h-7 bg-gradient-to-b from-gray-600 to-gray-700 rounded-b-lg" />
                    </div>

                    {/* Hand reaching */}
                    <div className="absolute bottom-16 right-8">
                        <div className="relative w-20 h-24">
                            {/* Palm */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-20 bg-gradient-to-br from-amber-300 to-orange-400 rounded-[35px_35px_15px_15px] shadow-lg" />

                            {/* Fingers */}
                            <div className="absolute bottom-full left-[10%] w-4 h-10 bg-gradient-to-b from-amber-300 to-orange-400 rounded-t-xl transform -rotate-12" />
                            <div className="absolute bottom-full left-[30%] w-4 h-12 bg-gradient-to-b from-amber-300 to-orange-400 rounded-t-xl" />
                            <div className="absolute bottom-full left-[50%] w-4 h-11 bg-gradient-to-b from-amber-300 to-orange-400 rounded-t-xl" />
                            <div className="absolute bottom-full left-[70%] w-4 h-9 bg-gradient-to-b from-amber-300 to-orange-400 rounded-t-xl transform rotate-12" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
