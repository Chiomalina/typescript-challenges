# 🧩 Reusable Button Component (React + TypeScript + React-Bootstrap)

## 📌 Overview

This challenge demonstrates how to build a **reusable Button component** in React using **TypeScript** and **React-Bootstrap**.

The component:
- Accepts `children` as content
- Uses **TypeScript union types** to restrict button colors
- Handles click events via props
- Encourages clean, reusable UI components

This pattern is commonly used in real-world React applications.

---

## 🎯 Objectives

- Practice TypeScript props typing
- Understand the `children` prop
- Wrap third-party UI components
- Build reusable UI primitives
- Reinforce React best practices

---

## 🧠 Concepts Covered

- Functional Components
- TypeScript Interfaces
- Union Types
- `ReactNode`
- Event handling (`onClick`)
- React-Bootstrap integration

---

## 🧱 Button Component

**`button.tsx`**

```tsx
import { type ReactNode } from "react";
import { Button } from "react-bootstrap";

interface Props {
  children: ReactNode;
  color: "primary" | "secondary" | "danger" | "success" | "warning" | "info";
  onClick: () => void;
}

const ButtonComponent = ({ children, color, onClick }: Props) => {
  return (
    <Button className={`btn btn-${color}`} onClick={onClick}>
      {children}
    </Button>
  );
};

export default ButtonComponent;
````

## 🚀 Usage Example
App.tsx

```
import Button from "./components/buttonExercises/button";

function App() {
  return (
    <div>
      <Button color="danger" onClick={() => console.log("Clicked")}>
        My Button
      </Button>
    </div>
  );
}

export default App;

```

## 🔍 Props Explanation

| Prop       | Type         | Description                        |
| ---------- | ------------ | ---------------------------------- |
| `children` | `ReactNode`  | Content rendered inside the button |
| `color`    | Union Type   | Controls Bootstrap button style    |
| `onClick`  | `() => void` | Click event handler                |



