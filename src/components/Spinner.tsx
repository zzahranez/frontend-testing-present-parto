function Spinner() {
    return (
        <div className="flex justify-center items-center min-h-[60px]">
            <div className="relative">
                {/* Outer rotating ring - sharpened */}
                <div className="animate-spin h-8 w-8 rounded-full border-2 border-gray-200/30">
                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-blue-400 shadow-lg"></div>
                </div>

                {/* Inner pulsing dot - more defined */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="animate-pulse h-2 w-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50"></div>
                </div>

                {/* Sharp accent ring */}
                <div className="absolute inset-0 rounded-full border border-blue-300/40 animate-pulse"></div>

                {/* Focused glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/10 to-blue-400/10 animate-pulse blur-[2px]"></div>
            </div>
        </div>
    );
}

export default Spinner