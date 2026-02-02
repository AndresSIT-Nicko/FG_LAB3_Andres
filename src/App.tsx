import { useState } from "react";
import Header from './Header';
import Student from './Student';
import Footer from './Footer';
import Button from './Button';

function App() {
  const [count, setCount] = useState<number>(1);

  return (
    <>
      <Header />

      <Student
        name="Nicko Andres"
        course="BS Information Technology"
      />

      <p>Total Students: {count}</p>

      <Button text="Add" onClick={() => setCount(count + 1)} />
      <Button text="Remove" onClick={() => setCount(count - 1)} />

      <Footer />
    </>
  );
}

export default App;
