import { children, type ReactNode } from "react";
import { Button } from "react-bootstrap";

interface Props {
  children: ReactNode;
  color: "primary" | "secondary" | "danger" | "sucess" | "warning" | "info";
  onClick: () => void;
}

const button = ({ children, color, onClick }: Props) => {
  return (
    <Button className={`btn btn-${color}`} onClick={onClick}>
      {children}
    </Button>
  );
};

export default button;
