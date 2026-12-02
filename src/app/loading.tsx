import { PulseLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="h-screen flex items-center justify-center">
      <PulseLoader
        color="#16A34A"
        size={30}
        margin={5}
        
      />
    </div>
  );
}