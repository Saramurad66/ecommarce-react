import { cn } from "cn"
import { FaSpinner } from "react-icons/fa";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
   <FaSpinner
  data-slot="spinner"
  role="status"
  aria-label="Loading"
  className={cn("size-4 animate-spin", className)}
  {...props}
/>
  )
}

export { Spinner }
