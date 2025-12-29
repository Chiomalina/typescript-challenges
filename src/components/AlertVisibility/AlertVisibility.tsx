import { ReactNode } from "react";
import { Button } from "react-bootstrap";

interface Props {
  children: ReactNode;
  color: "primary" | "secondary" | "danger" | "sucess" | "warning" | "info";
  onClick: () => void;
  onClose: () => void;
}

const AlertVisibility = ({ children, color, onClick, onClose }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">
      {children}
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
};

export default AlertVisibility;
