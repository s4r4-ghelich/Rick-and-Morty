import { XCircleIcon } from "@heroicons/react/24/outline";
import { Children } from "react";

function Modal({ title, children, onOpen, open }) {
  if (!open) return null;
  return (
    <div>
      <div className="backdrop" onClick={() => onOpen(false)}></div>
      <div className="modal">
        <div className="modal__header">
          <h3 className="title">{title}</h3>
          <button>
            <XCircleIcon className="icon close" onClick={() => onOpen(false)} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
