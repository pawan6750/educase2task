import './MobileFrame.css';

function MobileFrame({ children, scrollable = false, className = '' }) {
  const frameClass = [
    'mobile-frame',
    scrollable ? 'mobile-frame--scrollable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="mobile-frame-wrapper">
      <div className={frameClass}>{children}</div>
    </div>
  );
}

export default MobileFrame;
