import { useState } from "react";

import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";
import Modal from "./components/Modal";

import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="container">

      <h1>React Component Library</h1>

      {/* Button Component */}
      <Card
        title="Button Component"
        description="Click the button to see the action."
      >
        <Button
          label="Click Me"
          variant="primary"
          onClick={() => alert("Button Clicked!")}
        />

        <Button
          label="Secondary"
          variant="secondary"
          onClick={() => alert("Secondary Button Clicked!")}
        />

        <Button
          label="Delete"
          variant="danger"
          onClick={() => alert("Delete Button Clicked!")}
        />
      </Card>

      {/* Input Component */}
      <Card
        title="Input Component"
        description="Enter your details below."
      >
        <Input
          label="Enter Your Name"
          placeholder="Enter your name"
          value={name}
          onChange={setName}
        />

        <h3>Hello, {name || "User"}!</h3>
      </Card>

      {/* Modal Component */}
      <Card
        title="Modal Component"
        description="Click below to open the modal popup."
      >
        <Button
          label="Open Modal"
          onClick={() => setShowModal(true)}
        />
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      >
        <h2>Welcome!</h2>
        <p>This is a reusable React Modal Component.</p>

        <Button
          label="Close Modal"
          variant="danger"
          onClick={() => setShowModal(false)}
        />
      </Modal>

    </div>
  );
}

export default App;
