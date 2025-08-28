import { useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children }) {
  const modalRef = useRef()

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc)
  }, [onClose])

  function handleClickOutside(e) {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose()
    }
  }

  if (!isOpen) return null;
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-[#1c1c1c] bg-black bg-opacity-30 flex justify-center items-center z-[1000]" onClick={handleClickOutside}>
      <div className="bg-white p-5 rounded-[10px] w-[90%] max-w-[500px] shadow-[0px_4px_10px_rgba(0,0,0,0.3)]" ref={modalRef}>
        {children}
      </div>
    </div>
  )
}

export default Modal