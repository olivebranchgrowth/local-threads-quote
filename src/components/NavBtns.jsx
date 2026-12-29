// Phones: in the flow under the step (the photo is hidden there), so the frame sized to the step
// never puts the arrows over the fields. On the page's charcoal they are cream (they sat on the photo before),
// with a 44px tap area. 768px and up keeps the fixed corner placement and look.
const NavBtns = ({ onBack, onNext, showBack = true, currentStep = 0, totalSteps = 6 }) => {
    return (
        <div className='flex items-center justify-end gap-4 z-10 px-6 pb-6 text-[#F2EBDF] md:text-inherit md:fixed md:bottom-6 md:right-6 md:p-0'>
            <div className='flex gap-2 mr-2'>
                {Array.from({ length: totalSteps }).map((_, i) => (
                    <div
                        key={i}
                        className={`progressDot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`}
                    />
                ))}
            </div>
            {showBack && (
                <button
                    onClick={onBack}
                    className='navBtn p-[13px] md:p-0'
                    aria-label='Previous step'
                >
                    <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                        <path d='M19 12H5M12 19l-7-7 7-7' />
                    </svg>
                </button>
            )}
            <button
                onClick={onNext}
                className='navBtn p-[13px] md:p-0'
                aria-label='Next step'
            >
                <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M5 12h14M12 5l7 7-7 7' />
                </svg>
            </button>
        </div>
    );
};

export default NavBtns;
