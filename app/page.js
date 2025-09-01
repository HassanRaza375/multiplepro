// import Image from "next/image";
import Hello from "./components/hello";
export default function Home() {
  return (
    <div className="font-sans">
      <div>Header</div>
      <Hello />
      <div>Footer</div>
    </div>
  );
}
